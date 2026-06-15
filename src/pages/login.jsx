// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Login() {
  const { loginUser } = useCart();
  const navigate = useNavigate();

  // Estados locales para el formulario
  const [type, setType] = useState('instagram'); // 'instagram' o 'phone'
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validaciones básicas de limpieza de código
    const cleanValue = inputValue.trim();
    if (!cleanValue) {
      setError('Por favor, ingresa un dato válido para continuar.');
      return;
    }

    if (type === 'instagram' && cleanValue.startsWith(' ')) {
      setError('El usuario de Instagram no debe contener espacios.');
      return;
    }

    // Estructuramos la entidad del usuario de forma limpia
    const userData = {
      type,
      identifier: type === 'instagram' 
        ? (cleanValue.startsWith('@') ? cleanValue : `@${cleanValue}`)
        : cleanValue
    };

    // Delegamos la persistencia al Contexto (Cero código espagueti aquí)
    loginUser(userData);

    // Redirigimos elegantemente al catálogo principal
    navigate('/');
  };
return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl border border-pink-100">
        
        {/* Encabezado con estética de tienda de belleza */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">✨ ¡Bienvenida! ✨</h2>
          <p className="mt-2 text-sm text-gray-500">
            Para darte una atención personalizada en tu pedido, dinos cómo te encontramos.
          </p>
        </div>

        {/* Selector de tipo de registro (Tabs elegantes con Tailwind) */}
        <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
          <button
            type="button"
            className={`w-full rounded-lg py-2.5 text-sm font-medium transition-all ${
              type === 'instagram'
                ? 'bg-white text-pink-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => { setType('instagram'); setInputValue(''); setError(''); }}
          >
            📸 Instagram
          </button>
          <button
            type="button"
            className={`w-full rounded-lg py-2.5 text-sm font-medium transition-all ${
              type === 'phone'
                ? 'bg-white text-pink-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
            onClick={() => { setType('phone'); setInputValue(''); setError(''); }}
          >
            💬 WhatsApp / Teléfono
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {type === 'instagram' ? 'Tu usuario de Instagram' : 'Tu número de WhatsApp'}
            </label>
            <input
              type={type === 'instagram' ? 'text' : 'tel'}
              placeholder={type === 'instagram' ? 'ej: @tu_usuario' : 'ej: 55551234'}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all text-base"
            />
          </div>

          {/* Manejo de Errores Visuales */}
          {error && (
            <p className="text-sm font-medium text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-100">
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 py-3 text-center font-semibold text-white shadow-md hover:from-pink-600 hover:to-rose-600 focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all active:scale-[0.98]"
          >
            Ingresar al Catálogo
          </button>
        </form>
        
      </div>
    </div>
  );
}