import { Tabs } from "@mantine/core";
import PostedJobCard from "./PostedJobCard";
import { useEffect, useState } from "react";

const PostedJob = (props: any) => {
    const [activeTab, setActiveTab] = useState<string | null>("ACTIVE");
    useEffect(() => {
        setActiveTab(props.job?.jobStatus || "ACTIVE");
    }, [props.job]);

    const countBy = (status: string) =>
        props.jobList?.filter((job: any) => job?.jobStatus === status).length ?? 0;

    return (
        <div className="w-full md:w-[290px] shrink-0 mt-2">
            <div className="text-2xl font-bold mb-4 text-mine-shaft-100">Jobs</div>
            <Tabs variant="pills" radius="xl" value={activeTab} onChange={setActiveTab}>
                <Tabs.List className="flex-nowrap gap-1.5 [&_button]:!px-2.5 [&_button]:!py-1.5 [&_button]:!text-xs [&_button]:!whitespace-nowrap [&_button[aria-selected='false']]:bg-mine-shaft-900 font-medium">
                    <Tabs.Tab value="ACTIVE">Active [{countBy("ACTIVE")}]</Tabs.Tab>
                    <Tabs.Tab value="DRAFT">Drafts [{countBy("DRAFT")}]</Tabs.Tab>
                    <Tabs.Tab value="CLOSED">Closed [{countBy("CLOSED")}]</Tabs.Tab>
                </Tabs.List>
            </Tabs>
            <div className="flex flex-col gap-3 mt-5">
                {props.jobList
                    ?.filter((job: any) => job?.jobStatus === activeTab)
                    .map((item: any, index: any) => (
                        <PostedJobCard key={item.id ?? index} {...item} />
                    ))}
            </div>
        </div>
    );
};

export default PostedJob;
