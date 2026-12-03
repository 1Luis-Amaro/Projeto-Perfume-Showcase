import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  // O useLocation "escuta" a URL atual do navegador. 
  // Ele é a nossa "antena" para saber quando o usuário mudou de página.
  const location = useLocation();

  // O useEffect roda sempre que a dependência (o caminho da URL) mudar
  useEffect(() => {
    // Zera a rolagem da tag <html> (onde a rolagem realmente acontece no navegador)
    document.documentElement.scrollTop = 0;
    
    // Zera a rolagem do <body> (garantia extra para navegadores como o Safari do iOS)
    document.body.scrollTop = 0;
    
  }, [location.pathname]); // O efeito dispara toda vez que a rota (ex: de "/" para "/carrinho") mudar

  // Como este componente serve apenas para executar uma ação e não tem interface visual,
  // ele retorna null (não desenha nada na tela).
  return null;
}