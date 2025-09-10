import { Link } from "react-router-dom";
import { CategorieProps } from "../types";

export default function CategoryCard({ category } : { category: CategorieProps}) {

    return (
        <div className="container-cards">
            <Link to={`/boutique?category=${category.name}`} 
                className="categorie-image-card"
            >
                <img 
                    src={category.image}
                    alt={category.name}
                />
            </Link>
            <div className="categorie-infos">
                <span>{category.name}</span>
                <p>{category.number + " produits"}</p>
            </div>
        </div>
    )
}
