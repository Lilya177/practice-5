import React from "react";

export default function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="productCard">
      <h3>{product.name} ({product.category})</h3>
      <p>{product.description}</p>
      <p>Цена: {product.price} ₽ | В наличии: {product.stock}</p>
      <div className="actions">
        <button className="btn-edit" onClick={() => onEdit(product)}>Редактировать</button>
        <button className="btn-delete" onClick={() => onDelete(product.id)}>Удалить</button>
      </div>
    </div>
  );
}