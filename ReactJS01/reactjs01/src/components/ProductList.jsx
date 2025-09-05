import { useState, useEffect } from "react";
import axios from "../util/axios.customize";
import "./ProductList.css";

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = async (pageNum = 1) => {
    try {
      const res = await axios.get("/api/products", {
        params: { category, page: pageNum, limit: 5 },
      });

      if (res && res.data && Array.isArray(res.data.data)) {
        setProducts(res.data.data); // chỉ lấy của page hiện tại
        setTotalPages(res.data.totalPages || 1);
      } else if (Array.isArray(res.data)) {
        setProducts(res.data);
      } else {
        console.error("API trả về không đúng định dạng:", res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page, category]);

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div>
      <h2>Danh mục: {category || "Tất cả"}</h2>
      <div className="product-grid">
        {products.length === 0 ? (
          <p>Không có sản phẩm nào để hiển thị.</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="product-card">
              <img src={p.imageUrl} alt={p.name} />
              <h3>{p.name}</h3>
              <p>${p.price}</p>
            </div>
          ))
        )}
      </div>

      {/* Thanh phân trang */}
      <div className="pagination">
        <button onClick={handlePrev} disabled={page === 1}>
          ← Trước
        </button>
        <span>
          Trang {page} / {totalPages}
        </span>
        <button onClick={handleNext} disabled={page === totalPages}>
          Sau →
        </button>
      </div>
    </div>
  );
};

export default ProductList;
