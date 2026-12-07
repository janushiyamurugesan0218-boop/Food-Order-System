
import { useState, useEffect } from "react";

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Food Items from Backend
  useEffect(() => {
    fetch("http://localhost:5000/api/foods")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch food items");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Food Items:", data);
        setFoodItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error:", error);
        setError("Unable to load food items!");
        setLoading(false);
      });
  }, []);

  // Add Food to Cart
  const addToCart = (food) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  // Remove Food from Cart
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Bill Calculation
  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const deliveryCharge = cart.length > 0 ? 30 : 0;

  const grandTotal = subtotal + deliveryCharge;

  // Place Order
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
          <a href="#cart">Cart ({cart.reduce((total, item) => total + item.quantity, 0)})</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div>
          <h1>Delicious Food Delivered Fast!</h1>

          <p>
            Order your Favourite food from our Restaurant.
          </p>

          <button
            onClick={() =>
              document.getElementById("menu").scrollIntoView({
                behavior: "smooth"
              })
            }
          >
            Order Now
          </button>
        </div>

        <div className="hero-image">
          🍕 🍔 🍟
        </div>

      </section>

      {/* Food Menu */}
      <section className="menu" id="menu">

        <h2>Our Food Menu</h2>

        {loading && <h3>Loading Food Items...</h3>}

        {error && <h3>{error}</h3>}

        {!loading && !error && foodItems.length === 0 && (
          <h3>No Food Items Available!</h3>
        )}

        <div className="food-grid">

          {foodItems.map((food) => (

            <div className="food-card" key={food.id}>

              <div className="food-image">
                {food.emoji}
              </div>

              <h3>{food.name}</h3>

              <p>{food.category}</p>

              <h4>₹{Number(food.price).toFixed(2)}</h4>

              <button onClick={() => addToCart(food)}>
                Add to Cart
              </button>

            </div>

          ))}

        </div>

        {/* Bill Summary */}
        <div className="bill">

          <h2>Bill Summary</h2>

          <p>Subtotal : ₹{subtotal.toFixed(2)}</p>

          <p>Delivery Charge : ₹{deliveryCharge}</p>

          <h3>Grand Total : ₹{grandTotal.toFixed(2)}</h3>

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

              <h3>
                {item.emoji} {item.name}
              </h3>

              <p>Price: ₹{item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <p>
                Total: ₹{(Number(item.price) * item.quantity).toFixed(2)}
              </p>

              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>

              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>

              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>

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
            />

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
