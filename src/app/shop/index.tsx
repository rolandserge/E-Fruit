import { useEffect, useState } from "react";
import BannerLayout from "../../layout/bannerLayout";
import CardProduct from "../../components/product/cardProduct";
import ShopFilters from "./shopFilters";
import { ProductProps } from "../../types";
import useFilterProduct from "../../zustand/useFilterProduct";

export default function Shop() {

    const [products, setProducts] = useState<ProductProps[]>()
    const { filteredProducts, filters } = useFilterProduct();
    
    useEffect(() => {
        const productList = () => {
            const prod: ProductProps[] = filteredProducts()
            setProducts(prod)
        }
        productList()
    }, [filters.category, filters.brands, filters.rating, filters.statuses, filters.types, filters.priceMax, filters.priceMin, filteredProducts])
    
    return (
        <BannerLayout title="Achat">
            <div className="shop-container">

                <ShopFilters />
                
                <div className="shop-product-container">
                    <div className="container-product">
                        {products?.length === 0 && <p>Aucun produit trouvé</p>}
                        {products?.map((product, index: number) => (
                            <CardProduct product={product} key={index} />
                        ) )}
                        {/* {products?.map((product, index: number) => (
                            <CardProduct product={product} key={index} />
                        ) )} */}
                    </div>
                </div>
            </div>
        </BannerLayout>
    )
}
