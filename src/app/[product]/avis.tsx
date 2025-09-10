import { Rating } from '@mantine/core';
import FormsAvis from "./formAvis";

export default function Avis() {

    return (
        <div className="review-container">
            <div className="statistiques">
                <div className="star-final">
                    <div className="chiffre">
                        <p>5.0</p>
                        <span>sur 5</span>
                    </div>
                    <div className="star-icon">
                        <Rating value={5} fractions={2} readOnly />
                    </div>
                    <div className="avis-card">
                        <p>(255 Avis)</p>
                    </div>
                </div>
                <div className="star-detail">
                    <div className="star-card">
                        <div className="title">
                            <p>5 Etoiles</p>
                        </div>
                        <div className="progress debut" />
                    </div>
                    <div className="star-card">
                        <div className="title">
                            <p>4 Etoiles</p>
                        </div>
                        <div className="progress" />
                    </div>
                    <div className="star-card">
                        <div className="title">
                            <p>3 Etoiles</p>
                        </div>
                        <div className="progress" />
                    </div>
                    <div className="star-card">
                        <div className="title">
                            <p>2 Etoiles</p>
                        </div>
                        <div className="progress" />
                    </div>
                    <div className="star-card">
                        <div className="title">
                            <p>1 Etoile</p>
                        </div>
                        <div className="progress fin" />
                    </div>
                </div>
            </div>
            <div className="review-list">
                <div className="review-head">
                    <p className="title">Liste des avis</p>
                    <div className="subtitle">
                        <p>Affichage des résultats 1 - 4 sur 24</p>
                        <div className="sortBy">
                            <p>Trier par  :</p>
                            <select name="" id="">
                                <option value="recent">Recent</option>
                                <option value="ancien">Ancien</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="review-content">
                    <div className="card-content">
                        <div className="profile">
                            <div className="user">
                                <div className="card-image">
                                    <img 
                                        src="/assets/placeholder.jpg"
                                        alt="username" 
                                    />
                                </div>
                                <div className="name">
                                    <p>Serge-Roland</p>
                                    <span>(Verifié)</span>
                                </div>
                            </div>
                            <div className="time">
                                <p>Il y a 1 mois</p>
                            </div>
                        </div>
                        <div className="product">
                            <p className="productName">Super Fresh Green Apples</p>
                            <div className="avis-content">
                                <p>
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium modi esse perspiciatis, 
                                    iusto fuga, repudiandae veritatis error quibusdam exercitationem, vero hic quia facere laboriosam ea at. Magni 
                                    culpa suscipit beatae sunt quos vel molestiae soluta aliquam laboriosam. Ex in accusantium esse velit veritatis
                                    ipsum deleniti veniam, excepturi quod nulla illum ratione iste dolorem quam porro natus nesciunt perspiciatis? 
                                    Blanditiis necessitatibus, quaerat ad illum tempore, consequatur beatae cumque sunt facilis ipsa quam quibusdam 
                                    est sapiente iste molestiae labore nobis eos in molestias sed pariatur ipsum, facere unde. Cupiditate adipisci 
                                    beatae omnis quis, eaque consequatur aliquam libero eius debitis delectus minus ullam?
                                </p>
                            </div>
                            <div className="rating">
                                <div className="star">
                                    <Rating value={3} fractions={2} readOnly />
                                </div>
                                <p>3.0</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-content">
                        <div className="profile">
                            <div className="user">
                                <div className="card-image">
                                    <img 
                                        src="/assets/placeholder.jpg"
                                        alt="username" 
                                    />
                                </div>
                                <div className="name">
                                    <p>Serge</p>
                                    <span>(Verifié)</span>
                                </div>
                            </div>
                            <div className="time">
                                <p>Il y a 2 mois</p>
                            </div>
                        </div>
                        <div className="product">
                            <p className="productName">Super Fresh Green Apples</p>
                            <div className="avis-content">
                                <p>
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium modi esse perspiciatis, 
                                    iusto fuga, repudiandae veritatis error quibusdam exercitationem, vero hic quia facere laboriosam ea at. Magni 
                                    culpa suscipit beatae sunt quos vel molestiae soluta aliquam laboriosam. Ex in accusantium esse velit veritatis
                                    ipsum deleniti veniam, excepturi quod nulla illum ratione iste dolorem quam porro natus nesciunt perspiciatis? 
                                    Blanditiis necessitatibus, quaerat ad illum tempore, consequatur beatae cumque sunt facilis ipsa quam quibusdam 
                                    est sapiente iste molestiae labore nobis eos in molestias sed pariatur ipsum, facere unde. Cupiditate adipisci 
                                    beatae omnis quis, eaque consequatur aliquam libero eius debitis delectus minus ullam?
                                </p>
                            </div>
                            <div className="rating">
                                <div className="star">
                                    <Rating value={5} fractions={2} readOnly />
                                </div>
                                <p>5.0</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-content">
                        <div className="profile">
                            <div className="user">
                                <div className="card-image">
                                    <img 
                                        src="/assets/placeholder.jpg"
                                        alt="username" 
                                    />
                                </div>
                                <div className="name">
                                    <p>Roland Komenan</p>
                                    <span>(Verifié)</span>
                                </div>
                            </div>
                            <div className="time">
                                <p>Il y a 2 mois</p>
                            </div>
                        </div>
                        <div className="product">
                            <p className="productName">Super Fresh Green Apples</p>
                            <div className="avis-content">
                                <p>
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium modi esse perspiciatis, 
                                    iusto fuga, repudiandae veritatis error quibusdam exercitationem, vero hic quia facere laboriosam ea at. Magni 
                                    culpa suscipit beatae sunt quos vel molestiae soluta aliquam laboriosam. Ex in accusantium esse velit veritatis
                                    ipsum deleniti veniam, excepturi quod nulla illum ratione iste dolorem quam porro natus nesciunt perspiciatis? 
                                </p>
                            </div>
                            <div className="rating">
                                <div className="star">
                                    <Rating value={2} fractions={2} readOnly />
                                </div>
                                <p>2.0</p>
                            </div>
                        </div>
                    </div>
                    <div className="card-content">
                        <div className="profile">
                            <div className="user">
                                <div className="card-image">
                                    <img 
                                        src="/assets/placeholder.jpg"
                                        alt="username" 
                                    />
                                </div>
                                <div className="name">
                                    <p>Serge-Roland Komenan</p>
                                    <span>(Verifié)</span>
                                </div>
                            </div>
                            <div className="time">
                                <p>Il y a 2 mois</p>
                            </div>
                        </div>
                        <div className="product">
                            <p className="productName">Super Fresh Green Apples</p>
                            <div className="avis-content">
                                <p>
                                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium modi esse perspiciatis, 
                                    iusto fuga, repudiandae veritatis error quibusdam exercitationem, vero hic quia facere laboriosam ea at. Magni 
                                </p>
                            </div>
                            <div className="rating">
                                <div className="star">
                                    <Rating value={4} fractions={2} readOnly />
                                </div>
                                <p>4.0</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="review-forms">
                <div className="title-form">
                    <p>Ajouter votre avis</p>
                    <span>Votre adresse e-mail ne sera pas publiée. Les champs obligatoires sont marqués d'un astérisque *.</span>
                </div>
                <FormsAvis />
            </div>
        </div>
    );
}
