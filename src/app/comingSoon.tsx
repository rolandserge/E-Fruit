import { Link } from "react-router-dom";
import Button from "../components/button";
import Logo from "../components/logo";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import SoonCountDown from "../components/soonCountDown";

export default function ComingSoon() {

    return (
        <div className="coming-soon-page">
            <div className="soon-information">
                <Logo />
                <div className="soon-head">
                    <p>A venir</p>
                    <h2>Recevoir une notification <span>lors du lancement !</span></h2>
                </div>
                <div className="soon-body">
                    <SoonCountDown targetDate="2025-09-27T23:59:59" />
                    <div className="send-mail">
                        <form action="">
                            <div className="title">
                                <label htmlFor="email">Soyez averti lorsque le site est mis en ligne :</label>
                            </div>
                            <div>
                                <input 
                                    type="email"
                                    placeholder="Entrer votre adresse email"
                                    required
                                    id="email" 
                                />
                                <Button
                                    color="vert"
                                    type="button"
                                    title="S'abonner"
                                />
                            </div>
                        </form>
                    </div>
                </div>
                <div className="soon-footer">
                    <div className="reseaux-sociaux">
                        <Link to="#" target='_blanket' className='plan-1'>
                            <div className='plan-2'>
                                <Facebook className='icon'/>
                            </div>
                        </Link>
                        <Link to="#" target='_blanket' className='plan-1'>
                            <div className='plan-2'>
                                <Linkedin className='icon'/>
                            </div>
                        </Link>
                        <Link to="#" target='_blanket' className='plan-1'>
                            <div className='plan-2'>
                                <Youtube className='icon'/>
                            </div>
                        </Link>
                        <Link to="#" target='_blanket' className='plan-1'>
                            <div className='plan-2'>
                                <Instagram className='icon'/>
                            </div>
                        </Link>
                    </div>
                    <p>Copyright © 2025 | E-fruit website. Tous droits reservés à Serge-Roland</p>
                </div>
            </div>
            <div className="soon-illustration">
                <img 
                    src="/assets/man-shopping.jpg" 
                    alt="Coming Soon" 
                />
            </div>
        </div>
    )
}
