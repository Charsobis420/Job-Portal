import { Avatar, Button, Divider, Modal, Textarea, TextInput } from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconBriefcase, IconMapPin } from "@tabler/icons-react";
import ExpCard from "./ExpCard";
import CertiCard from "./CertiCard";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProfile } from "../../Services/ProfileService";
import { errorNotification, successNotification } from "../../Services/NotificationService";

const Profile = (props: any) => {
    const { id } = useParams();
    const [profile, setProfile] = useState<any>({});
    const [msgOpen, { open: openMsg, close: closeMsg }] = useDisclosure(false);
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const matches = useMediaQuery('(max-width: 475px)');

    useEffect(() => {
        window.scrollTo(0, 0);
        getProfile(id).then((res) => {
            setProfile(res);
        }).catch(() => {
            setProfile({});
        });
    }, [id]);

    const handleSendMessage = () => {
        if (!subject.trim() || !body.trim()) {
            errorNotification("Missing Fields", "Please enter both a subject and message.");
            return;
        }
        successNotification(
            "Message Ready",
            `Your message to ${profile?.name || "this candidate"} has been queued (demo mode).`
        );
        setSubject("");
        setBody("");
        closeMsg();
    };

    return <div className="w-full lg:flex-1 min-w-0">
        <div className="">
            <div className="relative">
                <img className="rounded-t-2xl xl-mx:h-40 w-full h-48 object-cover xs-mx:h-32" src="/assets/profile/banner.jpg" alt="Profile banner" />
                <div className="absolute flex items-center justify-center !rounded-full -bottom-1/3 md-mx:-bottom-10 sm-mx:-bottom-16 left-6">
                    <Avatar className="!w-48 !h-48 md-mx:!w-40 md-mx:!h-40 rounded-full border-mine-shaft-950 border-8 sm-mx:!w-36 sm-mx:!h-36 xs-mx:!w-32 xs-mx:!h-32" src={profile?.picture ? `data:image/png;base64,${profile?.picture}` : "/avatar.png"} alt={profile?.name || "Candidate"} />
                </div>
            </div>
            <div className="px-3 mt-16">
                <div className="text-3xl xs-mx:text-2xl font-bold flex flex-wrap justify-between items-center gap-3">
                    <h1 className="text-3xl xs-mx:text-2xl font-bold m-0 text-mine-shaft-100">{profile?.name}</h1>
                    <Button size={matches ? "sm" : "md"} color="brightSun" variant="filled" radius="xl" onClick={openMsg} className="shrink-0 whitespace-nowrap force-white-text">
                        Message
                    </Button>
                </div>
                {(profile?.jobTitle || profile?.company) && (
                    <div className="text-xl xs-mx:text-base flex gap-1 items-center"><IconBriefcase className="h-5 w-5" stroke={1.5} /> {[profile?.jobTitle, profile?.company].filter(Boolean).join(" • ")}</div>
                )}
                {profile?.location && (
                    <div className="text-lg xs-mx:text-base flex gap-1 items-center text-mine-shaft-300">
                        <IconMapPin className="h-5 w-5" stroke={1.5} /> {profile.location}
                    </div>
                )}
                <div className="text-lg xs-mx:text-base flex gap-1 items-center text-mine-shaft-300">
                    <IconBriefcase className="h-5 w-5" stroke={1.5} /> Experience: {profile?.totalExp ?? 0} Years
                </div>
            </div>
            <Divider my="xl" />
            <div className="px-3">
                <div className="text-2xl font-semibold mb-3">About</div>
                <div className="text-sm text-mine-shaft-300 text-justify">{profile?.about || "No bio provided yet."}</div>
            </div>
            <Divider my="xl" />
            <div className="px-3">
                <div className="text-2xl font-semibold mb-3">Skills</div>
                <div className="flex flex-wrap gap-2">
                    {profile?.skills?.map((skill: any, index: any) => (
                        <div key={index} className="bg-gold-300 text-sm font-medium bg-opacity-15 rounded-3xl text-gold-400 px-3 py-1">{skill}</div>
                    ))}
                </div>
            </div>
            <Divider my="xl" />
            <div className="px-3">
                <div className="text-2xl font-semibold mb-5">Experience</div>
                <div className="flex flex-col gap-8">
                    {profile?.experiences?.map((exp: any, index: any) => <ExpCard key={index} {...exp} />)}
                </div>
            </div>
            <Divider my="xl" />
            <div className="px-3">
                <div className="text-2xl font-semibold mb-5">Certifications</div>
                <div className="flex flex-col gap-8">
                    {profile?.certifications?.map((certi: any, index: any) => <CertiCard key={index} {...certi} />)}
                </div>
            </div>
        </div>

        <Modal opened={msgOpen} onClose={closeMsg} title={`Message ${profile?.name || "Candidate"}`} centered radius="lg">
            <div className="flex flex-col gap-4">
                <TextInput
                    label="Subject"
                    placeholder="Interview opportunity at..."
                    value={subject}
                    onChange={(e) => setSubject(e.currentTarget.value)}
                    withAsterisk
                />
                <Textarea
                    label="Message"
                    placeholder="Write a brief note..."
                    minRows={4}
                    autosize
                    value={body}
                    onChange={(e) => setBody(e.currentTarget.value)}
                    withAsterisk
                />
                <div className="flex justify-end gap-2">
                    <Button variant="subtle" color="gray" radius="xl" onClick={closeMsg}>Cancel</Button>
                    <Button color="brightSun" radius="xl" onClick={handleSendMessage} className="force-white-text">Send Message</Button>
                </div>
            </div>
        </Modal>
    </div>;
};

export default Profile;
