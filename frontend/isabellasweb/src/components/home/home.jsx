import { ShoppingCart, Heart, Star, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function CookieShopHome({ setCurrentPage }) {
  const [favorites, setFavorites] = useState([]);

  const products = [
    {
      id: 1,
      name: "Galletas de Chocolate",
      price: 12.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0x-fkN_N6YwuDAcPvxvhO44r-pkUZ5oVbVl2jSJlPmQnYVHXsIb_ZugNjRNgBxmA2QEM&usqp=CAU",
      rating: 4.8,
      category: "galletas"
    },
    {
      id: 2,
      name: "Cinnamon Rolls",
      price: 15.99,
      image: "https://mividajugosa.com/wp-content/uploads/2025/03/Rollos-de-canela-10.jpg",
      rating: 4.9,
      category: "rolls"
    },
    {
      id: 3,
      name: "Galletas de Avena",
      price: 10.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_oH49sQHfRVvOvkHuHyVm8QcEjUy1kkSPnw&s",
      rating: 4.7,
      category: "galletas"
    },
    {
      id: 4,
      name: "Rolls de Vainilla",
      price: 14.99,
      image: "https://cuk-it.com/wp-content/uploads/2023/08/cinnamon-rolls-jg-ig-13.webp",
      rating: 4.6,
      category: "rolls"
    }
  ];

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                Galletas y Rolls
                <span className="block text-blue-600">Recién Horneados</span>
              </h2>
              <p className="text-xl text-gray-600">
                Disfruta del sabor casero de nuestras deliciosas galletas y rolls,
                hechos con amor y los mejores ingredientes.
              </p>
              <div className="flex space-x-4">
                <button 
                  onClick={() => setCurrentPage('home')}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition"
                >
                  Ver Menú
                </button>
                <button 
                  onClick={() => setCurrentPage('acerca')}
                  className="px-8 py-3 bg-white text-gray-800 rounded-full font-semibold border-2 border-gray-200 hover:border-blue-500 transition"
                >
                  Sobre Nosotros
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-3xl transform rotate-3"></div>
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-AVIl77Ly90nrkl3B6MFsPVcupaWuDIpE5Q&s"
                alt="Galletas deliciosas"
                className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-8 hover:shadow-xl transition cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">🍪 Galletas</h3>
                <p className="text-gray-700">Crocantes y deliciosas</p>
              </div>
              <ChevronRight className="w-8 h-8 text-cyan-600 group-hover:translate-x-2 transition" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-xl transition cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">🥐 Rolls</h3>
                <p className="text-gray-700">Suaves y esponjosos</p>
              </div>
              <ChevronRight className="w-8 h-8 text-blue-600 group-hover:translate-x-2 transition" />
            </div>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Productos Destacados</h2>
          <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
            Ver todos
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
                />
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(product.id)
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {product.name}
                </h3>
                <div className="flex items-center mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-blue-600">
                    ${product.price}
                  </span>
                  <button className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-full text-sm font-semibold hover:shadow-md transition">
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Sweet Bakery</h3>
              <p className="text-gray-400">
                Las mejores galletas y rolls de la ciudad, horneados con amor todos los días.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li 
                  onClick={() => setCurrentPage('home')} 
                  className="hover:text-white cursor-pointer"
                >
                  Menú
                </li>
                <li 
                  onClick={() => setCurrentPage('acerca')} 
                  className="hover:text-white cursor-pointer"
                >
                  Sobre Nosotros
                </li>
                <li 
                  onClick={() => setCurrentPage('contacto')} 
                  className="hover:text-white cursor-pointer"
                >
                  Contacto
                </li>
                <li className="hover:text-white cursor-pointer">Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📍 Calle Principal 123</li>
                <li>📞 +1 234 567 890</li>
                <li>✉️ info@sweetbakery.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Sweet Bakery. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}