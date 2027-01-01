import { useParams } from "react-router-dom";
import { companyData } from "../../Data/Company";
import { sanitizeExternalUrl } from "../../Services/Utilities";

const AboutComp = () => {
    const { name } = useParams();
    const companyName = name ? decodeURIComponent(name) : "Google";
    const isGoogle = companyName.toLowerCase() === "google";
    const company: { [key: string]: any } = isGoogle
        ? companyData
        : {
              Overview: `${companyName} is a leading global technology company featured on JobHook. Explore open roles, team culture, and engineering opportunities across global offices.`,
              Industry: "Technology & Software",
              Website: `https://www.${companyName.toLowerCase().replace(/[^a-z0-9]/g, "")}.com`,
              Size: "10,000+ employees",
              Headquarters: "Global Locations",
              Specialties: ["Engineering", "Cloud", "Product Design", "Data & AI"],
          };
    const safeUrl = sanitizeExternalUrl(company["Website"]);

    return (
        <div className="flex flex-col gap-5">
            {Object.keys(company).map((key, index) => key !== "Name" && (
                <div key={index}>
                    <div className="text-lg mb-2 font-semibold text-mine-shaft-100">{key}</div>
                    {key !== "Website" && (
                        <div className="text-sm text-mine-shaft-300 text-justify leading-relaxed">
                            {key !== "Specialties"
                                ? company[key]
                                : company[key].map((item: string, idx: number) => (
                                      <span key={idx} className="inline-block mr-2 mb-2 px-3 py-1 rounded-full bg-gold-400/10 text-gold-400 text-xs font-medium">
                                          {item}
                                      </span>
                                  ))}
                        </div>
                    )}
                    {key === "Website" && safeUrl && (
                        <a href={safeUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gold-400 hover:underline">
                            {safeUrl}
                        </a>
                    )}
                </div>
            ))}
        </div>
    );
};

export default AboutComp;
