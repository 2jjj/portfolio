import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Github,
  Layers,
  User,
} from "lucide-react";
import Footer from "@/components/Footer";
import { useProjects } from "@/hooks/use-public-api";

const ProjectDetail = () => {
  const { slug } = useParams();
  const { data: projects, isLoading } = useProjects();
  const project = projects.find(
    (item) => item.slug === slug || String(item.id) === slug
  );

  useEffect(() => {
    document.title = project
      ? `${project.title} — Case study | Pedro Sakamoto`
      : "Projeto não encontrado | Pedro Sakamoto";
  }, [project]);

  // Descrição e canonical por case: o index.html só conhece a home.
  useEffect(() => {
    if (!project) return;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousDescription = description?.content;
    const previousCanonical = canonical?.href;
    if (description) description.content = project.description;
    if (canonical) {
      canonical.href = `https://www.pedrosakamoto.site/projetos/${project.slug || project.id}`;
    }
    return () => {
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (canonical && previousCanonical !== undefined) canonical.href = previousCanonical;
    };
  }, [project]);

  // Cases fixos (featured.ts) já estão no bundle: não esperam a API.
  if (isLoading && !project) {
    return (
      <main className="case-page">
        <div className="section-inner">
          <div className="case-skeleton" />
          <div className="case-skeleton case-skeleton-short" />
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="case-page">
        <div className="section-inner case-empty">
          <div className="section-label">Case study</div>
          <h1 className="case-title">Projeto não encontrado</h1>
          <p className="case-summary">
            Esse case não existe ou foi removido. Veja os projetos disponíveis.
          </p>
          <Link to="/#projects" className="btn btn-primary">
            <ArrowLeft size={18} /> Voltar para projetos
          </Link>
        </div>
      </main>
    );
  }

  const sections = [
    { label: "01", title: "Problema", text: project.problem },
    { label: "02", title: "Arquitetura", text: project.architecture },
    { label: "03", title: "Decisões", text: project.decisions },
    { label: "04", title: "Resultado", text: project.results },
  ].filter((section) => section.text);

  const folio = (() => {
    const key = project.slug || String(project.id);
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    return String((hash % 89) + 10);
  })();

  const metrics = project.metrics || [];
  const stack = project.tags || [];
  const showCover =
    Boolean(project.image) &&
    project.image !== "/placeholder.svg" &&
    !project.image?.startsWith("https://opengraph.githubassets.com/");

  return (
    <>
      <header className="case-topbar">
        <Link to="/" className="navbar-brand" aria-label="Voltar para o início">
          PS.
        </Link>
        <Link to="/#projects" className="case-back">
          <ArrowLeft size={16} /> Projetos
        </Link>
      </header>

      <main className="case-page">
        <div className="section-inner">
          <div className="case-hero">
            <div className="case-hero-copy">
              <div className="case-hero-meta">
                <span className="case-hero-meta-left">Case study</span>
                <span className="case-hero-meta-right">
                  Folha Nº {folio}{project.timeline ? ` — ${project.timeline}` : ""}
                </span>
              </div>
              <h1 className="case-title">{project.title}</h1>
              <p className="case-summary">
                {project.summary || project.description}
              </p>

              {project.context && (
                <div className="case-context">
                  {project.contextLabel && (
                    <span className="case-context-label">
                      {project.contextLabel}
                    </span>
                  )}
                  <p>{project.context}</p>
                </div>
              )}

              {stack.length > 0 && (
                <div className="case-tags">
                  {stack.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="case-actions">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <Github size={18} /> Código
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <ArrowUpRight size={18} />{" "}
                    {project.live.includes("roblox.com") ? "Jogar no Roblox" : "Ver demo"}
                  </a>
                )}
              </div>
            </div>

            <aside className="case-meta-card">
              <div className="case-meta-item">
                <User size={18} />
                <span>Papel</span>
                <strong>{project.role || "Autor"}</strong>
              </div>
              <div className="case-meta-item">
                <Calendar size={18} />
                <span>Período</span>
                <strong>{project.timeline || "2026"}</strong>
              </div>
              <div className="case-meta-item">
                <Layers size={18} />
                <span>Stack</span>
                <strong>{stack.length > 0 ? stack.join(" · ") : "—"}</strong>
              </div>
            </aside>
          </div>

          {showCover ? (
            <div className="case-cover-wrapper">
              <img
                src={project.image}
                alt={`Capa do projeto ${project.title}`}
                className="case-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          ) : (
            <div className="case-cover-placeholder">
              <span>{project.category || "Case study"}</span>
              <strong>{project.title}</strong>
              <small>{stack.length > 0 ? stack.join(" · ") : "Back-end"}</small>
            </div>
          )}

          {/* Números logo depois da capa: quem passa rápido lê o placar primeiro */}
          {metrics.length > 0 && (
            <dl className="case-metrics">
              {metrics.map((metric) => (
                <div key={metric.label} className="case-metric">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {project.video && (
            <div className="case-video-wrapper">
              <video
                className="case-video"
                controls
                preload="metadata"
                poster={project.image}
              >
                <source src={project.video} type="video/mp4" />
              </video>
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="case-gallery">
              {project.gallery.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`Imagem ${index + 1} de ${project.gallery?.length ?? 1} do projeto ${project.title}`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
          )}

          <div className="case-body">
            {sections.length > 0 ? (
              sections.map((section) => (
                <section key={section.title} className="case-section">
                  <span className="case-section-label">{section.label}</span>
                  <h2>{section.title}</h2>
                  <p>{section.text}</p>
                </section>
              ))
            ) : (
              <section className="case-section">
                <span className="case-section-label">01</span>
                <h2>Visão geral</h2>
                <p>{project.description}</p>
                <p className="case-note">
                  Case study detalhado em construção. O código está disponível
                  acima.
                </p>
              </section>
            )}
          </div>

          <div className="case-footer">
            <Link to="/#projects" className="case-back">
              <ArrowLeft size={16} /> Ver todos os projetos
            </Link>
            <nav className="case-next" aria-label="Próximos passos">
              <a
                href="https://github.com/2jjj"
                target="_blank"
                rel="noreferrer"
                className="case-next-link"
              >
                GitHub ↗
              </a>
              <a
                href="/curriculo/curriculo-pedro-sakamoto.pdf"
                target="_blank"
                rel="noreferrer"
                className="case-next-link"
              >
                Currículo PDF ↗
              </a>
              <Link to="/#contact" className="case-next-link">
                Falar comigo →
              </Link>
            </nav>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProjectDetail;

