import React from "react";
import Pizza from "./Pizza";
import { pizzaData } from "../data";

function Menu() {
  const pizzas = pizzaData;
  return (
    <main className="menu">
      <h2 className="menu__title">Our Menu</h2>

      {pizzas.length > 0 ? (
        <>
          <p className="menu__description">
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizza={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>We're still working on our menu. Please come back later :)</p>
      )}
    </main>
  );
}

export default Menu;
