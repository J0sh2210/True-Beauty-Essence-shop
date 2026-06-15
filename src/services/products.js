// src/services/products.js
import { supabase } from './supabaseClient';

/**
 * ======================================================================
 * SERVICIOS PÚBLICOS (Para el Catálogo de Clientes)
 * ======================================================================
 */

/**
 * Obtiene todas las categorías de la base de datos ordendas alfabéticamente.
 */
export const getCategories = async () => {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });

  if (error) {
    console.error('Error al obtener categorías:', error.message);
    throw error;
  }
  return data;
};

/**
 * Obtiene únicamente los productos activos para mostrar en el catálogo[cite: 8].
 * Hace un JOIN automático con la tabla de categorías para traer el nombre de la categoría.
 */
export const getActiveProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        id,
        name
      )
    `)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error al obtener productos activos:', error.message);
    throw error;
  }
  return data;
};


/**
 * ======================================================================
 * SERVICIOS PROTEGIDOS (Para el Panel de Administración /admin)
 * Nota: Estas funciones fallarán si el cliente intenta usarlas, 
 * gracias a las reglas de seguridad RLS que configuramos en Supabase.
 * ======================================================================
 */

/**
 * Obtiene todos los productos (tanto activos como dados de baja) para el dueño[cite: 8].
 */
export const getAllProductsAdmin = async () => {
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        id,
        name
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error al obtener productos para administración:', error.message);
    throw error;
  }
  return data;
};

/**
 * Crea un nuevo producto en el catálogo[cite: 8].
 */
export const createProduct = async (productData) => {
  const { data, error } = await supabase
    .from('products')
    .insert([productData])
    .select();

  if (error) {
    console.error('Error al crear el producto:', error.message);
    throw error;
  }
  return data[0];
};

/**
 * Modifica un producto (permite editar precios, actualizar urls de fotos o cambiar is_active)[cite: 8].
 */
export const updateProduct = async (productId, updates) => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', productId)
    .select();

  if (error) {
    console.error('Error al actualizar el producto:', error.message);
    throw error;
  }
  return data[0];
};

/**
 * Crea una nueva categoría desde el panel de administración.
 */
export const createCategory = async (categoryName) => {
  const { data, error } = await supabase
    .from('categories')
    .insert([{ name: categoryName }])
    .select();

  if (error) {
    console.error('Error al crear la categoría:', error.message);
    throw error;
  }
  return data[0];
};