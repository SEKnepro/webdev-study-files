import PriceDisplay from '../PriceDisplay/priceDisplay.jsx';
import './productCard.css';

const ProductCard = ({ product }) => {
  const { title, price, discount, imageUrl } = product;

  return (
    <div className="product-card">
      <img src={imageUrl} alt={title} className="product-image" />
      <PriceDisplay price={price} discount={discount} />
      <h2 className="product-title">{title}</h2>
    </div>
  );
};

export default ProductCard;