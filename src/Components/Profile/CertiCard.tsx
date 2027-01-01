import { ActionIcon } from "@mantine/core";
import { IconCertificate, IconTrash } from "@tabler/icons-react";
import { formatDate } from "../../Services/Utilities";
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "../../Slices/ProfileSlice";
import { successNotification } from "../../Services/NotificationService";
import { useMediaQuery } from "@mantine/hooks";

const KNOWN_ISSUERS = ["Adobe", "Amazon", "Apple", "Facebook", "Google", "Meta", "Microsoft", "Netflix", "Spotify"];

const CertiCard = (props: any) => {
    const dispatch = useDispatch();
    const profile = useSelector((state: any) => state.profile);
    const matches = useMediaQuery('(max-width: 475px)');
    const hasIcon = KNOWN_ISSUERS.includes(props.issuer);

    const handleDelete = () => {
        const certis = [...(profile.certifications || [])];
        certis.splice(props.index, 1);
        dispatch(changeProfile({ ...profile, certifications: certis }));
        successNotification("Success", "Certificate Deleted Successfully");
    };

    return (
        <div className="flex justify-between items-start gap-4 sm-mx:flex-wrap p-3 rounded-xl bg-mine-shaft-800/40 border border-mine-shaft-700/40">
            <div className="flex gap-3 items-center">
                <div className="p-2.5 bg-mine-shaft-800 rounded-xl shrink-0 flex items-center justify-center w-12 h-12">
                    {hasIcon ? (
                        <img className="h-7 w-7 object-contain" src={`/Icons/${props.issuer}.png`} alt={props.issuer} />
                    ) : (
                        <IconCertificate className="h-6 w-6 text-gold-400" stroke={1.6} />
                    )}
                </div>
                <div className="flex flex-col">
                    <div className="font-semibold text-mine-shaft-100 xs-mx:text-sm">{props.name}</div>
                    <div className="text-sm xs-mx:text-xs text-mine-shaft-300">{props.issuer}</div>
                </div>
            </div>
            <div className="flex gap-2 items-center">
                <div className="flex flex-col items-end sm-mx:flex-row sm-mx:gap-2">
                    <div className="text-xs text-mine-shaft-300">Issued {formatDate(props.issueDate)}</div>
                    <div className="text-xs text-mine-shaft-400">ID: {props.certificateId}</div>
                </div>
                {props.edit && (
                    <ActionIcon onClick={handleDelete} size={matches ? "md" : "lg"} color="red" variant="subtle">
                        <IconTrash className="h-4/5 w-4/5" stroke={1.5} />
                    </ActionIcon>
                )}
            </div>
        </div>
    );
};

export default CertiCard;
