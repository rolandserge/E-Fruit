import { Heart, Minus, Plus } from "lucide-react";
import BannerLayout from "../../layout/bannerLayout";
import Product from "./product";
import Button from "../../components/button";
import { products } from "../../constants";
import CardProduct from "../../components/product/cardProduct";
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import { useCallback, useEffect, useState } from "react";
import Avis from "./avis";
import { useParams } from "react-router-dom";
import { Rating } from "@mantine/core";
import { BasketFormatProps, ProductProps } from "../../types";
import useProducts from "../../zustand/useProducts";
import { useCart } from "react-use-cart";
import useFavorisProduct from "../../zustand/useFavorisProduct";
import { useShallow } from "zustand/shallow";

interface WishListToBasketProps {
    productId: number;
    name: string,
    poid: number,
    unite: string,
    image: string,
    price: number,
    status: string,
    date: Date
}

export default function DetailProduct() {

    const { id } = useParams()
    const [product, setProduct] = useState<ProductProps>()
    const { items, updateItemQuantity, addItem } = useCart()
            // Verifier si le produit a été deja ajouter dans le panier
    const itemInCart = items.find((i) => i.id === String(id));


    const [activeTab, setActiveTab] = useState("description");
    const [poidClient, setPoidClient] = useState<string>(itemInCart ? itemInCart.poidClient : "500 g")

    const selectProd = useProducts((state) => state.setDetailProduct)
    
    const selectData = useCallback((id: number) => {
        
        const product = selectProd(Number(id))
        setProduct(product)
        
    }, [selectProd])
    
    // panier implementation
    const { favoris, setAddItem, setDeleteItem } = useFavorisProduct(useShallow((state) => ({
        favoris: state.favoris,
        setAddItem: state.setAddItem,
        setDeleteItem: state.setDeleteItem
    })))
    
    const addProductToBasket = (prod: ProductProps | undefined) => {

        const formatBasket: BasketFormatProps = {
            id: String(prod?.id),
            productId: Number(prod?.id),
            name: prod?.name ?? "",
            poidClient: poidClient as string,
            image: prod?.image ?? "",
            price: prod?.priceReduction || 0
        }
        addItem(formatBasket)
    }

    const addProductToWhishList = (prod: ProductProps | undefined) => {
        
        const itemInWishlist = favoris.find((i) => i.productId === Number(prod?.id))

        if (itemInWishlist) {
            // Déjà dans le favoris → on supprime
            setDeleteItem(prod?.id ?? 0)
        } else {
            // Pas encore dans le favoris → on ajoute
            const formatWhishlist: WishListToBasketProps = {
                productId: Number(prod?.id),
                name: prod?.name ?? "",
                price: prod?.price ?? 0,
                poid: prod?.poid ?? 0,
                unite: prod?.unitePoids ?? "",
                status: prod?.status ?? "",
                image: prod?.image ?? "",
                date: new Date()
            }
            setAddItem(formatWhishlist)
        }
    }

    useEffect(() => {

        selectData(Number(id))

    }, [id, selectData])

    return (
        <BannerLayout title="Achat">
            <div className="detail-produit-container">
                <div className="produit-head">
                    <Product images={product?.sous_image} />
                    <div className="infos-detail-product">
                        <div className="cat">
                            <span>{product?.category}</span>
                        </div>
                        <div className="title">
                            <p>{product?.name}</p>
                            <span>{product?.status}</span>
                        </div>
                        <div className="rating">
                            <div className="card-icon">
                                <Rating value={product?.rating} />
                            </div>
                            <div className="note">
                                <p>{product?.rating}</p>
                            </div>
                        </div>
                        <div className="price">
                            <p>{(product?.priceReduction)?.toLocaleString()} F</p>
                            <span>{(product?.price)?.toLocaleString()} F</span>
                        </div>
                        <div className="description">
                            <p>{product?.description}</p>
                        </div>
                        <div className="poids">
                            <p>Poids</p>
                            <div className="cards-weight">
                                {
                                    ["250 g", "500 g", "700 g","1 Kg", "2 Kg", "5 Kg", "30 Kg"].map((value: string, index: number) => (
                                        <button 
                                            key={index}
                                            onClick={() => setPoidClient(value)}
                                            className={`${poidClient == value ? "active" : "t"}`}
                                        >
                                            {value}
                                        </button>
                                    ))
                                }
                            </div>
                        </div>
                        <div className="card-action">
                            { itemInCart ? (
                                <div className="action">
                                    <div>
                                        <button onClick={() => updateItemQuantity(itemInCart.id, itemInCart.quantity! - 1)}>
                                            <Minus className="icon" />
                                        </button>
                                    </div>
                                    <div>
                                        <p>{itemInCart.quantity}</p>
                                    </div>
                                    <div>
                                        <button onClick={() => updateItemQuantity(itemInCart.id, itemInCart.quantity! + 1)}>
                                            <Plus className="icon" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <Button
                                        title="Ajouter au panier"
                                        type="button"
                                        color="vert"
                                        onClick={() => addProductToBasket(product)}
                                    />
                                    <Button
                                        title="Acheter maintenant"
                                        type="button"
                                        color="jaune"
                                        onClick={() => {}}
                                    />
                                </>
                            )}
                            <div className={favoris.find((p) => p.productId === product?.id) ? "favoris active" : "favoris"}
                                onClick={() => addProductToWhishList(product)}
                            >
                                <Heart className="icon" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="reste-info-produit">
                    <div className="info-head">
                        <button 
                            className={activeTab === "description" ? "active" : ""} 
                            onClick={() => setActiveTab("description")}
                        >
                            Description
                        </button>
                        <button
                            className={activeTab === "complementaires" ? "active" : ""}
                            onClick={() => setActiveTab("complementaires")}
                        >
                            Informations complementaires
                        </button>
                        <button
                            className={activeTab === "avis" ? "active" : ""}
                            onClick={() => setActiveTab("avis")}
                        >
                            Avis
                        </button>
                    </div>
                    <div className="info-content">
                        {activeTab === "description" && (
                            <div className="content-description">
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolorem repellat quo corporis sed in officiis earum ipsum, 
                                    eveniet doloremque ratione perferendis sit maxime consequatur ad molestias minima sint odio quam delectus similique 
                                    <br />
                                    distinctio rem illum laboriosam tempore? Minus facere, voluptatibus iste cumque culpa eveniet quasi qui placeat 
                                    laudantium eligendi natus sed ipsum! <br /><br />Nulla, voluptas. Voluptates molestiae, dicta voluptate officiis saepe earum 
                                    iste vero eius ratione hic ipsa cumque esse itaque cupiditate delectus incidunt modi aliquam obcaecati? Consequatur, 
                                    aliquam hic aliquid vitae magnam eius recusandae sapiente quia natus porro amet voluptatum quisquam dolores vel 
                                    est at inventore quasi maxime culpa quos.
                                </p>
                            </div>
                        )}
                        {activeTab === "complementaires" && (
                            <div className={`${activeTab === "complementaires" ? "active" : "zz"} content-complementaires`}>
                                <div className="table-container">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th className="attribut">Attribut</th>
                                                <th className="detail">Details</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Type du produit</td>
                                                <td>Fruit frais</td>
                                            </tr>
                                            <tr>
                                                <td>Origine</td>
                                                <td>Yamoussoukro, CIV</td>
                                            </tr>
                                            <tr>
                                                <td>Couleur</td>
                                                <td>Jaune pur</td>
                                            </tr>
                                            <tr>
                                                <td>Fournisseur</td>
                                                <td>Serge-Roland Komenan</td>
                                            </tr>
                                            <tr>
                                                <td>Code barre</td>
                                                <td>345678987666</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                        {activeTab === "avis" && (
                            <div className="content-avis">
                                {/* <p>Aucun avis pour l’instant.</p> */}
                                <Avis />
                            </div>
                        )}
                    </div>
                    <div className="produit-similaire-container">
                        <div className="head">
                            <p className="connexe">Produits connexe</p>
                            <p className="grand-connexe">Explorer les <span>produits connexes</span></p>
                        </div>
                        <div className="product-related">
                            <Swiper
                                loop={true}
                                spaceBetween={25}
                                slidesPerView={3.5}
                                modules={[FreeMode]}
                                className="mySwiper2"
                            >
                            {products.map((product) => (
                                 <SwiperSlide key={product.id}>
                                    <CardProduct product={product} />
                                </SwiperSlide>
                            ))}
                            {products.map((product) => (
                                <SwiperSlide key={product.id}>
                                    <CardProduct product={product} />
                                </SwiperSlide>
                            ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </BannerLayout>
    );
}
