// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useCart } from './context/CartContext';
import Login from './pages/login';
import Catalog from './pages/Catalog';
import Cart from './pages/Cart';
/**
 * ======================================================================
 * COMPONENTE GUARDIÁN (Ruta Protegida del Cliente)
 * Aísla por completo la lógica de redirección para evitar condicionales
 * repetitivos dentro de las páginas visuales.
 * ======================================================================
 */
function ProtectedCustomerRoute({ children }) {
  const { user } = useCart();

  // Si el cliente no se ha registrado (no está en Context/LocalStorage), rebotar al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si está registrado, permitir el renderizado normal del componente hijo
  return children;
}

/**
 * ======================================================================
 * ESQUELETOS TEMPORALES (Placeholders)
 * Evitan errores de compilación mientras desarrollamos cada archivo por separado.
 * Mantiene el desarrollo modular.
 * ======================================================================
 */
const CatalogPlaceholder = () => {
  // 1. Consumimos los datos del usuario y la función de cerrar sesión desde nuestro Context
  const { user, logoutUser } = useCart();

  return (
    <div className="relative min-h-[70vh] flex flex-col items-center justify-center bg-white rounded-3xl shadow-xs p-6 border border-pink-50/50 mt-4">
      
      {/* 2. Barra superior elegante con el saludo y botón de cerrar sesión */}
      <div className="absolute top-6 right-6 flex items-center gap-4">
        <span className="text-sm font-medium text-gray-500">
          Hola, <strong className="text-pink-600">{user?.identifier}</strong> ✨
        </span>
        
        <button
          onClick={logoutUser}
          className="cursor-pointer text-xs font-semibold uppercase tracking-wider text-rose-500 hover:text-rose-600 bg-rose-50 hover:bg-rose-100/70 px-3 py-1.5 rounded-xl transition-all border border-rose-100"
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Contenido temporal del catálogo */}
      <div className="text-center">
        <div className="text-5xl mb-4 animate-bounce">🛒</div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
          Catálogo de Productos
        </h1>
        <p className="text-gray-400 mt-2 max-w-sm mx-auto text-sm">
          El motor de diseño ya está activo. Pronto conectaremos las tarjetas con los productos traídos desde Supabase.
        </p>
      </div>

    </div>
  );
};

const CartPlaceholder = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh]">
    <h1 className="text-3xl font-bold text-gray-800">🛍️ Tu Carrito de Compras</h1>
    <p className="text-gray-500 mt-2">Aquí se listarán los productos y subtotales.</p>
  </div>
);

const AdminPlaceholder = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh]">
    <h1 className="text-3xl font-bold text-purple-700">🔐 Panel Administrativo</h1>
    <p className="text-gray-500 mt-2">Zona protegida para la gestión del inventario del dueño.</p>
  </div>
);

/**
 * ======================================================================
 * ENRUTADOR CENTRAL DE LA APLICACIÓN
 * ======================================================================
 */
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        
        {/* El contenedor principal limita el ancho para que se vea estético en PC y móviles */}
        <main className="container mx-auto max-w-7xl px-4 py-6">
          <Routes>
            {/* Ruta Pública: Registro del cliente */}
            <Route path="/login" element={<Login />} />

            {/* Rutas del Cliente: Protegidas bajo el Guardián */}
            <Route 
              path="/" 
              element={
                <ProtectedCustomerRoute>
                  <Catalog />
                </ProtectedCustomerRoute>
              } 
            />
            
            <Route 
              path="/cart" 
              element={
                <ProtectedCustomerRoute>
                  <Cart />
                </ProtectedCustomerRoute>
              } 
            />

            {/* Ruta del Administrador (Dueño) */}
            {/* Más adelante la conectaremos con el login de autenticación de Supabase */}
            <Route path="/admin" element={<AdminPlaceholder />} />

            {/* Comportamiento por Defecto: Si escriben cualquier otra ruta, redirigir al catálogo */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;