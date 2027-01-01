import { Button } from "@mantine/core";
import { IconLock } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const UnauthorizedPage = () => {
    return (
        <div className="min-h-[80vh] bg-mine-shaft-950 font-['poppins'] flex flex-col items-center justify-center gap-4 px-5 text-center">
            <div className="p-4 rounded-full bg-mine-shaft-900 text-gold-400">
                <IconLock size={40} stroke={1.5} />
            </div>
            <h1 className="text-3xl font-semibold text-white">Access Denied</h1>
            <p className="text-mine-shaft-300 max-w-md">
                You do not have permission to view this page with your current account role.
            </p>
            <div className="flex gap-3 mt-2">
                <Link to="/">
                    <Button color="brightSun.4" variant="filled" autoContrast>Go Home</Button>
                </Link>
                <Link to="/find-jobs">
                    <Button color="brightSun.4" variant="outline">Browse Jobs</Button>
                </Link>
            </div>
        </div>
    );
};

export default UnauthorizedPage;
