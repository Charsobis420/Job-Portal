import { Avatar, Button, TextInput } from "@mantine/core";
import { IconSearch, IconSparkles } from "@tabler/icons-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateFilter } from "../../Slices/FilterSlice";

const DreamJob = () => {
    const [jobTitle, setJobTitle] = useState("");
    const [jobType, setJobType] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSearch = () => {
        const payload: any = {};
        if (jobTitle.trim()) payload["Job Title"] = [jobTitle.trim()];
        if (jobType.trim()) payload["Job Type"] = [jobType.trim()];
        dispatch(updateFilter(payload));
        navigate("/find-jobs");
    };

    return (
        <section className="hero-gradient-bg py-12 lg:py-16 px-6 md:px-10 lg:px-16">
            <div className="max-w-7xl mx-auto flex sm-mx:flex-col-reverse items-center gap-10">
                <div className="flex flex-col w-[48%] sm-mx:w-full gap-5">
                    <div className="inline-flex w-fit items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold">
                        <IconSparkles size={15} /> Modern Hiring Platform
                    </div>
                    <h1 className="text-5xl lg:text-6xl md-mx:text-4xl sm-mx:text-3xl font-bold leading-[1.12] tracking-tight text-mine-shaft-100">
                        Find your{" "}
                        <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                            dream job
                        </span>{" "}
                        with us
                    </h1>
                    <p className="text-lg md-mx:text-base sm-mx:text-sm text-mine-shaft-300 max-w-xl leading-relaxed">
                        A good career begins with a great team. Explore curated roles across leading companies and track every application in one place.
                    </p>

                    <div className="flex flex-wrap sm:flex-nowrap gap-2.5 mt-2 p-2.5 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/70 shadow-card-soft items-center">
                        <TextInput
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.currentTarget.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            className="flex-1 min-w-[140px] [&_input::placeholder]:!text-mine-shaft-400"
                            classNames={{ label: "!text-mine-shaft-200 !font-medium !text-xs" }}
                            variant="unstyled"
                            px="sm"
                            label="Job Title"
                            placeholder="React Developer"
                        />
                        <div className="hidden sm:block h-10 w-px bg-mine-shaft-700" />
                        <TextInput
                            value={jobType}
                            onChange={(e) => setJobType(e.currentTarget.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                            className="flex-1 min-w-[120px] [&_input::placeholder]:!text-mine-shaft-400"
                            classNames={{ label: "!text-mine-shaft-200 !font-medium !text-xs" }}
                            variant="unstyled"
                            px="sm"
                            label="Job Type"
                            placeholder="Full Time"
                        />
                        <Button
                            onClick={handleSearch}
                            size="lg"
                            radius="xl"
                            variant="gradient"
                            gradient={{ from: "indigo", to: "violet", deg: 120 }}
                            className="shrink-0 w-full sm:w-auto force-white-text"
                            leftSection={<IconSearch size={18} />}
                        >
                            Search
                        </Button>
                    </div>

                    <div className="flex flex-wrap gap-6 pt-2 text-sm text-mine-shaft-300">
                        <div>
                            <span className="font-bold text-mine-shaft-100 text-lg">18+</span> Live Roles
                        </div>
                        <div>
                            <span className="font-bold text-mine-shaft-100 text-lg">9</span> Top Companies
                        </div>
                        <div>
                            <span className="font-bold text-mine-shaft-100 text-lg">JWT</span> Secured
                        </div>
                    </div>
                </div>

                <div className="w-[52%] sm-mx:w-full flex items-center justify-center">
                    <div className="w-full max-w-[30rem] relative">
                        <img className="w-full h-auto object-contain drop-shadow-2xl" src="/Boy.png" alt="Job seeker illustration" />
                        <div className="hidden lg:block glass-card absolute -right-4 top-[52%] rounded-2xl p-3 shadow-lg">
                            <div className="text-center mb-1.5 text-xs font-semibold text-mine-shaft-100">10k+ hired</div>
                            <Avatar.Group>
                                <Avatar size="sm" src="/avatar.png" />
                                <Avatar size="sm" src="/avatar1.png" />
                                <Avatar size="sm" src="/avatar2.png" />
                                <Avatar size="sm">+9k</Avatar>
                            </Avatar.Group>
                        </div>
                        <div className="hidden lg:flex glass-card absolute -left-4 top-[24%] rounded-2xl p-3 shadow-lg flex-col gap-2 min-w-[190px]">
                            <div className="flex gap-2.5 items-center">
                                <div className="w-10 h-10 p-1.5 bg-mine-shaft-800 rounded-xl flex items-center justify-center">
                                    <img className="h-7 w-7 object-contain" src="/Google.png" alt="Google" />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-mine-shaft-100">Software Engineer</div>
                                    <div className="text-mine-shaft-300 text-xs">San Francisco</div>
                                </div>
                            </div>
                            <div className="flex justify-between text-mine-shaft-300 text-xs pt-1 border-t border-mine-shaft-700/60">
                                <span>₹72 LPA</span>
                                <span className="text-gold-400 font-medium">Active</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DreamJob;
