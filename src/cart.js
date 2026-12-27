export const SHIPPING = 4;

export function getSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getTotal(items) {
  return getSubtotal(items) + SHIPPING;
}
