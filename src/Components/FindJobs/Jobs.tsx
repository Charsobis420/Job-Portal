import { Badge, Button, Loader } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import JobCard from "./JobCard";
import Sort from "./Sort";
import { getAllJobs } from "../../Services/JobService";
import { useDispatch, useSelector } from "react-redux";
import { resetFilter } from "../../Slices/FilterSlice";
import { resetSort } from "../../Slices/SortSlice";

const Jobs = () => {
    const dispatch = useDispatch();
    const [jobList, setJobList] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const filter = useSelector((state: any) => state.filter);
    const sort = useSelector((state: any) => state.sort);
    const [filteredJobs, setFilteredJobs] = useState<any[]>([]);

    const hasActiveFilters = Object.keys(filter || {}).some((k) => {
        const v = filter[k];
        if (k === "salary" && Array.isArray(v)) return v[0] > 0 || v[1] < 300;
        return Array.isArray(v) ? v.length > 0 : Boolean(v);
    });

    useEffect(() => {
        dispatch(resetSort());
        setLoading(true);
        getAllJobs()
            .then((res) => {
                const jobs = Array.isArray(res) ? res : [];
                setJobList(jobs.filter((job: any) => job.jobStatus === "ACTIVE"));
            })
            .catch(() => setJobList([]))
            .finally(() => setLoading(false));
    }, [dispatch]);

    useEffect(() => {
        if (sort === "Most Recent") {
            setJobList((prev) => [...prev].sort((a: any, b: any) => new Date(b.postTime).getTime() - new Date(a.postTime).getTime()));
        } else if (sort === "Salary (Low to High)") {
            setJobList((prev) => [...prev].sort((a: any, b: any) => (a.packageOffered || 0) - (b.packageOffered || 0)));
        } else if (sort === "Salary (High to Low)") {
            setJobList((prev) => [...prev].sort((a: any, b: any) => (b.packageOffered || 0) - (a.packageOffered || 0)));
        }
    }, [sort]);

    useEffect(() => {
        let filteredjob = jobList;
        if (filter["Job Title"] && filter["Job Title"].length > 0) {
            filteredjob = filteredjob.filter((job: any) => filter["Job Title"]?.some((title: any) => job.jobTitle?.toLowerCase().includes(title.toLowerCase())));
        }
        if (filter.Location && filter.Location.length > 0) {
            filteredjob = filteredjob.filter((job: any) => filter.Location?.some((location: any) => job.location?.toLowerCase().includes(location.toLowerCase())));
        }
        if (filter.Experience && filter.Experience.length > 0) {
            filteredjob = filteredjob.filter((job: any) => filter.Experience?.some((experience: any) => job.experience?.toLowerCase().includes(experience.toLowerCase())));
        }
        if (filter["Job Type"] && filter["Job Type"].length > 0) {
            filteredjob = filteredjob.filter((job: any) => filter["Job Type"]?.some((jobtype: any) => job.jobType?.toLowerCase().includes(jobtype.toLowerCase())));
        }
        if (filter.salary && filter.salary.length > 0) {
            filteredjob = filteredjob.filter((job: any) => job.packageOffered >= filter.salary[0] && job.packageOffered <= filter.salary[1]);
        }
        setFilteredJobs(filteredjob);
    }, [filter, jobList]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl xs-mx:text-xl font-bold text-mine-shaft-100">Recommended Jobs</h1>
                    <Badge variant="light" color="brightSun" size="lg" radius="xl">
                        {filteredJobs.length} {filteredJobs.length === 1 ? "job" : "jobs"}
                    </Badge>
                </div>
                <div className="flex items-center gap-3">
                    {hasActiveFilters && (
                        <Button
                            size="xs"
                            variant="subtle"
                            color="red"
                            leftSection={<IconX size={14} />}
                            onClick={() => dispatch(resetFilter())}
                        >
                            Clear Filters
                        </Button>
                    )}
                    <Sort sort="job" />
                </div>
            </div>

            {loading ? (
                <div className="mt-16 flex flex-col items-center gap-3 text-mine-shaft-300">
                    <Loader color="brightSun" size="lg" />
                    <span className="text-sm">Loading active jobs...</span>
                </div>
            ) : filteredJobs.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
                    {filteredJobs.map((job: any, index: any) => (
                        <JobCard key={job.id ?? index} {...job} />
                    ))}
                </div>
            ) : (
                <div className="mt-12 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-12 text-center">
                    <div className="text-lg font-semibold text-mine-shaft-100">No jobs found matching your filters</div>
                    <p className="text-sm text-mine-shaft-300 mt-1">Try widening your search criteria or clearing active filters.</p>
                    {hasActiveFilters && (
                        <Button mt="md" variant="light" color="brightSun" onClick={() => dispatch(resetFilter())}>
                            Reset Filters
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Jobs;
