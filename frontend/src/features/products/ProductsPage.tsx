import { Link } from 'react-router';
import { products, type ProductItem } from './products';

interface ProductsPageProps {
  selectedProducts: ProductItem[];
  setSelectedProducts: React.Dispatch<React.SetStateAction<ProductItem[]>>;
}

export default function ProductsPage({ selectedProducts, setSelectedProducts }: ProductsPageProps) {
  const handleAddToCart = (product: ProductItem) => {
    setSelectedProducts((previous) => [...previous, product]);
  };

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-primary">
      <section className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Farm shop</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Our available products</h1>
          <p className="mt-4 text-lg text-primary/80">
            Browse everything we currently offer and add what is available to your cart.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-primary/5 px-4 py-4">
          <p className="text-sm font-semibold text-primary/80">
            {selectedProducts.length > 0 ? `${selectedProducts.length} item${selectedProducts.length > 1 ? 's' : ''} selected for your order` : 'No items selected yet'}
          </p>
          <Link to="/place-order" className="inline-flex items-center rounded-full bg-secondary px-4 py-2 font-semibold text-white transition hover:bg-primary">
            Review order
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-sm">
              <div className="mb-5 flex h-40 items-center justify-center">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover rounded-2xl" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold">{product.name}</h2>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${product.available ? 'bg-secondary/10 text-secondary' : 'bg-red-100 text-red-700'}`}
                >
                  {product.available ? 'Available' : 'Unavailable'}
                </span>
              </div>

              <p className="mt-4 text-base leading-7 text-primary/80">{product.description}</p>
              <p className="mt-4 text-1xl font-bold">{product.price}</p>

              <button
                type="button"
                disabled={!product.available}
                onClick={() => handleAddToCart(product)}
                className={`mt-6 inline-flex items-center rounded-full px-4 py-2 font-semibold transition ${product.available ? 'bg-primary text-white hover:bg-secondary' : 'cursor-not-allowed bg-primary/20 text-primary/60'}`}
              >
                {product.available ? 'Add to cart' : 'Unavailable'}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
