import { useParams, Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { products } from '../data/products';
import { addToCart } from '../features/cart/cartSlice';

function ProductPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));
  const dispatch = useDispatch();

  if (!product) {
    return <p>Ürün bulunamadı.</p>;
  }

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success('Ürün sepete eklendi');
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 bg-white rounded-3xl shadow-sm p-5 md:p-8">
      <img src={product.image} alt={product.title} className="w-full h-80 md:h-[460px] object-cover rounded-2xl" />
      <div className="space-y-4">
        <Badge bg="secondary">{product.category}</Badge>
        <h2 className="text-3xl font-bold">{product.title}</h2>
        <p className="text-slate-500">{product.description}</p>
        <p className="text-2xl font-semibold">${product.price}</p>
        <div className="d-flex gap-2">
          <Button variant="primary" onClick={handleAdd}>
            Sepete Ekle
          </Button>
          <Button as={Link} to="/cart" variant="outline-dark">
            Sepete Git
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
