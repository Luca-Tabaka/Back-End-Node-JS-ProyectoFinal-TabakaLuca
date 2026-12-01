import { listProducts, getProduct, addProduct, editProduct, removeProduct } from '../services/products.service.js';
import {validateProduct} from '../utils/validateProduct.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await listProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el producto' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await removeProduct(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado correctamente', product: deletedProduct });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, subcategory, stock } = req.body ?? {};
    const data = { name, description, price, category, subcategory, stock };

    const error = validateProduct(data); // uso la funcion creada en utils para validar los datos del producto
    if (error) {
      return res.status(400).json({ error });
    }

    const product = await addProduct(data);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, subcategory, stock } = req.body ?? {};
    const data = { name, description, price, category, subcategory, stock };
    const error = validateProduct(data);
    if (error) {
      return res.status(400).json({ error });
    }
    const product = await editProduct(req.params.id, data);
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};