import { useEffect, useRef } from "react";
import { useSiteInfo } from "@/hooks/use-public-api";

/**
 * Manifesto: a frase grande antes do meu raio-x.
 * Aparece com clip-path wipe, como corte de filme.
 */
const Manifesto = () => {
  const { data: site } = useSiteInfo();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("is-in");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="manifesto" className="manifesto" ref={ref} aria-label="Manifesto">
      <div className="page">
        <p className="manifesto-kicker">( manifesto )</p>
        <h2 className="manifesto-heavy">{site.manifesto_title || "Eu construo do banco à tela."}</h2>
        <p className="manifesto-sub">{site.manifesto_description || "Do primeiro commit ao go-live, da modelagem à cobrança Pix."}</p>
      </div>
    </section>
  );
};

export default Manifesto;
