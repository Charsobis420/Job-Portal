import { Avatar, Rating } from "@mantine/core";
import { testimonials } from "../../Data/Data";

const Testimonials = () => {
    return (
        <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
            <h2 className="text-3xl md-mx:text-2xl text-center font-bold mb-10 text-mine-shaft-100">
                What <span className="text-gold-400">Users</span> say about us
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {testimonials.map((data, index) => (
                    <div
                        key={index}
                        className="job-card-modern h-full flex flex-col gap-3 p-5 rounded-2xl"
                    >
                        <div className="flex gap-3 items-center">
                            <Avatar size="md" radius="xl" src={`/avatar${index % 3 === 0 ? "" : index % 3}.png`} alt={data.name} />
                            <div>
                                <div className="text-base text-mine-shaft-100 font-semibold">{data.name}</div>
                                <Rating value={data.rating} fractions={2} readOnly size="xs" color="indigo" />
                            </div>
                        </div>
                        <p className="text-sm text-mine-shaft-300 leading-relaxed flex-1">"{data.testimonial}"</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
