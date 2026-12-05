import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: rota inexistente:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="not-found flex min-h-screen items-center justify-center px-6 text-foreground">
      <div className="not-found-inner text-center">
        <h1 className="not-found-title">
          Página não encontrada
        </h1>
        <p className="not-found-copy">
          O endereço <code className="text-primary">{location.pathname}</code> não existe neste
          portfólio.
        </p>
        <Link to="/" className="btn btn-primary">
          Voltar para o início
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
