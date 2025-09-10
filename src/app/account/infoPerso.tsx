import { PencilLine } from "lucide-react";
import Button from "../../components/button";
import { Link } from "react-router-dom";

export default function InfoPerso() {

    return (
        <div className="info-perso">
            <div className="profile">
                <img 
                    src="/assets/placeholder.jpg" 
                    alt="Image de profil"
                />
                <Link to="#" className="edit">
                    <PencilLine size={20} className="icon" />
                </Link>
            </div>
            <div className="forms">
                <form action="">
                    <div className="card-flex">
                        <div>
                            <label htmlFor="lastName">Nom *</label>
                            <input 
                                type="text"
                                placeholder="Ex: Doe"
                                defaultValue="Doe"
                                required
                                id="lastName"
                            />
                        </div>
                        <div>
                            <label htmlFor="firstName">Prenom *</label>
                            <input 
                                type="text"
                                placeholder="Ex: John"
                                defaultValue="John"
                                required
                                id="firstName"
                            />
                        </div>
                    </div>
                    <div className="card">
                        <label htmlFor="email">Email *</label>
                        <input 
                            type="email"
                            placeholder="Ex: example@gmail.com"
                            defaultValue="example@gmail.com"
                            required
                            id="email"
                        />
                    </div>
                    <div className="card">
                        <label htmlFor="phone">Telephone *</label>
                        <input 
                            type="number"
                            placeholder="Ex: 0704219195"
                            defaultValue="0704219195"
                            required
                            id="phone"
                        />
                    </div>
                    <div className="card">
                        <label htmlFor="gender">Genre *</label>
                        <select required name="gender">
                            <option value="Homme">Homme</option>
                            <option value="Femme">Femme</option>
                        </select>
                    </div>
                    <div className="action">
                        <Button
                            type="button"
                            title="Mise à jour des infos"
                            color="vert"
                        />
                    </div>
                </form>
            </div>
        </div>
    )
}
