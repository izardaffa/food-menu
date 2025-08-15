import React from "react";
import ReactDOM from "react-dom/client";
import data from "./data.js";

import "./index.css";

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  const style = {
    fontSize: "50px",
    textTransform: "uppercase",
    color: "dodgerblue",
  };

  return <h1 style={style}>Artemis Food</h1>;
}

function Menu() {
  return (
    <main className="menu">
      <h2>Daftar Menu</h2>

      <ul className="foods">
        {data.map((food, index) => (
          <Food foodData={food} key={index} />
        ))}
      </ul>

      {/* <Food
        nama="Nasi Goreng"
        deskripsi="Nasi yang ditumis dengan bumbu."
        harga={25000}
        foto="food/nasi-goreng.jpg"
        stok={Math.random() >= 0.5 ? true : false}
      /> */}
    </main>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const jamBuka = 10;
  const jamTutup = 22;
  const isOpen = hour >= jamBuka || hour <= jamTutup;

  return (
    <footer className="main">
      &copy; {new Date().getFullYear()} Artemis Food |{" "}
      {isOpen ? "Buka" : "Tutup"}
    </footer>
  );
}

function Food(props) {
  const { foto, nama, deskripsi, harga, stok } = props.foodData;

  return (
    <li className={`food ${!stok && "sold-out"}`}>
      <img src={foto} alt={nama} width={100} height={70} />
      <div>
        <h3>{nama}</h3>
        <p>{deskripsi}</p>
        <span>{stok ? harga : "Habis"}</span>
      </div>
    </li>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
