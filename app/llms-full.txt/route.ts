import {
  BUSINESS_INFO,
  EXECUTION_STAGES,
  FAQS,
  KEY_CAPABILITIES,
  PROJECT_GALLERY,
  SERVICE_DISCIPLINES,
  SITE_URL,
} from "../../src/data/businessData";

// Pre-rendered at build time so the full content is served as one static text file.
export const dynamic = "force-static";

function buildFullText(): string {
  const lines: string[] = [];

  lines.push(`# ${BUSINESS_INFO.name}`);
  lines.push("");
  lines.push(`> ${BUSINESS_INFO.tagline}`);
  lines.push("");
  lines.push(BUSINESS_INFO.aboutOverview);
  lines.push("");
  lines.push(`Website: ${SITE_URL}/`);
  lines.push(`Email: ${BUSINESS_INFO.email}`);
  lines.push(
    `Phone / WhatsApp: ${BUSINESS_INFO.phones.map((phone) => phone.display).join(", ")}`,
  );
  lines.push(`Address: ${BUSINESS_INFO.address}`);
  lines.push(`Service area: ${BUSINESS_INFO.serviceRegions.join(", ")}`);
  lines.push(`Instagram: ${BUSINESS_INFO.instagramUrl}`);
  lines.push("");

  lines.push("## At a Glance");
  lines.push("");
  for (const item of KEY_CAPABILITIES) {
    lines.push(`- ${item.label}: ${item.value} — ${item.detail}`);
  }
  lines.push("");

  lines.push("## Services");
  lines.push("");
  for (const discipline of SERVICE_DISCIPLINES) {
    lines.push(`### ${discipline.title}`);
    lines.push("");
    lines.push(discipline.summary);
    lines.push("");
    lines.push(`Deliverables: ${discipline.deliverables.join(", ")}.`);
    lines.push("");
    lines.push(`Residential focus: ${discipline.residentialFocus}`);
    lines.push("");
    lines.push(`Commercial focus: ${discipline.commercialFocus}`);
    lines.push("");
  }

  lines.push("## Execution Process");
  lines.push("");
  for (const stage of EXECUTION_STAGES) {
    lines.push(`### ${stage.step}: ${stage.title}`);
    lines.push("");
    lines.push(stage.description);
    lines.push("");
    lines.push(`Trades coordinated: ${stage.tradesCoordinated}`);
    lines.push("");
    lines.push(`Client benefit: ${stage.clientBenefit}`);
    lines.push("");
  }

  lines.push("## Project Portfolio");
  lines.push("");
  lines.push(
    `${PROJECT_GALLERY.length} documented projects across ${[...new Set(PROJECT_GALLERY.map((p) => p.category))].join(", ")}.`,
  );
  lines.push("");
  for (const project of PROJECT_GALLERY) {
    lines.push(
      `- ${project.index}. ${project.title} (${project.category}) — Scope: ${project.scopeSummary}. ${project.highlights} Image: ${SITE_URL}${project.imagePath}`,
    );
  }
  lines.push("");

  lines.push("## Frequently Asked Questions");
  lines.push("");
  for (const faq of FAQS) {
    lines.push(`### ${faq.question}`);
    lines.push("");
    lines.push(faq.answer);
    lines.push("");
  }

  return lines.join("\n");
}

export function GET() {
  return new Response(buildFullText(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
