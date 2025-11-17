import { useState } from 'react';
import { ShoppingCart, Heart, Menu, X } from 'lucide-react';

export default function Header({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'about', label: 'Acerca de' },
    { id: 'contact', label: 'Contacto' },
  ];

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('home')} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">🍪</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Isabellas Cookies
            </h1>
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`font-medium transition-colors duration-200 ${
                  currentPage === item.id 
                  ? 'text-blue-600' 
                  : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Heart className="w-6 h-6 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition relative">
              <ShoppingCart className="w-6 h-6 text-gray-600" />
              <span className="absolute top-0 right-0 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            
            {/* Botón corregido con onClick */}
            <button 
              onClick={() => navigate('login')}
              className="hidden md:block px-6 py-2 bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Iniciar Sesión
            </button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4">
            <div className="flex flex-col space-y-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2 px-4 hover:bg-blue-50 rounded-lg text-left ${
                    currentPage === item.id ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => navigate('login')}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors py-2 px-4 text-left"
              >
                Iniciar Sesión
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}