import { Heart, ShoppingBag, Star } from "lucide-react";
import { ProductProps } from "../../types";
import { Link } from "react-router-dom";
import { useCart } from "react-use-cart";
import useFavorisProduct from "../../zustand/useFavorisProduct";
import { useShallow } from "zustand/shallow";

export default function CardProduct({ product } : { product: ProductProps}) {

    const { items, updateItemQuantity, addItem } = useCart()
    const { favoris, setAddItem, setDeleteItem } = useFavorisProduct(useShallow((state) => ({
        favoris: state.favoris,
        setAddItem: state.setAddItem,
        setDeleteItem: state.setDeleteItem
    })))

    const itemInCart = items.find((i) => i.id === String(product?.id));
    const itemInWishlist = favoris.find((i) => i.productId === Number(product?.id))

    const addProductToBasket = (prod: ProductProps | undefined) => {

        const formatBasket = {
            id: String(prod?.id),
            productId: Number(prod?.id),
            name: prod?.name,
            poidClient: prod?.poid + " " + prod?.unitePoids,
            image: prod?.image,
            price: prod?.priceReduction || 0
        }
        addItem(formatBasket)
    }

    const addProductToWhishlist = (prod: ProductProps) => {

        const itemInWishlist = favoris.find((i) => i.productId === Number(prod.id))

        if (itemInWishlist) {
            // Déjà dans le favoris → on supprime
            setDeleteItem(prod.id)
        } else {
            // Pas encore dans le favoris → on ajoute
            const formatWhishlist = {
                productId: Number(prod.id),
                name: prod.name,
                price: prod.priceReduction,
                poid: prod.poid,
                unite: prod.unitePoids,
                status: prod.status,
                image: prod.image,
                date: new Date()
            }
            setAddItem(formatWhishlist)
        }
    }

    return (
        <div className="card-product-model">
            <div className="header-product">
                <div className="reduction">
                    <p>{product.reduction} % des prix</p>
                </div>
                <div className={`${itemInWishlist ? "favoris active" : "favoris"}`}
                    onClick={() => addProductToWhishlist(product)}
                >
                    <Heart className="icon"/>
                </div>
            </div>
            <Link to={`/produit/${product.id}`} className="image-product">
                <img
                    src={product.image}
                    alt={product.name}
                />
            </Link>
            <div className="infos-product">
                <div className="info-1">
                    <span>{product.name}</span>
                    <div className="rating-note">
                        <Star fill="#f8c519" strokeWidth={0.5} className="icon" />
                        <p>{product.rating}</p>
                    </div>
                </div>
                <div className="title-product">
                    <Link to={`/produit/${product.id}`} className="name">{product.category}</Link>
                </div>
                <div className="poid">
                    <p>{product.poid + " " + product.unitePoids}</p>
                </div>
                <div className="price-action">
                    <div className="price">
                        <p className="price-normal">{(product.priceReduction).toLocaleString()}F</p>
                        <p className="reduction">{(product.price).toLocaleString()}F</p>
                    </div>
                    {
                        itemInCart ? (
                            <div className="changeQuantity">
                                <div onClick={() => updateItemQuantity(itemInCart.id, itemInCart.quantity! - 1)}>-</div>
                                <div>{itemInCart.quantity}</div>
                                <div onClick={() => updateItemQuantity(itemInCart.id, itemInCart.quantity! + 1)}>+</div>
                            </div>
                        ) : (
                            <button className="action"
                                onClick={() => addProductToBasket(product)}
                            >
                                <ShoppingBag size={18} className="icon" />
                                Ajouter
                            </button>
                        )
                    }
                </div>
            </div>
        </div>
    )
}
