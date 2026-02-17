import { useState } from "react";
import { useProducts } from "../contexts/ProductContext";
import { useNavigate } from "react-router-dom";

function AddProductPage() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name) {
      alert("İsim boş olamaz");
      return;
    }

    if (isNaN(form.price) || Number(form.price) <= 0) {
      alert("Fiyat geçerli olmalı");
      return;
    }

    addProduct({
      ...form,
      price: Number(form.price),
    });

    navigate("/");
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="container-custom max-w-md bg-white p-6 rounded-xl shadow-md space-y-4 mt-6"
>
  <input
    placeholder="İsim"
    className="input"
    onChange={(e) => setForm({ ...form, name: e.target.value })}
  />

  <input
    placeholder="Fiyat"
    className="input"
    onChange={(e) => setForm({ ...form, price: e.target.value })}
  />

  <input
    placeholder="Kategori"
    className="input"
    onChange={(e) => setForm({ ...form, category: e.target.value })}
  />

  <textarea
    placeholder="Açıklama"
    className="input"
    onChange={(e) => setForm({ ...form, description: e.target.value })}
  />

  <button
    type="submit"
    className="btn btn-primary w-full"
  >
    Kaydet
  </button>
</form>

  );
}

export default AddProductPage;
