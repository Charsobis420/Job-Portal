import { useParams } from "react-router-dom";
import { similar } from "../../Data/Company";
import CompanyCard from "./CompanyCard";

const SimilarCompanies = () => {
    const { name } = useParams();
    const current = (name ? decodeURIComponent(name) : "").toLowerCase();
    const filtered = similar.filter((c) => c.name.toLowerCase() !== current);

    return (
        <div className="w-full lg:w-[320px] shrink-0">
            <div className="text-xl font-semibold mb-5 text-mine-shaft-100">Similar Companies</div>
            <div className="flex flex-col gap-3">
                {filtered.map((company) => (
                    <CompanyCard key={company.name} {...company} />
                ))}
            </div>
        </div>
    );
};

export default SimilarCompanies;
