import { companyData } from "../../Data/Company";
import { sanitizeExternalUrl } from "../../Services/Utilities";

const AboutComp = () => {
    const company: { [key: string]: any } = companyData;
    const safeUrl = sanitizeExternalUrl(company["Website"]);
    return (
        <div className="flex flex-col gap-5">
            {Object.keys(company).map((key, index) => key !== 'Name' && (
                <div key={index}>
                    <div className="text-xl mb-3 font-semibold">{key}</div>
                    {key !== "Website" && (
                        <div className="text-sm text-mine-shaft-300 text-justify">
                            {key !== "Specialties"
                                ? company[key]
                                : company[key].map((item: string, idx: number) => <span key={idx}>&bull; {item} </span>)}
                        </div>
                    )}
                    {key === "Website" && safeUrl && (
                        <a href={safeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-400 text-justify hover:underline">
                            {safeUrl}
                        </a>
                    )}
                </div>
            ))}
        </div>
    );
};

export default AboutComp;
