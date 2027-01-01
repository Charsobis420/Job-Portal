import { Button } from "@mantine/core";
import { IconLock } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const UnauthorizedPage = () => {
    return (
        <div className="min-h-[80vh] bg-mine-shaft-950 hero-gradient-bg font-['poppins'] flex flex-col items-center justify-center gap-4 px-5 text-center">
            <div className="p-5 rounded-3xl bg-mine-shaft-900 border border-mine-shaft-700/60 text-gold-400 shadow-card-soft">
                <IconLock size={44} stroke={1.6} />
            </div>
            <h1 className="text-3xl font-bold text-mine-shaft-100">Access Denied</h1>
            <p className="text-mine-shaft-300 max-w-md leading-relaxed">
                You do not have permission to view this page with your current account role.
            </p>
            <div className="flex gap-3 mt-2">
                <Link to="/">
                    <Button variant="gradient" gradient={{ from: "indigo", to: "violet", deg: 120 }} radius="xl" className="force-white-text">
                        Go Home
                    </Button>
                </Link>
                <Link to="/find-jobs">
                    <Button color="brightSun" variant="light" radius="xl">Browse Jobs</Button>
                </Link>
            </div>
        </div>
    );
};

export default UnauthorizedPage;
