import { Badge, Button } from "@mantine/core";
import {
    IconBriefcase,
    IconBuildingSkyscraper,
    IconLock,
    IconShieldCheck,
    IconSparkles,
    IconUserCheck,
} from "@tabler/icons-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const FEATURES = [
    {
        icon: IconBriefcase,
        title: "Smart Job Discovery",
        desc: "Multi-select filters, salary range sliders, live sorting, saved bookmarks, and company-level job listings synced to MongoDB Atlas.",
    },
    {
        icon: IconUserCheck,
        title: "Role-Aware Workflows",
        desc: "Dedicated Applicant and Employer dashboards covering applications, PDF resume uploads, interview scheduling, offers, and rejections.",
    },
    {
        icon: IconShieldCheck,
        title: "Security First",
        desc: "Signed JWT authentication, role-based Spring Security rules, sanitized rich-text rendering, constant-time OTP checks, and strict CORS.",
    },
];

const STACK = [
    "React 18",
    "TypeScript",
    "Mantine UI",
    "Tailwind CSS",
    "Redux Toolkit",
    "Spring Boot 3.4",
    "Java 17",
    "Spring Security 6",
    "MongoDB Atlas",
    "JWT",
    "Docker",
];

const AboutPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-[85vh] bg-mine-shaft-950 font-['poppins']">
            <section className="hero-gradient-bg py-16 px-6 border-b border-mine-shaft-700/50">
                <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold">
                        <IconSparkles size={15} /> About JobHook
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight text-mine-shaft-100 m-0 max-w-3xl">
                        A modern, full-stack{" "}
                        <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                            hiring platform
                        </span>
                    </h1>
                    <p className="text-base md:text-lg text-mine-shaft-300 max-w-2xl leading-relaxed">
                        JobHook brings together candidates and hiring teams in one clean, responsive workspace—complete with Dark &amp; Light mode, rich candidate profiles, and JWT-secured REST APIs.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link to="/find-jobs">
                            <Button
                                size="md"
                                radius="xl"
                                variant="gradient"
                                gradient={{ from: "indigo", to: "violet", deg: 120 }}
                                leftSection={<IconBriefcase size={18} />}
                                className="force-white-text"
                            >
                                Browse Jobs
                            </Button>
                        </Link>
                        <Link to="/companies">
                            <Button
                                size="md"
                                radius="xl"
                                variant="outline"
                                color="brightSun"
                                leftSection={<IconBuildingSkyscraper size={18} />}
                            >
                                Explore Companies
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                    {FEATURES.map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="job-card-modern h-full p-6 rounded-2xl flex flex-col gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gold-400/15 text-gold-400 flex items-center justify-center shrink-0">
                                <Icon size={24} stroke={1.8} />
                            </div>
                            <h2 className="text-lg font-bold text-mine-shaft-100 m-0">{title}</h2>
                            <p className="text-sm text-mine-shaft-300 leading-relaxed m-0">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 pb-14">
                <div className="rounded-3xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-8 md:p-10 shadow-card-soft">
                    <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
                        <IconLock size={15} /> Live Sandbox Accounts
                    </div>
                    <h2 className="text-2xl font-bold text-mine-shaft-100 m-0 mb-2">
                        Try JobHook without creating an account
                    </h2>
                    <p className="text-sm text-mine-shaft-300 mb-6 max-w-2xl">
                        Use either public demo account on the Login page to explore real Applicant and Employer workflows backed by MongoDB Atlas.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                        <div className="p-5 rounded-2xl bg-mine-shaft-800/60 border border-mine-shaft-700/50">
                            <Badge variant="light" color="brightSun" radius="xl" mb="xs">Applicant Demo</Badge>
                            <div className="text-sm text-mine-shaft-200 font-medium">demo.applicant@jobhook.demo</div>
                            <div className="text-xs text-mine-shaft-400 mt-1">Password: <code className="text-gold-400">Demo@1234</code></div>
                        </div>
                        <div className="p-5 rounded-2xl bg-mine-shaft-800/60 border border-mine-shaft-700/50">
                            <Badge variant="light" color="teal" radius="xl" mb="xs">Employer Demo</Badge>
                            <div className="text-sm text-mine-shaft-200 font-medium">demo.employer@jobhook.demo</div>
                            <div className="text-xs text-mine-shaft-400 mt-1">Password: <code className="text-gold-400">Demo@1234</code></div>
                        </div>
                    </div>
                    <Link to="/login">
                        <Button color="brightSun" variant="filled" radius="xl" className="force-white-text">
                            Go to Login
                        </Button>
                    </Link>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-6 pb-8 text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-mine-shaft-400 mb-4">
                    Powered By
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                    {STACK.map((item) => (
                        <span
                            key={item}
                            className="px-3.5 py-1.5 rounded-full bg-mine-shaft-900 border border-mine-shaft-700/60 text-mine-shaft-200 text-xs font-medium"
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
