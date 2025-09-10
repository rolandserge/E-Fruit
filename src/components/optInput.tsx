import { useState, useRef } from "react";
import Button from "./button";

interface OtpInputProps {
  length: number;
  onComplete: (otp: string) => void;
}

const OtpInput = ({ length, onComplete }: OtpInputProps) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(length).fill(null));

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return; // Accepter seulement les chiffres

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus(); // Passer à la case suivante
    }

    if (newOtp.every((digit) => digit !== "")) {
      onComplete(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus(); // Retour en arrière
    }
  };

  return (
    <div className="otpContainer">
      <div className="otpForms">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            maxLength={1}
            value={digit}
            placeholder="-"
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="otpInput"
          />
        ))}

      </div>
      <Button
        title="Vérification"
        color="vert"
        type="button"
        width
      />
    </div>
  );
};

export default OtpInput;
