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
                    }, 1000);
                })
                .catch((err) => {
                    const msg = err?.response?.data?.errorMessage || "Unable to connect to the server. Please try again.";
                    errorNotification("Login Failed", msg);
                    setLoading(false);
                });
        }
    };

    return (
        <>
            <LoadingOverlay
                visible={loading}
                zIndex={1000}
                overlayProps={{ radius: 'sm', blur: 2 }}
                loaderProps={{ color: 'brightSun.4', type: 'bars' }}
            />
            <div className="w-1/2 sm-mx:w-full px-20 bs-mx:px-10 md-mx:px-5 flex flex-col justify-center gap-3">
                <div className="text-2xl font-semibold">Login</div>
                <TextInput
                    value={data.email}
                    error={formError.email}
                    name="email"
                    onChange={handleChange}
                    withAsterisk
                    leftSection={<IconAt style={{ width: rem(16), height: rem(16) }} />}
                    label="Email"
                    placeholder="Your email"
                />
                <PasswordInput
                    value={data.password}
                    error={formError.password}
                    name="password"
                    onChange={handleChange}
                    withAsterisk
                    leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />}
                    label="Password"
                    placeholder="Password"
                />
                <Button loading={loading} onClick={handleSubmit} autoContrast variant="filled">Login</Button>
                <div className="text-center sm-mx:text-sm xs-mx:text-xs">
                    Don't have an account?{" "}
                    <span
                        className="text-gold-400 hover:underline cursor-pointer"
                        onClick={() => { navigate("/signup"); setFormError(form); setData(form); }}
                    >
                        Sign Up
                    </span>
                </div>
                <div onClick={open} className="text-gold-400 sm-mx:text-sm xs-mx:text-xs hover:underline cursor-pointer text-center">
                    Forgot Password?
                </div>
            </div>
            <ResetPassword opened={opened} close={close} />
        </>
    );
};

export default Login;
