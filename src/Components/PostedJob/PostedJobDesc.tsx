import { Badge, Tabs } from "@mantine/core";
import JobDesc from "../JobDesc/JobDesc";
import TalentCard from "../FindTalent/TalentCard";
import { useEffect, useState } from "react";

const PostedJobDesc = (props: any) => {
    const [tab, setTab] = useState("overview");
    const [arr, setArr] = useState<any[]>([]);

    const handleTabChange = (value: string | null) => {
        const next = value || "overview";
        setTab(next);
        if (next === "applicants") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus === "APPLIED") || []);
        } else if (next === "invited") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus === "INTERVIEWING") || []);
        } else if (next === "offered") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus === "OFFERED") || []);
        } else if (next === "rejected") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus === "REJECTED") || []);
        }
    };

    useEffect(() => {
        handleTabChange("overview");
    }, [props]);

    const renderGrid = (emptyText: string, extraProps: any) =>
        arr.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
                {arr.map((talent: any, index: number) => (
                    <TalentCard key={talent.applicantId ?? index} {...talent} {...extraProps} />
                ))}
            </div>
        ) : (
            <div className="mt-8 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-10 text-center text-mine-shaft-300">
                {emptyText}
            </div>
        );

    return (
        <div className="flex-1 min-w-0 px-2 md:px-6">
            {props.jobTitle ? (
                <>
                    <div className="text-2xl sm-mx:text-xl font-bold flex flex-wrap items-center gap-2 text-mine-shaft-100">
                        <span>{props.jobTitle}</span>
                        <Badge variant="light" color="brightSun" size="md" radius="xl">{props.jobStatus}</Badge>
                    </div>
                    <div className="font-medium text-sm text-mine-shaft-300 mb-6 mt-1">{props.location}</div>
                    <Tabs variant="pills" radius="xl" value={tab} onChange={handleTabChange}>
                        <Tabs.List className="mb-6 flex-wrap gap-2">
                            <Tabs.Tab value="overview">Overview</Tabs.Tab>
                            <Tabs.Tab value="applicants">Applicants</Tabs.Tab>
                            <Tabs.Tab value="invited">Invited</Tabs.Tab>
                            <Tabs.Tab value="offered">Offered</Tabs.Tab>
                            <Tabs.Tab value="rejected">Rejected</Tabs.Tab>
                        </Tabs.List>

                        <Tabs.Panel value="overview" className="[&>div]:w-full">
                            <JobDesc {...props} edit closed={props.jobStatus === "CLOSED"} />
                        </Tabs.Panel>
                        <Tabs.Panel value="applicants">
                            {renderGrid("No applicants awaiting review.", { posted: true })}
                        </Tabs.Panel>
                        <Tabs.Panel value="invited">
                            {renderGrid("No invited candidates yet.", { invited: true })}
                        </Tabs.Panel>
                        <Tabs.Panel value="offered">
                            {renderGrid("No offered candidates yet.", { offered: true })}
                        </Tabs.Panel>
                        <Tabs.Panel value="rejected">
                            {renderGrid("No rejected candidates.", { rejected: true })}
                        </Tabs.Panel>
                    </Tabs>
                </>
            ) : (
                <div className="rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 text-xl font-semibold text-mine-shaft-300 flex min-h-[60vh] justify-center items-center">
                    No Job Selected
                </div>
            )}
        </div>
    );
};

export default PostedJobDesc;
