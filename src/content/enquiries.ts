import type { Lang, PageKey } from '../i18n/routes';

/**
 * Ready-to-send WhatsApp enquiry messages, one per bookable service, in both languages.
 * The customer only taps Send: no brackets, blanks or questions to fill in.
 *
 * Location: "Riyadh" on citywide pages. A district is inserted only when the page or card
 * the customer tapped explicitly publishes that district for the service (pass it as `district`).
 * Never infer a district from the visitor.
 *
 * Private feedback messages are separate (src/content/feedback.ts) and are not changed here.
 */
export type EnquiryKey =
  | 'general'
  | 'detection'
  | 'hidden'
  | 'underground'
  | 'repair'
  | 'pipeRepair'
  | 'plumbing'
  | 'kitchenBathroom'
  | 'taps'
  | 'pipeFitting'
  | 'blocked'
  | 'areas';

/** A published district name in both languages. */
export interface District {
  en: string;
  ar: string;
}

/** Where the service is offered, ready to follow "in" / "في". */
const place = (lang: Lang, district?: District): string =>
  lang === 'ar' ? (district ? `حي ${district.ar} بالرياض` : 'الرياض') : district ? `${district.en}, Riyadh` : 'Riyadh';

const messages: Record<EnquiryKey, Record<Lang, (p: string) => string>> = {
  general: {
    en: (p) => `Hello LeakFix, I’d like to enquire about your plumbing and water leak services in ${p}.`,
    ar: (p) => `السلام عليكم، أود الاستفسار عن خدمات السباكة وكشف تسربات المياه وإصلاحها في ${p}.`,
  },
  detection: {
    en: (p) => `Hello LeakFix, I’d like to book an inspection to find the source of a suspected water leak in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز فحص لتحديد مصدر تسرب مياه محتمل في ${p}.`,
  },
  hidden: {
    en: (p) => `Hello LeakFix, I’d like to arrange an inspection for a possible leak behind a wall or beneath the floor in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز فحص للكشف عن تسرب محتمل خلف الجدران أو تحت الأرضيات في ${p}.`,
  },
  underground: {
    en: (p) => `Hello LeakFix, I’d like to arrange a leak inspection for an underground water pipe in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز فحص للكشف عن تسرب في خط مياه مدفون في ${p}.`,
  },
  repair: {
    en: (p) => `Hello LeakFix, I’d like to arrange a visit to repair a water leak in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز زيارة لإصلاح تسرب مياه في ${p}.`,
  },
  pipeRepair: {
    en: (p) => `Hello LeakFix, I’d like to book your service for leaking pipes and connections in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز خدمة إصلاح تسربات المواسير والوصلات في ${p}.`,
  },
  plumbing: {
    en: (p) => `Hello LeakFix, I’d like to book a plumbing visit in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز زيارة سباك في ${p}.`,
  },
  kitchenBathroom: {
    en: (p) => `Hello LeakFix, I’d like to book your kitchen and bathroom plumbing service in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز خدمة سباكة المطابخ والحمامات في ${p}.`,
  },
  taps: {
    en: (p) => `Hello LeakFix, I’d like to arrange a plumbing visit for a tap or bathroom fixture in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز زيارة صيانة للخلاطات والأدوات الصحية في ${p}.`,
  },
  pipeFitting: {
    en: (p) => `Hello LeakFix, I’d like to arrange a visit for pipe and fitting replacement in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز زيارة لاستبدال المواسير والوصلات في ${p}.`,
  },
  blocked: {
    en: (p) => `Hello LeakFix, I’d like to book a plumber to clear a blocked fixture in ${p}.`,
    ar: (p) => `السلام عليكم، أرغب في حجز زيارة سباك لتسليك انسداد في أحد الأحواض أو المراحيض في ${p}.`,
  },
  // Citywide question about coverage: always Riyadh.
  areas: {
    en: () => 'Hello LeakFix, I’d like to check which Riyadh districts you cover and when a visit is available.',
    ar: () => 'السلام عليكم، أود الاستفسار عن الأحياء التي تخدمونها في الرياض وأقرب موعد متاح للزيارة.',
  },
};

export function enquiryMessage(key: EnquiryKey, lang: Lang, district?: District): string {
  return messages[key][lang](place(lang, district));
}

/** Which enquiry a page's general WhatsApp actions (hero, CTA, contact bar, menu, footer) open. */
export function pageEnquiry(page: PageKey | null): EnquiryKey {
  switch (page) {
    case 'detection':
    case 'hidden':
    case 'underground':
    case 'repair':
    case 'pipeRepair':
    case 'plumbing':
    case 'areas':
      return page;
    default:
      return 'general'; // homepage, contact and every informational page
  }
}
