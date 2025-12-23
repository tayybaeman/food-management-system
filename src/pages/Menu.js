import React, { useState, useEffect } from 'react';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

const Menu = ({ addToCart }) => {
  const [menuData] = useState({
    "Indian Classic Food": [
      { id: 1, name: "Burger", price: 10, image: "/cr1.jpg" },
      { id: 2, name: "Butter Chicken", price: 20, image: "/C1.jpg" },
      { id: 3, name: "Chicken Biryani", price: 10, image: "/menu6.jpeg" },
      { id: 4, name: "Pasta", price: 60, image: "/C9.jpg" },
      { id: 5, name: "Cheese Macroni", price: 50, image: "/C7.jpg" },
      { id: 6, name: "Special Spaghetti", price: 15, image: "/C3.jpg" }
    ],
    "Italian Food": [
      { id: 7, name: "Spaghetti", price: 10, image: "/box1.jpg" },
      { id: 8, name: "Grilled Salmon", price: 30, image: "/box2.jpg" },
      { id: 9, name: "Chicken Alfredo", price: 50, image: "/box3.jpg" },
      { id: 10, name: "Margherita Pizza", price: 80, image: "/box4.jpg" },
      { id: 11, name: "Beef Wellington", price: 45, image: "/box5.jpg" },
      { id: 12, name: "Vegetarion Stir Fry", price: 90, image: "/box6.jpg" }
    ]
  });

  const handleAddToCart = (item) => {
    addToCart(item);
    
    Toastify({
      text: `🛒 ${item.name} added to cart!`,
      duration: 3000,
      gravity: "bottom",
      position: "right",
      style: {
        background: "linear-gradient(to right, #ffd700, #ffa500)",
        color: "black",
        borderRadius: "10px",
        padding: "15px 25px",
        fontSize: "16px",
        fontWeight: "bold"
      }
    }).showToast();
  };

  return (
    <section className="container py-5 text-center">
      <h2 className="mb-5 yellow-theme">Our Delicious Dishes</h2>
      
      {Object.entries(menuData).map(([category, items]) => (
        <div key={category} className="mb-5">
          <h3 className="fw-bold mb-4 text-warning">{category}</h3>
          <div className="row g-4">
            {items.map(item => (
              <div key={item.id} className="col-md-4">
                <div className="card dish-card">
                  <img src={item.image} className="dish-img" alt={item.name} />
                  <div className="card-body">
                    <h5 className="card-title yellow-theme">{item.name}</h5>
                    <p className="dish-price">Price: ${item.price}</p>
                    <button 
                      onClick={() => handleAddToCart(item)} 
                      className="btn btn-add-cart"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Menu;
