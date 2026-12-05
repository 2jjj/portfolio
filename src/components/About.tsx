import { useEffect, useRef, useState } from "react";
import { useAbout, useSiteInfo } from "@/hooks/use-public-api";

/**
 * About — "Side facts, wide paragraph".
 * Tres pares rotulo/valor na coluna esquerda; o paragrafo abre a secao
 * a partir de 34% da largura. Sem cabecalho, sem cartao.
 */
const FALLBACK_OFFER = [
  "SaaS de ponta a ponta",
  "Bots de WhatsApp que vendem",
  "APIs com Pix e webhook assinado",
  "Automação com Playwright",
  "Sites rápidos e landing pages",
  "Recon e segurança ofensiva",
];

const About = () => {
  const { data: about } = useAbout();
  const { data: site } = useSiteInfo();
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
    { label: "Atua", value: site?.about_facts?.[0] || "Full stack · SaaS · freela" },
    { label: "Base", value: site?.about_facts?.[1] || `${site?.location || "Ribeirão Preto, SP"} — remoto` },
    { label: "Ciber", value: site?.about_facts?.[2] || "reconkit · recon para bug bounty" },
  ];
  const offers = site?.about_offers?.length ? site.about_offers : FALLBACK_OFFER;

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
              <p className="about-copy">{about.about_text}</p>
              <p className="about-copy">{about.about_secondary}</p>
            </div>
          </div>

          <ul className="about-offer" aria-label="O que eu faço">
            {offers.map((item, i) => (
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
