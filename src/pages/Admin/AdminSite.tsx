import { useEffect } from "react";
import { Save, Loader2, Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAdminSite, useUpdateSite } from "@/hooks/use-admin-api";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { services as defaultServices } from "@/lib/services";

const siteSchema = z.object({
  hero_description: z.string().max(500, "Máximo 500 caracteres").optional().default(""),
  stats_years: z.string().optional().default("4"),
  stats_projects: z.string().optional().default("10"),
  hero_phrases: z.string().optional().default(""),
  github_url: z.string().max(300).optional().default(""),
  linkedin_url: z.string().max(300).optional().default(""),
  public_email: z.string().max(160).optional().default(""),
  site_url: z.string().max(300).optional().default(""),
  location: z.string().max(120).optional().default(""),
  availability: z.string().max(120).optional().default(""),
  resume_path: z.string().max(200).optional().default(""),
  hero_eyebrow: z.string().max(120).optional().default(""),
  hero_cta_projects: z.string().max(60).optional().default(""),
  hero_cta_resume: z.string().max(60).optional().default(""),
  proof_project_count: z.string().max(10).optional().default(""),
  proof_sold_count: z.string().max(10).optional().default(""),
  proof_project_label: z.string().max(40).optional().default(""),
  proof_project_value: z.string().max(40).optional().default(""),
  proof_stack: z.string().max(160).optional().default(""),
  proof_education: z.string().max(120).optional().default(""),
  manifesto_title: z.string().max(160).optional().default(""),
  manifesto_description: z.string().max(500).optional().default(""),
  services_intro: z.string().max(300).optional().default(""),
  services_footer: z.string().max(300).optional().default(""),
  proof_feature: z.string().max(160).optional().default(""),
  proof_sold_label: z.string().max(40).optional().default(""),
  about_facts: z.string().optional().default(""),
  about_offers: z.string().optional().default(""),
  services: z.array(z.object({
    id: z.string(),
    title: z.string().min(1, "Dê um nome ao serviço").max(100),
    price: z.string().max(40),
    unit: z.string().max(30),
    delivery: z.string().max(40),
    summary: z.string().max(600),
    includes: z.string(),
    tag: z.string().max(60),
  })).min(1, "Mantenha pelo menos um serviço").max(12),
});

type SiteFormData = z.output<typeof siteSchema>;
type SiteFormInput = z.input<typeof siteSchema>;

const AdminSite = () => {
  const { data, isLoading } = useAdminSite();
  const updateMutation = useUpdateSite();

  const form = useForm<SiteFormInput, unknown, SiteFormData>({
    resolver: zodResolver(siteSchema),
    defaultValues: {
      hero_description: "",
      stats_years: "4",
      stats_projects: "10",
      hero_phrases: "",
      github_url: "",
      linkedin_url: "",
      public_email: "",
      site_url: "",
      location: "",
      availability: "",
      resume_path: "/curriculo",
      hero_eyebrow: "",
      hero_cta_projects: "",
      hero_cta_resume: "",
      proof_project_count: "",
      proof_sold_count: "",
      proof_project_label: "",
      proof_project_value: "",
      proof_stack: "",
      proof_education: "",
      manifesto_title: "",
      manifesto_description: "",
      services_intro: "",
      services_footer: "",
      proof_feature: "",
      proof_sold_label: "",
      about_facts: "",
      about_offers: "",
      services: [],
    },
  });

  useEffect(() => {
    if (data) {
      const phrases = Array.isArray(data.hero_phrases) ? data.hero_phrases : [];
      form.reset({
        hero_description: data.hero_description || "",
        stats_years: String(data.stats_years || "4"),
        stats_projects: String(data.stats_projects || "10"),
        hero_phrases: phrases.join("\n"),
        github_url: data.github_url || "",
        linkedin_url: data.linkedin_url || "",
        public_email: data.public_email || "",
        site_url: data.site_url || "",
        location: data.location || "",
        availability: data.availability || "",
        resume_path: data.resume_path || "/curriculo",
        hero_eyebrow: data.hero_eyebrow || "",
        hero_cta_projects: data.hero_cta_projects || "",
        hero_cta_resume: data.hero_cta_resume || "",
        proof_project_count: data.proof_project_count || "",
        proof_sold_count: data.proof_sold_count || "",
        proof_project_label: data.proof_project_label || "",
        proof_project_value: data.proof_project_value || "",
        proof_stack: data.proof_stack || "",
        proof_education: data.proof_education || "",
        manifesto_title: data.manifesto_title || "",
        manifesto_description: data.manifesto_description || "",
        services_intro: data.services_intro || "",
        services_footer: data.services_footer || "",
        proof_feature: data.proof_feature || "",
        proof_sold_label: data.proof_sold_label || "",
        about_facts: Array.isArray(data.about_facts) ? data.about_facts.join("\n") : "",
        about_offers: Array.isArray(data.about_offers) ? data.about_offers.join("\n") : "",
        services: (Array.isArray(data.services) && data.services.length ? data.services : defaultServices).map((service) => ({
          ...service,
          includes: Array.isArray(service.includes) ? service.includes.join("\n") : "",
          tag: service.tag || "",
        })),
      });
    }
  }, [data, form]);

  const handleSubmit = async (formData: SiteFormData) => {
    updateMutation.mutate({
      hero_description: formData.hero_description,
      stats_years: formData.stats_years,
      stats_projects: formData.stats_projects,
      hero_phrases: formData.hero_phrases.split("\n").filter(Boolean),
      github_url: formData.github_url,
      linkedin_url: formData.linkedin_url,
      public_email: formData.public_email,
      site_url: formData.site_url,
      location: formData.location,
      availability: formData.availability,
      resume_path: formData.resume_path,
      hero_eyebrow: formData.hero_eyebrow,
      hero_cta_projects: formData.hero_cta_projects,
      hero_cta_resume: formData.hero_cta_resume,
      proof_project_count: formData.proof_project_count,
      proof_sold_count: formData.proof_sold_count,
      proof_project_label: formData.proof_project_label,
      proof_project_value: formData.proof_project_value,
      proof_stack: formData.proof_stack,
      proof_education: formData.proof_education,
      manifesto_title: formData.manifesto_title,
      manifesto_description: formData.manifesto_description,
      services_intro: formData.services_intro,
      services_footer: formData.services_footer,
      proof_feature: formData.proof_feature,
      proof_sold_label: formData.proof_sold_label,
      about_facts: formData.about_facts.split("\n").map((value) => value.trim()).filter(Boolean).slice(0, 6),
      about_offers: formData.about_offers.split("\n").map((value) => value.trim()).filter(Boolean).slice(0, 12),
      services: formData.services.map((service) => ({
        ...service,
        includes: service.includes.split("\n").map((value) => value.trim()).filter(Boolean).slice(0, 12),
      })),
    });
  };

  const serviceFields = useFieldArray({ control: form.control, name: "services" });

  if (isLoading) {
    return (
      <div className="animate-fade-in">
        <div className="admin-header"><h1>Hero / Site</h1></div>
        <div className="space-y-4"><Skeleton className="h-24 w-full" /><Skeleton className="h-32 w-full" /><Skeleton className="h-12 w-full" /></div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="admin-header"><h1>Hero / Site</h1></div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="admin-form">
          <FormField control={form.control} name="hero_description" render={({ field }) => (
            <FormItem><FormLabel>Descrição do Hero</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="hero_eyebrow" render={({ field }) => (
            <FormItem><FormLabel>Chamada curta do Hero</FormLabel><FormControl><Input placeholder="Aberto a oportunidades e projetos" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <div className="admin-form-grid">
            <FormField control={form.control} name="hero_cta_projects" render={({ field }) => (
              <FormItem><FormLabel>Botão de projetos</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="hero_cta_resume" render={({ field }) => (
              <FormItem><FormLabel>Botão de currículo</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          </div>
          <FormField control={form.control} name="proof_feature" render={({ field }) => (
            <FormItem><FormLabel>Projeto em destaque e prova</FormLabel><FormControl><Input placeholder="Kamikaze Bot — vendido, 63 testes" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="proof_sold_label" render={({ field }) => (
            <FormItem><FormLabel>Texto após o número de vendidos</FormLabel><FormControl><Input placeholder="vendido" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="about_facts" render={({ field }) => (
            <FormItem><FormLabel>Fatos da seção Sobre (3 linhas)</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="about_offers" render={({ field }) => (
            <FormItem><FormLabel>Serviços apresentados em Sobre (um por linha)</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="hero_phrases" render={({ field }) => (
            <FormItem><FormLabel>Frases do efeito typing (uma por linha)</FormLabel><FormControl><Textarea rows={5} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="stats_years" render={({ field }) => (
            <FormItem><FormLabel>Anos de experiência</FormLabel><FormControl><Input type="number" min={0} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="stats_projects" render={({ field }) => (
            <FormItem><FormLabel>Projetos entregues</FormLabel><FormControl><Input type="number" min={0} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <div className="admin-form-section-title">Provas e apresentação</div>
          <p className="admin-form-hint">Edite os dados exibidos na faixa do Hero e a frase de abertura de serviços.</p>
          <div className="admin-form-grid">
            {(["proof_project_count", "proof_sold_count", "proof_project_label", "proof_project_value", "proof_stack", "proof_education"] as const).map((name) => (
              <FormField key={name} control={form.control} name={name} render={({ field }) => (
                <FormItem><FormLabel>{{ proof_project_count: "Número de projetos", proof_sold_count: "Projetos vendidos", proof_project_label: "Rótulo dos projetos", proof_project_value: "Texto após o número", proof_stack: "Resumo da stack", proof_education: "Formação" }[name]}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            ))}
          </div>
          <div className="admin-form-section-title">Manifesto e serviços</div>
          <FormField control={form.control} name="manifesto_title" render={({ field }) => (
            <FormItem><FormLabel>Título do manifesto</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="manifesto_description" render={({ field }) => (
            <FormItem><FormLabel>Texto do manifesto</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="services_intro" render={({ field }) => (
            <FormItem><FormLabel>Introdução dos serviços</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={form.control} name="services_footer" render={({ field }) => (
            <FormItem><FormLabel>Texto final dos serviços</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <div className="admin-form-section-title">Pacotes e preços</div>
          <p className="admin-form-hint">Esses dados aparecem tanto na página inicial quanto na página completa de serviços. Um item por linha em “O que inclui”.</p>
          {serviceFields.fields.map((service, index) => (
            <section className="admin-form-section" key={service.id}>
              <div className="admin-form-section-title">Serviço {String(index + 1).padStart(2, "0")}</div>
              <div className="admin-form-grid">
                <FormField control={form.control} name={`services.${index}.title`} render={({ field }) => (
                  <FormItem><FormLabel>Nome</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name={`services.${index}.price`} render={({ field }) => (
                  <FormItem><FormLabel>Preço</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name={`services.${index}.unit`} render={({ field }) => (
                  <FormItem><FormLabel>Unidade</FormLabel><FormControl><Input placeholder="projeto" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name={`services.${index}.delivery`} render={({ field }) => (
                  <FormItem><FormLabel>Prazo</FormLabel><FormControl><Input placeholder="3 dias" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
              </div>
              <FormField control={form.control} name={`services.${index}.summary`} render={({ field }) => (
                <FormItem><FormLabel>Descrição</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name={`services.${index}.includes`} render={({ field }) => (
                <FormItem><FormLabel>O que inclui</FormLabel><FormControl><Textarea rows={3} {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <div className="admin-form-grid">
                <FormField control={form.control} name={`services.${index}.tag`} render={({ field }) => (
                  <FormItem><FormLabel>Selo (opcional)</FormLabel><FormControl><Input placeholder="comece por aqui" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <Button type="button" variant="outline" onClick={() => serviceFields.remove(index)} disabled={serviceFields.fields.length <= 1}>
                  <Trash2 size={15} /> Remover serviço
                </Button>
              </div>
            </section>
          ))}
          <Button type="button" variant="outline" onClick={() => serviceFields.append({ id: `servico-${Date.now()}`, title: "Novo serviço", price: "", unit: "projeto", delivery: "", summary: "", includes: "", tag: "" })} disabled={serviceFields.fields.length >= 12}>
            <Plus size={15} /> Adicionar serviço
          </Button>

          <div className="admin-form-section-title">Links e presenca</div>
          <p className="admin-form-hint">
            Esses links alimentam o Hero, Contato, Curriculo e Footer.
          </p>
          <div className="admin-form-grid">
            <FormField control={form.control} name="github_url" render={({ field }) => (
              <FormItem><FormLabel>GitHub</FormLabel><FormControl><Input placeholder="https://github.com/..." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="linkedin_url" render={({ field }) => (
              <FormItem><FormLabel>LinkedIn</FormLabel><FormControl><Input placeholder="https://linkedin.com/in/..." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="public_email" render={({ field }) => (
              <FormItem><FormLabel>E-mail público</FormLabel><FormControl><Input type="email" placeholder="voce@email.com" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="site_url" render={({ field }) => (
              <FormItem><FormLabel>URL do site</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="location" render={({ field }) => (
              <FormItem><FormLabel>Localizacao</FormLabel><FormControl><Input placeholder="Cidade, Estado" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="availability" render={({ field }) => (
              <FormItem><FormLabel>Disponibilidade</FormLabel><FormControl><Input placeholder="Disponibilidade imediata" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="resume_path" render={({ field }) => (
              <FormItem><FormLabel>Caminho do curriculo</FormLabel><FormControl><Input placeholder="/curriculo" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          </div>

          <Button type="submit" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Salvar
          </Button>
        </form>
      </Form>
    </div>
  );
};
export default AdminSite;


