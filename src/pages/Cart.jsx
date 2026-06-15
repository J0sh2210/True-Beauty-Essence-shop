// src/pages/Cart.jsx
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { 
    cart, 
    totalItems, 
    totalPrice, 
    updateQuantity, 
    removeFromCart, 
    clearCart, 
    procederACompra 
  } = useCart();
  
  const navigate = useNavigate();

  // Vista cuando el carrito está vacío
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <span className="text-6xl mb-4">🛍️</span>
        <h2 className="text-2xl font-bold text-gray-800">Tu carrito está vacío</h2>
        <p className="text-gray-500 mt-2 mb-6">¡Aún no has agregado ningún cosmético a tu pedido!</p>
        <button
          onClick={() => navigate('/')}
          className="bg-pink-100 text-pink-600 hover:bg-pink-200 font-semibold py-3 px-8 rounded-xl transition-colors duration-300"
        >
          Volver al catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="pb-20 max-w-4xl mx-auto">
      {/* Cabecera del Carrito */}
      <div className="flex items-center justify-between mb-8 border-b border-pink-100 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tu Pedido 💄</h1>
          <p className="text-gray-500 mt-1">Revisa tus productos antes de enviar el pedido.</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="text-pink-600 hover:text-pink-700 font-medium text-sm underline underline-offset-4 hidden sm:block"
        >
          Seguir comprando
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Lista de Productos (Lado Izquierdo en PC, Arriba en Móvil) */}
        <div className="flex-grow space-y-4">
          {cart.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100 gap-4"
            >
              {/* Imagen pequeña del producto */}
              <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                {item.image_url ? (
                  <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300 text-2xl">🛍️</div>
                )}
              </div>

              {/* Detalles y Controles */}
              <div className="flex-grow flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                <div>
                  <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                  <p className="text-sm text-pink-600 font-semibold">Q{parseFloat(item.price).toFixed(2)}</p>
                </div>

                {/* Controles de Cantidad y Eliminar */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-pink-600 transition-colors"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium text-gray-800">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-pink-600 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    title="Eliminar producto"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Botón para vaciar todo el carrito */}
          <div className="flex justify-end pt-2">
            <button 
              onClick={clearCart}
              className="text-sm text-gray-400 hover:text-red-500 transition-colors"
            >
              Vaciar carrito
            </button>
          </div>
        </div>

        {/* Resumen del Pedido (Lado Derecho en PC, Abajo en Móvil) */}
        <div className="w-full md:w-80 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Resumen</h2>
            
            <div className="space-y-3 mb-6 text-gray-600">
              <div className="flex justify-between">
                <span>Productos ({totalItems}):</span>
                <span>Q{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío:</span>
                <span className="text-sm text-gray-400">A coordinar</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6 pt-4 border-t border-gray-100">
              <span className="text-lg font-bold text-gray-800">Total:</span>
              <span className="text-2xl font-black text-rose-500">Q{totalPrice.toFixed(2)}</span>
            </div>

            <button
              onClick={procederACompra}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-4 px-4 rounded-xl shadow-md transition-all active:scale-[0.98] flex justify-center items-center gap-2"
            >
              <span>💬</span> Enviar pedido por WhatsApp
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              Serás redirigido a WhatsApp para confirmar los detalles de entrega y pago de forma segura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}