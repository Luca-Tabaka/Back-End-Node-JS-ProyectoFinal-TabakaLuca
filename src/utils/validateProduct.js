export const validateProduct = ({ name, description, price, category, subcategory, stock }) => {
  if (typeof name !== 'string' || !name.trim()) return 'El nombre es obligatorio';
  if (typeof description !== 'string' || !description.trim()) return 'La descripción es obligatoria';
  if (typeof price !== 'number' || price <= 0) return 'El precio debe ser un número mayor a 0';
  if (typeof category !== 'string' || !category.trim()) return 'La categoría es obligatoria';
  if (typeof subcategory !== 'string' || !subcategory.trim()) return 'La subcategoría es obligatoria';
  if (!Number.isInteger(stock) || stock < 0) return 'El stock debe ser un entero mayor o igual a 0';
  return null;
};