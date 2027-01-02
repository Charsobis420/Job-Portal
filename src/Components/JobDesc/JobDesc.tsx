import { ActionIcon, Button, Divider } from "@mantine/core";
import { IconBookmark, IconBookmarkFilled } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import DOMPurify from 'dompurify';
import { card } from "../../Data/JobDescData";
import { timeAgo } from "../../Services/Utilities";
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "../../Slices/ProfileSlice";
import { useEffect, useState } from "react";
import { postJob } from "../../Services/JobService";
import { errorNotification, successNotification } from "../../Services/NotificationService";

const JobDesc = (props: any) => {
    const dispatch = useDispatch();
    const [applied, setApplied] = useState(false);
    const profile = useSelector((state: any) => state.profile);
    const user = useSelector((state: any) => state.user);
    const savedJobs = Array.isArray(profile?.savedJobs) ? profile.savedJobs : [];
    const applicantCount = props.applicantCount ?? (props.applicants ? props.applicants.length : 0);

    const handleSaveJob = () => {
        if (!user || !profile?.id) return;
        const nextSaved = savedJobs.includes(props.id)
            ? savedJobs.filter((id: any) => id !== props.id)
            : [...savedJobs, props.id];
        dispatch(changeProfile({ ...profile, savedJobs: nextSaved }));
    };

    useEffect(() => {
        if (user?.id && props.applicants?.some((applicant: any) => applicant.applicantId === user.id)) {
            setApplied(true);
        } else {
            setApplied(false);
        }
    }, [props, user?.id]);

    const data = DOMPurify.sanitize(props.description || "");

    const handleClose = () => {
        postJob({ ...props, jobStatus: "CLOSED" })
            .then(() => {
                successNotification("Success", "Job Closed Successfully");
            })
            .catch((err) => {
                errorNotification("Error", err?.response?.data?.errorMessage || "Failed to close job.");
            });
    };

    return (
        <div className="w-full lg:flex-1 min-w-0">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex gap-3 items-center min-w-0">
                    <div className="p-3 brand-logo-tile rounded-xl shrink-0 flex">
                        <img className="h-14 w-14 xs-mx:h-10 xs-mx:w-10 object-contain" src={`/Icons/${props.company}.png`} alt={props.company || "Company"} />
                    </div>
                    <div className="min-w-0">
                        <h1 className="font-bold text-2xl xs-mx:text-xl m-0 text-mine-shaft-100">{props.jobTitle}</h1>
                        <div className="text-base text-mine-shaft-300 flex flex-wrap gap-1.5 items-center mt-0.5 xs-mx:text-sm">
                            <span>{props.company}</span>
                            <span>&bull;</span>
                            <span>{timeAgo(props.postTime || "")}</span>
                            <span>&bull;</span>
                            <span>{applicantCount} Applicants</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2.5 items-center shrink-0 sm-mx:w-full">
                    {(props.edit || !applied) && (
                        <Link to={props.edit ? `/post-job/${props.id}` : `/apply-job/${props.id}`}>
                            <Button color="brightSun" size="sm" variant="filled" radius="xl" className="force-white-text">
                                {props.closed ? "Reopen" : props.edit ? "Edit" : "Apply"}
                            </Button>
                        </Link>
                    )}
                    {!props.edit && applied && (
                        <Button color="green.8" size="sm" variant="light">Applied</Button>
                    )}
                    {props.edit && !props.closed ? (
                        <Button color="red.5" onClick={handleClose} size="sm" variant="outline">Close</Button>
                    ) : user ? (
                        savedJobs.includes(props.id) ? (
                            <IconBookmarkFilled onClick={handleSaveJob} className="text-gold-400 cursor-pointer" stroke={1.5} />
                        ) : (
                            <IconBookmark onClick={handleSaveJob} className="hover:text-gold-400 text-mine-shaft-300 cursor-pointer" stroke={1.5} />
                        )
                    ) : null}
                </div>
            </div>
            <Divider size="xs" my="xl" />
            <div className="flex justify-between gap-4 sm-mx:flex-wrap">
                {card.map((item: any, index: number) => (
                    <div key={index} className="flex flex-col text-sm items-center gap-1">
                        <ActionIcon color="brightSun.4" className="!h-12 !w-12 xs-mx:!h-8 xs-mx:!w-8" variant="light" radius="xl" aria-label={item.name}>
                            <item.icon className="h-4/5 w-4/5" />
                        </ActionIcon>
                        <div className="text-mine-shaft-300 xs-mx:text-sm">{item.name}</div>
                        <div className="text-base font-semibold xs-mx:text-sm">
                            {props ? props[item.id] : "NA"} {item.id === "packageOffered" && <>LPA</>}
                        </div>
                    </div>
                ))}
            </div>
            <Divider size="xs" my="xl" />
            <div>
                <div className="text-xl font-semibold mb-5">Required Skills</div>
                <div className="flex flex-wrap gap-2">
                    {props?.skillsRequired?.map((item: any, index: number) => (
                        <ActionIcon key={index} color="brightSun.4" className="!h-fit font-medium !text-sm !w-fit xs-mx:!text-xs" variant="light" p="xs" radius="xl" aria-label={item}>
                            {item}
                        </ActionIcon>
                    ))}
                </div>
            </div>
            <Divider size="xs" my="xl" />
            <div className="[&_h4]:text-xl [&_*]:text-mine-shaft-300 [&_li]:marker:text-gold-400 [&_li]:mb-1 [&_h4]:my-5 [&_h4]:font-semibold [&_h4]:text-mine-shaft-200 [&_p]:text-justify [&_p]:text-sm [&_li]:text-sm" dangerouslySetInnerHTML={{ __html: data }} />
            <Divider size="xs" my="xl" />
            <div>
                <div className="text-xl font-semibold mb-5">About Company</div>
                <div className="flex items-center justify-between mb-3 xs-mx:flex-wrap xs-mx:gap-2">
                    <div className="flex gap-2 items-center">
                        <div className="p-3 brand-logo-tile rounded-xl">
                            <img className="h-8 w-8 object-contain" src={`/Icons/${props.company}.png`} alt={props.company || "Company"} />
                        </div>
                        <div className="flex flex-col">
                            <div className="font-medium text-lg">{props.company}</div>
                            <div className="text-mine-shaft-300">{props.location}</div>
                        </div>
                    </div>
                    <Link to={`/company/${encodeURIComponent(props.company || "")}`}>
                        <Button color="brightSun.4" variant="light">Company Page</Button>
                    </Link>
                </div>
                <div className="text-mine-shaft-300 text-justify xs-mx:text-sm">{props.about}</div>
            </div>
        </div>
    );
};

export default JobDesc;
