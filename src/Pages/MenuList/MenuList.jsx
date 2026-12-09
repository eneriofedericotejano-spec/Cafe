import coffeeMenu from "../../Data/MenuData.js";
import MenuItem from "../../Components/MenuItem/MenuItem.jsx";
import { Link } from "react-router";
import "./MenuList.css";
import { useState } from "react";

const categories = ["All", "Coffee", "Tea", "Pastry"];

export default function MenuList() {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? coffeeMenu : coffeeMenu.filter((product) => product.category === selected);

  return (
    <>
      <section className="menu-container">
        <div className="fi-so-container">
          <div className="filter">
            {categories.map((category) => (
              <button
                key={category}
                className={category === selected ? "not-active active" : "not-active"}
                onClick={() => setSelected(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="sorting">
            <input className="search-input" type="text" placeholder="Search Beverages" />
          </div>
        </div>

        <div className="card-grid">
          {filtered.map((item) => (
            <MenuItem
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              price={item.price}
              badge={item.badge}
              description={item.description}
            />
          ))}
        </div>

        <Link to="/order">Proceed to Order</Link>
      </section>
    </>
  );
}