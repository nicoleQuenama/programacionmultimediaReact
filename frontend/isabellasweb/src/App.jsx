import React, { useState } from 'react';
import Header from './components/home/header.jsx';
import Home from './components/home/home.jsx';
import Login from './components/login/login.jsx';
import Register from './components/crearCuentas/crear1.jsx';
import About from './components/acerca de/acerca.jsx';
import Contact from './components/contactos/contactos.jsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // 2. Función de renderizado (nombre corregido: renderPage)
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'login':
        return <Login setCurrentPage={setCurrentPage} />;
      case 'register':
        return <Register setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}
      
      {/* Renderiza la página actual */}
      {renderPage()}
    </div>
  );
}