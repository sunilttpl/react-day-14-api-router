import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div className="product-info">
        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <strong>${product.price}</strong>

        <Link to={`/products/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;