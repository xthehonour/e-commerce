import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { clearCart } from '../features/cart/cartSlice';
import { useCartSummary } from '../hooks/useCartSummary';
import { useLocalStorage } from '../hooks/useLocalStorage';

function CheckoutPage() {
  const items = useSelector((state) => state.cart.items);
  const { total } = useCartSummary(items);
  const [orders, setOrders] = useLocalStorage('orders', []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      cardNumber: '',
    },
  });

  const onSubmit = async (data) => {
    const newOrder = {
      id: Date.now(),
      customer: data,
      items,
      total,
      createdAt: new Date().toISOString(),
    };

    setOrders([newOrder, ...orders]);
    dispatch(clearCart());
    toast.success('Sipariş başarıyla oluşturuldu!');
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm p-6">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <Form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Form.Group>
          <Form.Label>Ad Soyad</Form.Label>
          <Form.Control
            {...register('fullName', {
              required: 'Ad soyad zorunludur',
              minLength: { value: 3, message: 'En az 3 karakter olmalı' },
            })}
            isInvalid={Boolean(errors.fullName)}
          />
          <Form.Control.Feedback type="invalid">{errors.fullName?.message}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group>
          <Form.Label>E-posta</Form.Label>
          <Form.Control
            {...register('email', {
              required: 'E-posta zorunludur',
              pattern: { value: /^\S+@\S+$/i, message: 'Geçerli e-posta girin' },
            })}
            isInvalid={Boolean(errors.email)}
          />
          <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group>
          <Form.Label>Telefon</Form.Label>
          <Form.Control
            {...register('phone', {
              required: 'Telefon zorunludur',
              pattern: { value: /^[0-9]{10,11}$/, message: 'Sadece rakam ve 10-11 hane' },
            })}
            isInvalid={Boolean(errors.phone)}
          />
          <Form.Control.Feedback type="invalid">{errors.phone?.message}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group>
          <Form.Label>Adres</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            {...register('address', {
              required: 'Adres zorunludur',
              minLength: { value: 10, message: 'Adres en az 10 karakter olmalı' },
            })}
            isInvalid={Boolean(errors.address)}
          />
          <Form.Control.Feedback type="invalid">{errors.address?.message}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group>
          <Form.Label>Kart Numarası</Form.Label>
          <Form.Control
            placeholder="16 haneli"
            {...register('cardNumber', {
              required: 'Kart numarası zorunludur',
              pattern: { value: /^[0-9]{16}$/, message: 'Kart numarası 16 haneli olmalı' },
            })}
            isInvalid={Boolean(errors.cardNumber)}
          />
          <Form.Control.Feedback type="invalid">{errors.cardNumber?.message}</Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" className="w-100 mt-2" disabled={isSubmitting || !items.length}>
          Siparişi Tamamla (${total})
        </Button>
      </Form>
    </div>
  );
}

export default CheckoutPage;
