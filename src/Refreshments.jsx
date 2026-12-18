import React from "react";
import "./Refreshments.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function Refreshments() {

const desserts = [
  { name: "Chocolate Truffle Cake", description: "Rich chocolate · Bakery", size: "500 g", price: 499, badge: "POPULAR", image: "/images/chocolatetruffle.webp" },
  { name: "New York Cheesecake", description: "Creamy & classic · Bakery", size: "1 slice", price: 189, image: "/images/newyorkcheese.jpg" },
  { name: "Red Velvet Cupcake", description: "Soft, buttery & sweet · Bakery", size: "2 pcs", price: 149, image: "/images/redvelvet.jpg" },
  { name: "Belgian Chocolate Brownie", description: "Fudgy chocolate · Bakery", size: "2 pcs", price: 179, image: "/images/BelgianChocolateBrownie.jpeg" },
  { name: "Vanilla Bean Ice Cream", description: "Smooth & creamy · Frozen", size: "500 ml", price: 249, badge: "CHILLED", image: "/images/Vanilla Bean Ice Cream.jpg" },
  { name: "Mango Cheesecake", description: "Mango & cream cheese · Bakery", size: "1 slice", price: 199, image: "/images/Mango Cheesecake.jpeg" },
  { name: "Tiramisu Cup", description: "Coffee-soaked layers · Bakery", size: "1 cup", price: 179, image: "/images/Tiramisu Cup.jpeg" },
  { name: "Blueberry Muffin", description: "Baked with berries · Bakery", size: "2 pcs", price: 139, image: "/images/Blueberry Muffin.jpeg" },
  { name: "Chocolate Chip Cookies", description: "Crunchy & chocolatey · Bakery", size: "200 g", price: 129, image: "/images/Chocolate Chip Cookies.jpeg" },
  { name: "Gulab Jamun", description: "Soft & syrupy · Indian sweets", size: "6 pcs", price: 149, image: "/images/Gulab Jamun.jpeg" },
  { name: "Rasgulla", description: "Light & juicy · Indian sweets", size: "6 pcs", price: 139, image: "/images/Rasgulla.jpeg" },
  { name: "Kaju Katli", description: "Cashew-rich · Indian sweets", size: "250 g", price: 299, image: "/images/Kaju Katli.webp" },
  { name: "Motichoor Ladoo", description: "Traditional & festive · Indian sweets", size: "4 pcs", price: 159, image: "/images/Motichoor Ladoo.avif" },
  { name: "Chocolate Éclair", description: "Filled with chocolate cream · Bakery", size: "2 pcs", price: 169, image: "/images/Chocolate Éclair.jpeg" },
  { name: "Strawberry Tart", description: "Fresh berry & pastry · Bakery", size: "1 pc", price: 179, image: "/images/Strawberry Tart.jpeg" },
  { name: "Lemon Tart", description: "Bright citrus filling · Bakery", size: "1 pc", price: 169, image: "/images/Lemon Tart.webp" },
  { name: "Carrot Cake", description: "Spiced cake with cream · Bakery", size: "1 slice", price: 169, image: "/images/Carrot Cake.jpeg" },
  { name: "Cinnamon Roll", description: "Soft, warm & swirled · Bakery", size: "2 pcs", price: 159, image: "/images/Cinnamon Roll.jpeg" },
  { name: "Macarons", description: "Delicate French treats · Bakery", size: "6 pcs", price: 349, image: "/images/Macarons.jpeg" },
  { name: "Chocolate Mousse", description: "Light and silky · Chilled dessert", size: "1 cup", price: 149, image: "/images/Chocolate Mousse.jpeg" },
  { name: "Pistachio Kulfi", description: "Classic Indian frozen treat · Frozen", size: "2 pcs", price: 129, image: "/images/Pistachio Kulfi.jpeg" },
  { name: "Mango Kulfi", description: "Mango-rich frozen treat · Frozen", size: "2 pcs", price: 129, image: "/images/Mango Kulfi.jpeg" },
  { name: "Fruit Custard", description: "Seasonal fruit & cream · Chilled dessert", size: "250 g", price: 119, image: "/images/Fruit Custard.jpeg" },
  { name: "Rasmalai", description: "Soft cheese patties · Indian sweets", size: "4 pcs", price: 179, image: "/images/Rasmalai.jpeg" },
  { name: "Apple Pie", description: "Cinnamon apple filling · Bakery", size: "1 slice", price: 189, image: "/images/Apple Pie.jpeg" },
  { name: "Choco Lava Cake", description: "Warm molten centre · Bakery", size: "1 pc", price: 129, image: "/images/Choco Lava Cake.jpeg" },
  { name: "Doughnut", description: "Glazed and fluffy · Bakery", size: "2 pcs", price: 139, image: "/images/Doughnut.jpeg" },
  { name: "Panna Cotta", description: "Vanilla cream dessert · Chilled dessert", size: "1 cup", price: 169, image: "/images/Panna Cotta.jpeg" },
  { name: "Banoffee Pie", description: "Banana, caramel & cream · Bakery", size: "1 slice", price: 189, image: "/images/Banoffee Pie.jpeg" },
  { name: "Mixed Dessert Box", description: "A little bit of everything · Bakery", size: "6 pcs", price: 399, image: "/images/Mixed Dessert Box.jpeg" },
];

const drinks = [
  { name: "Fresh Orange Juice", description: "Freshly squeezed · Juice", size: "250 ml", price: 89, badge: "FRESH PICK", image: "/images/Fresh Orange Juice.jpeg" },
  { name: "Mango Smoothie", description: "Mango & yogurt · Smoothie", size: "300 ml", price: 129, image: "/images/Mango Smoothie.jpeg" },
  { name: "Cold Coffee", description: "Chilled coffee · Coffee", size: "300 ml", price: 119, badge: "POPULAR", image: "/images/Cold Coffee.jpeg" },
  { name: "Classic Lemonade", description: "Lemon & a hint of mint · Cooler", size: "300 ml", price: 79, image: "/images/Classic Lemonade.jpeg" },
  { name: "Masala Chai", description: "Indian spiced tea · Tea", size: "250 ml", price: 49, image: "/images/Masala Chai.jpg" },
  { name: "Matcha Latte", description: "Earthy green tea · Coffee", size: "250 ml", price: 149, image: "/images/Matcha Latte.jpeg" },
  { name: "Strawberry Milkshake", description: "Strawberries & milk · Shake", size: "300 ml", price: 139, image: "/images/Strawberry Milkshake.jpeg" },
  { name: "Chocolate Milkshake", description: "Chocolate & creamy milk · Shake", size: "300 ml", price: 139, image: "/images/Chocolate Milkshake.jpeg" },
  { name: "Watermelon Cooler", description: "Refreshing watermelon · Cooler", size: "300 ml", price: 89, image: "/images/Watermelon Cooler.jpeg" },
  { name: "Iced Peach Tea", description: "Peach & black tea · Tea", size: "300 ml", price: 99, image: "/images/Iced Peach Tea.jpg" },
  { name: "Coconut Water", description: "Naturally refreshing · Hydration", size: "200 ml", price: 59, image: "/images/Coconut Water.jpeg" },
  { name: "Pomegranate Juice", description: "Bright & fruity · Juice", size: "250 ml", price: 119, image: "/images/Pomegranate Juice.jpg" },
  { name: "Green Detox Juice", description: "Greens, apple & lemon · Juice", size: "250 ml", price: 129, image: "/images/Green Detox Juice.avif" },
  { name: "Vanilla Frappe", description: "Blended coffee treat · Coffee", size: "300 ml", price: 159, image: "/images/Vanilla Frappe.jpeg" },
  { name: "Mango Lassi", description: "Mango & yogurt · Indian drinks", size: "250 ml", price: 89, image: "/images/Mango Lassi.jpeg" },
  { name: "Sweet Lassi", description: "Cool & creamy · Indian drinks", size: "250 ml", price: 69, image: "/images/Sweet Lassi.jpeg" },
  { name: "Salted Lassi", description: "Lightly spiced yogurt · Indian drinks", size: "250 ml", price: 69, image: "/images/Salted Lassi.jpeg" },
  { name: "Blueberry Smoothie", description: "Blueberry & yogurt · Smoothie", size: "300 ml", price: 149, image: "/images/Blueberry Smoothie.jpeg" },
  { name: "Pineapple Juice", description: "Sweet tropical fruit · Juice", size: "250 ml", price: 99, image: "/images/Pineapple Juice.jpeg" },
  { name: "Iced Americano", description: "Bold chilled coffee · Coffee", size: "300 ml", price: 119, image: "/images/iced Americano.jpeg" },
  { name: "Strawberry Lemonade", description: "Berry & citrus cooler · Cooler", size: "300 ml", price: 109, image: "/images/Strawberry Lemonade.jpg" },
  { name: "Rose Milk", description: "Floral, chilled & creamy · Indian drinks", size: "250 ml", price: 79, image: "/images/Rose Milk.webp" },
  { name: "Cold Cocoa", description: "Chilled chocolate drink · Cocoa", size: "300 ml", price: 119, image: "/images/Cold Cocoa.jpeg" },
  { name: "Apple Mint Juice", description: "Apple with fresh mint · Juice", size: "250 ml", price: 99, image: "/images/Apple Mint Juice.jpeg" },
  { name: "Passion Fruit Cooler", description: "Tangy tropical cooler · Cooler", size: "300 ml", price: 129, image: "/images/Passion Fruit Cooler.jpg" },
  { name: "Espresso Tonic", description: "Coffee with sparkling tonic · Coffee", size: "250 ml", price: 149, image: "/images/Espresso Tonic.jpeg" },
  { name: "Turmeric Latte", description: "Golden milk & warm spices · Wellness", size: "250 ml", price: 119, image: "/images/Turmeric Latte.webp" },
  { name: "Classic Iced Tea", description: "Black tea, lemon & ice · Tea", size: "300 ml", price: 89, image: "/images/Classic Iced Tea.jpeg" },
  { name: "Mixed Fruit Smoothie", description: "A blend of seasonal fruits · Smoothie", size: "300 ml", price: 139, image: "/images/Mixed Fruit Smoothie.jpeg" },
];

function ProductCard({ product }) {
  return (
    <article className="refresh-card" key={product.name}>
      <div className="refresh-image-wrap">
        <img
          className="refresh-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        {product.badge && <span className="refresh-badge">{product.badge}</span>}
      </div>
      <div className="refresh-details">
        <p className="refresh-category">{product.description}</p>
        <h2 title={product.name}>{product.name}</h2>
        <p className="refresh-size">{product.size}</p>
        <div className="refresh-buy-row">
          <p className="refresh-price"><span>₹</span>{product.price}</p>
          <button onClick={() => {dispatch(addToCart(product));
            toast.success(`${product.name} added to your cart successfully!`);
          }}>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

let dispatch = useDispatch();
  return (
    <main className="refresh-page">
      <ToastContainer position="top-right" autoClose={3000} />

      <section className="refresh-catalog" id="refresh-products">


        <div className="refresh-grid">
          {desserts.map((product, index) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <div className="refresh-section-title drinks-title" id="drinks">
          <div>
            <span>02</span>
            <h3>Drinks</h3>
            <p>Pour yourself a happy moment.</p>
          </div>
          <span className="refresh-section-count">30 items</span>
        </div>
        <div className="refresh-grid">
          {drinks.map((product, index) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </section>

      <footer className="refresh-footer">
        <span>✳</span>
        <b>Make room for a little delicious.</b>
        <span>Good things are just a bite or sip away.</span>
      </footer>
    </main>
  );
}

export default Refreshments;

