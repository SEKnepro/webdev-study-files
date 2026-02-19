import ProductCard from '../ProductCard/productCard.jsx';
import './productList.css';
import { products } from '../products';

const ProductList = () => {
  return (
    <div className="container">
      <div className="product-flex">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
