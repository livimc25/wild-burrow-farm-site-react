import { Link } from 'react-router';
import fieldsPhoto from '../../assets/fields.jpg'
import { products } from '../products/products'
import ProductCard from '../../shared/components/ProductCard'

export default function HomePage() {
    return (
        <main className="min-h-screen bg-white text-primary">
            <section className="bg-primary/5 py-16">
                <div className="mx-auto max-w-6xl px-6 py-16 sm:py-10">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">
                        Seasonal produce, shared with care
                    </p>
                    <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
                        Fresh from the fields to your table
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-primary/80">
                        Wild Burrow Farm grows thoughtful harvests with soil-first practices, warm hospitality,
                        and a commitment to bringing wholesome food to the people around us.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            to="/products"
                            className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-semibold text-white transition hover:bg-secondary"
                        >
                            Explore products
                        </Link>
                        <Link
                            to="/contact"
                            className="inline-flex items-center rounded-full border border-primary/20 px-5 py-3 font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                        >
                            Get in touch
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-6xl px-6 py-16">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">
                            Featured products
                        </p>
                        <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">A few favorites from the farm</h2>
                    </div>
                    <Link to="/products" className="font-semibold text-secondary transition hover:text-primary">
                        View all products →
                    </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {products.filter((product) => product.featured).map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            </section>

            <section className="bg-primary/5 py-16">
                <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">About the farm</p>
                        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Rooted in thoughtful farming</h2>
                        <p className="mt-4 text-lg leading-8 text-primary/80">
                            Wild Burrow Farm is committed to producing healthy food while caring for the environment.
                            We believe sustainable farming supports stronger communities and a healthier planet.
                        </p>
                    </div>

                    <img src={fieldsPhoto} alt="Farm fields" className="w-full rounded-3xl border border-primary/10 shadow-sm" />
                </div>
            </section>
        </main>
    );
}
