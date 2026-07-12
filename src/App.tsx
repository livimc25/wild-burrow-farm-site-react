import './App.css'
import Navbar from './components/Navbar'
import fieldsPhoto from './assets/fields.jpg'
import { Products } from './constants/Products'
import ProductCard from './components/ProductCard'

function App() {

  return (
    <>
      <section id="center">
        <Navbar />
      </section>
      
      <section className="py-16 max-w-7xl mx-auto px-6 relative">
        <h2 className="text-3xl font-semibold mb-8 text-center">Featured Products</h2>
        <div id="carousel" className="flex overflow-hidden gap-6 relative py-3">
          {Products.map((Product) => (
            <ProductCard {...Product} />
          ))}
        </div>
      </section>

      <section className="bg-highlight/40 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-primary text-3xl font-bold mb-4">About Us</h3>
            <p className="text-secondary leading-relaxed">
              Wild Burrow Farm is committed to producing healthy food
              while caring for the environment. We believe sustainable farming
              supports stronger communities and a healthier planet.
            </p>
          </div>

          <img src={fieldsPhoto} alt="Farm" className="rounded-xl shadow-md" />
        </div>
      </section>


    </>
  )
}

export default App
