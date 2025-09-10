import Button from "../../components/button";

export default function Order() {

    return (
        <div className="order-users">
            <div className="title">
                <p className="order">Commandes (2)</p>
                <div className="sort">
                    <p>Trier par :</p>
                    <select>
                        <option>Tous</option>
                        <option>Date</option>
                        <option>Status</option>
                    </select>
                </div>
            </div>
            <div className="container-order">
                <div className="card-order">
                    <div className="card-head">
                        <div className="head">
                            <span>ID</span>
                            <p>#SDGT1254FD</p>
                        </div>
                        <div className="head">
                            <span>Total paiement</span>
                            <p>30 000 F</p>
                        </div>
                        <div className="head">
                            <span>Mode de paiement</span>
                            <p>Cash</p>
                        </div>
                        <div className="head">
                            <span>Estimation Livraison</span>
                            <p>01 Avril 2025</p>
                        </div>
                    </div>
                    <div className="card-container-body">
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/tomate.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/tomate.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/tomate.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <div className="status">
                            <span className="accepte">Acceptée</span>
                            <p>Votre commande a été acceptée</p>
                        </div>
                        <div className="actions">
                            <div className="flex-one">
                                <Button
                                    title="Suivre la commande"
                                    type="button"
                                    color="vert"
                                />
                               <button className="invoice">La facture</button>
                            </div>
                            <div className="cancel">
                                <button>Annuler la commande</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-order">
                <div className="card-order">
                    <div className="card-head">
                        <div className="head">
                            <span>ID</span>
                            <p>#SDGT1254FD</p>
                        </div>
                        <div className="head">
                            <span>Total paiement</span>
                            <p>30 000 F</p>
                        </div>
                        <div className="head">
                            <span>Mode de paiement</span>
                            <p>Cash</p>
                        </div>
                        <div className="head">
                            <span>Estimation Livraison</span>
                            <p>01 Avril 2025</p>
                        </div>
                    </div>
                    <div className="card-container-body">
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/tomate.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <div className="status">
                            <span className="livre">Livrée</span>
                            <p>Votre commande a été livrée</p>
                        </div>
                        <div className="actions">
                            <div className="flex-one">
                                <Button
                                    title="Ajouter un avis"
                                    type="button"
                                    color="vert"
                                />
                               <button className="invoice">La facture</button>
                            </div>
                            {/* <div className="cancel">
                                <button>Annuler la commande</button>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-order">
                <div className="card-order">
                    <div className="card-head">
                        <div className="head">
                            <span>ID</span>
                            <p>#SDGT1254FD</p>
                        </div>
                        <div className="head">
                            <span>Total paiement</span>
                            <p>30 000 F</p>
                        </div>
                        <div className="head">
                            <span>Mode de paiement</span>
                            <p>Cash</p>
                        </div>
                        <div className="head">
                            <span>Estimation Livraison</span>
                            <p>01 Avril 2025</p>
                        </div>
                    </div>
                    <div className="card-container-body">
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/banane.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="card-image">
                                <img 
                                    src="/assets/produits/tomate.png" 
                                    alt="Imag du produit" 
                                />
                            </div>
                            <div className="prod-infos">
                                <p>Oignon rouge</p>
                                <span>500 g | 4 Qté</span>
                            </div>
                        </div>
                    </div>
                    <div className="card-footer">
                        <div className="status">
                            <span className="accepte">Acceptée</span>
                            <p>Votre commande a été acceptée</p>
                        </div>
                        <div className="actions">
                            <div className="flex-one">
                                <Button
                                    title="Suivre la commande"
                                    type="button"
                                    color="vert"
                                />
                               <button className="invoice">La facture</button>
                            </div>
                            <div className="cancel">
                                <button>Annuler la commande</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
