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
                Sou desenvolvedor full stack em Ribeirão Preto. Construo SaaS e
                sistemas web do banco ao painel, com APIs, integração Pix e
                deploy. Gosto de começar pelo problema e entregar algo que já
                possa ser usado.
              </p>
              <p className="about-copy">
                Também desenvolvo o reconkit, ferramenta de recon em Python para
                bug bounty, e automações que uso no meu trabalho. Faço sites, bots
                e APIs para clientes; veja os serviços e os valores.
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
