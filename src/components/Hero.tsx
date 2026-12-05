import { useRef, type MouseEvent } from "react";
import { useSiteInfo } from "@/hooks/use-public-api";
import { scrollToHash } from "@/lib/scroll";
import { useMagnetic } from "@/lib/use-motion";

/**
 * Hero: nome, frase, convite e fatos concretos. Sem retrato.
 */
const Hero = () => {
  const { data: siteData } = useSiteInfo();
  const ctaPrimaryRef = useRef<HTMLAnchorElement | null>(null);
  const ctaCvRef = useRef<HTMLAnchorElement | null>(null);
  const ctaMailRef = useRef<HTMLAnchorElement | null>(null);
  useMagnetic(ctaPrimaryRef, 0.28);
  useMagnetic(ctaCvRef, 0.28);
  useMagnetic(ctaMailRef, 0.28);

  const availability = siteData?.availability || "Seg a sex, 13h às 19h · e à noite quando precisa";
  const location = siteData?.location || "Ribeirão Preto, SP";
  const email = siteData?.public_email || "pedrosakamoto27@gmail.com";
  const description =
    siteData?.hero_description ||
    "Sites, e-commerces, bots de WhatsApp, automações e APIs com Pix — do banco à tela, com deploy.";
  const resumePath = siteData?.resume_path || "/curriculo";

  const handleAnchor = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (scrollToHash(href)) event.preventDefault();
  };

  return (
    <section id="home" className="hero-minimal" aria-label="Apresentação">
      <div className="hero-minimal-inner">
          <p className="hero-eyebrow">
            <span className="hero-status">
              <span className="hero-status-dot" aria-hidden="true" />
              {siteData?.hero_eyebrow || "Aberto a estágio, júnior e freela"}
            </span>
            <span className="hero-eyebrow-sep" aria-hidden="true">/</span>
            <span>Full stack — {location}</span>
          </p>

          <h1 className="hero-name" aria-label="Pedro Sakamoto">
            <span className="hero-name-word">
              {"Pedro".split("").map((ch, index) => (
                <span
                  key={`p-${index}`}
                  className="hero-ch"
                  aria-hidden="true"
                  style={{ transitionDelay: `${index * 22}ms` }}
                >
                  {ch}
                </span>
              ))}
            </span>{" "}
            <span className="hero-name-word">
              {"Sakamoto".split("").map((ch, index) => (
                <span
                  key={`s-${index}`}
                  className="hero-ch"
                  aria-hidden="true"
                  style={{ transitionDelay: `${(index + 5) * 22}ms` }}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <p className="hero-lede">{description}</p>

          <div className="hero-minimal-cta">
            <a
              ref={ctaPrimaryRef}
              href="#projects"
              className="hero-text-link hero-magnet"
              onClick={(event) => handleAnchor(event, "#projects")}
            >
              {siteData?.hero_cta_projects || "Ver trabalhos ↓"}
            </a>
            <a
              ref={ctaCvRef}
              href={resumePath === "/curriculo" ? "/curriculo/curriculo-pedro-sakamoto.pdf" : resumePath}
              className="hero-text-link hero-magnet"
              target="_blank"
              rel="noreferrer"
            >
              {siteData?.hero_cta_resume || "Currículo PDF ↗"}
            </a>
            <a
              ref={ctaMailRef}
              href={`mailto:${email}`}
              className="hero-text-link hero-text-link-muted hero-magnet"
            >
              ou escreva para mim ↗
            </a>
          </div>
        </div>

      <dl className="hero-strip hero-strip-minimal">
        <div>
          <dt>Em produção</dt>
          <dd>{siteData?.proof_feature || "Kamikaze Bot — vendido, 63 testes"}</dd>
        </div>
        <div>
          <dt>{siteData?.proof_project_label || "Projetos"}</dt>
          <dd>
            <span className="num">{siteData?.proof_project_count || "15"}</span> {siteData?.proof_project_value || "publicados"} · <span className="num">{siteData?.proof_sold_count || "1"}</span> {siteData?.proof_sold_label || "vendido"}
          </dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{siteData?.proof_stack || "React · Node · Java/Spring · Go · Postgres"}</dd>
        </div>
        <div>
          <dt>Atende</dt>
          <dd>{availability}</dd>
        </div>
        <div>
          <dt>Base</dt>
          <dd>{location} — remoto</dd>
        </div>
        <div>
          <dt>Estuda</dt>
          <dd>{siteData?.proof_education || "Eng. da Computação · Unaerp"}</dd>
        </div>
      </dl>
    </section>
  );
};

export default Hero;
