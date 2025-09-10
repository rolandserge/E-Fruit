import CardProduct from "./cardProduct";
import HeaderProduct from "./headerProduct";
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import useProducts from "../../zustand/useProducts";

export default function ProductVedette() {

    const products = useProducts((state) => state.products)

    return (
        <div className="produit-vedette-container">
            <HeaderProduct
                subtitle="Produits"
                title="Produits "
                span="vedettes"
                buttonTitle="Voir tous les produits"
            />
            <div className="best-seller-products">
                <Swiper
                    loop={true}
                    spaceBetween={25}
                    slidesPerView={3.5}
                    modules={[FreeMode]}
                    className="mySwiper2"
                >
                    { products.map(product => (
                        <SwiperSlide>
                            <CardProduct
                                key={product.id}
                                product={product}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}
