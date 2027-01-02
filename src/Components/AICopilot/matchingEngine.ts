export interface MatchResult {
    score: number;
    matchedSkills: string[];
    reasons: string[];
}

const normalize = (val?: string) => (val || "").toLowerCase().trim();

const expFits = (jobExp: string, userExp: number): boolean => {
    const e = normalize(jobExp);
    if (!e) return true;
    if (e.includes("entry") || e.includes("fresher") || e.includes("junior")) return userExp <= 3;
    if (e.includes("intermediate") || e.includes("mid")) return userExp >= 1 && userExp <= 7;
    if (e.includes("expert") || e.includes("senior") || e.includes("lead")) return userExp >= 4;
    return true;
};

export function scoreJobForProfile(job: any, profile: any): MatchResult {
    const userSkills: string[] = Array.isArray(profile?.skills)
        ? profile.skills.map(normalize).filter(Boolean)
        : [];
    const jobSkills: string[] = Array.isArray(job?.skillsRequired)
        ? job.skillsRequired
        : [];

    const matchedSkills = jobSkills.filter((js) => {
        const nj = normalize(js);
        return userSkills.some((us) => us === nj || us.includes(nj) || nj.includes(us));
    });

    let score = 42;
    const reasons: string[] = [];

    if (jobSkills.length > 0) {
        const ratio = matchedSkills.length / jobSkills.length;
        score += Math.round(ratio * 38);
        if (matchedSkills.length > 0) {
            reasons.push(`Matches ${matchedSkills.slice(0, 3).join(", ")}`);
        }
    } else {
        score += 18;
    }

    const userTitle = normalize(profile?.jobTitle);
    const jobTitle = normalize(job?.jobTitle);
    if (userTitle && jobTitle) {
        const userWords = userTitle.split(/\s+/).filter((w) => w.length > 2);
        const titleHit = userWords.some((w) => jobTitle.includes(w));
        if (titleHit) {
            score += 10;
            reasons.push("Role aligns with your title");
        }
    }

    const userLoc = normalize(profile?.location);
    const jobLoc = normalize(job?.location);
    if (jobLoc.includes("remote") || (userLoc && jobLoc && (userLoc.includes(jobLoc) || jobLoc.includes(userLoc)))) {
        score += 5;
        reasons.push(jobLoc.includes("remote") ? "Remote friendly" : "Location match");
    }

    const userExp = Number(profile?.totalExp ?? 0);
    if (expFits(job?.experience || "", userExp)) {
        score += 5;
        reasons.push(`Experience fit (${job?.experience || "Any"})`);
    }

    return {
        score: Math.min(99, Math.max(35, score)),
        matchedSkills,
        reasons: reasons.length > 0 ? reasons : ["Active role matching your profile"],
    };
}

export function scoreCandidateForJob(candidate: any, job: any): MatchResult {
    const reqSkills: string[] = Array.isArray(job?.skillsRequired)
        ? job.skillsRequired
        : [];
    const candSkills: string[] = Array.isArray(candidate?.skills)
        ? candidate.skills.map(normalize).filter(Boolean)
        : [];

    const matchedSkills = reqSkills.filter((rs) => {
        const nr = normalize(rs);
        return candSkills.some((cs) => cs === nr || cs.includes(nr) || nr.includes(cs));
    });

    let score = 38;
    const reasons: string[] = [];

    if (reqSkills.length > 0) {
        const ratio = matchedSkills.length / reqSkills.length;
        score += Math.round(ratio * 42);
        if (matchedSkills.length > 0) {
            reasons.push(`Skills: ${matchedSkills.slice(0, 3).join(", ")}`);
        }
    } else {
        score += 15;
    }

    const jobTitle = normalize(job?.jobTitle);
    const candTitle = normalize(candidate?.jobTitle);
    if (jobTitle && candTitle) {
        const jobWords = jobTitle.split(/\s+/).filter((w) => w.length > 2);
        if (jobWords.some((w) => candTitle.includes(w))) {
            score += 10;
            reasons.push(`Title match (${candidate.jobTitle})`);
        }
    }

    const candExp = Number(candidate?.totalExp ?? 0);
    if (expFits(job?.experience || "", candExp)) {
        score += 6;
        reasons.push(`${candExp} yrs exp`);
    }

    const jobLoc = normalize(job?.location);
    const candLoc = normalize(candidate?.location);
    if (jobLoc.includes("remote") || (candLoc && jobLoc && (candLoc.includes(jobLoc) || jobLoc.includes(candLoc)))) {
        score += 4;
        reasons.push(jobLoc.includes("remote") ? "Open to remote" : "Same location");
    }

    return {
        score: Math.min(99, Math.max(30, score)),
        matchedSkills,
        reasons: reasons.length > 0 ? reasons : ["Candidate profile available"],
    };
}

export function generateCoverLetter(job: any, profile: any, match: MatchResult): string {
    const name = profile?.name || "Candidate";
    const skillsText =
        match.matchedSkills.length > 0
            ? match.matchedSkills.slice(0, 4).join(", ")
            : (profile?.skills || []).slice(0, 4).join(", ") || "full-stack development";
    const expYears = profile?.totalExp ?? 0;
    const role = profile?.jobTitle || "software professional";

    return `Dear ${job?.company || "Hiring"} Team,

I am excited to apply for the ${job?.jobTitle || "open"} position (${match.score}% profile match). As a ${role} with ${expYears} ${expYears === 1 ? "year" : "years"} of experience, I bring hands-on expertise in ${skillsText} and a strong focus on shipping reliable, user-friendly products.

I would welcome the opportunity to discuss how my background can contribute to ${job?.company || "your team"}.

Best regards,
${name}`;
}

export type CopilotCommand = "yes" | "no" | "stop" | "start" | "unknown";

export function parseVoiceCommand(raw: string): CopilotCommand {
    const t = normalize(raw).replace(/[.,!?]/g, "");
    if (!t) return "unknown";
    if (/\b(stop|pause|cancel|quit|exit|abort|end|nevermind|never mind)\b/.test(t)) return "stop";
    if (/\b(yes|yeah|yep|yup|sure|ok|okay|apply|select|shortlist|approve|confirm|go ahead|do it|send|yep)\b/.test(t)) return "yes";
    if (/\b(no|nope|nah|skip|next|pass|reject|decline|don't|dont)\b/.test(t)) return "no";
    if (/\b(start|begin|find|auto apply|scan|search|run)\b/.test(t)) return "start";
    return "unknown";
}
