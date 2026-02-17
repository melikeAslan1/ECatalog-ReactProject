import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById } = useProducts();

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="container-custom mt-10 text-center">
        <h2 className="text-2xl font-semibold text-red-500">
          Ürün bulunamadı
        </h2>
      </div>
    );
  }

  return (
    <div className="container-custom">
      <div className="detail-card">

        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-green-600 hover:underline"
        >
          ← Geri Dön
        </button>

        <h2 className="text-3xl font-bold text-slate-800 mb-6">
          {product.name}
        </h2>

        <div className="space-y-4">

          <div>
            <p className="detail-label">Fiyat</p>
            <p className="detail-value">{product.price} ₺</p>
          </div>

          <div>
            <p className="detail-label">Kategori</p>
            <p className="detail-value">{product.category}</p>
          </div>

          <div>
            <p className="detail-label">Açıklama</p>
            <p className="detail-value">
              {product.description || "Açıklama girilmemiş."}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductDetailPage;
