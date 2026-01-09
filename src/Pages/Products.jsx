import { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8">SHEIKH'S STORE</h1>

      <div className="">
        <h2 className="text-xl font-semibold mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-xl shadow">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-contain mb-3"
              />
              <h3 className="text-sm font-medium text-center">
                {product.title}
              </h3>
              <p className="text-gray-600 mt-1 text-center">${product.price}</p>
              <button className="mt-3 w-full bg-black text-white py-2 rounded-lg cursor-pointer hover:bg-gray-400">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 mb-12 mx-5 bg-gray-400 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mt-8 mb-4">Shopping Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    </div>
  );
}
