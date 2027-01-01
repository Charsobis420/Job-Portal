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
        <div className="flex bs-mx:!hidden gap-5 text-mine-shaft-300 h-full items-center">
            {links.map((link, index) => (
                <div
                    key={index}
                    className={`${location.pathname === "/" + link.url ? "border-gold-400 text-gold-400" : "border-transparent"} border-t-[3px] h-full flex items-center`}
                >
                    <Link to={`/${link.url}`}>{link.name}</Link>
                </div>
            ))}
        </div>
    );
};

export default NavLinks;
