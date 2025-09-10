import { useCart } from "react-use-cart";
import Button from "./button";
import useProducts from "../zustand/useProducts";

export default function OrderSummary({ buttonTitle, toNext } : { buttonTitle: string, toNext: string }) {

    const { cartTotal, totalItems } = useCart()
    const couponValue = useProducts((state) => state.couponValue)

    return (
        <div className="shopping-cart-summary">
            <div className="summary-title">
                <p>Recap de la commande</p>
            </div>
            <div className="content">
                <div className='card'>
                    <span>Articles</span>
                    <p>{totalItems}</p>
                </div>
                <div className='card'>
                    <span>Sous Total</span>
                    <p>{cartTotal.toLocaleString()}F</p>
                </div>
                <div className='card'>
                    <span>Livraison</span>
                    <p>1 000 F</p>
                </div>
                {/* <div className='card'>
                    <span>Taxes</span>
                    <p>0 F</p>
                </div> */}
                <div className='card'>
                    <span>Coupon</span>
                    <p>- {couponValue.toLocaleString()} F</p>
                </div>
            </div>
            <div className="total">
                <span>Total</span>
                <p>{((cartTotal + 1000) - couponValue).toLocaleString()} F</p>
            </div>
            <div className="action">
                <Button
                    type="link"
                    title={buttonTitle}
                    color='vert'
                    width
                    to={toNext as string}
                />
            </div>
        </div>
    )
}
