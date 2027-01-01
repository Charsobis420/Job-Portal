import { Avatar, Progress } from "@mantine/core";
import { work } from "../../Data/Data";

const Working = () => {
    return (
        <section className="py-16 px-6 lg:px-16 max-w-7xl mx-auto">
            <h2 className="text-3xl md-mx:text-2xl text-center font-bold mb-3 text-mine-shaft-100">
                How it <span className="text-gold-400">Works</span>
            </h2>
            <p className="text-base sm-mx:text-sm mb-12 mx-auto text-mine-shaft-300 text-center max-w-2xl">
                Three clear steps from creating your profile to landing your next offer.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="relative flex justify-center">
                    <img className="w-full max-w-[26rem] object-contain" src="/Working/Girl.png" alt="Candidate building profile" />
                    <div className="glass-card w-44 flex top-[16%] right-2 sm:right-8 absolute flex-col items-center gap-2 rounded-2xl p-3.5 shadow-lg">
                        <Avatar size="lg" src="/avatar1.png" alt="Candidate avatar" />
                        <div className="text-xs font-semibold text-mine-shaft-100 text-center">Complete your profile</div>
                        <Progress w="100%" size="sm" radius="xl" value={70} color="brightSun" />
                        <div className="text-[11px] text-mine-shaft-300">70% Completed</div>
                    </div>
                </div>
                <div className="flex flex-col gap-6">
                    {work.map((item, index) => (
                        <div
                            key={index}
                            className="job-card-modern flex items-center gap-5 p-5 rounded-2xl"
                        >
                            <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-gold-400/30 rounded-2xl shrink-0">
                                <img className="h-10 w-10 object-contain" src={`/Working/${item.name}.png`} alt={item.name} />
                            </div>
                            <div>
                                <div className="text-xs font-semibold text-gold-400 uppercase tracking-wide mb-0.5">Step {index + 1}</div>
                                <div className="text-mine-shaft-100 text-lg font-semibold">{item.name}</div>
                                <div className="text-mine-shaft-300 text-sm">{item.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Working;
