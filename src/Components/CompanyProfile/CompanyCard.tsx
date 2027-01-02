import { ActionIcon } from "@mantine/core";
import { IconExternalLink } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const CompanyCard = (props: any) => {
    const formattedEmployees =
        typeof props.employees === "number"
            ? props.employees.toLocaleString()
            : props.employees;

    return (
        <Link
            to={`/company/${encodeURIComponent(props.name)}`}
            className="flex justify-between bg-mine-shaft-900 border border-mine-shaft-700/50 hover:border-gold-400/50 items-center rounded-xl p-3 transition"
        >
            <div className="flex gap-3 items-center min-w-0">
                <div className="p-2 bg-mine-shaft-800 rounded-lg shrink-0">
                    <img className="h-7 w-7 object-contain" src={`/Icons/${props.name}.png`} alt={props.name} />
                </div>
                <div className="min-w-0">
                    <div className="font-semibold text-mine-shaft-100 truncate">{props.name}</div>
                    <div className="text-xs text-mine-shaft-300 truncate">{formattedEmployees} Employees</div>
                </div>
            </div>
            <ActionIcon component="span" color="brightSun.4" variant="subtle" aria-hidden="true">
                <IconExternalLink size={18} />
            </ActionIcon>
        </Link>
    );
};

export default CompanyCard;
