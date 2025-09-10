import { ImageUp } from "lucide-react";
import Logo from "../../components/logo";
import AuthLayout from "../../layout/authLayout";

export default function CompleteSignUp() {

    return (
        <AuthLayout image="/assets/man-shopping.jpg">
            <form action="">
                <Logo />
                <div className="title">
                    <p>Complétez votre profil</p>
                    <span>Ne vous inquiétez pas, vous êtes le seul à pouvoir consulter vos données personnelles.</span>
                </div>
                <div className="form">
                    <div className='form-card'>
                        <label htmlFor="file">Photo de profil (Facultatif) *</label>
                        <div className="file-card">
                            <div className="file-input">
                                <input 
                                    type="file"
                                    required
                                    id="file"
                                />
                            </div>
                            <div className="file-sub">
                                <div className="card-icon">
                                    <ImageUp className="icon" size={30} strokeWidth={1} />
                                </div>
                                <p>Glisser une photo</p>
                                <span>Parcourir</span>
                            </div>
                        </div>
                    </div>
                    <div className="form-card">
                        <label htmlFor="phone">Telephone *</label>
                        <input 
                            type="number"
                            placeholder="Entrer le numéro de telephone"
                            required
                            id="phone"
                        />
                    </div>
                    <div className="form-card">
                        <label htmlFor="gender">Genre *</label>
                        <select required>
                            <option value="">Selectionner le genre</option>
                            <option value="Homme">Homme</option>
                            <option value="Femme">Femme</option>
                        </select>
                    </div>
                </div>
                <div className="action">
                    <button type="submit">Profil complet</button>
                </div>
            </form>
        </AuthLayout>
    )
}
