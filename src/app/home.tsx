import { Coffee, Plus } from "lucide-react";
import Button from "../components/button";
import { categories, galeries } from "../constants";
import CategoryCard from "../components/categoryCard";
import ProductVedette from "../components/product";
import CountDownTimer from "../components/countDownTimer";
import TodayDeals from "../components/todayDeals";
import MeilleurVente from "../components/product/meilleurVente";

export default function Home() {

    return (
        <div className="page-home">
            <div className="banner">
                <div className="banner-overlay" />
                <div className="banner-infos">
                    <div className="best-online">
                        <div className="card-icon">
                            <Coffee className="icon" />
                        </div>
                        <p>La meilleure épicerie en ligne</p>
                    </div>
                    <div className="title-banner">
                        <h2>Votre guichet unique pour des produits <span>d'épicerie de qualité</span></h2>
                        <p className="descrip">
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta 
                            saepe nostrum labore adipisci a, temporibus voluptas hic atque 
                        </p>
                    </div>
                    <div className="action-link">
                        <Button
                            type="link"
                            color="vert"
                            title="Faire des achats"
                            to="/boutique"
                            icon
                        />
                        <Button
                            title="Voir tous les produits"
                            color="outline"
                            type="link"
                            to="/boutique"
                        />
                    </div>
                    <div className="ratings">
                        <div className="user-profile">
                            <div className="card-image">
                                <img
                                    src="/assets/placeholder.jpg"
                                    alt="image profil des users"
                                />
                            </div>
                            <div className="card-image">
                                <img
                                    src="/assets/placeholder.jpg"
                                    alt="image profil des users"
                                />
                            </div>
                            <div className="card-image">
                                <img
                                    src="/assets/placeholder.jpg"
                                    alt="image profil des users"
                                />
                            </div>
                            <div className="card-image">
                                <img
                                    src="/assets/placeholder.jpg"
                                    alt="image profil des users"
                                />
                            </div>
                            <div className="card-image">
                                <Plus className="icon" />
                            </div>
                        </div>
                        <div className="stats">
                            <span>4.8 Notes +</span>
                            <p>Plus de 75k clients</p>
                        </div>
                    </div>
                </div>
                <div className="banner-image">
                    <img 
                        src="/assets/banner.png" 
                        alt="Image d'illustration" 
                    />
                </div>
            </div>

            <div className="categories-home-page">
                <p className="title">Categories</p>
                <h2>Catégories <span>en Vedette</span></h2>

                <div className="categories-cards">
                    {categories.map(item => (
                        <CategoryCard
                            key={item.id}
                            category={item}
                        />
                    ))}
                </div>
            </div>

            <div className="reductions-produits">
                <div className="reduction">
                    <div className="reduction-pourcent">
                        <p>Réduction forfaitaire de 20 %.</p>
                    </div>
                    <h2>Légumes purement frais</h2>
                    <p className="descrip">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <Button
                        type="link"
                        title="Acheter maintenant"
                        color="vert"
                        to="/boutique"
                        icon
                    />
                    <div className="overlay-image">
                        <img
                            src="/assets/fruit-reduction.png"
                            alt="Image de reduction des legumes"
                        />
                    </div>
                </div>
                <div className="reduction">
                    <div className="reduction-pourcent plus">
                        <p>Réduction forfaitaire de 25 %.</p>
                    </div>
                    <h2>Fruits frais, qualité pure</h2>
                    <p className="descrip">Lorem ipsum dolor sit amet consectetur adipisicing</p>
                    <Button
                        type="link"
                        title="Acheter maintenant"
                        color="vert"
                        to="#"
                        icon
                    />
                    <div className="overlay-image">
                        <img
                            src="/assets/legume-reduction.png"
                            alt="Image de reduction des legumes"
                        />
                    </div>
                </div>
            </div>

            <div className="produits-vedettes">
                <ProductVedette />
            </div>

            <div className="hour-vente-flash">
                <div className="card-illustration">
                    <img
                        src="/assets/man-shopping.jpg"
                        alt="Image d'illustration"
                    />
                    <div className="overlay" />
                </div>
                <div className="content-hours">
                    <div className="overlay-content" />
                    <div className="content">
                        <div className="header">
                            <h2><span>Réduction</span> pour l'été</h2>
                            <p>50% de réduction - Offre limitée dans le temps !</p>
                        </div>
                        <CountDownTimer targetDate="2025-09-27T23:59:59" />
                        <Button
                            type="link"
                            title="Acheter maintenant"
                            color="vert"
                            to="#"
                            icon
                        />
                    </div>
                </div>
                <div className="card-illustration">
                    <img
                        src="/assets/woman-shopping.jpg"
                        alt="Image d'illustration"
                    />
                    <div className="overlay" />
                </div>
            </div>
            <div className="offre-jour-section">
                <TodayDeals />
            </div>
            <div className="produits-vedettes">
                <MeilleurVente />
            </div>
            <div className="galeries-sections">
                {galeries.map(image => (
                    <div 
                        className="card-galerie"
                        key={image.id}
                    >
                        <img 
                            src={image.image} 
                            alt="Image de la galerie" 
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
