import { useMemo } from 'react';

export function useCartSummary(items) {
  return useMemo(() => {
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

    return {
      totalQuantity,
      subtotal,
      shipping: subtotal > 0 ? 12 : 0,
      total: subtotal > 0 ? subtotal + 12 : 0,
    };
  }, [items]);
}
