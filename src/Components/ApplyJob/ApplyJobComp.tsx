import { Divider } from "@mantine/core";
import ApplicationForm from "./ApplicationForm";
import { timeAgo } from "../../Services/Utilities";

const ApplyJobComp = (props: any) => {
    const applicantCount = props.applicantCount ?? (props.applicants ? props.applicants.length : 0);

    return (
        <div className="w-full">
            <div className="flex gap-3 items-center">
                <div className="p-3 brand-logo-tile rounded-xl flex shrink-0">
                    <img className="h-14 w-14 xs-mx:h-10 xs-mx:w-10 object-contain" src={`/Icons/${props.company}.png`} alt={props.company || "Company"} />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                    <h1 className="font-bold text-2xl xs-mx:text-xl m-0 text-mine-shaft-100">{props.jobTitle}</h1>
                    <div className="text-sm text-mine-shaft-300 flex flex-wrap gap-1.5 items-center">
                        <span>{props.company}</span>
                        <span>&bull;</span>
                        <span>{timeAgo(props.postTime || "")}</span>
                        <span>&bull;</span>
                        <span>{applicantCount} {applicantCount === 1 ? "Applicant" : "Applicants"}</span>
                    </div>
                </div>
            </div>
            <Divider size="xs" my="xl" />
            <ApplicationForm />
        </div>
    );
};

export default ApplyJobComp;
