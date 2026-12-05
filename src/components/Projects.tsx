import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SHEET_RUNS } from "@/lib/sheet";
import ProjectImage from "@/components/ProjectImage";

type Row = { slug: string; line: string; stack: string };

/** Produtos com cliente ou venda real primeiro; depois o open source. */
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

type ListedRun = (typeof SHEET_RUNS)[number] & Row & { group: string };

const runs: ListedRun[] = GROUPS.flatMap((group) =>
  group.rows.flatMap((row) => {
    const run = SHEET_RUNS.find((item) => item.slug === row.slug);
    return run ? [{ ...run, ...row, group: group.label }] : [];
  })
);

/**
 * Trabalhos — indice de todos os projetos.
 * Lista a esquerda, capa flutuante a direita que troca com crossfade.
 * A capa so aparece enquanto a banda esta em cena; fora dela, sai de cena.
 */
const Projects = () => {
  const [active, setActive] = useState(0);
  const [live, setLive] = useState(false);
  const [reveal, setReveal] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLElement | null>(null);
  const activeRef = useRef(0);

  // Entrada das linhas: uma flag React no proprio node — a observer global
  // adicionaria classes fora do React e a re-render seguinte as pisava.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReveal(true);
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReveal(true);
          io.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  // Mantém apenas a prévia ativa em cache; evita baixar todas as capas de uma vez.
  useEffect(() => {
    const source = runs[active]?.cover ?? runs[active]?.frames[0];
    if (!source) return;
    const image = new Image();
    image.decoding = "async";
    image.src = source;
  }, [active]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const section = sectionRef.current;
      const frame = stickyRef.current;
      if (!section || !frame) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // Capa viva apenas enquanto a banda respira na tela.
      const inView = rect.top < vh * 0.82 && rect.bottom > vh * 0.22;
      setLive((current) => (current === inView ? current : inView));

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced) {
        const delta = (rect.top + rect.height / 2 - vh / 2) / vh;
        frame.style.setProperty("--py", `${Math.max(-30, Math.min(30, -delta * 42)).toFixed(1)}px`);
      }

      if (rect.bottom < 0 || rect.top > vh) return;

      const rows = section.querySelectorAll<HTMLElement>(".idx-row");
      const anchor = vh * 0.45;
      let nearest = activeRef.current;
      let best = Infinity;
      rows.forEach((row, index) => {
        const r = row.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const dist = Math.abs(r.top + r.height / 2 - anchor);
        if (dist < best) {
          best = dist;
          nearest = index;
        }
      });
      if (best < Infinity && nearest !== activeRef.current) setActive(nearest);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const spot = (event: React.PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    section.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    section.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="projects"
      className="band band-alt idx-band"
      ref={sectionRef}
      onPointerMove={spot}
    >
      <div className="page">
        <p className="band-kicker"><span className="num">03</span>Trabalhos</p>
        <div className="band-head reveal">
          <h2>Trabalhos</h2>
          <p>
            Quinze projetos principais — de produto vendido a ferramenta de bug
            bounty. Nenhum rascunho: todos rodaram de verdade.
          </p>
        </div>

        <div className="idx-split">
          <div className="idx-list" role="list">
          {runs.map((run, i) => (
            <Fragment key={run.slug}>
            {(i === 0 || runs[i - 1].group !== run.group) && (
              <p className="idx-group" role="presentation">
                <span>{run.group}</span>
                <span className="num">
                  {runs.filter((item) => item.group === run.group).length}
                </span>
              </p>
            )}
            <Link
              to={`/projetos/${run.slug}`}
              className={`idx-row ${active === i ? "is-active" : ""} ${reveal ? "is-in" : ""}`}
              role="listitem"
              style={{ "--reveal-delay": `${i * 55}ms` } as CSSProperties}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="idx-num num">{String(i + 1).padStart(2, "0")}</span>
              <span className="idx-main">
                <span className="idx-title">{run.title}</span>
                <span className="idx-line">{run.line}</span>
              </span>
              <span className="idx-meta">{run.stack}</span>
              <span className="idx-year num">{run.year}</span>
              <span className="idx-go" aria-hidden="true">
                &#8599;
              </span>
            </Link>
            </Fragment>
          ))}
          </div>

          <aside
            ref={stickyRef}
            className={`idx-sticky ${live ? "is-live" : ""}`}
            aria-hidden="true"
          >
            <div className="idx-sticky-frame">
              {runs.map((run, i) => (
                <figure
                  key={run.slug}
                  className={`idx-preview-card ${active === i ? "is-active" : ""}`}
                  aria-hidden="true"
                >
                  <ProjectImage
                    src={run.cover ?? run.frames[0]}
                    fallbacks={run.cover ? run.frames : run.frames.slice(1)}
                    alt=""
                    loading={active === i ? "eager" : "lazy"}
                    draggable={false}
                  />
                  <figcaption>
                    <span>{run.title}</span>
                    <span>{run.stack}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Projects;
