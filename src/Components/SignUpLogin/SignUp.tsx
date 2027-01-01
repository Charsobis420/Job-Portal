import { Anchor, Button, Checkbox, Group, LoadingOverlay, PasswordInput, Radio, rem, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../Services/UserService";
import { signUpValidation } from "../../Services/FormValidation";
import { errorNotification, successNotification } from "../../Services/NotificationService";

const SignUp = () => {
    const form = {
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        accountType: "APPLICANT"
    };
    const [data, setData] = useState<{ [key: string]: string }>(form);
    const [formError, setFormError] = useState<{ [key: string]: string }>(form);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [termsError, setTermsError] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleChange = (event: any) => {
        if (typeof event === "string") {
            setData({ ...data, accountType: event });
            return;
        }
        const name = event.target.name;
        const value = event.target.value;
        setData({ ...data, [name]: value });
        const nextErrors: { [key: string]: string } = { ...formError, [name]: signUpValidation(name, value) };
        if (name === "password" && data.confirmPassword !== "") {
            nextErrors.confirmPassword = data.confirmPassword !== value ? "Passwords do not match" : "";
        }
        if (name === "confirmPassword") {
            nextErrors.confirmPassword = !value
                ? "Please confirm your password."
                : data.password !== value
                ? "Passwords do not match"
                : "";
        }
        setFormError(nextErrors);
    };

    const handleSubmit = () => {
        let valid = true;
        const newFormError: { [key: string]: string } = {};
        for (const key in data) {
            if (key === "accountType") continue;
            if (key !== "confirmPassword") {
                newFormError[key] = signUpValidation(key, data[key]);
            } else if (!data[key]) {
                newFormError[key] = "Please confirm your password.";
            } else if (data[key] !== data["password"]) {
                newFormError[key] = "Passwords do not match";
            }
            if (newFormError[key]) valid = false;
        }
        setFormError(newFormError);
        if (!acceptedTerms) {
            setTermsError("Please accept the terms & conditions.");
            valid = false;
        } else {
            setTermsError("");
        }
        if (!valid) return;

        setLoading(true);
        const { confirmPassword, ...payload } = data;
        registerUser({ ...payload, name: payload.name.trim(), email: payload.email.trim() })
            .then(() => {
                setData(form);
                setAcceptedTerms(false);
                successNotification("Registered Successfully", "Redirecting to login page...");
                setTimeout(() => {
                    setLoading(false);
                    navigate("/login");
                }, 900);
            })
            .catch((err) => {
                setLoading(false);
                const msg = err?.response?.data?.errorMessage || "Unable to connect to the server. Please try again.";
                errorNotification("Registration Failed", msg);
            });
    };

    return (
        <>
            <LoadingOverlay
                visible={loading}
                zIndex={1000}
                overlayProps={{ radius: 'sm', blur: 2 }}
                loaderProps={{ color: 'brightSun', type: 'bars' }}
            />
            <div className="w-full max-w-md bg-mine-shaft-900 border border-mine-shaft-700/60 rounded-3xl p-8 shadow-card-soft flex flex-col gap-3.5">
                <div>
                    <h1 className="text-2xl font-bold text-mine-shaft-100">Create account</h1>
                    <p className="text-sm text-mine-shaft-300 mt-1">Start hiring or applying in seconds</p>
                </div>
                <TextInput value={data.name} error={formError.name} name="name" onChange={handleChange} withAsterisk label="Full Name" placeholder="Your name" />
                <TextInput value={data.email} error={formError.email} name="email" onChange={handleChange} withAsterisk leftSection={<IconAt style={{ width: rem(16), height: rem(16) }} />} label="Email" placeholder="you@example.com" />
                <PasswordInput value={data.password} error={formError.password} name="password" onChange={handleChange} withAsterisk leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />} label="Password" placeholder="Password" />
                <PasswordInput value={data.confirmPassword} error={formError.confirmPassword} name="confirmPassword" onChange={handleChange} withAsterisk leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />} label="Confirm Password" placeholder="Confirm password" />
                <Radio.Group value={data.accountType} onChange={handleChange} label="I am a" withAsterisk>
                    <Group mt="xs" grow>
                        <Radio className="py-3 px-4 border hover:bg-mine-shaft-800/70 has-[:checked]:bg-gold-400/10 has-[:checked]:border-gold-400 border-mine-shaft-700 rounded-xl transition" value="APPLICANT" label="Applicant" />
                        <Radio className="py-3 px-4 border hover:bg-mine-shaft-800/70 has-[:checked]:bg-gold-400/10 has-[:checked]:border-gold-400 border-mine-shaft-700 rounded-xl transition" value="EMPLOYER" label="Employer" />
                    </Group>
                </Radio.Group>
                <Checkbox
                    checked={acceptedTerms}
                    onChange={(event) => {
                        setAcceptedTerms(event.currentTarget.checked);
                        if (event.currentTarget.checked) setTermsError("");
                    }}
                    error={termsError}
                    label={<span className="text-sm text-mine-shaft-300">I accept <Anchor>terms & conditions</Anchor></span>}
                />
                <Button
                    loading={loading}
                    onClick={handleSubmit}
                    variant="gradient"
                    gradient={{ from: "indigo", to: "violet", deg: 120 }}
                    size="md"
                    radius="xl"
                    className="force-white-text"
                >
                    Sign Up
                </Button>
                <div className="text-center text-sm text-mine-shaft-300">
                    Already have an account?{" "}
                    <span
                        className="text-gold-400 font-semibold hover:underline cursor-pointer"
                        onClick={() => { navigate("/login"); setFormError(form); setData(form); }}
                    >
                        Login
                    </span>
                </div>
            </div>
        </>
    );
};

export default SignUp;
