import { Badge, Button, Loader, Text, TextInput } from "@mantine/core";
import { IconBriefcase, IconBuildingSkyscraper, IconMapPin, IconSearch, IconUsers, IconX } from "@tabler/icons-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { COMPANY_DETAILS, getCompanyDetails } from "../Data/Company";
import { getAllJobs } from "../Services/JobService";

const KNOWN_ICONS = ["Adobe", "Amazon", "Apple", "Facebook", "Google", "Meta", "Microsoft", "Netflix", "Spotify"];

const CompaniesPage = () => {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [openOnly, setOpenOnly] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true);
        getAllJobs()
            .then((res) => {
                const list = Array.isArray(res) ? res : [];
                setJobs(list.filter((j: any) => j.jobStatus === "ACTIVE"));
            })
            .catch(() => setJobs([]))
            .finally(() => setLoading(false));
    }, []);

    const companies = useMemo(() => {
        const counts: Record<string, number> = {};
        const namesMap = new Map<string, string>();

        Object.values(COMPANY_DETAILS).forEach((c: any) => {
            namesMap.set(c.Name.toLowerCase(), c.Name);
        });

        jobs.forEach((j: any) => {
            const raw = (j.company || "").trim();
            if (!raw) return;
            const key = raw.toLowerCase();
            counts[key] = (counts[key] || 0) + 1;
            if (!namesMap.has(key)) namesMap.set(key, raw);
        });

        return Array.from(namesMap.entries())
            .map(([key, displayName]) => {
                const info = getCompanyDetails(displayName);
                const iconMatch = KNOWN_ICONS.find((i) => i.toLowerCase() === key);
                return {
                    ...info,
                    Name: info.Name || displayName,
                    icon: iconMatch ? `/Icons/${iconMatch}.png` : "/Icons/Google.png",
                    openRoles: counts[key] || 0,
                };
            })
            .sort((a, b) => b.openRoles - a.openRoles || a.Name.localeCompare(b.Name));
    }, [jobs]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return companies.filter((c) => {
            if (openOnly && c.openRoles === 0) return false;
            if (!q) return true;
            return (
                c.Name.toLowerCase().includes(q) ||
                c.Industry?.toLowerCase().includes(q) ||
                c.Headquarters?.toLowerCase().includes(q) ||
                c.Specialties?.some((s: string) => s.toLowerCase().includes(q))
            );
        });
    }, [companies, search, openOnly]);

    const totalOpenRoles = jobs.length;

    return (
        <div className="min-h-[85vh] bg-mine-shaft-950 font-['poppins'] py-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold mb-3">
                            <IconBuildingSkyscraper size={14} /> Company Directory
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-mine-shaft-100 m-0">
                            Explore Top <span className="text-gold-400">Companies</span>
                        </h1>
                        <p className="text-sm md:text-base text-mine-shaft-300 mt-2 max-w-2xl">
                            Discover leading teams hiring on JobHook, browse company profiles, and jump straight into their live open roles.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <Badge variant="light" color="brightSun" size="lg" radius="xl">
                            {filtered.length} {filtered.length === 1 ? "company" : "companies"}
                        </Badge>
                        {!loading && (
                            <Badge variant="outline" color="brightSun" size="lg" radius="xl">
                                {totalOpenRoles} active roles
                            </Badge>
                        )}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8 p-3 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60">
                    <TextInput
                        value={search}
                        onChange={(e) => setSearch(e.currentTarget.value)}
                        placeholder="Search by company, industry, city, or specialty..."
                        leftSection={<IconSearch size={17} className="text-mine-shaft-400" />}
                        rightSection={
                            search ? (
                                <button
                                    type="button"
                                    aria-label="Clear company search"
                                    onClick={() => setSearch("")}
                                    className="bg-transparent border-0 p-0 cursor-pointer text-mine-shaft-400 hover:text-mine-shaft-100"
                                >
                                    <IconX size={15} />
                                </button>
                            ) : null
                        }
                        className="flex-1"
                        variant="unstyled"
                        px="xs"
                    />
                    <Button
                        variant={openOnly ? "filled" : "light"}
                        color="brightSun"
                        radius="xl"
                        size="sm"
                        leftSection={<IconBriefcase size={15} />}
                        onClick={() => setOpenOnly((v) => !v)}
                        className={openOnly ? "force-white-text shrink-0" : "shrink-0"}
                    >
                        {openOnly ? "Showing Hiring Only" : "Hiring Only"}
                    </Button>
                </div>

                {loading ? (
                    <div className="py-20 flex flex-col items-center gap-3 text-mine-shaft-300">
                        <Loader color="brightSun" size="lg" />
                        <span className="text-sm">Loading companies & live role counts...</span>
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                        {filtered.map((company) => (
                            <div
                                key={company.Name}
                                className="job-card-modern h-full p-6 rounded-2xl flex flex-col gap-4 shadow-card-soft"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-14 h-14 p-2.5 brand-logo-tile rounded-xl flex items-center justify-center shrink-0">
                                            <img
                                                src={company.icon}
                                                alt={company.Name}
                                                className="h-9 w-9 object-contain"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h2 className="text-lg font-bold text-mine-shaft-100 m-0 truncate">
                                                {company.Name}
                                            </h2>
                                            <div className="text-xs text-mine-shaft-300 truncate mt-0.5">
                                                {company.Industry}
                                            </div>
                                        </div>
                                    </div>
                                    <Badge
                                        variant={company.openRoles > 0 ? "light" : "outline"}
                                        color={company.openRoles > 0 ? "teal" : "gray"}
                                        radius="xl"
                                        size="sm"
                                        className="shrink-0"
                                    >
                                        {company.openRoles > 0
                                            ? `${company.openRoles} open`
                                            : "0 open"}
                                    </Badge>
                                </div>

                                <Text className="!text-sm !text-mine-shaft-300 leading-relaxed flex-1" lineClamp={2}>
                                    {company.Overview}
                                </Text>

                                <div className="flex flex-wrap gap-1.5">
                                    {company.Specialties?.slice(0, 3).map((spec: string) => (
                                        <span
                                            key={spec}
                                            className="py-1 px-2.5 rounded-full bg-gold-400/10 text-gold-400 text-[11px] font-medium"
                                        >
                                            {spec}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-auto pt-3 border-t border-mine-shaft-700/50 flex flex-col gap-3">
                                    <div className="flex items-center justify-between gap-2 text-xs text-mine-shaft-300">
                                        <span className="flex items-center gap-1 truncate">
                                            <IconMapPin size={14} className="text-gold-400 shrink-0" />
                                            <span className="truncate">{company.Headquarters}</span>
                                        </span>
                                        <span className="flex items-center gap-1 shrink-0">
                                            <IconUsers size={14} className="text-gold-400 shrink-0" />
                                            {company.Size?.replace(" Employees", "")}
                                        </span>
                                    </div>
                                    <Link to={`/company/${encodeURIComponent(company.Name)}`}>
                                        <Button fullWidth color="brightSun" variant="light" radius="xl" size="sm">
                                            View Company
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="mt-10 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-12 text-center">
                        <div className="text-lg font-semibold text-mine-shaft-100">No companies match your filter</div>
                        <p className="text-sm text-mine-shaft-300 mt-1 mb-4">
                            Try clearing the search query or disabling the hiring-only filter.
                        </p>
                        <Button
                            variant="light"
                            color="brightSun"
                            radius="xl"
                            onClick={() => {
                                setSearch("");
                                setOpenOnly(false);
                            }}
                        >
                            Reset Filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompaniesPage;
