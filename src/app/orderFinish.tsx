import BannerLayout from "../layout/bannerLayout"
import { Check } from "lucide-react"
import Button from "../components/button"
export default function OrderFinish() {

    return (
        <BannerLayout title="Commande terminée">
            <div className="order-completed-container">
                <div className="en-tete">
                    <div className="check">
                        <Check className="icon" />
                    </div>
                    <p>Votre commande est terminée !</p>
                    <span>Nous vous remercions. Votre commande a bien été reçue.</span>
                </div>
                <div className="order-reference">
                    <div>
                        <span>Commande ID</span>
                        <p>#SDGT1254FD</p>
                    </div>
                    <div>
                        <span>Methode de paiement</span>
                        <p>PayPal</p>
                    </div>
                    <div>
                        <span>Transaction ID</span>
                        <p>TSDGT42FD</p>
                    </div>
                    <div>
                        <span>Estimation de Livraison</span>
                        <p>28 Fev 2025</p>
                    </div>
                    <div>
                        <Button
                            title="Telecharger la facture"
                            color="vert"
                            type="button"
                        />
                    </div>
                </div>
                <div className="order-detail">
                    <div className="title">
                        <p>Detail de la commande</p>
                    </div>
                    <div className='order-products'>
                        <div className="intro">
                            <p>Produits</p>
                            <p>Sous total</p>
                        </div>
                        <div className="products">
                            <div className="card">
                                <div className="name">
                                    <div className="image">
                                        <img 
                                            src="/assets/produits/banane.png" 
                                            alt="image du produit" 
                                        />
                                    </div>
                                    <div className="info">
                                        <p>Oranges</p>
                                        <span>500 g</span>
                                    </div>
                                </div>
                                <div className="price">
                                    <p>12 000 F</p>
                                </div>
                            </div>
                            <div className="card">
                                <div className="name">
                                    <div className="image">
                                        <img 
                                            src="/assets/produits/tomate.png" 
                                            alt="image du produit" 
                                        />
                                    </div>
                                    <div className="info">
                                        <p>Oranges</p>
                                        <span>500 g</span>
                                    </div>
                                </div>
                                <div className="price">
                                    <p>12 000 F</p>
                                </div>
                            </div>
                            <div className="card">
                                <div className="name">
                                    <div className="image">
                                        <img 
                                            src="/assets/produits/banane.png" 
                                            alt="image du produit" 
                                        />
                                    </div>
                                    <div className="info">
                                        <p>Oranges</p>
                                        <span>500 g</span>
                                    </div>
                                </div>
                                <div className="price">
                                    <p>12 000 F</p>
                                </div>
                            </div>
                        </div>
                        <div className="summary">
                            <div className="sub-total">
                                <div>
                                    <p>Livraison</p>
                                    <p>0 F</p>
                                </div>
                                <div>
                                    <p>Taxes</p>
                                    <p>0 F</p>
                                </div>
                                <div>
                                    <p>Coupon de réduction</p>
                                    <p>- 2000 F</p>
                                </div>
                            </div>
                            <div className="totaux">
                                <p>Total</p>
                                <p>100 000 F</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </BannerLayout>
    )
}