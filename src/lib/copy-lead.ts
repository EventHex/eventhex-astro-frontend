import type { SubmissionMetadata } from "./submission-metadata";

type FormLead = {
  form: "contact" | "partnership";
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  message: string;
  heard?: string;
  hp: string;
};

/**
 * Browser: gives the Client Desk a copy of a form while the form is being submitted. Fire and forget; the visitor never
 * waits for it or sees it fail. Pressing Send again after an error keeps the same id, so it stays one lead.
 */
export function copyLead(form: HTMLFormElement, lead: FormLead, metadata: SubmissionMetadata): void {
  form.dataset.leadId ||= metadata.submissionId;
  fetch("/api/lead", {
    method: "POST",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...lead, id: form.dataset.leadId, metadata }),
  }).catch(() => {});
}
