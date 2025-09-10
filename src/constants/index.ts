export const categories = [
    {
        id: 1,
        image: "/assets/categories/legume.png",
        name: "Legumes",
        number: 58
    },
    {
        id: 2,
        image: "/assets/categories/fruit.png",
        name: "Fruit",
        number: 48
    },
    {
        id: 3,
        image: "/assets/categories/lait.png",
        name: "Lait & Oeuf",
        number: 12
    },
    {
        id: 4,
        image: "/assets/categories/boulangerie.png",
        name: "Boulangerie",
        number: 62
    },
    {
        id: 5,
        image: "/assets/categories/menage.png",
        name: "Ménage",
        number: 25
    },
    {
        id: 6,
        image: "/assets/categories/boisson.png",
        name: "Boisson",
        number: 20
    }
]


export const products = [
    {
        id: 1,
        name: "Tomate",
        image: "/assets/produits/tomate.png",
        category: "Menages",
        price: 12000,
        priceReduction: 8000,
        reduction: 20,
        rating: 3.5,
        poid: 750,
        unitePoids: "g",
        status: "stock",
        brand: "FreshHarvest",
        typeProduct: "Produits conditionnés",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?",
        sous_image: [
            {
                id: 1,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 2,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 3,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 4,
                image: "/assets/produits/tomate.png"
            }
        ]
    },
    {
        id: 2,
        name: "Banane douce",
        image: "/assets/produits/banane.png",
        category: "Fruits",
        price: 7000,
        priceReduction: 3000,
        reduction: 50,
        rating: 4,
        poid: 30,
        unitePoids: "Kg",
        status: "stock",
        brand: "Nature's Best",
        typeProduct: "Produits conditionnés",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?",
        sous_image: [
            {
                id: 1,
                image: "/assets/produits/banane.png"
            },
            {
                id: 2,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 3,
                image: "/assets/produits/banane.png"
            },
            {
                id: 4,
                image: "/assets/produits/tomate.png"
            }
        ]

    },
    {
        id: 3,
        name: "Tomate Boule",
        image: "/assets/produits/tomate.png",
        category: "Fruits",
        price: 22000,
        priceReduction: 7000,
        reduction: 30,
        rating: 4.6,
        poid: 250,
        unitePoids: "g",
        status: "stock",
        brand: "GoodGrains",
        typeProduct: "Produits conditionnés",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?",
        sous_image: [
            {
                id: 1,
                image: "/assets/produits/banane.png"
            },
            {
                id: 2,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 3,
                image: "/assets/produits/banane.png"
            },
            {
                id: 4,
                image: "/assets/produits/tomate.png"
            }
        ]

    },
    {
        id: 4,
        name: "Banane plantain",
        image: "/assets/produits/banane.png",
        category: "Legumes",
        price: 6000,
        priceReduction: 2000,
        reduction: 75,
        rating: 4.2,
        poid: 400,
        unitePoids: "g",
        status: "rupture",
        brand: "FarmFresh",
        typeProduct: "Produits conditionnés",
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Similique, cumque?",
        sous_image: [
            {
                id: 1,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 2,
                image: "/assets/produits/banane.png"
            },
            {
                id: 3,
                image: "/assets/produits/tomate.png"
            },
            {
                id: 4,
                image: "/assets/produits/banane.png"
            }
        ]

    }
]

export const galeries = [
    {
        id: 1,
        image: "/assets/galeries/galerie1.jpg"
    },
    {
        id: 2,
        image: "/assets/galeries/galerie2.jpg"
    },
    {
        id: 3,
        image: "/assets/galeries/galerie3.jpg"
    },
    {
        id: 4,
        image: "/assets/galeries/galerie4.jpg"
    },
    {
        id: 5,
        image: "/assets/galeries/galerie5.jpg"
    }
]


export const couponsOpen = [
    {
        id: 1,
        name: "ROL2025",
        value: 2000
    },
    {
        id: 2,
        name: 'AZERT123',
        value: 300
    },
    {
        id: 3,
        name: "BKE225",
        value: 1500,
    },
    {
        id: 4,
        name: "TEST",
        value: 297
    }
]