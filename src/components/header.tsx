import { AlignJustify, MapPin, Search, ShoppingCart, Star, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./logo";
import { useCart } from "react-use-cart";
import useFavorisProduct from "../zustand/useFavorisProduct";

export default function Header() {

    const { totalItems } = useCart()
    const favoris = useFavorisProduct((state) => state.favoris)

    return (
        <div className="header-container">
            <div className="header-content">
                <Logo />
                <div className="search-bar">
                    <select name="" id="">
                        <option value="all">Tous</option>
                        <option value="">Legumes</option>
                        <option value="">Fruits</option>
                        <option value="">Lait & Oeuf</option>
                        <option value="">Ménage</option>
                        <option value="">Balangerie</option>
                        <option value="">Boissons</option>
                    </select>
                    <input type="text" placeholder="Search for products...." />
                    <div className="search">
                        <Search color="white" />
                    </div>
                </div>
                <div className="account-user">
                    <div className="account">
                        <Link to="/mon-compte" className="card-icon">
                            <UserRound strokeWidth={1} size={35} className="icon" />
                        </Link>
                        <div className="items">
                            <p>Compte</p>
                            <span>Connexion</span>
                        </div>
                    </div>
                    <div className="account">
                        <Link to="/favoris" className="card-icon">
                            <Star strokeWidth={1} className="icon" size={35} />
                        </Link>
                        <div className="items">
                            <p>{favoris.length}</p>
                            <span>Favoris</span>
                        </div>
                    </div>
                    <div className="account">
                        <Link to="/panier-achat" className="card-icon">
                            <ShoppingCart strokeWidth={1} size={35} className="icon" />
                        </Link>
                        <div className="items">
                            <p>{totalItems}</p>
                            <span>Panier</span>
                        </div>
                    </div>
                </div>
            </div>
            <nav>
                <ul>
                    <li className="browse-all">
                        <AlignJustify />
                        Toutes les catégories
                    </li>
                    <li>
                        <Link to="/accueil" className="nav-link">Accueil</Link>
                    </li>
                    <li>
                        <Link to="/boutique" className="nav-link">Boutique</Link>
                    </li>
                    <li>
                        <Link to="#" className="nav-link">Fruits</Link>
                    </li>
                    <li>
                        <Link to="#" className="nav-link">Legumes</Link>
                    </li>
                    <li>
                        <Link to="#" className="nav-link">Boissons</Link>
                    </li>
                    <li>
                        <Link to="#" className="nav-link">A propos</Link>
                    </li>
                    <li>
                        <Link to="#" className="nav-link">Blogs</Link>
                    </li>
                </ul>
                <div className="location">
                    <MapPin className="icon" />
                    Abidjan, Koumassi 147
                </div>
            </nav>
        </div>
    )
}
