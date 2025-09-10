import { Rating } from "@mantine/core";
import { useShallow } from "zustand/shallow";
import { useState } from "react";
import useFilterProduct from "../../zustand/useFilterProduct";

const categoriesFilters = [
    {
        id: 1,
        name: "Legumes",
        hmtlFor: "vegetable"
    },
     {
        id: 2,
        name: "Fruits",
        hmtlFor: "fruit"
    },
     {
        id: 3,
        name: "Lait & Oeuf",
        hmtlFor: "milk"
    },
     {
        id: 4,
        name: "Menages",
        hmtlFor: "menage"
    },
     {
        id: 5,
        name: "Boulangerie",
        hmtlFor: "boulangerie"
    },
     {
        id: 6,
        name: "Boisson",
        hmtlFor: "boisson"
    }
]

const avisFilters = [
    {
        id: 1,
        name: "5 etoiles",
        hmtlFor: "c-etoile",
        value: 5
    },
     {
        id: 2,
        name: "4 etoiles",
        hmtlFor: "q-etoile",
        value: 4,
    },
     {
        id: 3,
        name: "3 etoiles",
        hmtlFor: "t-etoile",
        value: 3
    },
     {
        id: 4,
        name: "2 etoiles",
        hmtlFor: "d-etoile",
        value: 2
    },
     {
        id: 5,
        name: "1 etoile",
        hmtlFor: "u-etoile",
        value: 1
    },

]

const marqueFilters = [
    {
        id: 1,
        name: "FreshHarvest",
        hmtlFor: "freshHarvest"
    },
     {
        id: 2,
        name: "Nature's Best",
        hmtlFor: "nature's-best"
    },
     {
        id: 3,
        name: "GoodGrains",
        hmtlFor: "goodGrains"
    },
     {
        id: 4,
        name: "FarmFresh",
        hmtlFor: "farmFresh"
    },
     {
        id: 5,
        name: "GreenGrocer",
        hmtlFor: "greenGrocer"
    },
]

const typeFilters = [
    {
        id: 1,
        name: "Produits conditionnés",
        hmtlFor: "packaged"
    },
     {
        id: 2,
        name: "Produits frais",
        hmtlFor: "fresh"
    },
     {
        id: 3,
        name: "Aliments congelés",
        hmtlFor: "frozen"
    },
]

const dispoFilters = [
    {
        id: 1,
        name: "En stock",
        hmtlFor: "in-stock",
        value: "stock"
    },
     {
        id: 2,
        name: "Rupture de stock",
        hmtlFor: "out-stock",
        value: "rupture"
    },
]

export default function ShopFilters() {

    const [price, setPrice] = useState([100, 20000]);

    const { filters, setCategory, setPriceRange, setRating, toggleBrand, toggleType, toggleStatus, clearFilters } = useFilterProduct(useShallow((state) => ({
                                                                                                filters: state.filters,
                                                                                                setCategory: state.setCategory,
                                                                                                setPriceRange: state.setPriceRange,
                                                                                                setRating: state.setRating,
                                                                                                toggleBrand: state.toggleBrand,
                                                                                                toggleType: state.toggleType,
                                                                                                toggleStatus: state.toggleStatus,
                                                                                                clearFilters: state.clearFilters
                                                                                            })))

    

    return (
        <div className="shop-filter-container">
            <p className="filter-title">Les options de filtre</p>
            <div className="category-card">
                <p>Catégorie</p>
                <div className="cat-items">
                    {categoriesFilters.map(cat => (
                        <div key={cat.id}>
                            <input 
                                type="radio" 
                                name="cat" 
                                id={cat.hmtlFor} 
                                value={cat.name}
                                checked={filters?.category === cat.name}
                                onClick={() => setCategory(filters?.category === cat.name ? null : cat.name)}
                            />
                            <label htmlFor={cat.hmtlFor}>{cat.name}</label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="filter-model">
                <p>Prix</p>
                <div className="step">
                    <span>{price[0]} FCFA - {price[1]} FCFA</span>
                    <input 
                        type="range" 
                        step={10} 
                        min={1} max={20000}
                        value={price[1]}
                        onChange={(e) => {
                            const max = Number(e.target.value);
                            setPrice([price[0], max]);
                            setPriceRange(price[0], max);
                        }}
                    />
                </div>
            </div>
            <div className="filter-model">
                <p>Avis</p>
                <div className="filter-items">
                    {avisFilters.map(avis => (
                        <div key={avis.id}>
                            <input 
                                type="radio" 
                                name="avis" 
                                id={avis.hmtlFor}
                                value={avis.value as number}
                                checked={filters?.rating === avis.value as number}
                                onClick={() => setRating(filters?.rating === avis.value ? null : avis.value)}
                                // onChange={(e) => setRating((Number(e.target.value)))}
                            />
                            <label htmlFor={avis.hmtlFor} className="etoile">
                                <Rating value={avis.value} readOnly />
                               {avis.name}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="filter-model">
                <p>Marque</p>
                <div className="filter-items">
                    {marqueFilters.map(maq => (      
                        <div key={maq.id}>
                            <input 
                                type="checkbox" 
                                id={maq.hmtlFor} 
                                value={maq.name}
                                checked={filters?.brands.has(maq.name)}
                                onChange={(e) => toggleBrand(e.target.value)}
                            />
                            <label htmlFor={maq.hmtlFor}>{maq.name}</label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="filter-model">
                <p>Type de produit</p>
                <div className="filter-items">
                    {typeFilters.map(type => (
                        <div key={type.id}>
                            <input 
                                type="checkbox" 
                                id={type.hmtlFor}
                                value={type.name}
                                 checked={filters?.types.has(type.name)}
                                onChange={(e) => toggleType(e.target.value)}
                            />
                            <label htmlFor={type.hmtlFor}>{type.name}</label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="filter-model">
                <p>Disponibilité</p>
                <div className="filter-items">
                    {dispoFilters.map(disp => (
                        <div key={disp.id}>
                            <input 
                                type="checkbox" 
                                id={disp.hmtlFor}
                                value={disp.value}
                                checked={filters?.statuses.has(disp.value)}
                                onChange={(e) => toggleStatus(e.target.value as "stock" | "rupture")}
                            />
                            <label htmlFor={disp.hmtlFor}>{disp.name}</label>
                        </div>
                    ))}
                </div>
            </div>

            <button onClick={() => clearFilters()}>
                Vider le filtre
            </button>
        </div>
  );
}
