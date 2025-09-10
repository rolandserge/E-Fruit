import { useState } from "react";
import Logo from "../../components/logo";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import { IconBrandGoogle } from "@tabler/icons-react";
import AuthLayout from "../../layout/authLayout";

export default function SignUp() {

    const [showPassword, setShowPassword] = useState(false)

    return (
        <AuthLayout image="/assets/man-shopping.jpg">
            <form action="">
                <Logo />
                <div className="title">
                    <p>Inscription</p>
                    <span>Remplissez vos coordonnées ci-dessous ou inscrivez-vous avec votre compte social</span>
                </div>
                <div className="form">
                    <div className="form-card-flex">
                        <div className='form-card'>
                            <label htmlFor="firstName">Nom *</label>
                            <input 
                                type="text"
                                placeholder="Entrer le nom"
                                required
                                id="firstName"
                            />
                        </div>
                        <div className="form-card">
                            <label htmlFor="lastName">Prenom *</label>
                            <input 
                                type="text"
                                placeholder="Entrer le prenom"
                                required
                                id="lastName"
                            />
                        </div>
                    </div>
                    <div className="form-card">
                        <label htmlFor="email">Email *</label>
                        <input 
                            type="email"
                            placeholder="Entrer l'adresse email"
                            required 
                            id="email"
                        />
                    </div>
                    <div className="form-card">
                        <label htmlFor="password">Mot de passe *</label>
                        <div className="password">
                            <input 
                                type={showPassword ? "text" : "password"}
                                placeholder="Entrer le mot de passe"
                                required 
                                id="password"
                            />
                            <div 
                                className="card-icon"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff className="icon" size={21} /> : <Eye className="icon" size={21} />}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="action">
                    <button type="submit">S'inscrire</button>
                    <div className="separator">
                        <div className="trait" />
                        <p>Ou inscrivez-vous avec</p>
                        <div className="trait" />
                    </div>
                    <button type="button" className="google">
                        <div className="icon-card">
                            <IconBrandGoogle />
                        </div>
                        Se connecter avec Google                       
                    </button>
                    <p className="noCompte">Vous avez déjà un compte ? <Link to="/auth/sign-in" className="signIn">Se connecter</Link></p>
                </div>
            </form>
        </AuthLayout>
    )
}
