import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, toggleBought } from "../features/shoppingSlice";

export default function ShoppingList() {
  const [name, setName] = useState("");
  const [qty, setQty] = useState(1);
  const items = useSelector((state) => state.shopping.items);
  const dispatch = useDispatch();

  function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addItem({ name, qty: Number(qty) || 1 }));
    setName("");
    setQty(1);
  }

  return (
    <section className="card">
      <h2>Shopping List</h2>
      <form onSubmit={handleAdd} className="row">
        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <label style={{ textDecoration: item.bought ? "line-through" : "none" }}>
              <input
                type="checkbox"
                checked={item.bought}
                onChange={() => dispatch(toggleBought(item.id))}
              />
              {item.name} (x{item.qty})
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}