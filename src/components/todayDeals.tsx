import { Heart, ShoppingBag, Star } from "lucide-react";
import HeaderProduct from "./product/headerProduct";
import Button from "./button";

export default function TodayDeals() {

    return (
        <div className="content-deals">
            <HeaderProduct
                subtitle="Offres du jour"
                title="Les offres "
                span="du jour"
            />
            <div className="deals-today-cards">
                <div className="card-deals">
                    <div className="card-image">
                        <div className="head">
                            <div className="deals">
                                25% des prix
                            </div>
                            <button className="favoris">
                                <Heart className="icon" />
                            </button>
                        </div>
                        <div className="image">
                            <img
                                src="/assets/wash.png"
                                alt="Le produits deals du jour"
                            />
                        </div>
                    </div>
                    <div className="infos">
                        <div className="en-tete">
                            <span>Personal Care</span>
                            <p className="name">Body Wash</p>
                            <div className="price">
                                <p className="normal">25 000F</p>
                                <p className="reduction">17 000F</p>
                            </div>
                        </div>
                        <div className="rating">
                            <Star fill="#f8c519" strokeWidth={0.5} className="icon" />
                            <p>4.8</p>
                        </div>
                        <div className="descrip">
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                eligendi, molestiae est distinctio accusantium iusto officia earum?
                            </p>
                        </div>
                        <button className="button-action">
                            <ShoppingBag size={20} className="icon" />
                            <span>Ajouter</span>
                        </button>
                    </div>
                </div>
                <div className="card-deals">
                    <div className="card-image">
                        <div className="head">
                            <div className="deals">
                                50% des prix
                            </div>
                            <div className="favoris">
                                <Heart className="icon" />
                            </div>
                        </div>
                        <div className="image">
                            <img
                                src="/assets/detergent.png"
                                alt="Le produits deals du jour"
                            />
                        </div>
                    </div>
                    <div className="infos">
                        <div className="en-tete">
                            <span>Personal Care</span>
                            <p className="name">Laundry detergent</p>
                            <div className="price">
                                <p className="normal">25 000F</p>
                                <p className="reduction">17 000F</p>
                            </div>
                        </div>
                        <div className="rating">
                            <Star fill="#f8c519" strokeWidth={0.5} className="icon" />
                            <p>5</p>
                        </div>
                        <div className="descrip">
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                eligendi, molestiae est distinctio Lorem ipsum dolor sit amet.
                            </p>
                        </div>
                        <button className="button-action">
                            <ShoppingBag size={20} className="icon" />
                            <span>Ajouter</span>
                        </button>
                    </div>
                </div>
            </div>

            <div className="weekly-deals">
                <div className="weekly-infos">
                    <span className="title">Offres de la semaine</span>
                    <h2>Offres imbattables : Vos <span>courses de la semaine</span></h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                    <Button
                        type="link"
                        title="Acheter maintenant"
                        color="jaune"
                        icon
                    />
                </div>
                <div className="weekly-image">
                    <img
                        src="/assets/basket.png"
                        alt="Basket vegetables deals"
                    />
                </div>
            </div>
        </div>
    )
}
