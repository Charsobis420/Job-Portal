import { Avatar, Divider, Tabs } from "@mantine/core";
import { IconMapPin } from "@tabler/icons-react";
import { useParams } from "react-router-dom";
import AboutComp from "./AboutComp";
import CompanyJobs from "./CompanyJobs";
import CompanyEmployees from "./CompanyEmployees";
import { getCompanyDetails } from "../../Data/Company";

const KNOWN_ICONS = ["Adobe", "Amazon", "Apple", "Facebook", "Google", "Meta", "Microsoft", "Netflix", "Spotify"];

const Company = () => {
    const { name } = useParams();
    const companyName = name ? decodeURIComponent(name) : "Google";
    const matchedIcon = KNOWN_ICONS.find((icon) => icon.toLowerCase() === companyName.toLowerCase());
    const iconFile = matchedIcon ? `/Icons/${matchedIcon}.png` : "/Icons/Google.png";
    const details = getCompanyDetails(companyName);

    return (
        <div className="w-full lg:flex-1 min-w-0">
            <div className="rounded-2xl overflow-hidden bg-mine-shaft-900 border border-mine-shaft-700/60 shadow-card-soft">
                <div className="relative">
                    <img className="w-full h-48 object-cover" src="/assets/profile/banner.jpg" alt={`${companyName} banner`} />
                    <img
                        className="w-28 h-28 rounded-2xl brand-logo-tile p-3 -bottom-14 absolute left-6 shadow-lg object-contain"
                        src={iconFile}
                        alt={companyName}
                    />
                </div>
                <div className="px-6 pt-16 pb-6">
                    <div className="text-3xl font-bold flex flex-wrap gap-4 justify-between items-center text-mine-shaft-100">
                        <h1 className="text-3xl font-bold m-0 text-mine-shaft-100">{companyName}</h1>
                        <div className="flex items-center gap-2">
                            <Avatar.Group>
                                <Avatar size="sm" src="/avatar.png" alt="Employee" />
                                <Avatar size="sm" src="/avatar1.png" alt="Employee" />
                                <Avatar size="sm" src="/avatar2.png" alt="Employee" />
                            </Avatar.Group>
                            <span className="px-3 py-1 rounded-full bg-gold-400/10 text-gold-400 text-xs font-semibold whitespace-nowrap">
                                {details.Size}
                            </span>
                        </div>
                    </div>
                    <div className="text-base flex gap-1.5 items-center text-mine-shaft-300 mt-1">
                        <IconMapPin className="h-5 w-5 text-gold-400" stroke={1.6} /> {details.Headquarters}
                    </div>
                    <Divider my="xl" />
                    <Tabs variant="outline" radius="lg" defaultValue="about" keepMounted={false}>
                        <Tabs.List className="[&_button]:!text-base font-semibold mb-5">
                            <Tabs.Tab value="about">About</Tabs.Tab>
                            <Tabs.Tab value="jobs">Jobs</Tabs.Tab>
                            <Tabs.Tab value="employees">Employees</Tabs.Tab>
                        </Tabs.List>

                        <Tabs.Panel value="about"><AboutComp companyName={companyName} /></Tabs.Panel>
                        <Tabs.Panel value="jobs"><CompanyJobs companyName={companyName} /></Tabs.Panel>
                        <Tabs.Panel value="employees"><CompanyEmployees companyName={companyName} /></Tabs.Panel>
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default Company;
