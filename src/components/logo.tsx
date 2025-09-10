import { Cherry } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {

    return (
        <Link to="/accueil" className="logo">
            <div className="card-logo">
                <Cherry className="icon" />
            </div>
            <p>E-Fruit</p>
        </Link>
    )
}
