import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

export const getNavLinks = (user: any) => {
    const links = [
        { name: "Find Jobs", url: "find-jobs" },
        { name: "Companies", url: "companies" },
    ];
    if (user) {
        links.push({ name: "Find Talent", url: "find-talent" });
    } else {
        links.push({ name: "How it Works", url: "#how-it-works" });
        links.push({ name: "About", url: "about" });
    }
    if (user?.accountType === "EMPLOYER") {
        links.push({ name: "Posted Jobs", url: "posted-job/0" });
        links.push({ name: "Post Job", url: "post-job/0" });
    }
    if (user?.accountType === "APPLICANT") {
        links.push({ name: "Job History", url: "job-history" });
    }
    return links;
};

export const scrollToHowItWorks = (pathname: string, navigate: (to: string) => void) => {
    const scroll = () => {
        const el = document.getElementById("how-it-works");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (pathname === "/") {
        scroll();
    } else {
        navigate("/");
        setTimeout(scroll, 250);
    }
};

const NavLinks = () => {
    const user = useSelector((state: any) => state.user);
    const links = getNavLinks(user);
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <nav className="flex bs-mx:!hidden gap-1 h-full items-center">
            {links.map((link) => {
                if (link.url === "#how-it-works") {
                    return (
                        <button
                            key={link.name}
                            type="button"
                            onClick={() => scrollToHowItWorks(location.pathname, navigate)}
                            className="bg-transparent border-0 cursor-pointer relative px-3.5 py-2 rounded-full text-sm font-medium text-mine-shaft-300 hover:text-mine-shaft-100 hover:bg-mine-shaft-800/70 transition-all duration-200 whitespace-nowrap"
                        >
                            {link.name}
                        </button>
                    );
                }

                const isActive =
                    location.pathname === "/" + link.url ||
                    (link.url === "companies" && location.pathname.startsWith("/company/")) ||
                    (link.url.startsWith("posted-job/") && location.pathname.startsWith("/posted-job/")) ||
                    (link.url.startsWith("post-job/") && location.pathname.startsWith("/post-job/"));

                return (
                    <Link
                        key={link.name}
                        to={`/${link.url}`}
                        className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                            isActive
                                ? "bg-gold-400/15 text-gold-400"
                                : "text-mine-shaft-300 hover:text-mine-shaft-100 hover:bg-mine-shaft-800/70"
                        }`}
                    >
                        {link.name}
                    </Link>
                );
            })}
        </nav>
    );
};

export default NavLinks;
