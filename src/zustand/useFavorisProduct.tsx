import { create } from "zustand";

type FavorisType = {
    image: string,
    name: string,
    poid: number,
    unite: string,
    price: number,
    status: string,
    date: Date,
    productId: number 
}
type Store = {
    favoris: FavorisType[],
    setSelectItem: () => void
    setAddItem: (item: FavorisType) => void,
    setDeleteItem: (id: number) => void
    clearItems: () => void
}

const useFavorisProduct = create<Store>()((set, get) => ({
    favoris: [],
     // 🔹 Charger les favoris depuis localStorage
    setSelectItem: () => {
        const stored = localStorage.getItem("favoris");
        if (stored) {
            try {
                const parsed: FavorisType[] = JSON.parse(stored);
                set({ favoris: parsed });
            } catch (e) {
                console.error("Erreur parsing localStorage favoris :", e);
            }
        }
    },
    // 🔹 Ajouter un item aux favoris
    setAddItem: (item) => {
        const current = get().favoris;
        const updated = [...current, item];
        set({ favoris: updated });
        localStorage.setItem("favoris", JSON.stringify(updated));
    },
    // 🔹 Supprimer un item des favoris
    setDeleteItem: (id) => {
        const current = get().favoris;
        const updated = current.filter((f) => f.productId !== id);
        set({ favoris: updated });
        localStorage.setItem("favoris", JSON.stringify(updated));
    },
    clearItems: () => {
        set({ favoris: [] });
        localStorage.removeItem("favoris"); // <-- on vide aussi le localStorage
    }
}))

export default useFavorisProduct