import { Avatar, Divider, FileInput, Overlay } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import { useDispatch, useSelector } from "react-redux";
import Info from "./Info";
import { changeProfile } from "../../Slices/ProfileSlice";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Certificate from "./Certificate";
import { useHover } from "@mantine/hooks";
import { successNotification } from "../../Services/NotificationService";
import { getBase64 } from "../../Services/Utilities";

const Profile = (_props: any) => {
    const dispatch = useDispatch();
    const profile = useSelector((state: any) => state.profile);
    const { hovered, ref } = useHover();

    const handleFileChange = async (image: any) => {
        if (!image) return;
        const picture: any = await getBase64(image);
        const updatedProfile = { ...profile, picture: picture.split(',')[1] };
        dispatch(changeProfile(updatedProfile));
        successNotification("Success", "Profile Picture Updated Successfully");
    };

    return (
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6">
            <div className="rounded-2xl overflow-hidden bg-mine-shaft-900 border border-mine-shaft-700/60 shadow-card-soft">
                <div className="relative">
                    <img className="w-full h-48 sm:h-56 object-cover" src="/assets/profile/banner.jpg" alt="Profile banner" />
                    <div ref={ref} className="absolute cursor-pointer flex items-center justify-center rounded-full -bottom-16 left-6">
                        <Avatar
                            className="!w-32 !h-32 sm:!w-36 sm:!h-36 rounded-full border-mine-shaft-900 border-4 shadow-lg"
                            src={profile?.picture ? `data:image/png;base64,${profile.picture}` : "/avatar.png"}
                            alt="Profile avatar"
                        />
                        {hovered && <Overlay className="!rounded-full" color="#000" backgroundOpacity={0.6} />}
                        {hovered && <IconEdit className="absolute z-[300] !w-10 !h-10 text-white force-white-text" />}
                        {hovered && <FileInput onChange={handleFileChange} className="absolute [&_*]:!rounded-full z-[301] [&_*]:!h-full !h-full w-full" variant="transparent" accept="image/png,image/jpeg" />}
                    </div>
                </div>

                <div className="px-6 sm:px-8 pt-20 pb-8">
                    <Info />
                    <Divider my="xl" />
                    <About />
                    <Divider my="xl" />
                    <Skills />
                    <Divider my="xl" />
                    <Experience />
                    <Divider my="xl" />
                    <Certificate />
                </div>
            </div>
        </div>
    );
};

export default Profile;
