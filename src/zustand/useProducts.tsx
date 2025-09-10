import { create } from 'zustand'
import { couponsOpen, products as initialProducts } from '../constants'
import { ProductProps } from '../types'


// Type pour un produit
export type Product = typeof initialProducts[0]

type Store = {
  products: ProductProps[]
  couponValue: number
  // actions
  setApplyCoupon: (coupon: string) => boolean
  setDetailProduct: (id: number) => ProductProps | undefined

}

// Création du store
const useProducts = create<Store>()((set, get) => ({

  products: initialProducts,
  couponValue: 0,

  setApplyCoupon: (coupon) => {

    const checkCoupon = couponsOpen.find((c) => c.name.toUpperCase() === coupon.toUpperCase())

    if(checkCoupon) {
      
      set({ couponValue: checkCoupon.value})

      return true
    } else {

      set({ couponValue: 0 })

      return false
    }
  },
  
  setDetailProduct: (id) => {
    
    const { products } = get()

    const prod = products.find(p => p.id === id )

    return prod
  }
    
}))

export default useProducts