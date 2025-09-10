import { X } from 'lucide-react'
import Button from '../components/button'
import BannerLayout from '../layout/bannerLayout'
import OrderSummary from '../components/orderSummary'
import { useCart } from 'react-use-cart'
import { useState } from 'react'
import useProducts from '../zustand/useProducts'

export default function ShoppingCart() {

    const [coupon, setCoupon] = useState("")
    // const [valueCoupon, setValueCoupon] = useState<number>(0)
    const setApplyCoupon = useProducts((state) => state.setApplyCoupon)
    const { items, updateItemQuantity, removeItem, emptyCart } = useCart()

    const applyCoupon = () => {

        const check = setApplyCoupon(coupon)

        if(check) {
            alert("Bravo !!!")
        } else {
            alert("C'est doyi ! ya rien")
        }
    }

    return (
        <BannerLayout title="Panier d'achat">
            <div className='shopping-cart-container'>
                <div className="shopping-cart-product">
                    <div className="shopping-title">
                        <p>Produits</p>
                        <p>Prix</p>
                        <p>Quantité</p>
                        <p>Total</p>
                    </div>
                    <div className="shopping-product">
                        { items.slice().reverse().map((item, index: number) => (
                            <div className="card-product" key={index}>
                                <div className="nameClose">
                                    <div className="close">
                                        <X onClick={() => removeItem(item.id)} />
                                    </div>
                                    <div className='product'>
                                        <div className="images">
                                            <img 
                                                src={item.image} 
                                                alt="Image du produit" 
                                            />
                                        </div>
                                        <div className="detail">
                                            <p className="name">{item.name}</p>
                                            <span>{item.poidClient}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="price">
                                    <p>{(item.price).toLocaleString()} F</p>
                                </div>
                                <div className="quantity">
                                    <div onClick={() => updateItemQuantity(item.id, item.quantity! - 1)}>-</div>
                                    <div>{item.quantity}</div>
                                    <div onClick={() => updateItemQuantity(item.id, item.quantity! + 1)}>+</div>
                                </div>
                                <div className="subtotal">
                                    <p>{(item.price * item.quantity!).toLocaleString()} F</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="shopping-end">
                        <div className="coupon">
                            <input 
                                type="text" 
                                placeholder='Code coupon'
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value)}
                            />
                            <Button
                                title='Appliquer le coupon'
                                color='vert'
                                type='button'
                                onClick={() => applyCoupon()}
                            />
                        </div>
                        <div className="clear">
                            <button onClick={() => emptyCart()}>Vider le panier</button>
                        </div>
                    </div>
                </div>

                <OrderSummary 
                    buttonTitle='Procedé au payment'
                    toNext="/caisse"
                />
            </div>
        </BannerLayout>
    )
}
 