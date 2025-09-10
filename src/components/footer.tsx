import { Box, Cherry, Facebook, Headset, Instagram, Linkedin, WalletCards, Youtube } from 'lucide-react'
import Button from './button'
import { Link } from 'react-router-dom'

export default function Footer() {

    return (
        <div>
            <div className="qualite-service">
                <div className="card-service">
                    <div className="card-icon">
                        <Box size={50} strokeWidth={1} className='icon' />
                    </div>
                    <div className="info">
                        <p>Livraison gratuite</p>
                        <span>Livraison gratuite à partir de 5 000F</span>
                    </div>
                </div>
                <div className="card-service">
                    <div className="card-icon">
                        <WalletCards size={50} strokeWidth={1} className='icon' />
                    </div>
                    <div className="info">
                        <p>Paiement flexible</p>
                        <span>Plusieurs options de paiement sécurisé</span>
                    </div>
                </div>
                <div className="card-service">
                    <div className="card-icon">
                        <Headset size={50} strokeWidth={1} className='icon' />
                    </div>
                    <div className="info">
                        <p>24x7 support</p>
                        <span>Nous soutenons en ligne tous les jours</span>
                    </div>
                </div>
            </div>
            <div className='footer-page'>
                <div className='overlay' />
                <div className="newsletter">
                    <p className='title-news'>Notre lettre d'information</p>
                    <h3>
                        Inscrivez-vous à notre lettre d'information
                        <span> pour être tenu au courant de nos dernières offres.</span>
                    </h3>
                    <p className='info'>Recevez 25% de réduction sur votre première commande en vous inscrivant à notre newsletter.</p>
                    <div className="form-news">
                        <form action="">
                            <input type="text" placeholder='Entrer votre adresse email' />
                            <Button
                                type='button'
                                title="S'abonner"
                                color='jaune'
                            />
                        </form>
                    </div>
                </div>
                {/* <div className='trait' /> */}
                <div className="footer-bas-page">
                    <div className="footer-container">
                        <div className="cards">
                            <div className="card-logo">
                                <div className="logo">
                                    <Cherry className='icon' />
                                </div>
                                <p>E-fruit</p>
                            </div>
                            <div className='descrip'>
                                <p className='descrip'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, quis?</p>
                            </div>
                            <div className="reseaux-sociaux">
                                <Link to="#" target='_blanket' className='plan-1'>
                                    <div className='plan-2'>
                                        <Facebook className='sociaux'/>
                                    </div>
                                </Link>
                                <Link to="#" target='_blanket' className='plan-1'>
                                    <div className='plan-2'>
                                        <Linkedin className='sociaux'/>
                                    </div>
                                </Link>
                                <Link to="#" target='_blanket' className='plan-1'>
                                    <div className='plan-2'>
                                        <Youtube className='sociaux'/>
                                    </div>
                                </Link>
                                <Link to="#" target='_blanket' className='plan-1'>
                                    <div className='plan-2'>
                                        <Instagram className='sociaux'/>
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <div className="cards">
                            <p>Entreprise</p>
                            <ul className="items">
                                <li>
                                    <Link to="#" className='nav-link'>A propos</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>Blog</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>Nous contacter</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>Carière</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="cards">
                            <p>Services clients</p>

                            <ul className='items'>
                                <li>
                                    <Link to="#" className='nav-link'>Mon compte</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>Suivez vos commandes</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>Retour</Link>
                                </li>
                                <li>
                                    <Link to="#" className='nav-link'>FAQ</Link>
                                </li>
                            </ul>
                        </div>
                        <div className="cards">
                            <p>Contact Info</p>

                            <ul className="items">
                                <li>+225 07 04 21 91 95</li>
                                <li>sergeroland.komenan@gmail.com</li>
                                <li>Abidjan, Koumassi, cité 147</li>
                            </ul>
                        </div>
                    </div>
                    <div className='footer-trait' />
                    <div className="copyright">
                        <p>Copyright © 2024 - 2025 | <span>E-fruit website</span>. Tous droits reservés à Serge-Roland</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
