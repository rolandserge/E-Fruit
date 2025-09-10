import { Banknote, CreditCard } from "lucide-react";
import OrderSummary from "../../components/orderSummary";
import BannerLayout from "../../layout/bannerLayout";
import CreditCardModel from "./creditCard";

export default function PayementMode() {

    return (
        <BannerLayout title="Caisse">
            <div className="paymentMode-container">
                <div className="infos-payement">
                    <div className="title">
                        <p>Selectionner le mode de paiement</p>
                    </div>
                    <div className="container-paiement">
                        <div className="card">
                            <div className="radio-card">
                                <input 
                                    type="radio" 
                                    name="cashcard" id="cash"
                                />
                            </div>
                            <label htmlFor="cash" className="cash">
                                <Banknote fill="#208454" className="icon" />
                                Paiement a la livraison
                            </label>
                        </div>
                        <div className="card">
                            <div className="radio-card">
                                <input 
                                    type="radio" 
                                    name="cashcard" id="card" 
                                />
                            </div>
                            <div className="creditCard">
                                <label htmlFor="card" className="cash">
                                    <CreditCard fill="#208454" className="icon" />
                                    Ajouter une nouvelle carte de crédit/débit
                                </label>
                                <CreditCardModel />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="totalCommande">
                    <OrderSummary
                        buttonTitle="Confirmer le paiement"
                        toNext="/finalisation-commande"
                    />
                </div>
            </div>
        </BannerLayout>
    );
}
