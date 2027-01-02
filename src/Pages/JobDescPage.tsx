import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link, useParams } from "react-router-dom";
import JobDesc from "../Components/JobDesc/JobDesc";
import RecommendedJobs from "../Components/JobDesc/RecommendedJob";
import { useEffect, useState } from "react";
import { getJob } from "../Services/JobService";

const JobDescPage = () => {
    const {id} = useParams();
    const [job, setJob] = useState<any>(null);
    useEffect(() => {
        window.scrollTo(0, 0);
        getJob(id).then((res) => {
            setJob(res);
        }).catch((err) => {
            console.log(err);
        })
    }, [id])
    return (
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['poppins'] px-6 py-6 max-w-7xl mx-auto">
            <Link className="mb-5 inline-block" to={"/find-jobs"}>
                <Button leftSection={<IconArrowLeft size={18} />} color="brightSun" variant="light" radius="xl">Back</Button>
            </Link>
            <div className="flex flex-col lg:flex-row gap-8 items-start">
                <JobDesc {...job} />
                <RecommendedJobs />
            </div>
        </div>
    )
}
export default JobDescPage;