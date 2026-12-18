import React from "react";
import "./Veg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function Veg() {

const vegetables = [
  { name: "Tomato", category: "Fresh vegetables", quantity: "500 g", price: 34, image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=85", badge: "FARM FRESH" },
  { name: "Red Onion", category: "Fresh vegetables", quantity: "1 kg", price: 42, image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=85" },
  { name: "Potato", category: "Root vegetables", quantity: "1 kg", price: 32, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=85" },
  { name: "Carrot", category: "Root vegetables", quantity: "500 g", price: 38, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=85" },
  { name: "Green Capsicum", category: "Fresh vegetables", quantity: "500 g", price: 48, image: "/images/green.jpg" },
  { name: "Broccoli", category: "Exotic vegetables", quantity: "1 pc", price: 69, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=85", badge: "POPULAR" },
  { name: "Cucumber", category: "Fresh vegetables", quantity: "500 g", price: 29, image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=700&q=85" },
  { name: "Button Mushroom", category: "Exotic vegetables", quantity: "200 g", price: 55, image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?auto=format&fit=crop&w=700&q=85" },
  { name: "Cauliflower", category: "Fresh vegetables", quantity: "1 pc", price: 42, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=700&q=85" },
  { name: "Brinjal", category: "Fresh vegetables", quantity: "500 g", price: 36, image: "/images/brinjal.jpeg" },
  { name: "Green Peas", category: "Fresh vegetables", quantity: "250 g", price: 44, image: "/images/greenpeas.webp" },
  { name: "Sweet Corn", category: "Fresh vegetables", quantity: "2 pcs", price: 39, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=700&q=85" },
  { name: "Beetroot", category: "Root vegetables", quantity: "500 g", price: 32, image: "/images/beetroot.webp" },
  { name: "Red Cabbage", category: "Fresh vegetables", quantity: "1 pc", price: 48, image: "/images/redcabbage.webp" },
  { name: "French Beans", category: "Fresh vegetables", quantity: "250 g", price: 35, image: "/images/frenchbeans.webp" },
  { name: "Green Chilli", category: "Fresh vegetables", quantity: "100 g", price: 14, image: "/images/greenchilli.jpg" },
  { name: "Ginger", category: "Root vegetables", quantity: "200 g", price: 28, image: "/images/ginger.jpg" },
  { name: "Garlic", category: "Root vegetables", quantity: "200 g", price: 39, image: "/images/garlic.avif" },
  { name: "Lemon", category: "Fresh vegetables", quantity: "4 pcs", price: 24, image: "/images/lemon.jpg" },
  { name: "Radish", category: "Root vegetables", quantity: "1 bunch", price: 25, image: "/images/radish.jpg" },

  { name: "Spinach / Palak", category: "Leafy vegetables", quantity: "1 bunch", price: 25, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=85", badge: "LEAFY GREENS" },
  { name: "Coriander Leaves", category: "Leafy vegetables", quantity: "1 bunch", price: 12, image: "/images/coriander.jpg", badge: "LEAFY GREENS" },
  { name: "Mint Leaves", category: "Leafy vegetables", quantity: "1 bunch", price: 15, image: "/images/mint.jpeg", badge: "LEAFY GREENS" },
  { name: "Curry Leaves", category: "Leafy vegetables", quantity: "1 bunch", price: 10, image: "/images/curr.webp", badge: "LEAFY GREENS" },
  { name: "Methi / Fenugreek", category: "Leafy vegetables", quantity: "1 bunch", price: 18, image: "/images/fenugreek.jpeg", badge: "LEAFY GREENS" },
  { name: "Amaranthus", category: "Leafy vegetables", quantity: "1 bunch", price: 20, image: "/images/amaranthus.jpeg", badge: "LEAFY GREENS" },
  { name: "Lettuce", category: "Leafy vegetables", quantity: "1 head", price: 49, image: "/images/lettuce.webp", badge: "LEAFY GREENS" },
  { name: "Kale", category: "Leafy vegetables", quantity: "200 g", price: 69, image: "/images/kale.jpeg", badge: "LEAFY GREENS" },
  { name: "Spring Onion", category: "Leafy vegetables", quantity: "1 bunch", price: 25, image: "/images/springonion.webp", badge: "LEAFY GREENS" },
  { name: "Dill Leaves", category: "Leafy vegetables", quantity: "1 bunch", price: 20, image: "/images/dill.avif", badge: "LEAFY GREENS" },

  { name: "Bottle Gourd", category: "Gourds", quantity: "1 pc", price: 35, image: "/images/bottlegourd.jpeg" },
  { name: "Bitter Gourd", category: "Gourds", quantity: "500 g", price: 38, image: "/images/bittergourd.jpeg" },
  { name: "Ridge Gourd", category: "Gourds", quantity: "500 g", price: 34, image: "/images/ridgegourd.jpeg" },
  { name: "Snake Gourd", category: "Gourds", quantity: "500 g", price: 32, image: "/images/snakegourd.webp" },
  { name: "Pumpkin", category: "Gourds", quantity: "500 g", price: 28, image: "/images/pumpkin.jpeg" },
  { name: "Raw Banana", category: "Fresh vegetables", quantity: "4 pcs", price: 30, image: "/images/rawbanana.jpeg" },
  { name: "Drumstick", category: "Fresh vegetables", quantity: "250 g", price: 35, image: "/images/drumstick.jpeg" },
  { name: "Okra / Bhindi", category: "Fresh vegetables", quantity: "500 g", price: 39, image: "/images/bhindi.jpg" },
  { name: "Cluster Beans", category: "Fresh vegetables", quantity: "250 g", price: 32, image: "/images/cluster.webp" },
  { name: "Bottle Gourd Leaves", category: "Leafy vegetables", quantity: "1 bunch", price: 22, image: "/images/bottlegourdleaves.jpeg", badge: "LEAFY GREENS" },

  { name: "Sweet Potato", category: "Root vegetables", quantity: "500 g", price: 39, image: "/images/sweetpotato.jpeg" },
  { name: "Turnip", category: "Root vegetables", quantity: "500 g", price: 34, image: "/images/turnip.jpg" },
  { name: "Parsnip", category: "Root vegetables", quantity: "250 g", price: 62, image: "/images/parsnip.jpeg" },
  { name: "Celery", category: "Leafy vegetables", quantity: "1 bunch", price: 55, image: "/images/celery.jpeg", badge: "LEAFY GREENS" },
  { name: "Zucchini", category: "Exotic vegetables", quantity: "500 g", price: 49, image: "/images/zucchini.jpg" },
  { name: "Yellow Capsicum", category: "Exotic vegetables", quantity: "500 g", price: 59, image: "/images/yellow.jpeg" },
  { name: "Red Capsicum", category: "Exotic vegetables", quantity: "500 g", price: 59, image: "/images/red.jpg" },
  { name: "Leek", category: "Exotic vegetables", quantity: "250 g", price: 49, image: "/images/leek.jpeg" },
  { name: "Brussels Sprouts", category: "Exotic vegetables", quantity: "200 g", price: 79, image: "/images/brussels.jpg" },
  { name: "Bok Choy", category: "Leafy vegetables", quantity: "1 pc", price: 59, image: "/images/bokchoy.jpg", badge: "LEAFY GREENS" },
];


  let dispatch = useDispatch();
  return (
    <main className="veg-page">
      <ToastContainer position="top-right" autoClose={3000} />
      <section className="veg-grid" aria-label="Vegetables">
        {vegetables.map((product) => (
          <article className="veg-card" key={product.name}>
            <div className="veg-image-wrap">
              <img
                className="veg-image"
                src={product.image}
                alt={product.name}
                loading="lazy"
              />
              {product.badge && (
                <span className="veg-badge">{product.badge}</span>
              )}
            </div>

            <div className="veg-details">
              <p className="veg-category">{product.category}</p>
              <h2 title={product.name}>{product.name}</h2>
              <p className="veg-unit">{product.quantity}</p>

              <div className="veg-buy-row">
                <p className="veg-price">
                  <span>₹</span>{product.price}
                </p>
                <button
  className="veg-add-button"
  onClick={() => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to your cart successfully!`);
  }}
>
  Add
</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Veg;