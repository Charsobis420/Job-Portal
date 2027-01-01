import { Button, FileInput, LoadingOverlay, NumberInput, Textarea, TextInput } from "@mantine/core";
import { isEmail, isNotEmpty, useForm } from "@mantine/form";
import { IconPaperclip } from "@tabler/icons-react";
import { useState } from "react";
import { getBase64, sanitizeExternalUrl } from "../../Services/Utilities";
import { applyJob } from "../../Services/JobService";
import { useNavigate, useParams } from "react-router-dom";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { useSelector } from "react-redux";

const MAX_RESUME_BYTES = 2 * 1024 * 1024; // 2 MB

const ApplicationForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const user = useSelector((state: any) => state.user);
    const [preview, setPreview] = useState(false);
    const [submit, setSubmit] = useState(false);

    const form = useForm({
        mode: 'controlled',
        validateInputOnChange: true,
        initialValues: {
            name: '',
            email: '',
            phone: '',
            website: '',
            resume: null as File | null,
            coverLetter: ''
        },
        validate: {
            name: isNotEmpty('Name cannot be empty'),
            email: isEmail('Enter a valid email address'),
            phone: isNotEmpty('Phone cannot be empty'),
            website: (val: string) => {
                if (!val || !val.trim()) return 'Website cannot be empty';
                return sanitizeExternalUrl(val) ? null : 'Enter a valid http:// or https:// URL';
            },
            resume: (file: File | null) => {
                if (!file) return 'Resume cannot be empty';
                if (file.type !== 'application/pdf') return 'Only PDF files are allowed';
                if (file.size > MAX_RESUME_BYTES) return 'Resume must be smaller than 2 MB';
                return null;
            }
        }
    });

    const handlePreview = () => {
        form.validate();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!form.isValid()) return;
        setPreview(!preview);
    };

    const handleSubmit = async () => {
        const resumeFile = form.getValues().resume;
        if (!resumeFile) return;
        setSubmit(true);
        try {
            const resumeDataUrl = String(await getBase64(resumeFile));
            const applicant = {
                ...form.getValues(),
                website: sanitizeExternalUrl(form.getValues().website) || '',
                applicantId: user.id,
                resume: resumeDataUrl.split(',')[1]
            };
            await applyJob(id, applicant);
            setSubmit(false);
            successNotification("Success", "Application submitted successfully");
            navigate("/job-history");
        } catch (err: any) {
            setSubmit(false);
            errorNotification("Error", err?.response?.data?.errorMessage || "Failed to submit application.");
        }
    };

    return (
        <div>
            <LoadingOverlay
                className="!fixed"
                visible={submit}
                zIndex={1000}
                overlayProps={{ radius: 'sm', blur: 2 }}
                loaderProps={{ color: 'brightSun.4', type: 'bars' }}
            />
            <div className="text-xl font-semibold mb-5">Submit Your Application</div>
            <div className="flex flex-col gap-5">
                <div className="flex gap-10 [&>*]:w-1/2 sm-mx:[&>*]:!w-full sm-mx:flex-wrap md-mx:gap-5">
                    <TextInput {...form.getInputProps("name")} readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} label="Full Name" withAsterisk placeholder="Enter name" />
                    <TextInput {...form.getInputProps("email")} readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} label="Email" withAsterisk placeholder="Enter email" />
                </div>
                <div className="flex gap-10 [&>*]:w-1/2 sm-mx:[&>*]:!w-full sm-mx:flex-wrap md-mx:gap-5">
                    <NumberInput {...form.getInputProps("phone")} readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} label="Phone Number" withAsterisk placeholder="Enter Phone Number" hideControls min={0} max={9999999999} clampBehavior="strict" />
                    <TextInput {...form.getInputProps("website")} readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} label="Personal Website" withAsterisk placeholder="https://your-portfolio.com" />
                </div>
                <FileInput {...form.getInputProps("resume")} accept="application/pdf" readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} withAsterisk leftSection={<IconPaperclip stroke={1.5} />} label="Attach your CV (PDF, max 2 MB)" placeholder="Your CV" leftSectionPointerEvents="none" />
                <Textarea {...form.getInputProps("coverLetter")} readOnly={preview} variant={preview ? "unstyled" : "default"} className={preview ? "text-mine-shaft-300 font-semibold" : ""} withAsterisk placeholder="Type something about yourself..." label="Cover Letter" autosize minRows={4} />
                {!preview && <Button onClick={handlePreview} color="brightSun.4" variant="light">Preview</Button>}
                {preview && (
                    <div className="flex gap-10 [&>*]:w-1/2">
                        <Button fullWidth onClick={handlePreview} color="brightSun.4" variant="outline">Edit</Button>
                        <Button fullWidth onClick={handleSubmit} color="brightSun.4" variant="light">Submit</Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApplicationForm;
