import { IconAnchor, IconBrandFacebook, IconBrandInstagram, IconBrandX } from "@tabler/icons-react";
import { Link, useLocation } from "react-router-dom";
import { footerLinks } from "../../Data/Data";

const Footer = () => {
    const location = useLocation();
    if (location.pathname === "/signup" || location.pathname === "/login") {
        return null;
    }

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
                        {[IconBrandFacebook, IconBrandInstagram, IconBrandX].map((Icon, idx) => (
                            <div
                                key={idx}
                                className="p-2 rounded-xl bg-mine-shaft-800 text-gold-400 hover:bg-gold-400 hover:text-white cursor-pointer transition"
                            >
                                <Icon size={18} stroke={1.8} />
                            </div>
                        ))}
                    </div>
                </div>
                {footerLinks.map((item, index) => (
                    <div key={index}>
                        <div className="text-sm font-semibold uppercase tracking-wider mb-4 text-mine-shaft-100">
                            {item.title}
                        </div>
                        <div className="flex flex-col gap-2">
                            {item.links.map((link, idx) => (
                                <span
                                    key={idx}
                                    className="text-mine-shaft-300 text-sm hover:text-gold-400 cursor-pointer transition-all hover:translate-x-1 w-fit"
                                >
                                    {link}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="border-t border-mine-shaft-700/50 py-4 px-6 text-center text-xs text-mine-shaft-400">
                © {new Date().getFullYear()} JobHook. Built with React, TypeScript, Spring Boot & MongoDB.
            </div>
        </footer>
    );
};

export default Footer;
