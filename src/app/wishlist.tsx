import { X } from "lucide-react";
import BannerLayout from "../layout/bannerLayout";
import Button from "../components/button";
import useFavorisProduct from "../zustand/useFavorisProduct";
import { useShallow } from "zustand/shallow";
import { formatDate } from "../utils";
import { useEffect } from "react";
import { useCart } from "react-use-cart";
import { BasketFormatProps } from "../types";

interface WishListToBasketProps {
    productId: number;
    name: string,
    poid: number,
    unite: string,
    image: string,
    price: number
}

export default function Wishlist() {

    const { favoris, setSelectItem ,setDeleteItem, clearItems } = useFavorisProduct(useShallow((state) => ({
        favoris: state.favoris,
        setDeleteItem: state.setDeleteItem,
        setSelectItem: state.setSelectItem,
        clearItems: state.clearItems
    })))

    const { inCart, items, addItem, updateItemQuantity } = useCart()

    const addWishListToBasket = (prod: WishListToBasketProps) => {

        const formatBasket: BasketFormatProps = {
            id: String(prod.productId),
            productId: Number(prod.productId),
            name: prod.name,
            poidClient: prod.poid + " " + prod.unite,
            image: prod.image,
            price: prod.price
        }
        addItem(formatBasket)
    }

    useEffect(() => {
        setSelectItem()
    }, [setSelectItem])

    return (
        <BannerLayout title="Liste de souhait">
            <div className="wishlist-container">
                <div className="header">
                    <p>Produit</p>
                    <p>Prix</p>
                    <p>Date d'ajout</p>
                    <p>Status du stock</p>
                </div>
                <div className="products">
                    {
                        favoris.slice().reverse().map((fav, index: number) => (
                            <div className="card" key={index}>
                                <div className="place-one">
                                    <div className="close">
                                        <X onClick={() => setDeleteItem(fav.productId)} />
                                    </div>
                                    <div className="product">
                                        <div className="image">
                                            <img
                                                src={fav.image}
                                                alt={fav.name}
                                            />
                                        </div>
                                        <div className="name">
                                            <p>{fav.name}</p>
                                            <span>{fav.poid + " " + fav.unite}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="price">
                                    <p>{fav.price.toLocaleString() + " F" }</p>
                                </div>
                                <div className="date">
                                    <p>{formatDate(new Date(fav.date))}</p>
                                </div>
                                <div className="stock">
                                    <p>{fav.status.charAt(0).toUpperCase() + fav.status.slice(1)}</p>
                                </div>
                                {
                                    inCart(String(fav.productId)) ? (
                                        <div className="action_d">
                                            <div>
                                                <button className="act_btn"
                                                    onClick={() => updateItemQuantity(String(fav.productId), (items?.find((i) => i.productId === fav.productId)?.quantity ?? 0) - 1)}
                                                >
                                                    -
                                                </button>
                                            </div>
                                            <div>
                                                <p>{items?.find((i) => i.productId === fav.productId)?.quantity ?? 0}</p>
                                            </div>
                                            <div>
                                                <button className="act_btn"
                                                    onClick={() => updateItemQuantity(String(fav.productId), (items?.find((i) => i.productId === fav.productId)?.quantity ?? 0) + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="action">
                                            <Button
                                                title="Ajouter au panier"
                                                type="button"
                                                color="vert"
                                                onClick={() => addWishListToBasket(fav)}
                                            />
                                        </div>
                                    )
                                }
                            </div>
                        ))
                    }
                </div>
                <div className="wishlist-end">
                    <button 
                        className="clear"
                        onClick={() => clearItems()}
                    >
                        Effacer les favoris
                    </button>
                    <Button
                        title="Tout ajouter au panier"
                        color="vert"
                        type="button"
                        onClick={() => {}}
                    />
                </div>
            </div>
        </BannerLayout>
    )
}
