import React, { useState, useEffect } from "react";

export default function ProductModal({ open, mode, product, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(product?.name || "");
    setCategory(product?.category || "");
    setDescription(product?.description || "");
    setPrice(product?.price || "");
    setStock(product?.stock || "");
  }, [open, product]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      id: product?.id,
      name,
      category,
      description,
      price: Number(price),
      stock: Number(stock)
    });
  };

  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{mode === "edit" ? "Редактировать товар" : "Создать товар"}</h2>
        <div className="formField">
          <label>Название</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="formField">
          <label>Категория</label>
          <input value={category} onChange={(e) => setCategory(e.target.value)} />
        </div>
        <div className="formField">
          <label>Описание</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="formField">
          <label>Цена</label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div className="formField">
          <label>В наличии</label>
          <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
        </div>
        <div className="modalActions">
          <button className="btn-cancel" onClick={onClose}>Отмена</button>
          <button className="btn-save" onClick={handleSubmit}>{mode === "edit" ? "Сохранить" : "Создать"}</button>
        </div>
      </div>
    </div>
  );
}