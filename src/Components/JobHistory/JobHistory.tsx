import { Tabs } from "@mantine/core";
import Card from "./Card";
import { useCallback, useEffect, useState } from "react";
import { getAllJobs } from "../../Services/JobService";
import { useSelector } from "react-redux";

const JobHistory = () => {
    const profile = useSelector((state: any) => state.profile);
    const user = useSelector((state: any) => state.user);
    const [activeTab, setActiveTab] = useState<string>('APPLIED');
    const [jobList, setJobList] = useState<any[]>([]);

    const filterByStatus = useCallback((jobs: any[], status: string) => {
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
    }, [profile?.savedJobs, user?.id]);

    useEffect(() => {
        getAllJobs()
            .then((res) => setJobList(Array.isArray(res) ? res : []))
            .catch(() => setJobList([]));
    }, [user?.id]);

    const showList = filterByStatus(jobList, activeTab);

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <h1 className="text-2xl font-bold text-mine-shaft-100 mb-6">Job History</h1>
            <Tabs variant="pills" radius="xl" value={activeTab} onChange={(v) => setActiveTab(v || "APPLIED")}>
                <Tabs.List className="mb-6 flex-wrap gap-2">
                    <Tabs.Tab value="APPLIED">Applied</Tabs.Tab>
                    <Tabs.Tab value="SAVED">Saved</Tabs.Tab>
                    <Tabs.Tab value="OFFERED">Offered</Tabs.Tab>
                    <Tabs.Tab value="INTERVIEWING">In Progress</Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value={activeTab}>
                    {showList.length > 0 ? (
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                            {showList.map((job: any, index: any) => (
                                <Card key={job.id ?? index} {...job} {...{ [activeTab.toLowerCase()]: true }} />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-12 text-center text-mine-shaft-300">
                            No jobs in this category yet.
                        </div>
                    )}
                </Tabs.Panel>
            </Tabs>
        </div>
    );
};

export default JobHistory;
