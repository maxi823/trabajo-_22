function Dashboard() {
  return (
    <div>
      <h1>Bienvenido a AutoCars🚗</h1>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Ventas💲</h3>
          <p>$12,300</p>
        </div>

        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Usuarios 👥 </h3>
          <p>530 activos</p>
        </div>

        <div
          style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Pedidos📦</h3>
          <p>210</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
