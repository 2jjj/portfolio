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
import ProjectImage from "@/components/ProjectImage";
import { useProjects } from "@/hooks/use-public-api";
import { SHEET_RUNS } from "@/lib/sheet";

const ProjectDetail = () => {
  const { slug } = useParams();
  const { data: projects, isLoading } = useProjects();
  const project = projects.find(
    (item) => item.slug === slug || String(item.id) === slug
  );
  const projectSlug = project?.slug;
  const projectTitle = project?.title;
  const projectSummary = project?.summary;
  const projectDescription = project?.description;
  const projectImage = project?.image;

  useEffect(() => {
    const title = projectTitle
      ? `${projectTitle} — Case study | Pedro Sakamoto`
      : "Projeto não encontrado | Pedro Sakamoto";
    const description = projectTitle
      ? (projectSummary || projectDescription || "").slice(0, 155)
      : "Cases de desenvolvimento full stack por Pedro Sakamoto.";
    const url = projectSlug
      ? `https://www.pedrosakamoto.site/projetos/${projectSlug}`
      : "https://www.pedrosakamoto.site";
    const image = projectImage
      ? new URL(projectImage, "https://www.pedrosakamoto.site").href
      : "https://www.pedrosakamoto.site/og-image.png";
    const meta = [
      ['meta[name="description"]', "content", description],
      ['meta[property="og:title"]', "content", title],
      ['meta[property="og:description"]', "content", description],
      ['meta[property="og:url"]', "content", url],
      ['meta[property="og:image"]', "content", image],
      ['meta[name="twitter:title"]', "content", title],
      ['meta[name="twitter:description"]', "content", description],
      ['meta[name="twitter:image"]', "content", image],
      ['link[rel="canonical"]', "href", url],
    ] as const;
    const previous = meta.map(([selector, attribute]) => ({
      element: document.querySelector(selector),
      attribute,
      value: document.querySelector(selector)?.getAttribute(attribute),
    }));
    const previousTitle = document.title;
    document.title = title;
    meta.forEach(([selector, attribute, value]) => {
      document.querySelector(selector)?.setAttribute(attribute, value);
    });
    return () => {
      document.title = previousTitle;
      previous.forEach(({ element, attribute, value }) => {
        if (!element) return;
        if (value === null || value === undefined) element.removeAttribute(attribute);
        else element.setAttribute(attribute, value);
      });
    };
  }, [projectSlug, projectTitle, projectSummary, projectDescription, projectImage]);

  if (isLoading) {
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
  const sheetRun = SHEET_RUNS.find((run) => run.slug === project.slug);
  const sheetImages = sheetRun?.frames ?? [];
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
                    <ArrowUpRight size={18} /> Ver demo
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
              <ProjectImage
                src={project.image}
                fallbacks={sheetImages}
                alt={`Capa do projeto ${project.title}`}
                className="case-cover"
                loading="eager"
              />
            </div>
          ) : (
            <div className="case-cover-placeholder">
              <span>{project.category || "Case study"}</span>
              <strong>{project.title}</strong>
              <small>{stack.length > 0 ? stack.join(" · ") : "Back-end"}</small>
            </div>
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
              {project.gallery.map((image) => (
                <ProjectImage
                  key={image}
                  src={image}
                  fallbacks={[project.image, ...sheetImages]}
                  alt={`Tela do projeto ${project.title}`}
                  loading="lazy"
                />
              ))}
            </div>
          )}
          {metrics.length > 0 && (
            <div className="case-metrics">
              {metrics.map((metric) => (
                <div key={metric.label} className="case-metric">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                </div>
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
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ProjectDetail;

