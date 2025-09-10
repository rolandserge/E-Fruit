import { useState } from "react"
import AuthLayout from "../../layout/authLayout"
import Logo from "../../components/logo"
import Button from "../../components/button"
import { Eye, EyeOff } from "lucide-react"

export default function SetPassword() {

    const [showPassword, setShowPassword] = useState(false)
    const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)

    return (
        <AuthLayout image="/assets/man-shopping.jpg">
            <form action="">
                <Logo />
                <div className="title">
                    <p>Définir un nouveau mot de passe</p>
                    <span>Doit contenir au moins 8 caractères</span>
                </div>
                <div className="form">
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
                    <div className="form-card">
                        <label htmlFor="passwordConfirm">Confirmer le mot de passe *</label>
                        <div className="password">
                            <input 
                                type={showPasswordConfirm ? "text" : "password"}
                                placeholder="Entrer le mot de passe"
                                required 
                                id="passwordConfirm"
                            />
                            <div 
                                className="card-icon"
                                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                            >
                                {showPasswordConfirm ? <EyeOff className="icon" size={21} /> : <Eye className="icon" size={21} />}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="action">
                  <Button
                    title="Réinitialiser le mot de passe"
                    color="vert"
                    type="button"
                    width
                  />
                </div>
            </form>
        </AuthLayout>
    )
}
