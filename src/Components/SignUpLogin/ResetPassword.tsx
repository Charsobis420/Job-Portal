import { Button, Modal, PasswordInput, PinInput, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { useState } from "react";
import { changePass, sendOtp, verifyOtp } from "../../Services/UserService";
import { signUpValidation } from "../../Services/FormValidation";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { useInterval } from "@mantine/hooks";

const ResetPassword = (props: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passErr, setPassErr] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [resetToken, setResetToken] = useState("");
  const [resendLoader, setResendLoader] = useState(false);
  const [seconds, setSeconds] = useState(60);

  const interval = useInterval(() => {
    setSeconds((s) => {
      if (s <= 1) {
        setResendLoader(false);
        interval.stop();
        return 60;
      }
      return s - 1;
    });
  }, 1000);

  const handleSendOtp = () => {
    const emailErr = signUpValidation("email", email.trim());
    if (emailErr) {
      errorNotification("Invalid Email", emailErr);
      return;
    }
    setOtpSending(true);
    sendOtp(email.trim())
      .then(() => {
        successNotification("OTP Sent Successfully", "Enter the 6-digit OTP sent to your email.");
        setOtpSent(true);
        setOtpSending(false);
        setSeconds(60);
        setResendLoader(true);
        interval.start();
      })
      .catch((err) => {
        setOtpSending(false);
        const msg = err?.response?.data?.errorMessage || "Unable to send OTP right now.";
        errorNotification("OTP Sending Failed", msg);
      });
  };

  const handleVerifyOtp = (otp: string) => {
    verifyOtp(email.trim(), otp)
      .then((res) => {
        if (!res?.resetToken) {
          errorNotification("OTP Verification Failed", "Missing reset verification token.");
          return;
        }
        successNotification("OTP Verified", "Enter your new password.");
        setResetToken(res.resetToken);
        setVerified(true);
        interval.stop();
      })
      .catch((err) => {
        const msg = err?.response?.data?.errorMessage || "OTP verification failed.";
        errorNotification("OTP Verification Failed", msg);
      });
  };

  const resendOtp = () => {
    if (resendLoader) return;
    handleSendOtp();
  };

  const changeEmail = () => {
    setOtpSent(false);
    setResendLoader(false);
    setSeconds(60);
    setVerified(false);
    setResetToken("");
    setPassword("");
    setPassErr("");
    interval.stop();
  };

  const handleResetPassword = () => {
    const err = signUpValidation("password", password);
    setPassErr(err);
    if (err || !resetToken) return;
    changePass(email.trim(), password, resetToken)
      .then(() => {
        successNotification("Password Changed", "Login with your new password.");
        changeEmail();
        setEmail("");
        props.close();
      })
      .catch((error) => {
        const msg = error?.response?.data?.errorMessage || "Password reset failed.";
        errorNotification("Password Reset Failed", msg);
      });
  };

  return (
    <Modal opened={props.opened} onClose={() => { changeEmail(); props.close(); }} title="Reset Password">
      <div className="flex flex-col gap-6">
        <TextInput
          value={email}
          name="email"
          size="md"
          disabled={otpSent}
          onChange={(e) => setEmail(e.target.value)}
          withAsterisk
          leftSection={<IconAt size={16} />}
          label="Email"
          placeholder="Your email"
          rightSection={
            <Button
              loading={otpSending && !otpSent}
              size="xs"
              className="mr-1"
              onClick={handleSendOtp}
              autoContrast
              disabled={email.trim() === "" || otpSent}
              variant="filled"
            >
              Send OTP
            </Button>
          }
          rightSectionWidth={95}
        />
        {otpSent && !verified && (
          <PinInput onComplete={handleVerifyOtp} length={6} className="mx-auto" size="md" gap="lg" type="number" />
        )}
        {otpSent && !verified && (
          <div className="flex gap-2">
            <Button fullWidth loading={otpSending} color="brightSun.4" onClick={resendOtp} disabled={resendLoader} autoContrast variant="light">
              {resendLoader ? `Resend (${seconds}s)` : "Resend"}
            </Button>
            <Button fullWidth onClick={changeEmail} autoContrast variant="filled">Change Email</Button>
          </div>
        )}
        {verified && (
          <PasswordInput
            value={password}
            error={passErr}
            name="password"
            onChange={(e) => {
              setPassword(e.target.value);
              setPassErr(signUpValidation("password", e.target.value));
            }}
            withAsterisk
            leftSection={<IconLock size={16} />}
            label="New Password"
            placeholder="New password"
          />
        )}
        {verified && (
          <Button onClick={handleResetPassword} disabled={Boolean(passErr) || !password} autoContrast variant="filled">
            Change Password
          </Button>
        )}
      </div>
    </Modal>
  );
};

export default ResetPassword;
