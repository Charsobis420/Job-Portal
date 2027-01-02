import { Avatar, Button, Divider, Modal, Text } from "@mantine/core";
import { DateInput, TimeInput } from "@mantine/dates";
import { useDisclosure } from "@mantine/hooks";
import { IconCalendarMonth, IconHeart, IconHeartFilled, IconMapPin } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProfile } from "../../Services/ProfileService";
import { changeAppStatus } from "../../Services/JobService";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { formatInterviewTime, openBase64PDF, sanitizeExternalUrl } from "../../Services/Utilities";

const TalentCard = (props: any) => {
    const { id } = useParams();
    const ref = useRef<HTMLInputElement>(null);
    const [opened, { open, close }] = useDisclosure(false);
    const [app, { open: openApp, close: closeApp }] = useDisclosure(false);
    const [date, setDate] = useState<Date | null>(null);
    const [time, setTime] = useState<string>("");
    const [liked, setLiked] = useState(false);
    const [profile, setProfile] = useState<any>({});

    useEffect(() => {
        if (props.applicantId) {
            getProfile(props.applicantId)
                .then((res) => setProfile(res))
                .catch(() => setProfile({}));
        } else {
            setProfile(props);
        }
    }, [props]);

    const handleOffer = (status: string) => {
        let interview: any = { id, applicantId: props.applicantId ?? profile?.id, applicationStatus: status };
        if (status === "INTERVIEWING") {
            if (!date || !time) {
                errorNotification("Missing Schedule", "Please select both interview date and time.");
                return;
            }
            const scheduled = new Date(date.getTime());
            const [hours, minutes] = time.split(":").map(Number);
            scheduled.setHours(hours, minutes, 0, 0);
            interview = { ...interview, interviewTime: scheduled };
        }
        changeAppStatus(interview)
            .then(() => {
                if (status === "INTERVIEWING") successNotification("Interview Scheduled", "Interview Scheduled Successfully");
                else if (status === "OFFERED") successNotification("Offered", "Offer has been Sent Successfully");
                else successNotification("Rejected", "Applicant has been Rejected");
                window.location.reload();
            })
            .catch((err) => {
                errorNotification("Error", err?.response?.data?.errorMessage || "Failed to update application status.");
            });
    };

    const safeWebsite = sanitizeExternalUrl(props.website);
    const subtitle = [profile?.jobTitle, profile?.company].filter(Boolean).join(" • ");
    const profileLinkId = profile?.id ?? props.applicantId;

    return (
        <div className="job-card-modern h-full p-5 flex flex-col gap-3.5 rounded-2xl shadow-card-soft">
            <div className="flex justify-between items-start gap-2">
                <div className="flex gap-3 items-center min-w-0">
                    <Avatar
                        size="lg"
                        radius="xl"
                        src={profile?.picture ? `data:image/png;base64,${profile.picture}` : "/avatar.png"}
                        alt={props.name || profile?.name || "Candidate"}
                    />
                    <div className="min-w-0">
                        <div className="font-semibold text-base text-mine-shaft-100 truncate">{props.name || profile?.name}</div>
                        {subtitle && <div className="text-xs text-mine-shaft-300 truncate">{subtitle}</div>}
                    </div>
                </div>
                <button
                    type="button"
                    aria-label="Favorite candidate"
                    onClick={() => setLiked((v) => !v)}
                    className="shrink-0 text-mine-shaft-400 hover:text-rose-500 transition"
                >
                    {liked ? <IconHeartFilled size={20} className="text-rose-500" /> : <IconHeart size={20} stroke={1.6} />}
                </button>
            </div>

            <div className="flex gap-1.5 flex-wrap min-h-[26px]">
                {profile?.skills?.slice(0, 4).map((skill: any, index: any) => (
                    <span key={index} className="py-1 px-2.5 bg-gold-400/10 text-gold-400 rounded-full text-[11px] font-medium">
                        {skill}
                    </span>
                ))}
            </div>

            <Text className="!text-xs leading-relaxed !text-mine-shaft-300 flex-1" lineClamp={3}>
                {profile?.about || "No bio provided yet."}
            </Text>

            <div className="mt-auto flex flex-col gap-3">
                <Divider size="xs" color="mineShaft.7" opacity={0.45} />
                {props.invited ? (
                    <div className="flex gap-1.5 text-mine-shaft-200 text-xs font-medium items-center">
                        <IconCalendarMonth size={16} className="text-gold-400 shrink-0" stroke={1.6} />
                        Interview: {formatInterviewTime(props.interviewTime)}
                    </div>
                ) : (
                    <div className="flex justify-between items-center text-xs text-mine-shaft-300">
                        <span className="font-medium">Exp: {profile?.totalExp ?? props.totalExp ?? 0} yrs</span>
                        {profile?.location && (
                            <span className="flex gap-1 items-center text-mine-shaft-400">
                                <IconMapPin className="h-3.5 w-3.5" stroke={1.6} /> {profile.location}
                            </span>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-2">
                    {!props.invited ? (
                        <>
                            <Link to={profileLinkId != null ? `/talent-profile/${profileLinkId}` : "#"}>
                                <Button color="brightSun" variant="outline" radius="xl" size="sm" fullWidth disabled={profileLinkId == null}>
                                    Profile
                                </Button>
                            </Link>
                            {props.posted ? (
                                <Button
                                    onClick={open}
                                    rightSection={<IconCalendarMonth className="w-4 h-4" />}
                                    color="brightSun"
                                    variant="light"
                                    radius="xl"
                                    size="sm"
                                    fullWidth
                                >
                                    Schedule
                                </Button>
                            ) : (
                                <Link to={profileLinkId != null ? `/talent-profile/${profileLinkId}` : "#"}>
                                    <Button color="brightSun" variant="light" radius="xl" size="sm" fullWidth disabled={profileLinkId == null}>
                                        Details
                                    </Button>
                                </Link>
                            )}
                        </>
                    ) : (
                        <>
                            <Button color="teal" onClick={() => handleOffer("OFFERED")} variant="outline" radius="xl" size="sm" fullWidth>
                                Offer
                            </Button>
                            <Button color="red" onClick={() => handleOffer("REJECTED")} variant="light" radius="xl" size="sm" fullWidth>
                                Reject
                            </Button>
                        </>
                    )}
                </div>

                {(props.invited || props.posted) && (
                    <div className={props.invited ? "grid grid-cols-2 gap-2" : ""}>
                        {props.invited && (
                            <Link to={profileLinkId != null ? `/talent-profile/${profileLinkId}` : "#"}>
                                <Button color="brightSun" variant="subtle" radius="xl" size="sm" fullWidth disabled={profileLinkId == null}>
                                    Profile
                                </Button>
                            </Link>
                        )}
                        <Button color="brightSun" variant="filled" radius="xl" size="sm" fullWidth onClick={openApp} className="force-white-text">
                            View Application
                        </Button>
                    </div>
                )}
            </div>

            <Modal opened={opened} onClose={close} title="Schedule Interview" centered radius="lg">
                <div className="flex flex-col gap-4">
                    <DateInput value={date} minDate={new Date()} onChange={setDate} label="Date" placeholder="Enter Date" />
                    <TimeInput label="Time" value={time} onChange={(event) => setTime(event.currentTarget.value)} ref={ref} minTime="" onClick={() => ref.current?.showPicker()} />
                    <Button onClick={() => handleOffer("INTERVIEWING")} color="brightSun" variant="filled" radius="xl" fullWidth className="force-white-text">
                        Schedule
                    </Button>
                </div>
            </Modal>

            <Modal opened={app} onClose={closeApp} title="Application Details" centered radius="lg">
                <div className="flex flex-col gap-3 text-sm">
                    <div>
                        <span className="font-semibold">Email:</span>{" "}
                        <a className="text-gold-400 hover:underline" href={`mailto:${props.email}`}>{props.email}</a>
                    </div>
                    <div>
                        <span className="font-semibold">Website:</span>{" "}
                        {safeWebsite ? (
                            <a target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline" href={safeWebsite}>
                                {safeWebsite}
                            </a>
                        ) : (
                            <span className="text-mine-shaft-400">Unavailable</span>
                        )}
                    </div>
                    <div>
                        <span className="font-semibold">Resume:</span>{" "}
                        <span className="text-gold-400 hover:underline cursor-pointer" onClick={() => openBase64PDF(props.resume)}>
                            Open PDF ({props.name})
                        </span>
                    </div>
                    <div className="p-3 rounded-xl bg-mine-shaft-800/60">
                        <div className="font-semibold mb-1">Cover Letter</div>
                        <div className="text-mine-shaft-300 leading-relaxed">{props.coverLetter}</div>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default TalentCard;
