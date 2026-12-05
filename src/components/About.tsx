import { useEffect, useRef, useState } from "react";

/**
 * About — "Side facts, wide paragraph".
 * Tres pares rotulo/valor na coluna esquerda; o paragrafo abre a secao
 * a partir de 34% da largura. Sem cabecalho, sem cartao.
 */
const OFFER = [
  "SaaS de ponta a ponta",
  "Bots de WhatsApp que vendem",
  "APIs com Pix e webhook assinado",
  "Automação com Playwright",
  "Sites rápidos e landing pages",
  "Recon e segurança ofensiva",
];

const About = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const facts = [
    { label: "Atua", value: "Full stack · SaaS · freela" },
    { label: "Base", value: "Ribeirão Preto, SP — remoto" },
    { label: "Ciber", value: "reconkit · recon para bug bounty" },
  ];

  return (
    <section id="about" className="band" ref={sectionRef}>
      <div className="page">
        <p className="band-kicker"><span className="num">01</span>Sobre</p>
        <div className={`reveal ${visible ? "visible" : ""}`}>
          <div className="about">
            <dl className="about-facts">
              {facts.map((fact) => (
                <div className="about-fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="about-copy">
                Desenvolvo produtos full stack em Ribeirão Preto: do banco e da
                API ao painel e ao go-live. Antes de escrever código, entendo o
                problema e o que precisa funcionar.
              </p>
              <p className="about-copy">
                Também crio ferramentas de reconhecimento para bug bounty — como
                o reconkit, em Python — e automações que tiram tarefas repetitivas
                do caminho. Precisa de um site, bot ou API? Veja os serviços e os
                valores.
              </p>
            </div>
          </div>

          <ul className="about-offer" aria-label="O que eu faço">
            {OFFER.map((item, i) => (
              <li key={item}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
