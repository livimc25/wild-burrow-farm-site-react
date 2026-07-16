import carrots from "/src/assets/carrots.jpg";
import eggs from "/src/assets/eggs.png";
import ducks from "/src/assets/ducks.jpg";
import rabbits from "/src/assets/rabbits.jpg";
import geese from "/src/assets/geese.jpg";

export type ProductItem = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  available: boolean;
  featured: boolean;
};

export const products: ProductItem[] = [
  {
    id: 1,
    name: 'Chicken eggs',
    description: 'Fresh farm eggs gathered daily, ideal for breakfast plates and baking.',
    image: eggs,
    price: '$5.50/dozen',
    available: true,
    featured: true,
  },
  {
    id: 2,
    name: 'Duck eggs',
    description: 'Rich and flavorful duck eggs with a creamy texture for special recipes.',
    image: ducks,
    price: '$6.00/dozen',
    available: true,
    featured: false,
  },
  {
    id: 3,
    name: 'Goose eggs',
    description: 'Large, savory eggs that make a striking addition to seasonal meals.',
    image: geese,
    price: '$7.00/dozen',
    available: true,
    featured: false,
  },
  {
    id: 4,
    name: 'Herbs',
    description: 'A bundle of garden-fresh herbs for soups, teas, salads, and sauces.',
    image: carrots,
    price: '$3.00/bunch',
    available: false,
    featured: true,
  },
  {
    id: 5,
    name: 'Rabbits',
    description: 'Happy, healthy rabbits raised with care for farm-to-table or breeding programs.',
    image: rabbits,
    price: '$15.00 each',
    available: true,
    featured: true,
  },
];
