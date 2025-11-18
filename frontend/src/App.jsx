import "./App.css";

function App() {
  return (
    <div className="app-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Ottica Da Ros</div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>La tua vista, la nostra priorità</h1>
        <p>Prenota una visita optometrica con un professionista.</p>
        <button className="cta-btn">Prenota la tua visita</button>
      </section>

      {/* PRODOTTI */}
      <section className="products">
        <h2>Prodotti in evidenza</h2>

        <div className="products-grid">
          <div className="product-card">
            <img src="https://via.placeholder.com/180" alt="Occhiali" />
            <h3>Occhiali da vista</h3>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/180" alt="Sole" />
            <h3>Occhiali da sole</h3>
          </div>

          <div className="product-card">
            <img src="https://via.placeholder.com/180" alt="Lenti" />
            <h3>Lenti a contatto</h3>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
