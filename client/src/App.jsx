import React, { useState } from "react";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          Drive<span>Ease</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#cars">Cars</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button onClick={() => setPage("login")}>Login</button>
        </div>
      </nav>

      <main className="main-content" id="home">
        <section className="welcome-section">
          <h1>Welcome <span>Back!</span></h1>
          <h2>Sign in to your account</h2>
          <p>
            Continue your journey with DriveEase.
            Discover comfort, luxury and convenience.
          </p>
        </section>

        <section className="auth-section">
          {page === "login" ? (
            <Login onRegister={() => setPage("register")} />
          ) : (
            <Register onLogin={() => setPage("login")} />
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <h3>Secure & Trusted</h3>
          <p>Your journey is safe with us.</p>
        </div>

        <div>
          <h3>24/7 Support</h3>
          <p>We are always here to help.</p>
        </div>

        <div>
          <h3>Premium Fleet</h3>
          <p>Enjoy comfortable rides.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;