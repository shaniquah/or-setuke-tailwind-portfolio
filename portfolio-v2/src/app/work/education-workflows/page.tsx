import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Education workflows | Otshepeng Setuke", description: "An engineering case study in education document workflows.", alternates: { canonical: "/work/education-workflows" } };
export default function EducationWorkflows() {
  return <main className="shell section case-study-page">
    <Link className="case-study-link" href="/#work">Back to selected work</Link>
    <p className="eyebrow">Case study 01 / Public-sector systems</p>
    <h1>Engineering reliable education workflows.</h1>
    <p className="lead">Document generation, calculation logic, access controls and authorized digital signing.</p>
    <section className="dark" style={{padding: "24px"}} aria-label="Reported workflow reach"><p className="eyebrow">Document-generation workflows</p><h2>159 schools supported</h2><p>Reported reach across document-generation workflows and summary reporting; not a claim of sole ownership.</p></section>
    <section><h2>The engineering challenge</h2><p>Translate education business rules into dependable application workflows, with appropriate authorization and consistent document output.</p></section>
    <section><h2>Conceptual workflow</h2><ol className="case-study-flow"><li><strong>01 / Submission</strong>Application data and role-scoped access.</li><li><strong>02 / Calculation</strong>School-fee exemption business rules.</li><li><strong>03 / Authorization</strong>Permission and signing controls.</li><li><strong>04 / Documents</strong>Document generation and summary reporting.</li></ol><p className="note">Conceptual illustration of reported work, not production architecture.</p></section>
    <section><h2>My contribution</h2><p>Contributed to school-fee exemption calculations, authorized digital signing, migration validation, permission checks and document-rendering validation.</p></section>
    <section><h2>Quality and reliability</h2><p>Validation covered permissions, data integrity and document rendering. The work formed part of a wider team’s delivery; no individual ownership or unsupported performance improvement is implied.</p></section>
    <Link className="case-study-link" href="/#contact">Discuss a related engineering challenge</Link>
  </main>;
}
