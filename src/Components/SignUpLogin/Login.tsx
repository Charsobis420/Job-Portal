import { Button, LoadingOverlay, PasswordInput, rem, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginValidation } from "../../Services/FormValidation";
import { useDisclosure } from "@mantine/hooks";
import ResetPassword from "./ResetPassword";
import { useDispatch } from "react-redux";
import { setUser } from "../../Slices/UserSlice";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { setJwt } from "../../Slices/JwtSlice";
import { loginUser } from "../../Services/AuthService";
import { jwtDecode } from "jwt-decode";

const Login = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const form = { email: "", password: "" };
    const [data, setData] = useState<{ [key: string]: string }>(form);
    const [formError, setFormError] = useState<{ [key: string]: string }>(form);
    const [opened, { open, close }] = useDisclosure(false);
    const navigate = useNavigate();

    const handleChange = (event: any) => {
        setFormError({ ...formError, [event.target.name]: "" });
        setData({ ...data, [event.target.name]: event.target.value });
    };

    const handleSubmit = () => {
        let valid = true;
        const newFormError: { [key: string]: string } = {};
        for (const key in data) {
            newFormError[key] = loginValidation(key, data[key]);
            if (newFormError[key]) valid = false;
        }
        setFormError(newFormError);
        if (valid) {
            setLoading(true);
            loginUser({ email: data.email.trim(), password: data.password })
                .then((res) => {
                    successNotification("Login Successful", "Redirecting to home page...");
                    dispatch(setJwt(res.jwt));
                    const decoded: any = jwtDecode(res.jwt);
                    dispatch(setUser({ ...decoded, email: decoded.sub }));
                    setTimeout(() => {
                        setLoading(false);
                        navigate("/");
                    }, 900);
                })
                .catch((err) => {
                    const msg = err?.response?.data?.errorMessage || "Unable to connect to the server. Please try again.";
                    errorNotification("Login Failed", msg);
                    setLoading(false);
                });
        }
    };

    const fillDemo = (email: string) => {
        setData({ email, password: "Demo@1234" });
        setFormError(form);
    };

    return (
        <>
            <LoadingOverlay
                visible={loading}
                zIndex={1000}
                overlayProps={{ radius: 'sm', blur: 2 }}
                loaderProps={{ color: 'brightSun', type: 'bars' }}
            />
            <div className="w-full max-w-md bg-mine-shaft-900 border border-mine-shaft-700/60 rounded-3xl p-8 shadow-card-soft flex flex-col gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-mine-shaft-100">Welcome back</h1>
                    <p className="text-sm text-mine-shaft-300 mt-1">Sign in to your JobHook account</p>
                </div>
                <TextInput
                    value={data.email}
                    error={formError.email}
                    name="email"
                    onChange={handleChange}
                    withAsterisk
                    leftSection={<IconAt style={{ width: rem(16), height: rem(16) }} />}
                    label="Email"
                    placeholder="you@example.com"
                />
                <PasswordInput
                    value={data.password}
                    error={formError.password}
                    name="password"
                    onChange={handleChange}
                    onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                    withAsterisk
                    leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
                    label="Password"
                    placeholder="Password"
                />
                <Button
                    loading={loading}
                    onClick={handleSubmit}
                    variant="gradient"
                    gradient={{ from: "indigo", to: "violet", deg: 120 }}
                    size="md"
                    radius="xl"
                    className="mt-1 force-white-text"
                >
                    Login
                </Button>

                <div className="pt-2 border-t border-mine-shaft-700/60">
                    <div className="text-xs text-mine-shaft-400 text-center mb-2">Quick demo accounts</div>
                    <div className="grid grid-cols-2 gap-2">
                        <Button size="xs" variant="light" color="brightSun" radius="lg" onClick={() => fillDemo("demo.applicant@jobhook.demo")}>
                            Applicant Demo
                        </Button>
                        <Button size="xs" variant="light" color="cyan" radius="lg" onClick={() => fillDemo("demo.employer@jobhook.demo")}>
                            Employer Demo
                        </Button>
                    </div>
                </div>

                <div className="text-center text-sm text-mine-shaft-300">
                    Don't have an account?{" "}
                    <span
                        className="text-gold-400 font-semibold hover:underline cursor-pointer"
                        onClick={() => { navigate("/signup"); setFormError(form); setData(form); }}
                    >
                        Sign Up
                    </span>
                </div>
                <div onClick={open} className="text-gold-400 text-sm hover:underline cursor-pointer text-center font-medium">
                    Forgot Password?
                </div>
            </div>
            <ResetPassword opened={opened} close={close} />
        </>
    );
};

export default Login;
