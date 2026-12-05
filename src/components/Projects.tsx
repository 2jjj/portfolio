import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SHEET_RUNS } from "@/lib/sheet";
import ProjectImage from "@/components/ProjectImage";

type Row = { slug: string; line: string; stack: string };

const GROUPS: { label: string; rows: Row[] }[] = [
  {
    label: "Produtos e clientes",
    rows: [
      { slug: "kamikaze-bot", line: "Bot de vendas no WhatsApp, vendido para a Kamikaze Sports", stack: "Node · WhatsApp · SQLite" },
      { slug: "importflow", line: "SaaS de importação com checkout Pix e boleto", stack: "React · Supabase · Pix" },
      { slug: "startanewday", line: "Automação de busca de vagas que roda na minha máquina", stack: "Node · Playwright · IA" },
      { slug: "arquivo-pokemon", line: "Loja da minha coleção de cartas, com preço comparado à Liga", stack: "Node · Playwright · Vercel" },
      { slug: "treino-seguro-60", line: "Produto digital completo: página de venda, criativos e checkout", stack: "HTML · CSS · Meta Ads" },
    ],
  },
  {
    label: "Open source",
    rows: [
      { slug: "fintrack", line: "Finanças pessoais: OCR do extrato e categorização com IA", stack: "Spring · Next.js · Postgres" },
      { slug: "detoxdigital", line: "Extensão Chrome + API que limita o tempo em sites que distraem", stack: "Spring · Chrome MV3" },
      { slug: "goprices", line: "Bot de Discord que vigia preço e avisa quando baixa", stack: "Go · Discord · SQLite" },
      { slug: "reconkit", line: "Recon para bug bounty num comando: subdomínios, portas, headers", stack: "Python · CLI" },
      { slug: "badgesplus", line: "Plugin do Vencord: badges no chat e busca de membros por badge", stack: "TypeScript · React" },
      { slug: "gastos-crud-spring-http-docker", line: "CRUD HTTP em Java 21 puro, sem framework, com testes e Docker", stack: "Java · Docker · Swagger" },
      { slug: "cron-help", line: "Traduz expressões cron para português — publicado no npm", stack: "Node · CLI · npm" },
      { slug: "gofetch", line: "Cliente HTTP com retry, backoff e rate limit, só stdlib", stack: "Go · biblioteca" },
      { slug: "prism", line: "Extrai a paleta de uma imagem e exporta como tokens CSS/Tailwind", stack: "Python · CLI" },
      { slug: "pomodoro-foco", line: "Timer pomodoro que guarda as sessões no navegador", stack: "React · TypeScript" },
    ],
  },
];

const Projects = () => (
  <section id="projects" className="band band-alt idx-band">
    <div className="page">
      <div className="band-head reveal">
        <h2>Trabalhos</h2>
        <p>Quinze projetos principais — de produto vendido a ferramenta de bug bounty. Projetos reais, com telas e código para explorar.</p>
      </div>

      <div className="idx-project-groups">
        {GROUPS.map((group, groupIndex) => {
          const projects = group.rows.flatMap((row) => {
            const run = SHEET_RUNS.find((item) => item.slug === row.slug);
            return run ? [{ ...run, ...row }] : [];
          });

          return (
            <section className={`idx-project-group ${groupIndex === 0 ? "is-client-work" : "is-open-source"}`} key={group.label} aria-labelledby={`projects-group-${groupIndex}`}>
              <header className="idx-project-group-head">
                <h3 id={`projects-group-${groupIndex}`}>{group.label}</h3>
                <span>{String(projects.length).padStart(2, "0")} projetos</span>
              </header>
              <div className="idx-project-grid">
                {projects.map((project) => (
                  <Link className="idx-project-card" key={project.slug} to={`/projetos/${project.slug}`}>
                    <span className="idx-project-image">
                      <ProjectImage
                        src={project.frames[0]}
                        fallbacks={project.frames.slice(1)}
                        alt={`Captura de tela do projeto ${project.title}`}
                        loading="lazy"
                      />
                      <span className="idx-project-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
                    </span>
                    <span className="idx-project-content">
                      <span className="idx-project-title-row">
                        <span className="idx-project-title">{project.title}</span>
                        <span className="idx-project-year">{project.year}</span>
                      </span>
                      <span className="idx-project-description">{project.line}</span>
                      <span className="idx-project-stack">{project.stack}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
