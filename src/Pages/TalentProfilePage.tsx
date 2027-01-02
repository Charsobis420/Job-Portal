import { Button, Divider } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import { profile } from "../Data/TalentData";
import RecommendTalent from "../Components/TalentProfile/RecommendTalent";
import { useEffect, useState } from "react";
import { getAllProfiles } from "../Services/ProfileService";
import Profile from "../Components/TalentProfile/Profile";

const TalentProfilePage = () => {
    const navigate=useNavigate();
    const [talents, setTalents] = useState<any[]>([]);
    useEffect(() => {
        getAllProfiles().then((res) => {
            setTalents(res);
        }).catch((err) => {
            console.log(err);
        })
    }, [])
    return (
        <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-6 py-6 max-w-7xl mx-auto">
            <Button onClick={() => navigate(-1)} leftSection={<IconArrowLeft size={18} />} mb="md" color="brightSun" variant="light" radius="xl">Back</Button>
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                <Profile />
                <RecommendTalent talents={talents} />
            </div>
        </div>
    )
}
export default TalentProfilePage;