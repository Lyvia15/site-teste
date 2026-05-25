import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";

export default function Catalog() {
  const [, setLocation] = useLocation();
  const { data: products, isLoading } = trpc.products.list.useQuery();
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const addToCart = (product) => {
    const updated = [...cartItems, product];
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    alert(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <div>
      {/* Products Section */}
      <section className="produtos">
        {isLoading ? (
          [...Array(6)].map((_, i) => (
            <div key={i} className="produto">
              <Skeleton className="w-full h-64 rounded-lg mb-4" />
              <Skeleton className="h-6 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-4" />
              <Skeleton className="h-12 w-full" />
            </div>
          ))
        ) : products && products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="produto">
              <img
                src={product.imageUrl}
                alt={product.name}
                style={{ cursor: "pointer" }}
                onClick={() => setLocation(`/product/${product.id}`)}
              />
              <h3>{product.name}</h3>
              <p>R$ {parseFloat(String(product.price)).toFixed(2)}</p>
              <Button
                onClick={() => addToCart(product)}
                style={{
                  backgroundColor: "#333",
                  color: "white",
                  border: "none",
                  padding: "10px",
                  cursor: "pointer",
                  borderRadius: "5px",
                  width: "100%",
                  fontWeight: "600",
                }}
              >
                Adicionar ao Carrinho
              </Button>
            </div>
          ))
        ) : (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p>Nenhum produto disponível no momento</p>
          </div>
        )}
      </section>

      {/* Cart Section */}
      <section className="carrinho">
        <h2>🛒 Seu Carrinho</h2>
        <ul id="lista-carrinho">
          {cartItems.map((item, idx) => (
            <li key={idx}>
              <span>{item.name}</span>
              <span>R$ {parseFloat(String(item.price)).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <p id="total-carrinho">
          Total: R${" "}
          {cartItems
            .reduce((total, item) => total + parseFloat(String(item.price)), 0)
            .toFixed(2)}
        </p>
        <button
          className="limpar-carrinho"
          onClick={() => {
            setCartItems([]);
            localStorage.removeItem("cart");
          }}
          style={{
            backgroundColor: "#d9534f",
            color: "white",
            border: "none",
            padding: "10px",
            cursor: "pointer",
            borderRadius: "5px",
            width: "100%",
            fontWeight: "600",
          }}
        >
          🧹 Limpar Carrinho
        </button>
      </section>
    </div>
  );
}
