import React from "react";

export default function Header() {
  const hour = new Date().getHours(); // часы
  const open = 9;
  const close = 21;

  let isOpen = hour >= open && hour <= close ? true : false;

  return (
    <header className="header">
      <h1>Electronic devices</h1>
      <nav className="nav">
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#catalog">Catalog</a>
          </li>
          <li>
            <a href="#about">About us</a>
          </li>
          <li>
            <a href="#contacts">Contacts</a>
          </li>
        </ul>
      </nav>
      <div className="">
        <p>
          We are {isOpen ? "currently open" : "closed"}. Hours{" "}
          {open.toString().padStart(2, "0")}:00 -{" "}
          {close.toString().padStart(2, "0")}:00.
        </p>
      </div>
    </header>
  );
}
