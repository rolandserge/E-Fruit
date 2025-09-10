import { create } from 'zustand';
import { ProductProps } from '../types';
import { products as initialProducts } from '../constants'

export type Product = typeof initialProducts[0]

// Les filtres actifs
type Filters = {
  category: string | null          // radio (une seule)
  rating: number | null         // note minimale
  priceMin: number | null
  priceMax: number | null
  brands: Set<string>              // checkboxes (plusieurs)
  types: Set<string>               // checkboxes (plusieurs) -> correspond à product.typeProduct
  statuses: Set<string>            // checkboxes (plusieurs) -> "stock" | "rupture"
}

type Store = {
  products: ProductProps[]
  filters: Filters
  // actions
  setCategory: (cat: string | null) => void
  setRating: (min: number | null) => void
  setPriceRange: (min: number, max: number) => void;
  toggleBrand: (brand: string) => void
  toggleType: (typeLabel: string) => void          // ex: "Produits conditionnés"
  toggleStatus: (status: "stock" | "rupture") => void
  clearFilters: () => void
  // sélecteur dérivé
  filteredProducts: () => ProductProps[]
}



const emptyFilters: Filters = {
  category: null,
  rating: null,
  priceMin: null,
  priceMax: null,
  brands: new Set(),
  types: new Set(),
  statuses: new Set(),
}

const useFilterProduct = create<Store>()((set, get) => ({

    products: initialProducts,
    filters: emptyFilters,

    setCategory: (cat) => set((s) => ({ filters: { ...s.filters, category: cat } })),

    setRating: (rating) => set((state) => ({ filters: { ...state.filters, rating } })),

    setPriceRange: (min, max) => set((state) => ({ filters: { ...state.filters, minPrice: min, maxPrice: max } })),

    toggleBrand: (brand) =>
        set((s) => {
        const brands = new Set(s.filters.brands)

        if(brands.has(brand)) {
            brands.delete(brand)
        } else {
            brands.add(brand)
        }

        return { filters: { ...s.filters, brands } }
    }),

    toggleType: (typeLabel) =>
        set((s) => {
        const types = new Set(s.filters.types);

        if (types.has(typeLabel)) {
            types.delete(typeLabel);
        } else {
            types.add(typeLabel);
        }

        return { filters: { ...s.filters, types } };
    }),

    toggleStatus: (status) =>
        set((s) => {
        const statuses = new Set(s.filters.statuses)

        if(statuses.has(status)) {
            statuses.delete(status)
        } else {
            statuses.add(status)
        }

        return { filters: { ...s.filters, statuses } }
    }),

    clearFilters: () => set({ filters: emptyFilters }),

    filteredProducts: () => {
        const { products, filters } = get()

        return products.filter((p) => {
      // Catégorie (ton champ s’appelle "category", ex: "Fruits", "Legume", "Menage")
        if (filters.category && p.category.toLowerCase() !== filters.category.toLowerCase()) return false

      // Note minimale
        if (filters.rating !== null && p.rating < filters.rating) return false

      // Prix min / max
        if (filters.priceMin !== null && p.price < filters.priceMin) return false
        if (filters.priceMax !== null && p.price > filters.priceMax) return false

      // Marques (brand) si cochées
        if (filters.brands.size > 0) {
        // Si certains produits n'ont pas brand, on les exclut quand des marques sont cochées
        if (!p.brand || !Array.from(filters.brands).some(b => b.toLowerCase() === p.brand.toLowerCase())) return false;
    }

      // Types (correspond à p.typeProduct : "Produits conditionnés", "Produits frais", etc.)
      // Types (insensible à la casse)
    if (filters.types.size > 0) {
        if (!Array.from(filters.types).some(t => t.toLowerCase() === p.typeProduct.toLowerCase())) return false;
    }
      // if (filters.types.size > 0 && !filters.types.has(p.typeProduct)) return false

      // Disponibilité (ton champ est "status" : "stock" | "rupture")
        // Disponibilité (status)
    if (filters.statuses.size > 0) {
        if (!Array.from(filters.statuses).some(s => s.toLowerCase() === p.status.toLowerCase())) return false;
    }
      return true
    })
  },
}))

export default useFilterProduct
