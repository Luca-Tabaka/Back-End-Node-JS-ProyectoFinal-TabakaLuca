import {getAllProducts, getProductById, createProduct, updateProduct, deleteProduct} from '../models/products.model.js';

export const listProducts = async () => {
    return await getAllProducts();
};

export const getProduct = async (id) => {
    return await getProductById(id);
}

export const addProduct = async (product) => {
    return await createProduct(product);
}

export const editProduct = async (id, product) => {
    return await updateProduct(id, product);
}

export const removeProduct = async (id) => {
    return await deleteProduct(id);
}