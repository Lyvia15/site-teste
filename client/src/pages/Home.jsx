import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <section className="banner" style={{ textAlign: "center", padding: "50px" }}>
        <h2 style={{ fontSize: "2rem", color: "#fff", textShadow: "2px 2px 5px rgba(0,0,0,0.6)" }}>
          Exclusividade e Arte em Cada Camiseta
        </h2>
        <p style={{ fontSize: "1.2rem", color: "#fff", textShadow: "1px 1px 3px rgba(0,0,0,0.5)" }}>
          Peças únicas, feitas com carinho e criatividade.
        </p>
      </section>

      {/* CTA Buttons */}
      <div style={{ textAlign: "center", padding: "20px" }}>
        <Button
          onClick={() => setLocation("/catalog")}
          style={{
            backgroundColor: "#333",
            color: "white",
            padding: "12px 24px",
            marginRight: "10px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
          }}
        >
          Ver Catálogo
        </Button>

        <Button
          onClick={() => setLocation("/custom-order")}
          style={{
            backgroundColor: "#555",
            color: "white",
            padding: "12px 24px",
            borderRadius: "5px",
            border: "none",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600",
          }}
        >
          Fazer Pedido Personalizado
        </Button>
      </div>
    </div>
  );
}
