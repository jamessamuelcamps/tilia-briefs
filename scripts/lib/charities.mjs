// Picks charities worth researching from the Charity Commission's public register (England and Wales).
const GENERIC_MAILBOX = /^(info|hello|enquir(y|ies)|contact(us)?|office|admin|mail|general|web|website|digital|comms|communications|marketing|team|support|charity)@/i;

/** One line of the extract is one JSON record, after a leading "[" or ",". */
export function parseLine(line) {
  const start = line.indexOf('{');
  const end = line.lastIndexOf('}');
  return start === -1 || end === -1 ? null : JSON.parse(line.slice(start, end + 1));
}

/** The website as an https origin and path, or null if the entry isn't usable. */
export function website(value) {
  const raw = (value ?? '').trim();
  if (!raw || /\s|@/.test(raw)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.hostname.includes('.') ? url.href : null;
  } catch {
    return null;
  }
}

/**
 * Live, main (not linked) charities that are companies or CIOs, in the income range, with a website.
 * Unincorporated trusts and associations are left out: UK cold email rules treat them like individuals.
 */
export function isProspect(c, { minIncome, maxIncome }) {
  return (
    c.charity_registration_status === 'Registered' &&
    !c.linked_charity_number &&
    !c.charity_insolvent &&
    !c.charity_in_administration &&
    Boolean(c.charity_company_registration_number || c.charity_is_cio) &&
    c.latest_income >= minIncome &&
    c.latest_income <= maxIncome &&
    website(c.charity_contact_web) !== null
  );
}

/** What the routine needs. A mailbox that looks like a person's is left out. */
export function toProspect(c) {
  const email = (c.charity_contact_email ?? '').trim();
  return {
    name: c.charity_name,
    number: c.registered_charity_number,
    income: c.latest_income,
    accountsTo: c.latest_acc_fin_period_end_date?.slice(0, 10) ?? null,
    website: website(c.charity_contact_web),
    email: GENERIC_MAILBOX.test(email) ? email : null,
    does: (c.charity_activities ?? '').replace(/\s+/g, ' ').slice(0, 240),
  };
}

/** A random sample without repeats (Fisher-Yates, stopping at n). */
export function sample(items, n, random = Math.random) {
  const pool = [...items];
  const count = Math.min(n, pool.length);
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
