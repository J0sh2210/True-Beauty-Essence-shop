// src/pages/Catalog.jsx
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { getActiveProducts } from '../services/products';
import { useNavigate } from 'react-router-dom';

export default function Catalog() {
  // 1. Extraemos 'user' y 'logoutUser' desde el contexto global sin alterar el comportamiento de tu carrito
  const { addToCart, totalItems, user, logoutUser } = useCart();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await getActiveProducts();
        setProducts(data || []);
      } catch (err) {
        setError('Ocurrió un error al cargar el catálogo.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Extraer categorías únicas de los productos para pintar el filtro lateral
  const uniqueCategories = [...new Set(products.map(p => p.categories?.name).filter(Boolean))];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-pink-100 border-t-pink-400 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center mt-10 text-red-400">{error}</div>;
  }

  return (
    <div className="pb-20 max-w-7xl mx-auto font-sans">
      
      {/* Cabecera Principal y Contenedor de Sesión + Carrito */}
      <div className="flex justify-between items-center mb-10 pt-6">
        <h1 className="text-4xl font-light text-gray-800 tracking-wide">Catálogo</h1>
        
        {/* Bloque de controles agrupados a la derecha */}
        <div className="flex items-center gap-6">
          
          {/* Componente de información de usuario y botón "Salir" adaptado a tus estilos minimalistas */}
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-xl">
            <span className="text-xs font-medium text-gray-500 hidden sm:inline">
              Hola, <strong className="text-pink-500 font-semibold">{user?.identifier}</strong> ✨
            </span>
            <button
              onClick={logoutUser}
              className="cursor-pointer text-[11px] font-semibold uppercase tracking-wider text-rose-500 hover:text-rose-600 transition-colors border-l border-gray-200 pl-3 sm:border-l sm:pl-3"
            >
              Salir
            </button>
          </div>

          {/* Tu botón original de carrito de compras intacto */}
          <button 
            onClick={() => navigate('/cart')}
            className="relative text-gray-600 hover:text-pink-500 transition-colors p-2 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-pink-300 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>

        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* BARRA LATERAL (Filtros originales intactos basados en tu código) */}
        <aside className="w-full lg:w-64 flex-shrink-0 hidden md:block">
          
          {/* Filtro: Categorías */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-800 uppercase tracking-wider mb-4 border-b border-pink-50 pb-2">
              Categorías
            </h3>
            <ul className="space-y-3">
              {uniqueCategories.map((cat, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 accent-pink-300 text-pink-400 bg-gray-100 border-gray-300 rounded focus:ring-pink-200" />
                  <label className="text-sm text-gray-500 hover:text-pink-400 cursor-pointer transition-colors">{cat}</label>
                </li>
              ))}
            </ul>
          </div>

          {/* Filtro: Precio */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-800 uppercase tracking-wider mb-4 border-b border-pink-50 pb-2">
              Precio
            </h3>
            <div className="w-full h-1 bg-gray-200 rounded-full mb-4 relative">
              <div className="absolute left-0 w-1/2 h-full bg-pink-200 rounded-full"></div>
              <div className="absolute left-0 w-3 h-3 bg-white border border-pink-300 rounded-full -top-1 shadow-sm"></div>
              <div className="absolute left-1/2 w-3 h-3 bg-white border border-pink-300 rounded-full -top-1 shadow-sm"></div>
            </div>
            <p className="text-xs text-gray-400">Precio: Q0 - Q500</p>
          </div>

          {/* Filtro: Disponibilidad */}
          <div className="mb-8">
            <h3 className="text-sm font-medium text-gray-800 uppercase tracking-wider mb-4 border-b border-pink-50 pb-2">
              Disponibilidad
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 accent-pink-300" defaultChecked />
                <label className="text-sm text-gray-500">En existencia</label>
              </li>
              <li className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 accent-pink-300" />
                <label className="text-sm text-gray-500">Agotado</label>
              </li>
            </ul>
          </div>
        </aside>

        {/* ÁREA PRINCIPAL: GRILLA DE PRODUCTOS INTACTA */}
        <main className="flex-grow">
          
          {/* Barra superior de ordenamiento */}
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-pink-50">
            <select className="text-sm border-gray-200 text-gray-500 bg-transparent focus:ring-0 focus:border-pink-300 py-2">
              <option>Ordenar por: Destacados</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
            </select>
            <span className="text-sm text-gray-400 hidden sm:block">{products.length} productos</span>
          </div>

          {products.length === 0 ? (
             <p className="text-gray-400 text-center py-10">No hay productos disponibles por el momento.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
              {products.map((product) => (
                <div key={product.id} className="group flex flex-col">
                  
                  {/* Imagen del producto */}
                  <div className="relative aspect-square bg-gray-50 mb-3 overflow-hidden">
                    {product.image_url ? (
                      <img 
                        src={product.image_url} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-200 bg-pink-50/30">
                        <span className="text-4xl">🌸</span>
                      </div>
                    )}
                    
                    {/* Botón flotante "Agregar" al hacer hover */}
                    <div className="absolute inset-x-0 bottom-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-white/90 backdrop-blur-sm text-gray-800 text-sm font-medium py-2.5 hover:bg-pink-400 hover:text-white transition-colors border border-gray-100 cursor-pointer"
                      >
                        Añadir al carrito
                      </button>
                    </div>
                  </div>

                  {/* Textos del producto */}
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">
                      {product.categories?.name || 'Belleza'}
                    </span>
                    <h3 className="text-sm font-medium text-gray-700 line-clamp-2 leading-tight">
                      {product.name}
                    </h3>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-sm text-pink-500 font-semibold">
                        Q{parseFloat(product.price).toFixed(2)}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}