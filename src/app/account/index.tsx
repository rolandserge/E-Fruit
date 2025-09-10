import { Link, Outlet, useLocation } from "react-router-dom";
import BannerLayout from "../../layout/bannerLayout";

export default function MyAccount() {

    const { pathname } = useLocation()
    
    return (
        <BannerLayout title="Mon compte">
            <div className="my-account-principal">
                <aside>
                    <Link to="/mon-compte" className={`nav ${pathname === "/mon-compte" && "active"}`}>
                        Information personnelle
                    </Link>
                    <Link to="/commandes" className={`nav ${pathname === "/commandes" && "active"}`}>
                        Mes commandes
                    </Link>
                    <Link to="#" className="nav">
                        Gerer l'addresse
                    </Link>
                    <Link to="#" className="nav">
                        Methode de payement
                    </Link>
                    <Link to="/gestionnaire-mot-passe" className={`nav ${pathname === "/gestionnaire-mot-passe" && "active"}`}>
                        Gérer le mot de passe
                    </Link>
                    <Link to="/deconnexion" className={`nav ${pathname === "/deconnexion" && "active"}`}>
                        Déconnexion
                    </Link>
                </aside>
                <div className="account-content">
                    <Outlet />
                </div>
            </div>
        </BannerLayout>
    )
}
