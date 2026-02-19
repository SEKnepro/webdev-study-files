import './priceDisplay.css';

const PriceDisplay = ({ price, discount }) => {
  const discountedPrice = discount ? price * (1 - discount) : price;

  return (
    <div className="price-container">
      {discount ? (
        <>
          <span className="new-price">{discountedPrice.toLocaleString()} ₽</span>
          <span className="old-price">{price} ₽</span>
        </>
      ) : (
        <span className="current-price">{price} ₽</span>
      )}
    </div>
  );
};

export default PriceDisplay