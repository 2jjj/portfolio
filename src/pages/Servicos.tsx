import { ArrowLeft, ArrowRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { faq, services, steps } from "@/lib/services";
import { useEffect } from "react";
import { useSiteInfo } from "@/hooks/use-public-api";

const Servicos = () => {
  const { data: site } = useSiteInfo();
  const serviceList = site.services?.length ? site.services : services;
  const email = site.public_email || "pedrosakamoto27@gmail.com";
  const makeMailto = (subject = "Orçamento de projeto") => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

  useEffect(() => {
    const title = "Serviços de desenvolvimento | Pedro Sakamoto";
    const description = "Sites, automações, bots e APIs com Pix. Veja escopo, valores, prazos e projetos de Pedro Sakamoto.";
    const previousTitle = document.title;
    const previousDescription = document.querySelector('meta[name="description"]')?.getAttribute("content");
    const previousOgTitle = document.querySelector('meta[property="og:title"]')?.getAttribute("content");
    const previousOgDescription = document.querySelector('meta[property="og:description"]')?.getAttribute("content");
    const previousOgUrl = document.querySelector('meta[property="og:url"]')?.getAttribute("content");
    const previousCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", "https://www.pedrosakamoto.site/servicos");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", "https://www.pedrosakamoto.site/servicos");
    return () => {
      document.title = previousTitle;
      if (previousDescription) document.querySelector('meta[name="description"]')?.setAttribute("content", previousDescription);
      if (previousOgTitle) document.querySelector('meta[property="og:title"]')?.setAttribute("content", previousOgTitle);
      if (previousOgDescription) document.querySelector('meta[property="og:description"]')?.setAttribute("content", previousOgDescription);
      if (previousOgUrl) document.querySelector('meta[property="og:url"]')?.setAttribute("content", previousOgUrl);
      if (previousCanonical) document.querySelector('link[rel="canonical"]')?.setAttribute("href", previousCanonical);
    };
  }, []);
  return (
    <>
      <header className="case-topbar">
        <Link to="/" className="navbar-brand" aria-label="Voltar para o início">
          PS.
        </Link>
        <div className="resume-topbar-actions">
          <Link to="/" className="case-back">
            <ArrowLeft size={16} /> Início
          </Link>
          <a className="btn btn-outline" href={makeMailto()}>
            <Mail size={16} /> Orçamento
          </a>
        </div>
      </header>

      <main className="services-page">
        <div className="section-inner">
          <div className="section-label">Serviços</div>
          <h1 className="services-title">
            Site, bot ou API
            <span> sem enrolação</span>
          </h1>
          <p className="services-sub">
            Eu construo a parte que precisa funcionar quando ninguém está olhando. Preço fixo,
            prazo curto e Pix no fim. Abaixo do mercado porque estou começando — não porque o
            trabalho é menor.
          </p>

          <div className="services-facts">
            <span>Preço fechado antes de começar</span>
            <span>50% no Pix, 50% na entrega</span>
            <span>Uma rodada de ajuste inclusa</span>
          </div>

          <div className="services-detail-grid">
            {serviceList.map((service) => (
              <article key={service.id} className="service-detail" data-reveal>
                <div className="service-detail-head">
                  <div>
                    {service.tag && <span className="service-tag">{service.tag}</span>}
                    <h2>{service.title}</h2>
                  </div>
                  <div className="service-price">
                    <strong>{service.price}</strong>
                    <span>/{service.unit}</span>
                  </div>
                </div>
                <p>{service.summary}</p>
                <ul className="service-list">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Check size={14} /> {item}
                    </li>
                  ))}
                </ul>
                <footer className="service-foot">
                  <span className="service-delivery">entrega em {service.delivery}</span>
                  <a
                    className="service-link"
                    href={makeMailto(`Orçamento: ${service.title}`)}
                  >
                    Quero esse <ArrowRight size={14} />
                  </a>
                </footer>
              </article>
            ))}
          </div>

          <section className="services-block" aria-labelledby="como-funciona">
            <h2 id="como-funciona">Como funciona</h2>
            <ol className="services-steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="services-block" aria-labelledby="perguntas">
            <h2 id="perguntas">Perguntas diretas</h2>
            <div className="services-faq">
              {faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="services-contact">
            <div>
              <h2>Me manda o que você precisa</h2>
              <p>
                Uma frase já basta: o que é, para quando e quanto você pretende gastar. Respondo
                com preço e prazo no mesmo dia.
              </p>
            </div>
            <div className="services-contact-actions">
              <a className="btn btn-primary" href={makeMailto("Quero um orçamento")}>
                <Mail size={16} /> Enviar e-mail
              </a>
              <Link className="btn btn-outline" to="/#projects">
                <ArrowLeft size={16} /> Ver projetos
              </Link>
            </div>
          </div>

          <p className="services-note">
            Sem contrato longo, sem taxa escondida. O código fica com você na entrega.
          </p>
        </div>
      </main>
    </>
  );
};

export default Servicos;
