import { Button, Divider, Text } from "@mantine/core";
import { IconBookmark, IconBookmarkFilled, IconCalendarMonth, IconClockHour3 } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { formatInterviewTime, timeAgo } from "../../Services/Utilities";
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "../../Slices/ProfileSlice";

const Card = (props: any) => {
    const dispatch = useDispatch();
    const profile = useSelector((state: any) => state.profile);
    const savedJobs = Array.isArray(profile?.savedJobs) ? profile.savedJobs : [];
    const applicantCount = props.applicantCount ?? (props.applicants ? props.applicants.length : 0);

    const handleSaveJob = () => {
        if (!profile?.id) return;
        const nextSaved = savedJobs.includes(props.id)
            ? savedJobs.filter((id: any) => id !== props.id)
            : [...savedJobs, props.id];
        dispatch(changeProfile({ ...profile, savedJobs: nextSaved }));
    };

    return (
        <div className="job-card-modern h-full p-5 flex flex-col gap-3.5 rounded-2xl shadow-card-soft">
            <div className="flex justify-between items-start gap-2">
                <div className="flex gap-3 items-center min-w-0">
                    <div className="p-2.5 bg-mine-shaft-800 rounded-xl shrink-0 w-11 h-11 flex items-center justify-center">
                        <img className="h-6 w-6 object-contain" src={`/Icons/${props.company}.png`} alt={props.company} />
                    </div>
                    <div className="min-w-0">
                        <div className="font-semibold text-mine-shaft-100 leading-snug line-clamp-1">{props.jobTitle}</div>
                        <div className="text-xs text-mine-shaft-300 mt-0.5 truncate">
                            {props.company} &bull; {applicantCount} {applicantCount === 1 ? "Applicant" : "Applicants"}
                        </div>
                    </div>
                </div>
                {savedJobs.includes(props.id) ? (
                    <IconBookmarkFilled onClick={handleSaveJob} className="text-gold-400 cursor-pointer shrink-0" size={20} stroke={1.6} />
                ) : (
                    <IconBookmark onClick={handleSaveJob} className="hover:text-gold-400 text-mine-shaft-400 cursor-pointer shrink-0 transition" size={20} stroke={1.6} />
                )}
            </div>

            <div className="flex gap-1.5 flex-wrap text-[11px] font-medium">
                {props.experience && <span className="py-1 px-2.5 bg-gold-400/10 text-gold-400 rounded-full">{props.experience}</span>}
                {props.jobType && <span className="py-1 px-2.5 bg-mine-shaft-800 text-mine-shaft-200 rounded-full">{props.jobType}</span>}
                {props.location && <span className="py-1 px-2.5 bg-mine-shaft-800 text-mine-shaft-200 rounded-full">{props.location}</span>}
            </div>

            <Text className="!text-xs leading-relaxed !text-mine-shaft-300 flex-1" lineClamp={3}>
                {props.about}
            </Text>

            <div className="mt-auto flex flex-col gap-3">
                <Divider size="xs" color="mineShaft.7" opacity={0.45} />
                <div className="flex justify-between items-center">
                    <div className="font-bold text-sm text-mine-shaft-100">
                        &#8377;{props.packageOffered} LPA
                    </div>
                    <div className="flex gap-1 text-[11px] text-mine-shaft-400 items-center">
                        <IconClockHour3 className="h-3.5 w-3.5" stroke={1.6} />{" "}
                        {props.applied || props.interviewing ? "Applied" : props.offered ? "Offered" : "Posted"} {timeAgo(props.postTime)}
                    </div>
                </div>
                {props.interviewing && (
                    <div className="flex gap-1.5 text-xs font-medium text-mine-shaft-200 items-center bg-gold-400/10 px-3 py-2 rounded-xl">
                        <IconCalendarMonth className="text-gold-400 w-4 h-4 shrink-0" stroke={1.6} />{" "}
                        {formatInterviewTime(props.interviewTime)}
                    </div>
                )}
                <Link to={`/jobs/${props.id}`}>
                    <Button fullWidth color="brightSun" variant="light" radius="xl" size="sm">
                        View Job
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Card;
