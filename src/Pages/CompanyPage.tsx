import { Button } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link, useNavigate } from "react-router-dom";
import Company from "../Components/CompanyProfile/Company";
import SimilarCompanies from "../Components/CompanyProfile/SimilarCompanies";

const CompanyPage = () => {
    const navigate = useNavigate();
    return <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-6 py-6 max-w-7xl mx-auto">
        <Button color="brightSun" mb="md" onClick={() => navigate(-1)} leftSection={<IconArrowLeft size={18} />} variant="light" radius="xl">Back</Button>
        <div className="flex flex-col lg:flex-row gap-6 items-start">
            <Company />
            <SimilarCompanies />
        </div>
    </div>
}
export default CompanyPage;