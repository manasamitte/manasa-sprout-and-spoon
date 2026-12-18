import React from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart,
} from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import QRCode from "react-qr-code";
import { FaShoppingCart } from "react-icons/fa";
import { LuShoppingCart } from "react-icons/lu";

function Cart() {
  let dispatch = useDispatch();
  let cartItems = useSelector((globalState) => globalState.cart);

  let totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Cart items at the top */}
      <div className="cart-container">
        <div className="cart-items-section">
          <div className="cart-title">
            <h2>Cart Items</h2>
            <span>{cartItems.length} Items</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div><LuShoppingCart /></div>
              <h2>Your Cart is Empty!</h2>
              <p>Add some delicious food to get started.</p>
              <a href="/veg">Explore Menu</a>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-food-image"
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <h4>₹{item.price}</h4>

                  <div className="quantity-control"></div>
                </div>

                <div className="cart-item-actions">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    onClick={() => {
                      dispatch(removeFromCart(item));
                      toast.error(
                        `${item.name} removed from your cart successfully!`
                      );
                    }}
                  >
                    Remove
                  </button>

                  <button
                    onClick={() => {
                      dispatch(incrementCart(item));
                      toast.success(
                        `${item.name} added to your cart successfully!`
                      );
                    }}
                  >
                    +
                  </button>

                  <button
                    onClick={() => {
                      dispatch(decrementCart(item));
                      toast.error(
                        `${item.name} removed from your cart successfully!`
                      );
                    }}
                  >
                    -
                  </button>
                </div>
              </div>
            ))
          )}
            
          <h3>Total Amount to Pay ₹{totalAmount.toFixed(2)} </h3>

          <a href="/home" className="continue-shopping">
            ← Continue Shopping
          </a>

          <button
            className="clear-cart-button"
            onClick={() => {
              dispatch(clearCart());
              toast.error("Cart is cleared");
            }}
          >
            Clear Cart
          </button>
        </div>
      </div>

      {/* Total amount and QR code below cart items */}
      <div className="cart-payment-section">

        <QRCode
          value={`upi://pay?pa=9912816705@axl&pn=ManasaMitte&am=${totalAmount.toFixed(2)}&cu=INR`}
        />

        <h4>Scan UPI QR to Pay ₹{totalAmount.toFixed(2)}</h4>
      </div>
    </div>
  );
}

export default Cart;