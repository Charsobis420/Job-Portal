import Marquee from "react-fast-marquee";
import { companies } from "../../Data/Data";

const Companies = () => {
    return (
        <section className="py-16 px-4">
            <h2 className="text-3xl md-mx:text-2xl text-center font-bold mb-10 text-mine-shaft-100">
                Trusted by <span className="text-gold-400">leading</span> companies
            </h2>
            <Marquee pauseOnHover gradient={false} speed={40}>
                {companies.map((company, index) => (
                    <div
                        key={index}
                        className="mx-6 px-5 py-3 bg-mine-shaft-900 border border-mine-shaft-700/50 rounded-2xl flex items-center justify-center shadow-sm hover:border-gold-400/50 transition"
                    >
                        <img className="h-10 w-auto object-contain" src={`/Companies/${company}.png`} alt={company} />
                    </div>
                ))}
            </Marquee>
        </section>
    );
};

export default Companies;
