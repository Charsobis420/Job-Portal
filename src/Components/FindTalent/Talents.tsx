import { Badge, Button, Loader } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import Sort from "../FindJobs/Sort";
import TalentCard from "./TalentCard";
import { getAllProfiles } from "../../Services/ProfileService";
import { useDispatch, useSelector } from "react-redux";
import { resetFilter } from "../../Slices/FilterSlice";

const Talents = () => {
    const dispatch = useDispatch();
    const [talents, setTalents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const filter = useSelector((state: any) => state.filter);
    const sort = useSelector((state: any) => state.sort);
    const [filteredTalents, setFilteredTalents] = useState<any[]>([]);

    const hasActiveFilters = Object.keys(filter || {}).some((k) => {
        const v = filter[k];
        if (k === "exp" && Array.isArray(v)) return v[0] > 0 || v[1] < 50;
        return Array.isArray(v) ? v.length > 0 : Boolean(v);
    });

    useEffect(() => {
        dispatch(resetFilter());
        setLoading(true);
        getAllProfiles()
            .then((res) => setTalents(Array.isArray(res) ? res : []))
            .catch(() => setTalents([]))
            .finally(() => setLoading(false));
    }, [dispatch]);

    useEffect(() => {
        if (sort === "Experience (Low to High)") {
            setTalents((prev) => [...prev].sort((a: any, b: any) => (a.totalExp ?? 0) - (b.totalExp ?? 0)));
        } else if (sort === "Experience (High to Low)") {
            setTalents((prev) => [...prev].sort((a: any, b: any) => (b.totalExp ?? 0) - (a.totalExp ?? 0)));
        }
    }, [sort]);

    useEffect(() => {
        let filteredTalent = talents;
        if (filter.name) filteredTalent = filteredTalent.filter((t: any) => t.name?.toLowerCase().includes(filter.name.toLowerCase()));
        if (filter["Job Title"] && filter["Job Title"].length > 0) {
            filteredTalent = filteredTalent.filter((t: any) => filter["Job Title"]?.some((title: any) => t.jobTitle?.toLowerCase().includes(title.toLowerCase())));
        }
        if (filter.Location && filter.Location.length > 0) {
            filteredTalent = filteredTalent.filter((t: any) => filter.Location?.some((loc: any) => t.location?.toLowerCase().includes(loc.toLowerCase())));
        }
        if (filter.Skills && filter.Skills.length > 0) {
            filteredTalent = filteredTalent.filter((t: any) => filter.Skills?.some((skill: any) => t.skills?.some((ts: any) => ts.toLowerCase().includes(skill.toLowerCase()))));
        }
        if (filter.exp && filter.exp.length > 0) {
            filteredTalent = filteredTalent.filter((t: any) => (t.totalExp ?? 0) >= filter.exp[0] && (t.totalExp ?? 0) <= filter.exp[1]);
        }
        setFilteredTalents(filteredTalent);
    }, [filter, talents]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-mine-shaft-100">Talents</h1>
                    <Badge variant="light" color="brightSun" size="lg" radius="xl">
                        {filteredTalents.length} {filteredTalents.length === 1 ? "profile" : "profiles"}
                    </Badge>
                </div>
                <div className="flex items-center gap-3">
                    {hasActiveFilters && (
                        <Button size="xs" variant="subtle" color="red" leftSection={<IconX size={14} />} onClick={() => dispatch(resetFilter())}>
                            Clear Filters
                        </Button>
                    )}
                    <Sort />
                </div>
            </div>

            {loading ? (
                <div className="mt-16 flex flex-col items-center gap-3 text-mine-shaft-300">
                    <Loader color="brightSun" size="lg" />
                    <span className="text-sm">Loading talent profiles...</span>
                </div>
            ) : filteredTalents.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                    {filteredTalents.map((talent: any, index: any) => (
                        <TalentCard key={talent.id ?? index} {...talent} />
                    ))}
                </div>
            ) : (
                <div className="mt-12 rounded-2xl bg-mine-shaft-900 border border-mine-shaft-700/60 p-12 text-center">
                    <div className="text-lg font-semibold text-mine-shaft-100">No talents found</div>
                    <p className="text-sm text-mine-shaft-300 mt-1">Try adjusting your filters or clearing active search terms.</p>
                </div>
            )}
        </div>
    );
};

export default Talents;
