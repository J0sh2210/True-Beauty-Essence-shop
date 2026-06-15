// src/context/CartContext.jsx
import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  // Estado del carrito: array de objetos { id, name, price, quantity, image_url }
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem('tienda_carrito');
    return localCart ? JSON.parse(localCart) : [];
  });

  // Estado del usuario (Teléfono o Instagram)
  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem('tienda_usuario');
    return localUser ? JSON.parse(localUser) : null;
  });

  // Sincronizar el carrito con LocalStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('tienda_carrito', JSON.stringify(cart));
  }, [cart]);

  // Guardar usuario en estado y LocalStorage
  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem('tienda_usuario', JSON.stringify(userData));
  };

  // Cerrar sesión / Borrar usuario
  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('tienda_usuario');
  };

  // Agregar producto al carrito
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Clonar/Modificar cantidad de un producto específico
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  // Eliminar producto por completo
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Limpiar carrito completo
  const clearCart = () => {
    setCart([]);
  };

  // CÁLCULOS AUTOMÁTICOS OPTIMIZADOS
  //useMemo evita que se recalculen en cada render innecesario del componente
  const totalItems = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  const totalPrice = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);

  // REDIRECCIÓN A WHATSAPP CON MENSAJE ESTRUCTURADO
  const procederACompra = () => {
    if (!user) return false;

    const numeroEmpresa = "50259553024"; // TODO: Reemplazar por el WhatsApp de tu amigo (ej: formato internacional sin +)
    
    // Construcción limpia del mensaje
    let mensaje = `*NUEVO PEDIDO DESDE LA WEB*\n\n`;
    mensaje += `*Cliente:* ${user.identifier}\n`;
    mensaje += `--------------------------------\n`;
    
    cart.forEach((item) => {
      const subtotal = (item.price * item.quantity).toFixed(2);
      mensaje += `🔹 ${item.quantity}x ${item.name} (Q${item.price} c/u) = Q${subtotal}\n`;
    });
    
    mensaje += `--------------------------------\n`;
    mensaje += `*TOTAL A PAGAR: Q${totalPrice.toFixed(2)}*`;

    // Codificar para URL segura
    const mensajeCodificado = encodeURIComponent(mensaje);
    const whatsappUrl = `https://wa.me/${numeroEmpresa}?text=${mensajeCodificado}`;

    // Abrir WhatsApp en pestaña nueva
    window.open(whatsappUrl, '_blank');
    return true;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        user,
        totalItems,
        totalPrice,
        loginUser,
        logoutUser,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        procederACompra,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook personalizado para consumir el contexto de forma limpia en los componentes
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
}