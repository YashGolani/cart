import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});

  const products = [
    { id: 1, name: "Laptop", price: 500 },
    { id: 2, name: "Smartphone", price: 300 },
    { id: 3, name: "Headphones", price: 100 },
    { id: 4, name: "Smartwatch", price: 150 },
  ];

  const FREE_GIFT = { id: "gift", name: "Wireless Mouse", price: 0 };
  const THRESHOLD = 1000;

  const formatRs = (num) => `₹${num}`;

  const updateQuantity = (id, delta) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 1) + delta, 1);
      return { ...prev, [id]: newQty };
    });
  };

  const handleAddToCart = (product) => {
    const qty = quantities[product.id] || 1;
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty }]);
    }
    setQuantities({ ...quantities, [product.id]: 1 });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const cartWithGift =
    cartTotal >= THRESHOLD
      ? [...cart.filter((i) => i.id !== "gift"), { ...FREE_GIFT, qty: 1 }]
      : cart.filter((i) => i.id !== "gift");

  const updateCartItem = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(item.qty + delta, 0) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <div className="container min-h-screen bg-gray-200 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Shopping cart!</h1>

      {/* PRODUCTS */}
      <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto mb-10">
        <h2 className="text-lg font-semibold mb-3">Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-50 border shadow-md rounded-xl p-5 flex flex-col items-center"
            >
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-500">{formatRs(product.price)}</p>
              <div className="flex items-center gap-2 my-3">
                <button
                  onClick={() => updateQuantity(product.id, -1)}
                  className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span>{quantities[product.id] || 1}</span>
                <button
                  onClick={() => updateQuantity(product.id, 1)}
                  className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
              <button
                className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => handleAddToCart(product)}
              >
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cart summary */}
      <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto mb-6">
        <h3 className="text-lg font-semibold mb-3">Cart Summary</h3>
        <div className="flex justify-between font-semibold border-b pb-2 mb-3">
          <span>Subtotal:</span>
          <span>{formatRs(cartTotal)}</span>
        </div>
        {cartTotal < THRESHOLD ? (
          <div>
            <p className="text-sm mb-2 text-blue-700 font-medium">
              Add {formatRs(THRESHOLD - cartTotal)} more to get a FREE Wireless
              Mouse!
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${Math.min((cartTotal / THRESHOLD) * 100)}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <p className="text-green-600 font-medium">
            🎉 You got a FREE Wireless Mouse!
          </p>
        )}
      </div>

      {/* empty cart message */}
      {cartTotal === 0 && (
        <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto text-center text-gray-500 mb-6">
          <p className="font-medium">Your cart is empty</p>
          <p className="text-sm">Add some products to see them here!</p>
        </div>
      )}

      {/* Cart items */}
      {cartWithGift.length > 0 && (
        <div className="bg-white shadow-md rounded-xl p-6 max-w-2xl mx-auto mb-6">
          <h3 className="text-lg font-semibold mb-4">Cart Items</h3>
          <div className="grid gap-4">
            {cartWithGift.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-800">
                    {formatRs(item.price)}*{item.qty} ={" "}
                    {formatRs(item.price * item.qty)}
                  </p>
                </div>
                <div>
                  {item.id === "gift" ? (
                    <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded">
                      FREE GIFT
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartItem(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        -
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateCartItem(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
