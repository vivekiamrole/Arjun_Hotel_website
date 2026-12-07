
import { useEffect, useState } from "react";

function Admin() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const API_URL = "http://localhost:5000/api/menu";

  // Fetch menu items
  const fetchMenu = async () => {
    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error("Menu load failed");
      }

      setMenuItems(result.data);
    } catch (error) {
      setMessage("Menu load nahi hua!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // Update price
  const handlePriceChange = (id, newPrice) => {
    setMenuItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, price: newPrice }
          : item
      )
    );
  };

  // Save price
  const savePrice = async (id, price) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          price: Number(price)
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage("Price updated successfully!");
      fetchMenu();

    } catch (error) {
      setMessage(error.message || "Price update failed!");
    }
  };

  if (loading) {
    return <h2>Loading Admin Panel...</h2>;
  }

  return (
    <div style={{
      maxWidth: "900px",
      margin: "40px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>

      <h1>Arjun Hotel - Admin Panel</h1>
      <p>Manage your hotel menu and prices.</p>

      {message && <p>{message}</p>}

      <h2>Menu Management</h2>

      {menuItems.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "15px",
            padding: "15px",
            marginBottom: "12px",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}
        >
          <div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
          </div>

          <div>
            <input
              type="number"
              min="0"
              value={item.price ?? ""}
              disabled={item.price === null}
              onChange={(e) =>
                handlePriceChange(item.id, e.target.value)
              }
              placeholder="Bottle price"
              style={{
                width: "100px",
                padding: "8px"
              }}
            />

            <button
              onClick={() => savePrice(item.id, item.price)}
              disabled={item.price === null}
              style={{
                marginLeft: "8px",
                padding: "9px 15px",
                background: "#b8860b",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Save
            </button>
          </div>
        </div>
      ))}

    </div>
  );
}

export default Admin;
