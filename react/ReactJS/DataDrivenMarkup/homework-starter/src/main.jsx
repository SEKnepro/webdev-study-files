import ReactDOM from 'react-dom/client';

import ProductList from './ProductList/productList.jsx';

import { products } from './products';

import './main.css';

const reactRoot = ReactDOM.createRoot(document.getElementById('root'));

reactRoot.render(<ProductList products={products} />);