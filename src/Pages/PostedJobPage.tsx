import { useNavigate, useParams } from "react-router-dom";
import PostedJob from "../Components/PostedJob/PostedJob";
import PostedJobDesc from "../Components/PostedJob/PostedJobDesc";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getJobPostedBy } from "../Services/JobService";
import { Button, Divider, Drawer } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";

const PostedJobPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const user = useSelector((state: any) => state.user);
    const [jobList, setJobList] = useState<any[]>([]);
    const [job, setJob] = useState<any>({});
    const [opened, { open, close }] = useDisclosure(false);
    const matches = useMediaQuery('(max-width: 767px)');
    useEffect(() => {
        window.scrollTo(0, 0);
        getJobPostedBy(user.id).then((res) => {
            setJobList(res);
            if (res && res.length > 0 && Number(id) == 0) {
                navigate(`/posted-job/${res[0].id}`);
            }
            setJob(res.find((item: any) => item.id == id));
        }).catch((err) => {
            console.log(err);
        })
    }, [id]);
    return (
        <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-6 max-w-7xl mx-auto">
            <Divider />
            {matches && <Button my="sm" size="sm" color="brightSun" radius="xl" onClick={open} className="force-white-text">All Jobs</Button>}
            <Drawer
                opened={opened}
                size={310}
                zIndex={1000}
                overlayProps={{ backgroundOpacity: 0.65, blur: 6 }}
                styles={{
                    content: { backgroundColor: "rgb(var(--ms-950))" },
                    header: { backgroundColor: "rgb(var(--ms-950))", borderBottom: "1px solid var(--surface-border)" },
                }}
                onClose={close}
                title="All Jobs"
            >
                <PostedJob job={job} jobList={jobList} />
            </Drawer>
            <div className="flex gap-6 items-start py-6">
                {!matches && <PostedJob job={job} jobList={jobList} />}
                <PostedJobDesc {...job} />
            </div>
        </div>
    )
}
export default PostedJobPage;