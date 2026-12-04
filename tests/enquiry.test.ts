import assert from 'node:assert/strict';
import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { COMPANY, PACKAGES, PRICING_DISCLAIMER } from '../src/data/lushData.ts';

const whatsappSource = fs.readFileSync(path.resolve('src/utils/whatsapp.ts'), 'utf8');
const stripped = stripTypeScriptTypes(whatsappSource)
  .replace(/import\s+\{\s*COMPANY\s*\}\s+from\s+['"][^'"]+['"];?/, '')
  .replace(/export\s+function\s+buildWhatsAppEnquiryUrl/, 'function buildWhatsAppEnquiryUrl');

const buildWhatsAppEnquiryUrl = new Function(
  'COMPANY',
  `${stripped}\nreturn buildWhatsAppEnquiryUrl;`
)(COMPANY) as (payload: {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}) => string;

test('buildWhatsAppEnquiryUrl encodes enquiry fields to verified WhatsApp number', () => {
  const url = buildWhatsAppEnquiryUrl({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '+91 98765 43210',
    service: 'E-commerce Development',
    budget: '₹21,999 — E-commerce Website',
    description: 'Need UPI & shipping setup for online store.',
  });

  assert.ok(url.startsWith('https://wa.me/917999999477?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Name: Aarav Sharma/);
  assert.match(decoded, /Email: aarav@example\.com/);
  assert.match(decoded, /Phone: \+91 98765 43210/);
  assert.match(decoded, /Required Service: E-commerce Development/);
  assert.match(decoded, /Estimated Budget: ₹21,999 — E-commerce Website/);
  assert.match(decoded, /Need UPI & shipping setup for online store\./);
});

test('verified company pricing and contact details remain intact', () => {
  assert.equal(COMPANY.name, 'Lush Software Development');
  assert.equal(COMPANY.phones.length, 1);
  assert.equal(COMPANY.phones[0].display, '+91 79999 99477');
  assert.equal(PACKAGES.length, 6);
  assert.deepEqual(
    PACKAGES.map((p) => p.price),
    ['₹9,999', '₹21,999', "Let's Talk", '₹69,999', '₹5,999', '₹1,49,999']
  );
  assert.equal(
    PRICING_DISCLAIMER,
    'Prices are starting estimates. Final pricing depends on project scope and requirements.'
  );
});
