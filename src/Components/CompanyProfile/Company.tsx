import { Avatar, Divider, Tabs } from "@mantine/core";
import { IconMapPin } from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import AboutComp from "./AboutComp";
import CompanyJobs from "./CompanyJobs";
import CompanyEmployees from "./CompanyEmployees";

const KNOWN_ICONS = ["Adobe", "Amazon", "Apple", "Facebook", "Google", "Meta", "Microsoft", "Netflix", "Spotify"];

const Company = () => {
    const { name } = useParams();
    const companyName = name ? decodeURIComponent(name) : "Google";
    const iconFile = KNOWN_ICONS.includes(companyName) ? `/Icons/${companyName}.png` : "/Icons/Google.png";

    return (
        <div className="w-3/4 lg-mx:w-full">
            <div className="rounded-2xl overflow-hidden bg-mine-shaft-900 border border-mine-shaft-700/60 shadow-card-soft">
                <div className="relative">
                    <img className="w-full h-48 object-cover" src="/assets/profile/banner.jpg" alt={`${companyName} banner`} />
                    <img
                        className="w-28 h-28 rounded-2xl bg-mine-shaft-900 p-3 -bottom-14 absolute left-6 border-mine-shaft-900 border-4 shadow-lg object-contain"
                        src={iconFile}
                        alt={companyName}
                    />
                </div>
                <div className="px-6 pt-16 pb-6">
                    <div className="text-3xl font-bold flex flex-wrap gap-4 justify-between items-center text-mine-shaft-100">
                        <span>{companyName}</span>
                        <Avatar.Group>
                            <Avatar src="/avatar.png" />
                            <Avatar src="/avatar1.png" />
                            <Avatar src="/avatar2.png" />
                            <Avatar>+10k</Avatar>
                        </Avatar.Group>
                    </div>
                    <div className="text-base flex gap-1.5 items-center text-mine-shaft-300 mt-1">
                        <IconMapPin className="h-5 w-5 text-gold-400" stroke={1.6} /> Global Locations
                    </div>
                    <Divider my="xl" />
                    <Tabs variant="outline" radius="lg" defaultValue="about">
                        <Tabs.List className="[&_button]:!text-base font-semibold mb-5">
                            <Tabs.Tab value="about">About</Tabs.Tab>
                            <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
                            <Tabs.Tab value="employees">Employees</Tabs.Tab>
                        </Tabs.List>

                        <Tabs.Panel value="about"><AboutComp /></Tabs.Panel>
                        <Tabs.Panel value="jobs"><CompanyJobs /></Tabs.Panel>
                        <Tabs.Panel value="employees"><CompanyEmployees /></Tabs.Panel>
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default Company;
