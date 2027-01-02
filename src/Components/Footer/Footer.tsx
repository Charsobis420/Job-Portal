import { Button, Modal } from "@mantine/core";
import { IconAnchor, IconBrandFacebook, IconBrandInstagram, IconBrandX } from "@tabler/icons-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { footerLinks } from "../../Data/Data";

const ROUTE_MAP: Record<string, string> = {
    "Find Job": "/find-jobs",
    "Find Company": "/companies",
    "Find Employee": "/find-talent",
    "About Us": "/about",
};

const INFO_MODAL_CONTENT: Record<string, { title: string; body: string }> = {
    "About Us": {
        title: "About JobHook",
        body: "JobHook is a full-stack job portal connecting applicants and employers with role-aware workflows, rich candidate profiles, skill matching, and JWT-secured APIs built with React, TypeScript, Spring Boot, and MongoDB.",
    },
    "Contact Us": {
        title: "Contact Us",
        body: "Have questions or feedback? Reach out to the JobHook demo team at hello@jobhook.demo or explore the source repositories on GitHub.",
    },
    "Privacy Policy": {
        title: "Privacy Policy",
        body: "Passwords are hashed securely, sessions use signed JWT tokens, and public job endpoints strip private applicant contact information. Demo accounts use synthetic sample data only.",
    },
    "Terms & Conditions": {
        title: "Terms & Conditions",
        body: "JobHook is a portfolio demonstration project. Do not upload sensitive personal documents or real passwords when testing public demo accounts.",
    },
    "Help & Support": {
        title: "Help & Support",
        body: "Try logging in with either the Applicant Demo or Employer Demo buttons on the Login page to explore job applications, saved roles, interview scheduling, and posting workflows.",
    },
    "Feedback": {
        title: "Send Feedback",
        body: "Spotted a bug or idea for improvement? Please open an issue on the GitHub repository Charsobis420/Job-Portal.",
    },
    "FAQs": {
        title: "Frequently Asked Questions",
        body: "Q: Is the backend free-tier? Yes — the first request after inactivity may take up to 50 seconds while Render wakes up. Q: Are demo credentials public? Yes — see the README or quick buttons on /login.",
    },
};

const SOCIAL_LINKS = [
    { Icon: IconBrandFacebook, label: "JobHook on Facebook", href: "https://github.com/Charsobis420/Job-Portal" },
    { Icon: IconBrandInstagram, label: "JobHook on Instagram", href: "https://github.com/Charsobis420/Job-Portal" },
    { Icon: IconBrandX, label: "JobHook on X", href: "https://github.com/Charsobis420/Job-Portal" },
];

const Footer = () => {
    const location = useLocation();
    const [infoKey, setInfoKey] = useState<string | null>(null);

    if (location.pathname === "/signup" || location.pathname === "/login") {
        return null;
    }

    const activeInfo = infoKey ? INFO_MODAL_CONTENT[infoKey] : null;

    return (
        <footer className="mt-16 border-t border-mine-shaft-700/60 bg-mine-shaft-900/60 font-['poppins']">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <div className="flex flex-col gap-4">
                    <Link to="/" className="flex gap-2 items-center">
                        <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white force-white-text">
                            <IconAnchor className="h-5 w-5" stroke={2.4} />
                        </div>
                        <div className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent">
                            JobHook
                        </div>
                    </Link>
                    <p className="text-sm text-mine-shaft-300 leading-relaxed">
                        Modern job portal with role-aware workflows, rich profiles, skills, certifications, and JWT-secured APIs.
                    </p>
                    <div className="flex gap-2.5">
                        {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="p-2 rounded-xl bg-mine-shaft-800 text-gold-400 hover:bg-gold-400 hover:text-white transition"
                            >
                                <Icon size={18} stroke={1.8} />
                            </a>
                        ))}
                    </div>
                </div>
                {footerLinks.map((item, index) => (
                    <div key={index}>
                        <div className="text-sm font-semibold uppercase tracking-wider mb-4 text-mine-shaft-100">
                            {item.title}
                        </div>
                        <div className="flex flex-col gap-2">
                            {item.links.map((label) =>
                                ROUTE_MAP[label] ? (
                                    <Link
                                        key={label}
                                        to={ROUTE_MAP[label]}
                                        className="text-mine-shaft-300 text-sm hover:text-gold-400 transition-all hover:translate-x-1 w-fit"
                                    >
                                        {label}
                                    </Link>
                                ) : (
                                    <button
                                        key={label}
                                        type="button"
                                        onClick={() => setInfoKey(label)}
                                        className="text-left bg-transparent border-0 p-0 text-mine-shaft-300 text-sm hover:text-gold-400 cursor-pointer transition-all hover:translate-x-1 w-fit"
                                    >
                                        {label}
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className="border-t border-mine-shaft-700/50 py-4 px-6 text-center text-xs text-mine-shaft-400">
                © {new Date().getFullYear()} JobHook. Built with React, TypeScript, Spring Boot & MongoDB.
            </div>

            <Modal
                opened={Boolean(activeInfo)}
                onClose={() => setInfoKey(null)}
                title={activeInfo?.title}
                centered
                radius="lg"
            >
                <p className="text-sm text-mine-shaft-300 leading-relaxed mb-5">
                    {activeInfo?.body}
                </p>
                <div className="flex justify-end">
                    <Button color="brightSun" variant="light" radius="xl" onClick={() => setInfoKey(null)}>
                        Close
                    </Button>
                </div>
            </Modal>
        </footer>
    );
};

export default Footer;
