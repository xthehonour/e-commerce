import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import { useCartSummary } from '../hooks/useCartSummary';

function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const { subtotal, total } = useCartSummary(items);

  if (!items.length) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center shadow-sm">
        <h2 className="text-2xl font-semibold">Sepetiniz boş</h2>
        <p className="text-slate-500 mt-2">Ürünleri keşfedin ve alışverişe başlayın.</p>
        <Button as={Link} to="/" className="mt-4">
          Ürünlere Dön
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 bg-white p-4 rounded-3xl shadow-sm">
        <Table responsive hover>
          <thead>
            <tr>
              <th>Ürün</th>
              <th>Fiyat</th>
              <th>Adet</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="align-middle">{item.title}</td>
                <td className="align-middle">${item.price}</td>
                <td className="align-middle" style={{ maxWidth: 100 }}>
                  <Form.Control
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))
                    }
                  />
                </td>
                <td className="align-middle text-end">
                  <Button
                    variant="outline-danger"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      toast.info('Ürün sepetten çıkarıldı');
                    }}
                  >
                    Sil
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
      <aside className="bg-white p-5 rounded-3xl shadow-sm h-fit">
        <h3 className="text-xl font-semibold">Sipariş Özeti</h3>
        <div className="mt-4 space-y-2 text-sm">
          <div className="d-flex justify-content-between">
            <span>Ara Toplam</span>
            <span>${subtotal}</span>
          </div>
          <div className="d-flex justify-content-between">
            <span>Kargo</span>
            <span>$12</span>
          </div>
          <div className="d-flex justify-content-between text-lg font-semibold border-t pt-2 mt-2">
            <span>Toplam</span>
            <span>${total}</span>
          </div>
        </div>
        <Button as={Link} to="/checkout" className="w-100 mt-4">
          Ödemeye Geç
        </Button>
      </aside>
    </div>
  );
}

export default CartPage;
