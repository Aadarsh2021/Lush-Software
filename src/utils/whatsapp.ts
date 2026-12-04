import { COMPANY } from '../data/lushData';

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

export function buildWhatsAppEnquiryUrl(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${COMPANY.name},`,
    '',
    'I would like to enquire about a project:',
    `• Name: ${payload.fullName.trim()}`,
    `• Email: ${payload.email.trim()}`,
    `• Phone: ${payload.phone.trim()}`,
    `• Required Service: ${payload.service.trim()}`,
    `• Estimated Budget: ${payload.budget.trim()}`,
    `• Project Description: ${payload.description.trim()}`,
  ];

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `${COMPANY.whatsappBaseUrl}?text=${encodedText}`;
}
