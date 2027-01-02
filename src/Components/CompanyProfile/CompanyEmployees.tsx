import { Button, Loader } from "@mantine/core";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import TalentCard from "../FindTalent/TalentCard";
import { getAllProfiles } from "../../Services/ProfileService";

const CompanyEmployees = ({ companyName: propName }: { companyName?: string }) => {
    const { name } = useParams();
    const companyName = propName || (name ? decodeURIComponent(name) : "Google");
    const user = useSelector((state: any) => state.user);
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(Boolean(user));

    useEffect(() => {
        if (!user) {
            setLoading(false);
            setEmployees([]);
            return;
        }
        setLoading(true);
        getAllProfiles()
            .then((res) => {
                const list = Array.isArray(res) ? res : [];
                setEmployees(
                    list.filter(
                        (profile: any) =>
                            profile.company?.toLowerCase() === companyName.toLowerCase()
                    )
                );
            })
            .catch(() => setEmployees([]))
            .finally(() => setLoading(false));
    }, [companyName, user]);

    if (!user) {
        return (
            <div className="mt-4 rounded-2xl bg-mine-shaft-800/40 border border-mine-shaft-700/50 p-10 text-center">
                <div className="text-mine-shaft-100 font-semibold mb-1">Sign in to view team profiles</div>
                <p className="text-sm text-mine-shaft-300 mb-4">
                    Member profiles at {companyName} are protected for signed-in users.
                </p>
                <Link to="/login">
                    <Button color="brightSun" radius="xl" size="sm">Login</Button>
                </Link>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="py-12 flex justify-center">
                <Loader color="brightSun" />
            </div>
        );
    }

    if (employees.length === 0) {
        return (
            <div className="mt-4 rounded-2xl bg-mine-shaft-800/40 border border-mine-shaft-700/50 p-10 text-center text-mine-shaft-300">
                No public member profiles listed at {companyName} yet.
            </div>
        );
    }

    return (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {employees.map((talent) => (
                <TalentCard key={talent.id} {...talent} />
            ))}
        </div>
    );
};

export default CompanyEmployees;
