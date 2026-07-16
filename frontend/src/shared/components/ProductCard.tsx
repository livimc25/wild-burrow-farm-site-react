interface ProductCardProperties {
  image: string;
  name: string;
  description: string;
  price: string;
  available: boolean;
}

function ProductCard({ image, name, description, price, available }: ProductCardProperties) {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition flex flex-col">
            <img src={image} alt={name} className="w-full h-48 object-cover" />
            <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                    <h2 className="text-xl font-semibold mb-2">{name}</h2>
                    <p className="text-gray-600 mb-4">{description}</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-primary">{price}</span>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
