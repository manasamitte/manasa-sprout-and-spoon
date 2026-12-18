import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {
  const products = [
    { name: "Chicken Curry Cut", category: "Chicken", image: "/images/currycut.jpeg", price: 189, unit: "500 g" },
    { name: "Chicken Breast Boneless", category: "Chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=85", price: 249, unit: "500 g" },
    { name: "Chicken Drumsticks", category: "Chicken", image: "/images/cdrumsticks.jpeg", price: 219, unit: "500 g" },
    { name: "Chicken Wings", category: "Chicken", image: "/images/wings.jpeg", price: 199, unit: "500 g" },
    { name: "Chicken Mince", category: "Chicken", image: "/images/mince.jpg", price: 229, unit: "500 g" },
    { name: "Whole Chicken", category: "Chicken", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=85", price: 349, unit: "1 kg" },
    { name: "Chicken Liver", category: "Chicken", image: "/images/chicken liver.jpeg", price: 99, unit: "250 g" },
    { name: "Chicken Sausages", category: "Cold Cuts", image: "/images/chicken sausages.jpeg", price: 145, unit: "250 g" },
    { name: "Chicken Seekh Kebab", category: "Ready to Cook", image: "/images/cseekh.jpeg", price: 210, unit: "250 g" },
    { name: "Chicken Burger Patty", category: "Ready to Cook", image: "/images/chickenburger.jpeg", price: 180, unit: "2 pcs" },

    { name: "Mutton Curry Cut", category: "Mutton", image: "/images/mutton.jpeg", price: 449, unit: "500 g" },
    { name: "Mutton Boneless", category: "Mutton", image: "/images/muttonboneless.jpg", price: 549, unit: "500 g" },
    { name: "Mutton Keema", category: "Mutton", image: "/images/keema.webp", price: 499, unit: "500 g" },
    { name: "Mutton Chops", category: "Mutton", image: "/images/muttonchops.jpeg", price: 599, unit: "500 g" },
    { name: "Mutton Liver", category: "Mutton", image: "/images/muttonliver.jpeg", price: 189, unit: "250 g" },
    { name: "Mutton Ribs", category: "Mutton", image: "/images/muttonribs.jpeg", price: 529, unit: "500 g" },
    { name: "Goat Leg Pieces", category: "Mutton", image: "/images/goat.jpg", price: 479, unit: "500 g" },
    { name: "Mutton Shami Kebab", category: "Ready to Cook", image: "/images/muttonshami.jpeg", price: 260, unit: "250 g" },

    { name: "Pork Curry Cut", category: "Pork", image: "/images/porkcurrycut.webp", price: 329, unit: "500 g" },
    { name: "Pork Boneless", category: "Pork", image: "/images/porkboneless.jpeg", price: 369, unit: "500 g" },
    { name: "Pork Chops", category: "Pork", image: "/images/porkchops.jpg", price: 399, unit: "500 g" },
    { name: "Pork Sausages", category: "Cold Cuts", image: "/images/porksausages.webp", price: 220, unit: "250 g" },
    { name: "Pork Mince", category: "Pork", image: "/images/porkmince.avif", price: 349, unit: "500 g" },
    { name: "Pork Ribs", category: "Pork", image: "/images/porkribs.webp", price: 429, unit: "500 g" },

    { name: "Rohu Fish Curry Cut", category: "Freshwater Fish", image: "/images/rohufishcurrycut.webp", price: 179, unit: "500 g" },
    { name: "Rawas Fillet", category: "Sea Fish", image: "/images/rawasfillet.png", price: 399, unit: "250 g" },
    { name: "Pomfret Whole", category: "Sea Fish", image: "/images/pomfret.webp", price: 549, unit: "2 pcs" },
    { name: "Basa Fillet", category: "Sea Fish", image: "/images/basa.webp", price: 229, unit: "250 g" },
    { name: "Salmon Fillet", category: "Sea Fish", image: "/images/salmonraw.webp", price: 699, unit: "250 g" },
    { name: "Seer Fish Steaks", category: "Sea Fish", image: "/images/SeerFishSteaks.jpeg", price: 449, unit: "500 g" },
    { name: "Tilapia Whole", category: "Freshwater Fish", image: "/images/tilapia.jpeg", price: 199, unit: "500 g" },
    { name: "Catla Fish Curry Cut", category: "Freshwater Fish", image: "/images/catla.webp", price: 169, unit: "500 g" },
    { name: "Tuna Steaks", category: "Sea Fish", image: "/images/tunasteaks.webp", price: 499, unit: "250 g" },
    { name: "Prawns Medium", category: "Seafood", image: "/images/prawnsm.webp", price: 299, unit: "250 g" },
    { name: "Prawns Large", category: "Seafood", image: "/images/prawnsl.webp", price: 449, unit: "250 g" },
    { name: "Squid Rings", category: "Seafood", image: "/images/squidrings.jpeg", price: 269, unit: "250 g" },
    { name: "Crab", category: "Seafood", image: "/images/crabraw.webp", price: 399, unit: "500 g" },
    { name: "Mussels", category: "Seafood", image: "/images/mussels.jpeg", price: 299, unit: "250 g" },

    { name: "Farm Fresh Eggs", category: "Eggs", image: "/images/farmfresh.jpeg", price: 89, unit: "6 pcs" },
    { name: "Country Eggs", category: "Eggs", image: "/images/country.webp", price: 115, unit: "6 pcs" },
    { name: "Free Range Eggs", category: "Eggs", image: "/images/freerange.avif", price: 145, unit: "6 pcs" },
    { name: "Chicken Salami", category: "Cold Cuts", image: "/images/chickensalami.jpeg", price: 175, unit: " slice pack" },
    { name: "Smoked Chicken", category: "Cold Cuts", image: "/images/smokedchicken.jpeg", price: 240, unit: "200 g" },
    { name: "Fish Fingers", category: "Ready to Cook", image: "/images/fishfingers.jpeg", price: 220, unit: "250 g" },
    { name: "Breaded Prawns", category: "Ready to Cook", image: "/images/breadedp.webp", price: 280, unit: "250 g" },
    { name: "Chicken Nuggets", category: "Ready to Cook", image: "/images/nuggets.jpeg", price: 190, unit: "250 g" },
  ];

  let dispatch = useDispatch();
  return (
    <main className="nonveg-page">
    <ToastContainer position="top-right" autoClose={3000} />
      <section className="nonveg-grid" aria-label="Meat, fish and eggs">
        {products.map((product) => (
          <article className="nonveg-card" key={product.name}>
            <div className="nonveg-image-wrap">
              <span className="nonveg-badge"><i aria-hidden="true">✦</i> FRESH</span>
              <img
                className="nonveg-image"
                src={product.image}
                alt={product.name}
                loading="lazy"
              />
            </div>

            <div className="nonveg-details">
              <p className="nonveg-category">{product.category}</p>
              <h2>{product.name}</h2>
              <p className="nonveg-unit">{product.unit}</p>

              <div className="nonveg-buy-row">
                <p className="nonveg-price">
                  <span>₹</span>
                  {product.price}
                </p>
                <button onClick={() => {dispatch(addToCart(product));
                  toast.success(`${product.name} added to your cart successfully!`);
                }}>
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

export default NonVeg;
