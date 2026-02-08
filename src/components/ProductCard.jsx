import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { addToCart } from '../features/cart/cartSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart(product));
    toast.success(`${product.title} sepete eklendi`);
  };

  return (
    <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
      <Card.Img variant="top" src={product.image} className="h-56 object-cover" />
      <Card.Body className="d-flex flex-column gap-2">
        <Badge bg="light" text="dark" className="w-fit">
          {product.category}
        </Badge>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text className="text-slate-500 text-sm">${product.price}</Card.Text>
        <div className="mt-auto d-flex gap-2">
          <Button as={Link} to={`/product/${product.id}`} variant="outline-primary" className="w-100">
            Detay
          </Button>
          <Button variant="primary" onClick={handleAdd} className="w-100">
            Sepete Ekle
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
