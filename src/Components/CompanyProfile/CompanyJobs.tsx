import { Loader } from "@mantine/core";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import JobCard from "../FindJobs/JobCard";
import { getAllJobs } from "../../Services/JobService";

const CompanyJobs = ({ companyName: propName }: { companyName?: string }) => {
    const { name } = useParams();
    const companyName = propName || (name ? decodeURIComponent(name) : "Google");
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getAllJobs()
            .then((res) => {
                const list = Array.isArray(res) ? res : [];
                setJobs(
                    list.filter(
                        (job: any) =>
                            job.jobStatus === "ACTIVE" &&
                            job.company?.toLowerCase() === companyName.toLowerCase()
                    )
                );
            })
            .catch(() => setJobs([]))
            .finally(() => setLoading(false));
    }, [companyName]);

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <Loader color="brightSun" />
            </div>
        );
    }

    if (jobs.length === 0) {
        return (
            <div className="mt-4 rounded-2xl bg-mine-shaft-800/40 border border-mine-shaft-700/50 p-10 text-center text-mine-shaft-300">
                No active openings at {companyName} right now. Check back soon!
            </div>
        );
    }

    return (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {jobs.map((job) => (
                <JobCard key={job.id} {...job} />
            ))}
        </div>
    );
};

export default CompanyJobs;
