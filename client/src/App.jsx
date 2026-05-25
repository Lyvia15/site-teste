import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "@/pages/Home";
import Catalog from "@/pages/Catalog";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import CustomOrder from "@/pages/CustomOrder";
import HowItWorks from "@/pages/HowItWorks";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";

/* 🔧 Define as rotas da aplicação */
function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/catalog" component={Catalog} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/cart" component={Cart} />
      <Route path="/custom-order" component={CustomOrder} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/contact" component={Contact} />
      <Route path="/404" component={NotFound} />
      {/* Fallback para rotas inexistentes */}
      <Route component={NotFound} />
    </Switch>
  );
}

/* 🌈 Componente principal da aplicação */
function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />

          {/* Header */}
          <header>
            <h1>Camisetas Artesanais</h1>
            <p>Feitas à mão com inspiração em desenhos animados</p>
          </header>

          {/* Navigation */}
          <nav>
            <a href="/">Início</a>
            <a href="/catalog">Catálogo</a>
            <a href="/how-it-works">Como Funciona</a>
            <a href="/testimonials">Depoimentos</a>
            <a href="/contact">Contato</a>
            <a href="/cart">🛒 Carrinho</a>
          </nav>

          {/* Main Content */}
          <main style={{ minHeight: "calc(100vh - 300px)" }}>
            <AppRoutes />
          </main>

          {/* Footer */}
          <footer>
            <p>&copy; 2026 Camisetas Artesanais - Todos os direitos reservados</p>
            <p>Contato: camisetas@artesanais.com | WhatsApp: (11) 99999-9999</p>
          </footer>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
