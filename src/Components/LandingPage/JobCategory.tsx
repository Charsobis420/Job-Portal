import { Carousel } from "@mantine/carousel";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { jobCategory } from "../../Data/Data";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { resetFilter, updateFilter } from "../../Slices/FilterSlice";

const JobCategory = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleBrowse = (categoryName: string) => {
        dispatch(resetFilter());
        dispatch(updateFilter({ "Job Title": [categoryName.split(" ")[0]] }));
        navigate("/find-jobs");
    };

    return (
        <section className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
            <h2 className="text-3xl md-mx:text-2xl text-center font-bold mb-3 text-mine-shaft-100">
                Browse <span className="text-gold-400">Job</span> Categories
            </h2>
            <p className="text-base sm-mx:text-sm mb-10 mx-auto text-mine-shaft-300 text-center max-w-2xl">
                Explore diverse opportunities tailored to your skills and jump straight into matching roles.
            </p>
            <Carousel
                slideSize={{ base: "100%", xs: "50%", sm: "33.333%", lg: "25%" }}
                slideGap="lg"
                align="start"
                loop
                controlSize={36}
                px={{ base: 0, sm: 44 }}
                styles={{
                    controls: { left: 0, right: 0, paddingLeft: 0, paddingRight: 0 },
                }}
                className="focus-visible:[&_button]:!outline-none"
                nextControlIcon={<IconArrowRight className="h-5 w-5" />}
                previousControlIcon={<IconArrowLeft className="h-5 w-5" />}
            >
                {jobCategory.map((category, index) => (
                    <Carousel.Slide key={index} className="h-auto">
                        <button
                            type="button"
                            onClick={() => handleBrowse(category.name)}
                            className="job-card-modern w-full h-full flex flex-col items-center text-center gap-3 p-6 rounded-2xl cursor-pointer"
                        >
                            <div className="p-3.5 bg-indigo-100 border border-indigo-200 rounded-2xl">
                                <img className="h-9 w-9 object-contain" src={`/Category/${category.name}.png`} alt={category.name} />
                            </div>
                            <div className="text-mine-shaft-100 text-lg font-semibold">{category.name}</div>
                            <div className="text-sm text-mine-shaft-300 leading-relaxed flex-1">{category.desc}</div>
                            <div className="text-gold-400 text-sm font-semibold mt-auto pt-2">
                                {category.jobs}+ roles posted
                            </div>
                        </button>
                    </Carousel.Slide>
                ))}
            </Carousel>
        </section>
    );
};

export default JobCategory;
