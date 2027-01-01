import { Button, TextInput } from "@mantine/core";
import { useState } from "react";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { signUpValidation } from "../../Services/FormValidation";

const Subscribe = () => {
    const [email, setEmail] = useState("");

    const handleSubscribe = () => {
        const err = signUpValidation("email", email.trim());
        if (err) {
            errorNotification("Invalid Email", err);
            return;
        }
        successNotification("Subscribed!", "You'll receive curated job alerts in your inbox.");
        setEmail("");
    };

    return (
        <section className="py-12 px-6 lg:px-10 max-w-7xl mx-auto">
            <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="text-3xl md-mx:text-2xl font-bold text-white force-white-text text-center lg:text-left max-w-lg">
                    Never miss your next{" "}
                    <span className="underline decoration-cyan-300 decoration-4 underline-offset-4">
                        big opportunity
                    </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md bg-white/15 backdrop-blur-md p-2 rounded-2xl border border-white/25">
                    <TextInput
                        value={email}
                        onChange={(e) => setEmail(e.currentTarget.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                        className="flex-1 [&_input]:!text-white [&_input::placeholder]:!text-indigo-100 font-medium"
                        variant="unstyled"
                        px="sm"
                        placeholder="you@example.com"
                        size="md"
                    />
                    <Button
                        onClick={handleSubscribe}
                        radius="xl"
                        size="md"
                        variant="white"
                        color="indigo"
                        className="shrink-0 font-semibold"
                    >
                        Subscribe
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Subscribe;
