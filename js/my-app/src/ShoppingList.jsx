import React, { useState } from "react";
import './App.css'

function ShoppingList() {
  const [itemCount, setItemCount] = useState(0);
  const [shoppingList, setShoppingList] = useState([]);
  const [currentItem, setCurrentItem] = useState("");

  function handleSubmit(e) {
      e.preventDefault(); // Prevents the page from refreshing

      if (currentItem.trim() === "") return;

      setShoppingList((prev) => [...prev, currentItem]);
      setItemCount(itemCount + 1);
      setCurrentItem(""); // Clear the input
  }

  return (
    <div className="shopping-list">
      <p>Total Number of Items: {itemCount}</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={currentItem}
          onChange={(e) => setCurrentItem(e.target.value)}
          placeholder="Enter shopping item"
        />

      <button type="submit">Add</button>

      <ul>
        {shoppingList.map((item) => (
            <p key={item}>{item}</p>
        ))}
      </ul>

      </form>

    </div>
  );
}

export default ShoppingList;