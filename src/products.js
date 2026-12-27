export const products = [
  { id: 'cookies', name: 'Raptor Cookies', price: 6, note: 'Clever, and a bit crunchy', icon: 'cookie', color: '#fde8c8' },
  { id: 'chips', name: 'T-Rex Chips', price: 5, note: 'Easy to open with short arms', icon: 'chips', color: '#fbd5cf' },
  { id: 'juice', name: 'Bronto Juice', price: 4, note: 'Green, with a long neck', icon: 'juice', color: '#d5efd9' },
  { id: 'candy', name: 'Fossil Candy', price: 3, note: 'Aged 66 million years', icon: 'candy', color: '#dde3fb' },
];

export const icons = {
  cookie: '<circle cx="12" cy="12" r="9"/><path d="M8.5 9.5h.01M14 8h.01M15.5 13h.01M10.5 15h.01"/>',
  chips: '<path d="M6 3h12l-1 3 1.5 13.5L17 21H7l-1.5-1.5L7 6 6 3Z"/><path d="M7 6h10M9.5 13h5"/>',
  juice: '<path d="M7 8h10l-1.2 12a1 1 0 0 1-1 1H9.2a1 1 0 0 1-1-1L7 8Z"/><path d="M12 8l1.5-5H17M7.5 13h9"/>',
  candy: '<circle cx="12" cy="12" r="4.5"/><path d="M8.5 9 4 6.5 4.5 11M15.5 15 20 17.5 19.5 13"/>',
};
