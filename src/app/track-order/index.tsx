import Button from "../../components/button";
import BannerLayout from "../../layout/bannerLayout";


export default function TrackOrder() {

    return (
        <BannerLayout title="Suivre votre commande">
            <div className="track-order-forms">
                <div className="title">
                    <p>
                        Pour suivre votre commande, veuillez saisir l'ID de votre 
                        commande dans la case ci-dessous et appuyer sur le bouton " <strong>Suivre la commande</strong> ". Ce numéro 
                        vous a été communiqué sur votre reçu et dans l'e-mail de confirmation que vous avez reçu.
                    </p>
                </div>
                <div className="forms">
                    <form action="">
                        <div>
                            <label htmlFor="id">Commande ID *</label>
                            <input 
                                type="text" 
                                placeholder="Entrer l'ID de votre commande"
                                required
                                id="id"
                            />
                        </div>
                        <div>
                            <label htmlFor="email">Email de facturation *</label>
                            <input 
                                type="email" 
                                placeholder="Entrer votre addresse email"
                                required
                                id="email"
                            />
                        </div>
                        <div className="action">
                            <Button
                                title="Suivre la commande"
                                color="vert"
                                type="button"
                            />
                        </div>
                    </form>
                </div>
            </div>
        </BannerLayout>
    )
}
