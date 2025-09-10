import { Eye, EyeOff } from "lucide-react";
import Button from "../../components/button";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function PasswordManager() {

    const [showPassword, setShowPassword] = useState(false)
    const [showPasswordNew, setShowPasswordNew] = useState(false)
    const [showPasswordNewConfirm, setShowPasswordNewConfirm] = useState(false)

    return (
        <div className='password-manager'>
            <form action="">
                <div className="form-card">
                    <label htmlFor="password">Mot de passe *</label>
                    <div className="password-card">
                        <input 
                           type={showPassword ? "text" : "password"}
                            placeholder="Entrer votre mot de passe"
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
                   <Link to="#" className="forgot">Mot de passe oublié ?</Link>
                </div>
                <div className="form-card">
                    <label htmlFor="passwordNew">Nouveau mot de passe *</label>
                    <div className="password-card">
                        <input 
                            type={showPasswordNew ? "text" : "password"}
                            placeholder="Entrer votre mot de passe"
                            required
                            id="passwordNew"
                        />
                        <div 
                            onClick={() => setShowPasswordNew(!showPasswordNew)}
                            className="card-icon"
                        >
                            {showPasswordNew ? <EyeOff className="icon" size={21} /> : <Eye size={21} className="icon" />}
                        </div>
                    </div>
                </div>
                <div className="form-card">
                    <label htmlFor="passwordNewConfirm">Confirmé le nouveau mot de passe *</label>
                    <div className="password-card">
                        <input 
                            type={showPasswordNewConfirm ? "text" : "password"}
                            placeholder="Entrer votre mot de passe"
                            required
                            id="passwordNewConfirm"
                        />
                        <div 
                            className="card-icon"
                            onClick={() => setShowPasswordNewConfirm(!showPasswordNewConfirm)}
                        >
                            {showPasswordNewConfirm ? <EyeOff className="icon" size={21} /> : <Eye className="icon" size={21} />}
                        </div>
                    </div>
                </div>
                <div className="action">
                    <Button
                        title="Mise à jour du mot de passe"
                        type="button"
                        color="vert"
                    />
                </div>
            </form>
        </div>
    ) 
}
