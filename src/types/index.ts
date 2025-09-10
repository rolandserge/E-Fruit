export interface BaseButtonProps {
    title: string;
    color: "vert" | "jaune" | "outline";
    icon?: boolean;
    outline?: boolean;
    width?: boolean;
}
  
export interface ButtonActionProps extends BaseButtonProps {
    type: "button";
    onClick: () => void;
}

export interface LinkActionProps extends BaseButtonProps {
    type: "link";
    to: string;
}
  
export type ButtonModelProps = ButtonActionProps | LinkActionProps;
  

export interface CategorieProps {
    id: number,
    name: string,
    image: string,
    number: number,
}

export interface HeaderProductProps {
    title: string;
    span: string;
    subtitle: string;
    buttonTitle?: string;
}

export interface ProductImage {
  id: number;
  image: string;
}
export interface ProductProps {
  id: number;
  name: string;
  image: string;
  category: string;
  price: number;
  priceReduction: number;
  reduction: number;
  rating: number;
  poid: number;
  unitePoids: string;
  status: "stock" | "rupture" | string; // tu peux préciser les valeurs possibles
  brand: string;
  typeProduct: string;
  description: string;
  sous_image: ProductImage[] | undefined;
}

export interface BasketFormatProps {
    id: string;
    productId: number;
    name: string;
    poidClient: string,
    image: string,
    price: number
}