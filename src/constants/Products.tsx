import carrots from "../assets/carrots.jpg";
import eggs from "../assets/eggs.png";
import herbs from "../assets/herbs.png";
import tomatoes from "../assets/tomatoes.png";

export interface Product {
  id: number;
  image: string;
  name: string;
  description: string;
  price: string;
  link: string;
}

export const Products: readonly Product[] = [
    { id: 1, image: carrots, name: "Organic Carrots", description: "Crunchy, sweet, and grown with love.", price: "$4.99/lb", link: "#" },
    { id: 2, image: eggs, name: "Free-Range Eggs", description: "Rich, golden yolks from happy hens.", price: "$5.50/dozen", link: "#" },
    { id: 3, image: herbs, name: "Fresh Herbs", description: "Basil, parsley, and thyme for your kitchen.", price: "$3.00/bunch", link: "#" },
    { id: 4, image: tomatoes, name: "Organic Tomatoes", description: "Juicy, red, and farm fresh.", price: "$3.99/lb", link: "#" },
] as const;