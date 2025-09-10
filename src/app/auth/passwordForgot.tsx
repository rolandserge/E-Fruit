import { Link } from "react-router-dom";
import Logo from "../../components/logo";
import AuthLayout from "../../layout/authLayout";

export default function PasswordForgot() {

    return (
        <AuthLayout image="/assets/man-shopping.jpg">
            <form action="">
                <Logo />
                <div className="title">
                    <p>Complétez votre profil</p>
                    <span>Ne vous inquiétez pas, vous êtes le seul à pouvoir consulter vos données personnelles.</span>
                </div>
                <div className="form">
                    <div className="form-card">
                        <label htmlFor="email">Email *</label>
                        <input 
                            type="email"
                            placeholder="Entrer l'adresse mail"
                            required
                            id="email"
                        />
                    </div>
                </div>
                <div className="action">
                    <button type="submit">Soumettre</button>
                    <p className="noCompte">Vous avez déjà un compte ? <Link to="/auth/sign-in" className="signIn">Se connecter</Link></p>
                </div>
            </form>
        </AuthLayout>
    )
}
