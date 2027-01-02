import { IconAnchor, IconArrowLeft, IconMoon, IconSun } from "@tabler/icons-react";
import { useLocation, useNavigate } from "react-router-dom";
import Login from "../Components/SignUpLogin/Login";
import SignUp from "../Components/SignUpLogin/SignUp";
import { ActionIcon, Button, Tooltip } from "@mantine/core";
import { useThemeToggle } from "../hooks/useThemeToggle";

const SignUpPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { isDark, toggleTheme } = useThemeToggle();
    const isSignUp = location.pathname === "/signup";

    return (
        <div className="min-h-screen w-full bg-mine-shaft-950 hero-gradient-bg font-['poppins'] overflow-x-hidden relative flex flex-col">
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                <Button
                    size="sm"
                    color="brightSun"
                    radius="xl"
                    onClick={() => navigate("/")}
                    leftSection={<IconArrowLeft size={16} />}
                    variant={isDark ? "light" : "white"}
                    className="shadow-md !bg-mine-shaft-900/95 border border-mine-shaft-700/60"
                >
                    Home
                </Button>
                <Tooltip label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"} withArrow>
                    <ActionIcon
                        onClick={toggleTheme}
                        variant="default"
                        size="lg"
                        radius="xl"
                        aria-label="Toggle color theme"
                        className="shadow-md !bg-mine-shaft-900/95 !border-mine-shaft-700/60"
                    >
                        {isDark ? <IconSun size={18} className="text-indigo-300" /> : <IconMoon size={18} className="text-indigo-600" />}
                    </ActionIcon>
                </Tooltip>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-screen w-full">
                {/* Brand showcase panel */}
                <div className={`hidden md:flex flex-col items-center justify-center gap-6 p-12 bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 text-white force-white-text relative overflow-hidden ${isSignUp ? "md:order-2" : "md:order-1"}`}>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_25%,white,transparent_50%)]" />
                    <div className="relative flex gap-3 items-center">
                        <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-md">
                            <IconAnchor className="h-12 w-12 text-white force-white-text" stroke={2.2} />
                        </div>
                        <div className="text-5xl font-bold tracking-tight text-white force-white-text">JobHook</div>
                    </div>
                    <p className="relative text-xl font-medium text-indigo-100 text-center max-w-md force-white-text">
                        Connect with top engineering, design, and product teams. One modern platform for talent and employers.
                    </p>
                    <div className="relative flex gap-6 text-center mt-2">
                        <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md">
                            <div className="text-2xl font-bold text-white force-white-text">18+</div>
                            <div className="text-xs text-indigo-100 force-white-text">Active Roles</div>
                        </div>
                        <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md">
                            <div className="text-2xl font-bold text-white force-white-text">9</div>
                            <div className="text-xs text-indigo-100 force-white-text">Top Companies</div>
                        </div>
                        <div className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md">
                            <div className="text-2xl font-bold text-white force-white-text">JWT</div>
                            <div className="text-xs text-indigo-100 force-white-text">Secured API</div>
                        </div>
                    </div>
                </div>

                {/* Auth form panel */}
                <div className={`flex items-center justify-center w-full py-12 px-4 ${isSignUp ? "md:order-1" : "md:order-2"}`}>
                    {isSignUp ? <SignUp /> : <Login />}
                </div>
            </div>
        </div>
    );
};

export default SignUpPage;
