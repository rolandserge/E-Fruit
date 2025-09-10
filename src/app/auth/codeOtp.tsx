import Logo from "../../components/logo";
import OtpInput from "../../components/optInput";
import AuthLayout from "../../layout/authLayout";

export default function CodeOtp() {

    const handleOtpComplete = (otp: string) => {
        console.log("OTP saisi :", otp);
      };

    return (
        <AuthLayout image="/assets/man-shopping.jpg">
            <form method="">
                <Logo />
                <div className="title">
                    <p>Code de verfication</p>
                    <span>Veuillez saisir le code que nous venons d'envoyer à l'adresse e-mail <span className="email">exemple@gmail.com</span></span>
                </div>
                <div className="otp">
                    <h3>Code *</h3>
                    <OtpInput length={6} onComplete={handleOtpComplete} />
                    <div className="resend-code">
                        Je n'ai pas reçu le code ? <button>Renvoyer le code</button>
                    </div>
                </div>
            </form>
        </AuthLayout>
    )
}