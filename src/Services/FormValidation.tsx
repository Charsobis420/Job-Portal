const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,15}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const signUpValidation = (name: string, value: string) => {
    switch (name) {
        case "name":
            if (value.trim().length === 0) return "Name is required.";
            return "";
        case "email":
            if (value.trim().length === 0) return "Email is required.";
            if (!EMAIL_REGEX.test(value)) return "Email is invalid.";
            return "";
        case "password":
            if (value.length === 0) return "Password is required.";
            if (!PASSWORD_REGEX.test(value)) {
                return "Password must be 8-15 characters with uppercase, lowercase, number, and special character.";
            }
            return "";
        default:
            return "";
    }
};

const loginValidation = (name: string, value: string) => {
    switch (name) {
        case "email":
            if (value.trim().length === 0) return "Email is required.";
            return "";
        case "password":
            if (value.length === 0) return "Password is required.";
            return "";
        default:
            return "";
    }
};

export { signUpValidation, loginValidation };
