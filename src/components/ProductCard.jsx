import { useProducts } from "../contexts/ProductContext";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const { deleteProduct } = useProducts();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Emin misiniz?")) {
      deleteProduct(product.id);
    }
  };

  return (
  <div className="card">
    <h3 className="text-xl font-semibold text-slate-800">
      {product.name}
    </h3>

    <p className="text-slate-600 mt-2">
      Fiyat: <span className="font-medium">{product.price} ₺</span>
    </p>

    <p className="text-slate-500">
      Kategori: {product.category}
    </p>

    <div className="mt-4 flex gap-3">
      <button
        onClick={() => navigate(`/product/${product.id}`)}
        className="btn btn-primary"
      >
        Detay
      </button>

      <button
        onClick={handleDelete}
        className="btn btn-danger"
      >
        Sil
      </button>
    </div>
  </div>
);

}

export default ProductCard;
