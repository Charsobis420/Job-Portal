import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export const getNavLinks = (user: any) => {
    const links = [{ name: "Find Jobs", url: "find-jobs" }];
    if (user) {
        links.push({ name: "Find Talent", url: "find-talent" });
    }
    if (user?.accountType === "EMPLOYER") {
        links.push({ name: "Post Job", url: "post-job/0" });
        links.push({ name: "Posted Jobs", url: "posted-job/0" });
    }
    if (user?.accountType === "APPLICANT") {
        links.push({ name: "Job History", url: "job-history" });
    }
    if (!user) {
        links.push({ name: "Sign Up", url: "signup" });
    }
    return links;
};

const NavLinks = () => {
    const user = useSelector((state: any) => state.user);
    const links = getNavLinks(user);
    const location = useLocation();

    return (
        <nav className="flex bs-mx:!hidden gap-1 h-full items-center">
            {links.map((link, index) => {
                const isActive = location.pathname === "/" + link.url ||
                    (link.url.startsWith("posted-job/") && location.pathname.startsWith("/posted-job/")) ||
                    (link.url.startsWith("post-job/") && location.pathname.startsWith("/post-job/"));
                return (
                    <Link
                        key={index}
                        to={`/${link.url}`}
                        className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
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
