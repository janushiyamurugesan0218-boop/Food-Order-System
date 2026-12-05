
import { useState } from "react";

const foodItems = [
  {
    id: 1,
    name: "Chicken Burger",
    price: 150,
    category: "Burger",
    emoji: "🍔"
  },
  {
    id: 2,
    name: "Chicken Pizza",
    price: 150,
    category: "Snacks",
    emoji: "🍕"
  },
  {
    id: 3,
    name: "French Fries",
    price: 100,
    category: "Snacks",
    emoji: "🍟"
  },
  {
    id: 4,
    name: "Chicken Briyani",
    price: 180,
    category: "Food",
    emoji: "🍛🍗"
  }
];

function App() {

  const [cart, setCart] = useState([]);

  const addToCart = (food) => {
    const existingItem = cart.find(
      (item) => item.id === food.id
    );

    if (existingItem) {
      setCart(cart.map((item) =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([
        ...cart,
        { ...food, quantity: 1 }
      ]);
    }
  };

  const subtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const deliveryCharge = cart.length > 0 ? 30 : 0;

  const grandTotal = subtotal + deliveryCharge;

  const placeOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Please add food to your cart!");
      return;
    }

    alert("Order Placed Successfully!");

    setCart([]);
    e.target.reset();
  };

  return (
    <div>

      {/* Navbar */}
      <nav>
        <h2>Foodie Spot</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#cart">Cart</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div>
          <h1>Delicious Food Delivered Fast!</h1>

          <p>
            Order your Favourite food from our Restaurant.
          </p>

          <button onClick={() => {
            document.getElementById("menu").scrollIntoView({
              behavior: "smooth"
            });
          }}>
            Order Now
          </button>
        </div>

        <div className="hero-image">
          🍕🍔🍟
        </div>
      </section>

      {/* Food Menu */}
      <section className="menu" id="menu">

        <h2>Our Food Menu</h2>

        <div className="food-grid">

          {foodItems.map((food) => (
            <div className="food-card" key={food.id}>

              <div
                className="food-image"
                onClick={() => addToCart(food)}
                style={{ cursor: "pointer" }}
              >
                {food.emoji}
              </div>

              <h3>{food.name}</h3>

              <p>{food.category}</p>

              <h4>₹{food.price}</h4>

              <button onClick={() => addToCart(food)}>
                Add to Cart
              </button>

            </div>
          ))}

        </div>

        {/* Bill Summary */}
        <div className="bill">

          <h2>Bill Summary</h2>

          <p>Subtotal : ₹{subtotal}</p>

          <p>Delivery Charge : ₹{deliveryCharge}</p>

          <h3>Grand Total : ₹{grandTotal}</h3>

        </div>

      </section>

      {/* Shopping Cart */}
      <section className="cart" id="cart">

        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is Empty!</p>
        ) : (

          cart.map((item) => (
            <div className="cart-item" key={item.id}>

              <h3>{item.emoji} {item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <p>
                Total: ₹{item.price * item.quantity}
              </p>

            </div>
          ))

        )}

        {/* Customer Details */}
        <div className="checkout">

          <h2>Customer Details</h2>

          <form onSubmit={placeOrder}>

            <input
              type="text"
              placeholder="Enter your Name"
              required
            />

            <input
              type="tel"
              placeholder="Enter Phone Number"
              pattern="[0-9]{10}"
              title="Enter a valid 10 digit phone number"
              required
            />

            <textarea
              placeholder="Enter Address"
              required
            ></textarea>

            <button type="submit">
              Place Order
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default App;
