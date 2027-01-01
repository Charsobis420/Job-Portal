import { useParams, Link } from 'react-router-dom';
import { timeAgo } from '../../Services/Utilities';

const PostedJobCard = (props: any) => {
    const { id } = useParams();
    const isActive = String(props.id) === String(id);
    return (
        <Link
            to={`/posted-job/${props.id}`}
            className={`rounded-xl p-3 w-full block border-l-4 transition cursor-pointer ${
                isActive
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white force-white-text border-l-cyan-300 shadow-md"
                    : "bg-mine-shaft-900 text-mine-shaft-300 border-l-gold-400/50 border border-mine-shaft-700/50 hover:border-gold-400"
            }`}
        >
            <div className={`text-sm font-semibold ${isActive ? "text-white force-white-text" : "text-mine-shaft-100"}`}>
                {props.jobTitle}
            </div>
            <div className={`text-xs font-medium mt-0.5 ${isActive ? "text-indigo-100 force-white-text" : "text-mine-shaft-300"}`}>
                {props.location}
            </div>
            <div className={`text-[11px] mt-1 ${isActive ? "text-indigo-100 force-white-text" : "text-mine-shaft-400"}`}>
                {props.jobStatus === "DRAFT" ? "Drafted" : props.jobStatus === "CLOSED" ? "Closed" : "Posted"} {timeAgo(props.postTime)}
            </div>
        </Link>
    );
};

export default PostedJobCard;
