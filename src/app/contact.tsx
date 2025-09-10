import { Mail, MapPin, Phone } from "lucide-react";
import Button from "../components/button";
import BannerLayout from "../layout/bannerLayout";

export default function Contact() {

    return (
        <BannerLayout title="Nous contacter">
            <div className="contact-us">
                <div className="forms-contact">
                    <form action="">
                        <div className="card">
                            <label htmlFor="name">Nom et prenom *</label>
                            <input 
                                type="text" 
                                placeholder="Ex: John Doe"
                                id="name"
                                required
                            />
                        </div>
                        <div className="card-flex">
                            <div>
                                <label htmlFor="email">Email *</label>
                                <input 
                                    type="email"
                                    placeholder="Ex: example@example.com"
                                    required
                                    id="email"
                                />
                            </div>
                            <div>
                                <label htmlFor="phone">Telephone *</label>
                                <input 
                                    type="number"
                                    placeholder="Ex: 0704219195"
                                    required
                                    id="phone"
                                />
                            </div>
                        </div>
                        <div className="card">
                            <label htmlFor="objet">Objet *</label>
                            <input 
                                type="text" 
                                placeholder="Entrer l'objet ici..."
                                id="objet"
                                required
                            />
                        </div>
                        <div className="card">
                            <label htmlFor="message">Votre message *</label>
                            <textarea 
                                placeholder="Entrer votre message ici..."
                                id="name"
                                required
                            />
                        </div>
                        <div className="action">
                            <Button
                                title="Envoyer un message"
                                color="vert"
                                type="button"
                            />
                        </div>
                    </form>
                    <div className="illustration">
                        <img 
                            src="/assets/man-shopping.jpg" 
                            alt="Image d'illustration du contact" 
                        />
                    </div>
                </div>
                <div className="detail-contact">
                    <div className="card-info">
                        <div className="card-icon">
                            <MapPin className="icon" />
                        </div>
                        <div className="card-address">
                            <p>Adresse</p>
                            <span>CI, Bouaké - Broukro 2eme Arret</span>
                        </div>
                    </div>
                    <div className="card-info">
                        <div className="card-icon">
                            <Phone className="icon" />
                        </div>
                        <div className="card-address">
                            <p>Telephone</p>
                            <span>+225 07 04 21 91 95</span>
                        </div>
                    </div>
                    <div className="card-info">
                        <div className="card-icon">
                            <Mail className="icon" />
                        </div>
                        <div className="card-address">
                            <p>Email</p>
                            <span>sergeroland.komenan@gmail.com</span>
                        </div>
                    </div>
                </div>

                <div className="map-container">
                    <iframe 
                        height="100%" width="100%" 
                        loading="lazy" 
                        allowFullScreen
                        style={{ border: 0 }}
                        referrerPolicy='no-referrer-when-downgrade'
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.127813185249!2d-5.055734925910985!3d7.66940560878933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc7ffe175bb25f3%3A0x2bc77182d5e15eef!2sBroukro%205ieme%20arr%C3%AAt!5e0!3m2!1sfr!2sci!4v1741095022319!5m2!1sfr!2sci">
                    </iframe>
                </div>
            </div>
        </BannerLayout>
    )
}
