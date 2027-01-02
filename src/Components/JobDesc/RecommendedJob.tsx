import { useParams } from "react-router-dom";
import JobCard from "../FindJobs/JobCard";
import { useEffect, useState } from "react";
import { getAllJobs } from "../../Services/JobService";

const RecommendedJobs = () => {
    const { id } = useParams();
    const [jobList, setJobList] = useState<any[]>([]);

    useEffect(() => {
        getAllJobs()
            .then((res) => {
                const list = Array.isArray(res) ? res : [];
                setJobList(list.filter((j: any) => j.jobStatus === "ACTIVE"));
            })
            .catch(() => setJobList([]));
    }, []);

    const items = jobList.filter((job: any) => String(job.id) !== String(id)).slice(0, 4);

    return (
        <div className="w-full lg:w-[360px] shrink-0">
            <div className="text-xl font-semibold mb-4 text-mine-shaft-100">Recommended Jobs</div>
            <div className="flex flex-col gap-4">
                {items.map((job: any, index: number) => (
                    <JobCard key={job.id ?? index} {...job} />
                ))}
            </div>
        </div>
    );
};

export default RecommendedJobs;
