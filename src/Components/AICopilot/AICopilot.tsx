import {
    ActionIcon,
    Badge,
    Button,
    FileInput,
    Select,
    TextInput,
    Tooltip,
} from "@mantine/core";
import {
    IconCheck,
    IconMicrophone,
    IconMicrophoneOff,
    IconPaperclip,
    IconPlayerStop,
    IconSend,
    IconSparkles,
    IconVolume,
    IconVolumeOff,
    IconX,
} from "@tabler/icons-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { applyJob, getAllJobs, getJobPostedBy } from "../../Services/JobService";
import { getAllProfiles } from "../../Services/ProfileService";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { getBase64, sanitizeExternalUrl } from "../../Services/Utilities";
import VirtualCursor, { CursorTarget } from "./VirtualCursor";
import {
    generateCoverLetter,
    MatchResult,
    parseVoiceCommand,
    scoreCandidateForJob,
    scoreJobForProfile,
} from "./matchingEngine";

type Phase = "idle" | "scanning" | "asking" | "acting" | "done";

interface QueueItem {
    entity: any;
    match: MatchResult;
}

interface LogEntry {
    id: number;
    sender: "ai" | "user";
    text: string;
}

const MAX_RESUME_BYTES = 2 * 1024 * 1024;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const getSpeechRecognition = () => {
    const w = window as any;
    return w.SpeechRecognition || w.webkitSpeechRecognition || null;
};

const setNativeInputValue = (el: HTMLInputElement | HTMLTextAreaElement, value: string) => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter) setter.call(el, value);
    else el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
};

const AICopilot = () => {
    const user = useSelector((state: any) => state.user);
    const profile = useSelector((state: any) => state.profile);
    const navigate = useNavigate();
    const location = useLocation();

    const [open, setOpen] = useState(false);
    const [phase, setPhase] = useState<Phase>("idle");
    const [voiceOut, setVoiceOut] = useState(true);
    const [listening, setListening] = useState(false);
    const [heardText, setHeardText] = useState("");
    const [typedCmd, setTypedCmd] = useState("");
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [cursor, setCursor] = useState<CursorTarget | null>(null);
    const [cursorVisible, setCursorVisible] = useState(false);

    // Applicant setup
    const [phone, setPhone] = useState("9876543210");
    const [website, setWebsite] = useState("https://portfolio.jobhook.demo");
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const resumeB64Ref = useRef<string | undefined>(undefined);

    // Employer setup
    const [employerJobs, setEmployerJobs] = useState<any[]>([]);
    const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

    // Session queue & outcomes
    const [currentItem, setCurrentItem] = useState<QueueItem | null>(null);
    const [results, setResults] = useState<{ label: string; sub: string; link: string; score: number }[]>([]);
    const [progress, setProgress] = useState({ current: 0, total: 0 });

    const queueRef = useRef<QueueItem[]>([]);
    const idxRef = useRef(0);
    const activeRef = useRef(false);
    const voiceOutRef = useRef(voiceOut);
    const phaseRef = useRef<Phase>(phase);
    const selectedJobRef = useRef<any>(null);
    const recognitionRef = useRef<any>(null);
    const logIdRef = useRef(1);
    const logsEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => { voiceOutRef.current = voiceOut; }, [voiceOut]);
    useEffect(() => { phaseRef.current = phase; }, [phase]);

    // Clear previous session's Copilot log, shortlist, and state when user switches or logs out
    useEffect(() => {
        activeRef.current = false;
        setPhase("idle");
        setLogs([]);
        setResults([]);
        setProgress({ current: 0, total: 0 });
        setCurrentItem(null);
        setHeardText("");
        setSelectedJobId(null);
        setCursorVisible(false);
        setCursor(null);
        queueRef.current = [];
        idxRef.current = 0;
    }, [user?.id]);

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    const addLog = useCallback((sender: "ai" | "user", text: string) => {
        setLogs((prev) => [...prev.slice(-24), { id: logIdRef.current++, sender, text }]);
    }, []);

    const speak = useCallback((text: string) => {
        if (!voiceOutRef.current || typeof window === "undefined" || !("speechSynthesis" in window)) return;
        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.rate = 1.03;
            utter.pitch = 1.0;
            window.speechSynthesis.speak(utter);
        } catch {
            // Ignore speech synthesis errors on restricted devices
        }
    }, []);

    const stopSpeech = useCallback(() => {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
            try { window.speechSynthesis.cancel(); } catch {}
        }
    }, []);

    const moveCursorTo = useCallback(async (selector: string, label: string, clicking = false) => {
        if (!activeRef.current) return false;
        const el = document.querySelector(selector) as HTMLElement | null;
        if (!el) return false;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        await sleep(350);
        if (!activeRef.current) return false;
        const r = el.getBoundingClientRect();
        setCursorVisible(true);
        setCursor({
            x: r.left + Math.min(r.width * 0.5, 160),
            y: r.top + r.height * 0.5,
            label,
            clicking,
            rect: { left: r.left, top: r.top, width: r.width, height: r.height },
        });
        await sleep(clicking ? 420 : 520);
        return true;
    }, []);

    const typeIntoSelector = useCallback(async (selector: string, text: string, label: string) => {
        if (!activeRef.current) return;
        const el = document.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | null;
        if (!el) return;
        await moveCursorTo(selector, label, true);
        el.focus();
        const clipped = text.length > 90 ? text.slice(0, 90) : text;
        let current = "";
        const step = text.length > 40 ? 4 : 2;
        for (let i = 0; i < clipped.length; i += step) {
            if (!activeRef.current) return;
            current = clipped.slice(0, i + step);
            setNativeInputValue(el, current);
            await sleep(22);
        }
        setNativeInputValue(el, text);
        await sleep(160);
    }, [moveCursorTo]);

    // Load employer's posted jobs when opened
    useEffect(() => {
        if (open && user?.accountType === "EMPLOYER" && user?.id) {
            getJobPostedBy(user.id)
                .then((res) => {
                    const list = Array.isArray(res) ? res.filter((j: any) => j.jobStatus === "ACTIVE") : [];
                    setEmployerJobs(list);
                    const matchFromRoute = location.pathname.match(/^\/posted-job\/(\d+)/);
                    const preferred = matchFromRoute && list.some((j: any) => String(j.id) === matchFromRoute[1])
                        ? matchFromRoute[1]
                        : list[0] ? String(list[0].id) : null;
                    setSelectedJobId((prev) => prev || preferred);
                })
                .catch(() => setEmployerJobs([]));
        }
    }, [open, user?.accountType, user?.id, location.pathname]);

    // Cache uploaded PDF resume as base64 once
    useEffect(() => {
        if (!resumeFile) {
            resumeB64Ref.current = undefined;
            return;
        }
        if (resumeFile.type !== "application/pdf" || resumeFile.size > MAX_RESUME_BYTES) {
            errorNotification("Invalid Resume", "Please select a PDF file under 2 MB.");
            setResumeFile(null);
            return;
        }
        getBase64(resumeFile)
            .then((url) => {
                resumeB64Ref.current = String(url).split(",")[1];
            })
            .catch(() => {
                resumeB64Ref.current = undefined;
            });
    }, [resumeFile]);

    const stopCopilot = useCallback((silent = false) => {
        activeRef.current = false;
        setPhase("idle");
        setCurrentItem(null);
        setCursorVisible(false);
        setCursor(null);
        stopSpeech();
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch {}
        }
        setListening(false);
        if (!silent) {
            addLog("ai", "Copilot stopped. You are in full control.");
        }
    }, [addLog, stopSpeech]);

    // Esc key always stops automation immediately
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && activeRef.current) {
                stopCopilot();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [stopCopilot]);

    const presentItem = useCallback(async (index: number) => {
        if (!activeRef.current) return;
        const list = queueRef.current;
        if (index >= list.length) {
            activeRef.current = false;
            setCurrentItem(null);
            setCursorVisible(false);
            setPhase("done");
            const msg = user?.accountType === "APPLICANT"
                ? "All matched jobs reviewed! Check your summary below."
                : "All top candidates reviewed! Check your shortlist below.";
            addLog("ai", msg);
            speak(msg);
            return;
        }

        const item = list[index];
        idxRef.current = index;
        setCurrentItem(item);
        setProgress({ current: index + 1, total: list.length });
        setPhase("scanning");

        if (user?.accountType === "APPLICANT") {
            const job = item.entity;
            navigate(`/jobs/${job.id}`);
            await sleep(750);
            if (!activeRef.current) return;
            await moveCursorTo("h1", `${item.match.score}% match`);
            await moveCursorTo("a[href^='/apply-job/'] button", "Reviewing Apply");
            setPhase("asking");
            const prompt = `Found a ${item.match.score}% match: ${job.jobTitle} at ${job.company}, ₹${job.packageOffered} LPA. ${item.match.reasons[0]}. Should I apply for you? Say Yes, No, or Stop.`;
            addLog("ai", prompt);
            speak(prompt);
        } else {
            const cand = item.entity;
            navigate(`/talent-profile/${cand.id}`);
            await sleep(750);
            if (!activeRef.current) return;
            await moveCursorTo("h1", `${item.match.score}% match`);
            setPhase("asking");
            const prompt = `${item.match.score}% match for ${selectedJobRef.current?.jobTitle || "your role"}: ${cand.name}${cand.jobTitle ? `, ${cand.jobTitle}` : ""} (${cand.totalExp ?? 0} yrs). ${item.match.reasons[0]}. Shortlist this candidate? Say Yes, No, or Stop.`;
            addLog("ai", prompt);
            speak(prompt);
        }
    }, [addLog, moveCursorTo, navigate, speak, user?.accountType]);

    const startCopilot = useCallback(async () => {
        if (!user) {
            setOpen(true);
            addLog("ai", "Please log in first (Applicant Demo or Employer Demo) to launch AI Copilot.");
            return;
        }

        stopSpeech();
        setResults([]);
        setLogs([]);
        activeRef.current = true;
        setPhase("scanning");

        if (user.accountType === "APPLICANT") {
            addLog("ai", "Scanning active jobs and ranking matches for your profile...");
            speak("Scanning active jobs for your profile.");
            try {
                const allJobs = await getAllJobs(true);
                const activeJobs = (Array.isArray(allJobs) ? allJobs : []).filter(
                    (j: any) =>
                        j.jobStatus === "ACTIVE" &&
                        !j.applicants?.some((a: any) => a.applicantId === user.id)
                );
                if (activeJobs.length === 0) {
                    addLog("ai", "You have already applied to every active job!");
                    speak("You have already applied to every active job.");
                    stopCopilot(true);
                    return;
                }
                const ranked = activeJobs
                    .map((job: any) => ({ entity: job, match: scoreJobForProfile(job, profile) }))
                    .sort((a, b) => b.match.score - a.match.score);
                queueRef.current = ranked;
                await presentItem(0);
            } catch {
                addLog("ai", "Could not load jobs right now. Please try again.");
                stopCopilot(true);
            }
        } else {
            const job = employerJobs.find((j) => String(j.id) === selectedJobId);
            if (!job) {
                addLog("ai", "Please choose an active posted job first.");
                stopCopilot(true);
                return;
            }
            selectedJobRef.current = job;
            addLog("ai", `Finding top candidates for ${job.jobTitle}...`);
            speak(`Finding top candidates for ${job.jobTitle}.`);
            try {
                const allProfiles = await getAllProfiles(true);
                const candidates = (Array.isArray(allProfiles) ? allProfiles : []).filter(
                    (p: any) => p.id !== user.profileId && p.name && p.name.trim().length > 0
                );
                if (candidates.length === 0) {
                    addLog("ai", "No candidate profiles found yet.");
                    stopCopilot(true);
                    return;
                }
                const ranked = candidates
                    .map((cand: any) => ({ entity: cand, match: scoreCandidateForJob(cand, job) }))
                    .sort((a, b) => b.match.score - a.match.score);
                queueRef.current = ranked;
                await presentItem(0);
            } catch {
                addLog("ai", "Could not load candidate profiles right now.");
                stopCopilot(true);
            }
        }
    }, [addLog, employerJobs, presentItem, profile, selectedJobId, speak, stopCopilot, user]);

    const handleYes = useCallback(async () => {
        if (!activeRef.current || phaseRef.current !== "asking") return;
        const item = queueRef.current[idxRef.current];
        if (!item) return;

        setPhase("acting");
        addLog("user", "Yes");

        if (user?.accountType === "APPLICANT") {
            const job = item.entity;
            addLog("ai", `Filling application for ${job.jobTitle} at ${job.company}...`);
            speak(`Applying to ${job.jobTitle} at ${job.company}.`);
            navigate(`/apply-job/${job.id}`);
            await sleep(800);

            const coverLetter = generateCoverLetter(job, profile || user, item.match);
            const cleanUrl = sanitizeExternalUrl(website) || "https://portfolio.jobhook.demo";
            const cleanPhone = Number(String(phone).replace(/\D/g, "")) || 9876543210;

            await typeIntoSelector('input[placeholder="Enter name"]', user.name || profile?.name || "", "Typing Name");
            await typeIntoSelector('input[placeholder="Enter email"]', user.email || profile?.email || "", "Typing Email");
            await typeIntoSelector('input[placeholder="Enter Phone Number"]', String(cleanPhone), "Typing Phone");
            await typeIntoSelector('input[placeholder="https://your-portfolio.com"]', cleanUrl, "Typing Portfolio");
            await typeIntoSelector('textarea[placeholder*="about yourself"]', coverLetter, "Writing Cover Letter");

            try {
                await applyJob(job.id, {
                    applicantId: user.id,
                    name: user.name || profile?.name || "Candidate",
                    email: user.email || profile?.email || "",
                    phone: cleanPhone,
                    website: cleanUrl,
                    resume: resumeB64Ref.current || null,
                    coverLetter,
                });
                successNotification("AI Applied!", `Applied to ${job.jobTitle} at ${job.company}`);
                addLog("ai", `Applied to ${job.jobTitle} at ${job.company}! Moving to next match...`);
                setResults((prev) => [
                    ...prev,
                    { label: job.jobTitle, sub: `${job.company} • Applied`, link: `/jobs/${job.id}`, score: item.match.score },
                ]);
                speak("Application submitted! Moving to the next job.");
            } catch (err: any) {
                const msg = err?.response?.data?.errorMessage || "Could not submit application.";
                errorNotification("Apply Failed", msg);
                addLog("ai", `Skipped ${job.jobTitle}: ${msg}`);
            }
            await sleep(800);
            await presentItem(idxRef.current + 1);
        } else {
            const cand = item.entity;
            await moveCursorTo("h1", "Shortlisted!", true);
            addLog("ai", `Shortlisted ${cand.name} (${item.match.score}% match).`);
            successNotification("Candidate Shortlisted", `${cand.name} added to your AI shortlist.`);
            setResults((prev) => [
                ...prev,
                {
                    label: cand.name,
                    sub: [cand.jobTitle, cand.company].filter(Boolean).join(" • ") || "Shortlisted",
                    link: `/talent-profile/${cand.id}`,
                    score: item.match.score,
                },
            ]);
            speak(`Shortlisted ${cand.name}. Checking the next candidate.`);
            await sleep(600);
            await presentItem(idxRef.current + 1);
        }
    }, [addLog, moveCursorTo, navigate, phone, presentItem, profile, speak, typeIntoSelector, user, website]);

    const handleNo = useCallback(async () => {
        if (!activeRef.current || phaseRef.current !== "asking") return;
        const item = queueRef.current[idxRef.current];
        addLog("user", "No / Skip");
        addLog("ai", `Skipped ${item?.entity?.jobTitle || item?.entity?.name || "item"}. Next match...`);
        await presentItem(idxRef.current + 1);
    }, [addLog, presentItem]);

    const dispatchCommand = useCallback((rawText: string) => {
        const cleaned = rawText.trim();
        if (!cleaned) return;
        const cmd = parseVoiceCommand(cleaned);
        if (cmd === "stop") {
            addLog("user", cleaned);
            stopCopilot();
        } else if (cmd === "yes") {
            if (phaseRef.current === "asking") handleYes();
            else if (phaseRef.current === "idle" || phaseRef.current === "done") startCopilot();
        } else if (cmd === "no") {
            if (phaseRef.current === "asking") handleNo();
        } else if (cmd === "start") {
            if (phaseRef.current === "idle" || phaseRef.current === "done") startCopilot();
        } else {
            addLog("user", cleaned);
            addLog("ai", 'Say or type "Yes", "No", "Skip", or "Stop".');
        }
    }, [addLog, handleNo, handleYes, startCopilot, stopCopilot]);

    const toggleMic = () => {
        const SR = getSpeechRecognition();
        if (!SR) {
            errorNotification("Voice Unavailable", "Your browser doesn't support Speech Recognition. Use Chrome/Edge or type Yes/No.");
            return;
        }
        if (listening) {
            try { recognitionRef.current?.stop(); } catch {}
            setListening(false);
            return;
        }
        try {
            const rec = new SR();
            rec.lang = "en-US";
            rec.interimResults = false;
            rec.maxAlternatives = 1;
            rec.onstart = () => {
                setListening(true);
                setHeardText("Listening...");
            };
            rec.onresult = (event: any) => {
                const transcript = event.results?.[0]?.[0]?.transcript || "";
                setHeardText(`Heard: "${transcript}"`);
                dispatchCommand(transcript);
            };
            rec.onerror = () => {
                setListening(false);
                setHeardText("Didn't catch that — tap mic again or type.");
            };
            rec.onend = () => {
                setListening(false);
            };
            recognitionRef.current = rec;
            rec.start();
        } catch {
            setListening(false);
        }
    };

    const handleTypedSubmit = () => {
        const val = typedCmd;
        setTypedCmd("");
        dispatchCommand(val);
    };

    const isEmployer = user?.accountType === "EMPLOYER";

    return (
        <>
            <VirtualCursor visible={cursorVisible} target={cursor} />

            {/* Floating launcher button */}
            {!open && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Open AI Copilot"
                    className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white font-semibold text-sm shadow-2xl hover:scale-105 transition cursor-pointer border-0 force-white-text"
                >
                    <IconSparkles size={18} className="animate-pulse" />
                    <span>AI Copilot</span>
                </button>
            )}

            {/* Copilot panel */}
            {open && (
                <aside
                    aria-label="JobHook AI Copilot"
                    className="fixed bottom-4 right-4 z-50 w-[370px] max-w-[calc(100vw-24px)] rounded-2xl bg-mine-shaft-900 border border-indigo-400/40 shadow-2xl flex flex-col overflow-hidden"
                    style={{ maxHeight: "82vh" }}
                >
                    {/* Header */}
                    <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                            <IconSparkles size={18} className="shrink-0 force-white-text" />
                            <div className="min-w-0">
                                <div className="font-bold text-sm leading-tight force-white-text">JobHook AI Copilot</div>
                                <div className="text-[11px] text-indigo-100 truncate force-white-text">
                                    {!user
                                        ? "Sign in to unlock"
                                        : isEmployer
                                        ? "Auto-Find Candidate"
                                        : "Auto-Apply Assistant"}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                            <Tooltip label={voiceOut ? "Mute AI voice" : "Unmute AI voice"} withArrow>
                                <ActionIcon
                                    variant="subtle"
                                    color="white"
                                    size="sm"
                                    onClick={() => {
                                        if (voiceOut) stopSpeech();
                                        setVoiceOut((v) => !v);
                                    }}
                                    aria-label={voiceOut ? "Mute AI voice" : "Unmute AI voice"}
                                >
                                    {voiceOut ? <IconVolume size={16} /> : <IconVolumeOff size={16} />}
                                </ActionIcon>
                            </Tooltip>
                            <ActionIcon
                                variant="subtle"
                                color="white"
                                size="sm"
                                onClick={() => {
                                    stopCopilot(true);
                                    setOpen(false);
                                }}
                                aria-label="Close AI Copilot"
                            >
                                <IconX size={16} />
                            </ActionIcon>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-4 flex flex-col gap-3 overflow-y-auto flex-1">
                        {!user ? (
                            <div className="text-center py-4 flex flex-col gap-3">
                                <p className="text-sm text-mine-shaft-300 m-0">
                                    Sign in as an <strong>Applicant</strong> to auto-apply to matched jobs, or as an <strong>Employer</strong> to auto-find top candidates with voice &amp; Yes/No approval.
                                </p>
                                <Link to="/login" onClick={() => setOpen(false)}>
                                    <Button fullWidth color="brightSun" variant="filled" radius="xl" className="force-white-text">
                                        Go to Login (Demo Ready)
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <>
                                {/* Setup panel when idle */}
                                {phase === "idle" && (
                                    <div className="flex flex-col gap-2.5">
                                        {isEmployer ? (
                                            <>
                                                <Select
                                                    label="Target Posted Job"
                                                    placeholder="Select active job"
                                                    size="xs"
                                                    value={selectedJobId}
                                                    onChange={setSelectedJobId}
                                                    data={employerJobs.map((j) => ({
                                                        value: String(j.id),
                                                        label: `${j.jobTitle} (${j.company})`,
                                                    }))}
                                                />
                                                <Button
                                                    fullWidth
                                                    color="brightSun"
                                                    variant="filled"
                                                    radius="xl"
                                                    size="sm"
                                                    leftSection={<IconSparkles size={16} />}
                                                    onClick={startCopilot}
                                                    disabled={!selectedJobId}
                                                    className="force-white-text mt-1"
                                                >
                                                    Start Auto-Find Candidates
                                                </Button>
                                            </>
                                        ) : (
                                            <>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <TextInput
                                                        label="Phone"
                                                        size="xs"
                                                        value={phone}
                                                        onChange={(e) => setPhone(e.currentTarget.value)}
                                                    />
                                                    <TextInput
                                                        label="Portfolio URL"
                                                        size="xs"
                                                        value={website}
                                                        onChange={(e) => setWebsite(e.currentTarget.value)}
                                                    />
                                                </div>
                                                <FileInput
                                                    label="Resume PDF (optional, reused)"
                                                    placeholder="Attach PDF (< 2 MB)"
                                                    size="xs"
                                                    accept="application/pdf"
                                                    value={resumeFile}
                                                    onChange={setResumeFile}
                                                    leftSection={<IconPaperclip size={14} />}
                                                />
                                                <Button
                                                    fullWidth
                                                    color="brightSun"
                                                    variant="filled"
                                                    radius="xl"
                                                    size="sm"
                                                    leftSection={<IconSparkles size={16} />}
                                                    onClick={startCopilot}
                                                    className="force-white-text mt-1"
                                                >
                                                    Start Auto-Apply
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                )}

                                {/* Progress badge when active */}
                                {progress.total > 0 && phase !== "idle" && (
                                    <div className="flex items-center justify-between text-xs">
                                        <Badge variant="light" color="brightSun" radius="xl">
                                            Match {progress.current} of {progress.total}
                                        </Badge>
                                        {currentItem && (
                                            <Badge variant="filled" color="teal" radius="xl">
                                                {currentItem.match.score}% fit
                                            </Badge>
                                        )}
                                    </div>
                                )}

                                {/* Conversation log */}
                                {logs.length > 0 && (
                                    <div className="flex flex-col gap-2 max-h-40 overflow-y-auto p-2.5 rounded-xl bg-mine-shaft-950/70 border border-mine-shaft-700/50">
                                        {logs.map((entry) => (
                                            <div
                                                key={entry.id}
                                                className={`text-xs leading-relaxed px-2.5 py-1.5 rounded-xl max-w-[92%] ${
                                                    entry.sender === "ai"
                                                        ? "bg-mine-shaft-800 text-mine-shaft-100 self-start"
                                                        : "bg-indigo-600 text-white self-end force-white-text"
                                                }`}
                                            >
                                                {entry.text}
                                            </div>
                                        ))}
                                        <div ref={logsEndRef} />
                                    </div>
                                )}

                                {/* Yes / No / Stop controls while asking */}
                                {phase === "asking" && (
                                    <div className="grid grid-cols-3 gap-2">
                                        <Button
                                            size="xs"
                                            color="teal"
                                            variant="filled"
                                            radius="xl"
                                            leftSection={<IconCheck size={14} />}
                                            onClick={handleYes}
                                            className="force-white-text"
                                        >
                                            Yes
                                        </Button>
                                        <Button
                                            size="xs"
                                            color="gray"
                                            variant="light"
                                            radius="xl"
                                            onClick={handleNo}
                                        >
                                            No / Skip
                                        </Button>
                                        <Button
                                            size="xs"
                                            color="red"
                                            variant="light"
                                            radius="xl"
                                            leftSection={<IconPlayerStop size={14} />}
                                            onClick={() => stopCopilot()}
                                        >
                                            Stop
                                        </Button>
                                    </div>
                                )}

                                {/* Stop button while scanning/acting */}
                                {(phase === "scanning" || phase === "acting") && (
                                    <Button
                                        size="xs"
                                        color="red"
                                        variant="light"
                                        radius="xl"
                                        leftSection={<IconPlayerStop size={14} />}
                                        onClick={() => stopCopilot()}
                                    >
                                        Stop AI (Esc)
                                    </Button>
                                )}

                                {/* Summary results */}
                                {results.length > 0 && (phase === "done" || phase === "idle") && (
                                    <div className="p-3 rounded-xl bg-mine-shaft-800/50 border border-mine-shaft-700/50 flex flex-col gap-1.5">
                                        <div className="text-xs font-semibold text-gold-400">
                                            {isEmployer ? `Shortlisted (${results.length})` : `Applied (${results.length})`}
                                        </div>
                                        {results.map((r, i) => (
                                            <Link
                                                key={i}
                                                to={r.link}
                                                className="flex items-center justify-between gap-2 text-xs text-mine-shaft-200 hover:text-gold-400"
                                            >
                                                <span className="truncate">{r.label}</span>
                                                <span className="text-teal-400 shrink-0">{r.score}%</span>
                                            </Link>
                                        ))}
                                        {phase === "done" && (
                                            <Button
                                                size="xs"
                                                variant="subtle"
                                                color="brightSun"
                                                mt="xs"
                                                onClick={() => setPhase("idle")}
                                            >
                                                Run Again
                                            </Button>
                                        )}
                                    </div>
                                )}

                                {/* Voice + Text bar */}
                                <div className="flex items-center gap-2 pt-1">
                                    <Tooltip label={listening ? "Stop listening" : "Speak Yes / No / Stop"} withArrow>
                                        <ActionIcon
                                            size="lg"
                                            radius="xl"
                                            variant={listening ? "filled" : "light"}
                                            color={listening ? "red" : "brightSun"}
                                            onClick={toggleMic}
                                            aria-label={listening ? "Stop voice input" : "Start voice input"}
                                            className={listening ? "animate-pulse" : ""}
                                        >
                                            {listening ? <IconMicrophoneOff size={18} /> : <IconMicrophone size={18} />}
                                        </ActionIcon>
                                    </Tooltip>
                                    <TextInput
                                        className="flex-1"
                                        size="xs"
                                        radius="xl"
                                        placeholder='Type "yes", "no", "stop"...'
                                        value={typedCmd}
                                        onChange={(e) => setTypedCmd(e.currentTarget.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleTypedSubmit()}
                                    />
                                    <ActionIcon
                                        size="lg"
                                        radius="xl"
                                        variant="filled"
                                        color="brightSun"
                                        onClick={handleTypedSubmit}
                                        aria-label="Send command"
                                    >
                                        <IconSend size={16} />
                                    </ActionIcon>
                                </div>
                                {heardText && (
                                    <div className="text-[11px] text-mine-shaft-400 truncate px-1">{heardText}</div>
                                )}
                            </>
                        )}
                    </div>

                    <div className="px-3 py-1.5 bg-mine-shaft-950/80 border-t border-mine-shaft-700/40 text-[10px] text-center text-mine-shaft-400">
                        In-app AI cursor &amp; typing • Always asks Yes/No • Press Esc to stop
                    </div>
                </aside>
            )}
        </>
    );
};

export default AICopilot;
