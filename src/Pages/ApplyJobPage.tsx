import { Button, Loader } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import ApplyJobComp from "../Components/ApplyJob/ApplyJobComp";
import { useEffect, useState } from "react";
import { getJob } from "../Services/JobService";

const ApplyJobPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true);
        getJob(id)
            .then((res) => setJob(res))
            .catch(() => setJob(null))
            .finally(() => setLoading(false));
    }, [id]);

    return (
        <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-6 py-6">
            <div className="max-w-3xl mx-auto">
                <Button mb="md" leftSection={<IconArrowLeft size={18} />} color="brightSun" onClick={() => navigate(-1)} variant="light" radius="xl">
                    Back
                </Button>
                {loading ? (
                    <div className="py-16 flex flex-col items-center gap-3 text-mine-shaft-300">
                        <Loader color="brightSun" size="lg" />
                        <span className="text-sm">Loading job details...</span>
                    </div>
                ) : (
                    <ApplyJobComp {...job} />
                )}
            </div>
        </div>
    );
};

export default ApplyJobPage;
