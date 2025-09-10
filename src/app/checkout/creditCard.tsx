import { useState } from "react";
import Button from "../../components/button";

export default function CreditCardModel() {  
    
    const [cardNumber, setCardNumber] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [cvv, setCvv] = useState("");
  
    // Fonction pour formater le numéro de carte (espaces tous les 4 chiffres)
    const formatCardNumber = (value: string) => {
      return value
        .replace(/\D/g, "") // Supprime les non-chiffres
        .replace(/(.{4})/g, "$1 ") // Ajoute un espace après chaque 4 chiffres
        .trim(); // Supprime l'espace final
    };
  
    // Fonction pour formater la date d'expiration (MM/YY)
    const formatExpiryDate = (value: string) => {
      return value
        .replace(/\D/g, "") // Supprime les non-chiffres
        .replace(/^(\d{2})(\d{0,2})/, "$1/$2") // Ajoute un "/" après le mois
        .trim();
    };

    return (
        <form action="">
            <div className="form-card">
                <label htmlFor="name">Nom du titulaire de la carte *</label>
                <input 
                    type="text"
                    placeholder="Ex: Serge-Roland"
                    required
                    id="name"
                />
            </div>
            <div className="form-card">
                <label htmlFor="number">Numéro de carte *</label>
                <input 
                    type="text"
                    placeholder="**** **** **** ****"
                    required
                    id="number"
                    value={cardNumber}
                    maxLength={19} // 16 chiffres + 3 espaces
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                />
            </div>
            <div className="form-card-flex">
                <div>
                    <label htmlFor="expiry">Date d'expiration *</label>
                    <input 
                        type="text"
                        placeholder="MM/YY"
                        required
                        id="expiry"
                        value={expiryDate}
                        maxLength={5} // MM/YY
                        onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                    />
                </div>
                <div>
                    <label htmlFor="cvv">CVV *</label>
                    <input 
                        type="password"
                        placeholder="***"
                        required
                        id="cvv"
                        value={cvv}
                        maxLength={3} // CVV à 3 chiffres
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                    />
                </div>
            </div>
            <div className="form-check">
                <input 
                    type="checkbox" 
                    name="" id="save" 
                />
                <label htmlFor="save">Enregistrer la carte pour les paiements futurs</label>
            </div>
            <div className="form-action">
                <Button
                    title="Ajouter la carte"
                    color="vert"
                    type="button"
                />
            </div>
        </form>
    );
}
