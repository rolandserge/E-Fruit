import { useState } from "react";
import OrderSummary from "../../components/orderSummary";
import BannerLayout from "../../layout/bannerLayout";

export default function Checkout() {

    const [phoneNumber, setPhoneNumber] = useState("");

    const formatPhoneNumber = (value: string) => {
        return value
          .replace(/\D/g, "") // Supprime les non-chiffres
          .replace(/(\d{2})/g, "$1 ") // Ajoute un espace après chaque 2 chiffres
          .trimEnd(); // Supprime l'espace final s'il y en a un
      };

    return (
        <BannerLayout title="Caisse">
            <div className="checkout-container">
                <div className="billings-details">
                    <p>Detail de la facturation</p>
                    <div className="billing-forms">
                        <form action="">
                            <div className="form-card">
                                <div>
                                    <label htmlFor="name">Nom *</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ex: John" 
                                        id="name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName">Prenom *</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ex: Doe" 
                                        id="lastName"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-card">
                                <div>
                                    <label htmlFor="city">Ville *</label>
                                    <select name="" id="city" required>
                                        <option value="">Selectionner la ville</option>
                                        <option value="Yakro">Yakro</option>
                                        <option value="Bke">Bouaké</option>
                                        <option value="Yop">Yopougon</option>
                                        <option value="Koumassi">Koumassi</option>
                                        <option value="Marcory">Marcory</option>
                                        <option value="Treich">Treichville</option>
                                        <option value="Plateau">Plateau</option>
                                        <option value="Abobo">Abobo</option>
                                        <option value="Port-bouet">Port Bouet</option>
                                        <option value="Adjame">Adjamé</option>
                                        <option value="Cocody">Cocody</option>
                                        <option value="Bassam">Bassam</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="sector">Secteur *</label>
                                    <input 
                                        type="text" 
                                        placeholder="Ex: Broukro 2eme arret" 
                                        id="sector"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-card">
                                <div>
                                    <label htmlFor="phone">Telephone *</label>
                                    <input 
                                        type="text" 
                                        placeholder="XX XX XX XX XX" 
                                        id="phone"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
                                        maxLength={14}
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email">Email *</label>
                                    <input 
                                        type="email" 
                                        placeholder="Ex: exemple@gmail.com" 
                                        id="email"
                                        required 
                                    />
                                </div>
                            </div>
                            <div className="form-card-address">
                                <label htmlFor="name" className="address">Adresse de livraison *</label>
                                <div className="address-delivery">
                                    <div>
                                        <input 
                                            type="radio" 
                                            name="shipping" 
                                            checked
                                            id="shipping"
                                        />
                                        <label htmlFor="shipping">Identique à l'adresse de livraison</label>
                                    </div>
                                    <div>
                                        <input 
                                            type="radio" 
                                            name="shipping" 
                                            id="different"
                                        />
                                        <label htmlFor="different">Utiliser une adresse de livraison différente</label>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                
                <OrderSummary
                    buttonTitle="Procedé au payment"
                    toNext="/mode-paiement"
                />
            </div>
        </BannerLayout>
    )
}
