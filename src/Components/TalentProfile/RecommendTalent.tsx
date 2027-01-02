import { useParams } from "react-router-dom";
import TalentCard from "../FindTalent/TalentCard";

const RecommendTalent = (props: any) => {
    const { id } = useParams();
    const list = (props?.talents || []).filter((t: any) => String(t.id) !== String(id)).slice(0, 4);

    return (
        <div className="w-full lg:w-[360px] shrink-0">
            <div className="text-xl font-semibold mb-4 text-mine-shaft-100">Recommended Talent</div>
            <div className="flex flex-col gap-4">
                {list.map((talent: any, index: number) => (
                    <TalentCard key={talent.id ?? index} {...talent} />
                ))}
            </div>
        </div>
    );
};

export default RecommendTalent;
