
import { useEffect, useState } from "react";
import "./App.css";
import Admin from "./Admin";
const API_URL = "http://localhost:5000";

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch menu from Node.js backend
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(`${API_URL}/api/menu`);

        if (!response.ok) {
          throw new Error("Unable to fetch menu");
        }

        const result = await response.json();
        setMenuItems(result.data);
      } catch (err) {
        console.error("Menu API Error:", err);
        setError("Menu load nahi ho paya. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);
// Open Admin Panel
if (window.location.pathname === "/admin") {
  return <Admin />;
}
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">ARJUN HOTEL</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Visit Us</a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="section-label">WELCOME TO ARJUN HOTEL</p>
          <h1>Delicious Food,<br />Beautiful Moments.</h1>

          <p>
            Enjoy delicious Veg and Non-Veg food with great taste
            and a welcoming atmosphere.
          </p>

          <a href="#menu" className="main-button">
            Explore Our Menu
          </a>

          <p className="hero-location">
            Tingachhiya, Near Kali Mandir, Katihar
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <p className="section-label">ABOUT US</p>
        <h2>Welcome to Arjun Hotel</h2>

        <p className="about-description">
          Arjun Hotel welcomes you to enjoy tasty and satisfying
          Veg and Non-Veg meals. We aim to serve delicious food
          in a comfortable and friendly environment.
        </p>

        <div className="about-features">
          <div>
            <span>🍛</span>
            <h3>Fresh Food</h3>
            <p>Enjoy delicious meals.</p>
          </div>

          <div>
            <span>🥗</span>
            <h3>Veg & Non-Veg</h3>
            <p>Food options for everyone.</p>
          </div>

          <div>
            <span>❤️</span>
            <h3>Good Hospitality</h3>
            <p>A welcoming experience.</p>
          </div>
        </div>
      </section>

      {/* MENU FROM BACKEND API */}
      <section className="menu section" id="menu">
        <p className="section-label">OUR MENU</p>
        <h2>Our Special Food Menu</h2>

        <p className="menu-description">
          Delicious food at Arjun Hotel, Tingachhiya.
        </p>

        <div className="price-menu">

          <div className="menu-heading">
            <h3>Veg & Non-Veg Specials</h3>
            <span>PRICE</span>
          </div>

          {loading && <p>Loading menu...</p>}

          {error && <p className="menu-error">{error}</p>}

          {!loading && !error && menuItems.map((item) => (
            <div className="price-item" key={item.id}>
              <div>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </div>

              <strong>
                {item.price === null
                  ? "As per bottle"
                  : `₹${item.price}${item.unit === "per piece" ? " / piece" : ""}`}
              </strong>
            </div>
          ))}

          <p className="extra-note">
            * Extra charges may apply.
          </p>

        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery section" id="gallery">
        <p className="section-label">OUR GALLERY</p>
        <h2>A Glimpse of Arjun Hotel</h2>

        <p className="gallery-description">
          Our hotel and food photographs will be added here.
        </p>

        <div className="gallery-grid">
          <div className="gallery-placeholder">
            <span>📷</span>
            <p>Hotel Exterior</p>
          </div>

          <div className="gallery-placeholder">
            <span>📷</span>
            <p>Restaurant Interior</p>
          </div>

          <div className="gallery-placeholder">
            <span>🍛</span>
            <p>Veg Food</p>
          </div>

          <div className="gallery-placeholder">
            <span>🍗</span>
            <p>Non-Veg Food</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <p className="section-label">FIND US</p>
        <h2>Visit Arjun Hotel</h2>

        <div className="contact-details">
          <h3>Arjun Hotel</h3>

          <p>
            Tingachhiya, Near Kali Mandir,<br />
            Katihar, Bihar, India
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Arjun+Hotel+Tingachhiya+Katihar"
            target="_blank"
            rel="noreferrer"
            className="main-button"
          >
            Get Directions
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>ARJUN HOTEL</h3>
        <p>Tingachhiya, Near Kali Mandir, Katihar, Bihar</p>
        <p>© 2026 Arjun Hotel. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
