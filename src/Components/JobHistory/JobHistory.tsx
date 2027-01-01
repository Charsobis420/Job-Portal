import { Tabs } from "@mantine/core";
import Card from "./Card";
import { useEffect, useState } from "react";
import { getAllJobs } from "../../Services/JobService";
import { useSelector } from "react-redux";

const JobHistory = () => {
    const profile = useSelector((state: any) => state.profile);
    const user = useSelector((state: any) => state.user);
    const [activeTab, setActiveTab] = useState<string>('APPLIED');
    const [jobList, setJobList] = useState<any[]>([]);
    const [showList, setShowList] = useState<any[]>([]);

    const filterByStatus = (jobs: any[], status: string) => {
        if (status === "SAVED") {
            const saved = Array.isArray(profile?.savedJobs) ? profile.savedJobs : [];
            return jobs.filter((job: any) => saved.includes(job.id));
        }
        return jobs
            .map((job: any) => {
                const match = job.applicants?.find(
                    (applicant: any) => applicant.applicantId === user?.id && applicant.applicationStatus === status
                );
                return match ? { ...job, interviewTime: match.interviewTime } : null;
            })
            .filter(Boolean);
    };

    useEffect(() => {
        getAllJobs()
            .then((res) => {
                const jobs = Array.isArray(res) ? res : [];
                setJobList(jobs);
                setShowList(filterByStatus(jobs, "APPLIED"));
            })
            .catch(() => setJobList([]));
    }, [user?.id]);

    const handleTabChange = (value: string | null) => {
        const nextTab = value || "APPLIED";
        setActiveTab(nextTab);
        setShowList(filterByStatus(jobList, nextTab));
    };

    return (
        <div>
            <div className="text-2xl font-semibold mb-5">Job History</div>
            <Tabs variant="outline" radius="lg" value={activeTab} onChange={handleTabChange}>
                <Tabs.List className="[&_button]:!text-xl font-semibold sm-mx:[&_button]:!text-lg xs-mx:[&_button]:!text-base xsm-mx:[&_button]:!text-sm xs-mx:[&_button]:!px-1.5 xs-mx:[&_button]:!py-2 xs-mx:font-medium mb-5 [&_button[data-active='true']]:!text-gold-400">
                    <Tabs.Tab value="APPLIED">Applied</Tabs.Tab>
                    <Tabs.Tab value="SAVED">Saved</Tabs.Tab>
                    <Tabs.Tab value="OFFERED">Offered</Tabs.Tab>
                    <Tabs.Tab value="INTERVIEWING">In Progress</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value={activeTab}>
                    <div className="mt-10 flex flex-wrap gap-5">
                        {showList.length > 0 ? (
                            showList.map((job: any, index: any) => (
                                <Card key={job.id ?? index} {...job} {...{ [activeTab.toLowerCase()]: true }} />
                            ))
                        ) : (
                            <div className="text-mine-shaft-300">No jobs in this category yet.</div>
                        )}
                    </div>
                </Tabs.Panel>
            </Tabs>
        </div>
    );
};

export default JobHistory;
