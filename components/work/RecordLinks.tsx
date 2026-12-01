/**
 * RecordLinks: the link the graph-retrieval research turns on, drawn in ink.
 * A prescription (FHIR's MedicationRequest) points to the patient through its
 * `subject` field, and to its drug through `medicationReference`, a separate
 * Medication record: the one an agent has to follow the link to reach, so it
 * is the one filled in ink.
 *
 * Record types and field names are FHIR's own, as the project's brief draws
 * them in its card_teaser.png (content/sources/GraphRetrieval_PORTFOLIO_BRIEF.md).
 * Nothing else is drawn: no record contents, no results.
 *
 * Two arrangements of the same three records and two links. `stacked`, the
 * brief's own, is the figure on the project's page: the prescription beside
 * the patient, the drug under the prescription, legible down to a phone.
 * `row` is the card's art: the prescription and its drug in one row, read left
 * to right, the patient under the prescription, so on a narrow card, where a
 * long name's caption leaves only a strip of art, the link to the drug stays
 * in sight and the patient alone gives way (site.css "Research teaser").
 *
 * Lines and text take the theme's ink; the boxes are filled with the canvas
 * under them, so the dots stop at their edges. On a card it is aria-hidden
 * (the caption names the project); on the page `label` reads it out.
 *
 * On a card the drawing sits inside the card's link, and the link's text is
 * what a text-only reader, a crawler or a copied link takes as its name, so
 * there the names are kept out of it too: each is a <text> in the drawing's
 * <defs>, never drawn in place, shown through a <use> where it sits. The
 * <defs> is display: none as well, since Chrome still counts a plain <defs>'s
 * text in the link's innerText; a <use> draws from it all the same. The
 * page's figure draws its names in place, as text.
 */

import { useId } from 'react';

type Anchor = 'start' | 'middle' | 'end';
interface Arrangement {
  viewBox: string;
  /** Each record's box: x, y, width (all 32 high), with its type's name centred in it. */
  patient: [number, number, number];
  request: [number, number, number];
  medication: [number, number, number];
  /** Each link: its line, its arrowhead, and where its field's name sits. */
  subject: { line: string; head: string; at: [number, number, Anchor] };
  reference: { line: string; head: string; at: [number, number, Anchor] };
}

const ARRANGEMENTS: Record<'stacked' | 'row', Arrangement> = {
  stacked: {
    viewBox: '0 8 300 144',
    patient: [4, 18, 80],
    request: [146, 18, 150],
    medication: [170, 112, 102],
    subject: { line: 'M146 34H93', head: 'M86 34l7-3.5v7z', at: [115, 25, 'middle'] },
    reference: { line: 'M221 50v53', head: 'M221 110l-3.5-7h7z', at: [213, 81, 'end'] },
  },
  row: {
    viewBox: '-4 8 392 128',
    patient: [35, 98, 80],
    request: [0, 18, 150],
    medication: [282, 18, 102],
    subject: { line: 'M75 50v39', head: 'M75 96l-3.5-7h7z', at: [83, 73, 'start'] },
    reference: { line: 'M150 34H273', head: 'M280 34l-7-3.5v7z', at: [215, 25, 'middle'] },
  },
};

const H = 32;

/** Every name in the drawing: the two fields, then the three record types. */
const NAMES = ['medicationReference', 'subject', 'MedicationRequest', 'Medication', 'Patient'];

/**
 * A name in the drawing: drawn in place, or on a card (`kept`: the prefix of
 * the ids its names are kept under in <defs>, see above) shown from there.
 */
function Name({
  kept,
  className,
  x,
  y,
  anchor,
  name,
}: {
  kept: string | null;
  className: string;
  x: number;
  y: number;
  anchor: Anchor;
  name: string;
}) {
  if (kept) return <use className={className} href={`#${kept}-${name}`} x={x} y={y} />;
  return (
    <text className={className} x={x} y={y} textAnchor={anchor} dominantBaseline="central">
      {name}
    </text>
  );
}

function RecordBox({
  box: [x, y, w],
  name,
  target,
  kept,
}: {
  box: [number, number, number];
  name: string;
  target?: boolean;
  kept: string | null;
}) {
  const cls = target ? ' is-target' : '';
  return (
    <>
      <rect className={`rl-box${cls}`} x={x} y={y} width={w} height={H} rx="8" />
      <Name kept={kept} className={`rl-type${cls}`} x={x + w / 2} y={y + H / 2} anchor="middle" name={name} />
    </>
  );
}

function Link({
  line,
  head,
  at: [x, y, anchor],
  field,
  kept,
}: Arrangement['subject'] & { field: string; kept: string | null }) {
  return (
    <>
      <path className="rl-link" d={line} />
      <path className="rl-head" d={head} />
      <Name kept={kept} className="rl-field" x={x} y={y} anchor={anchor} name={field} />
    </>
  );
}

export default function RecordLinks({
  layout = 'stacked',
  label,
  className,
}: {
  layout?: 'stacked' | 'row';
  label?: string;
  className?: string;
}) {
  const a = ARRANGEMENTS[layout];
  const id = useId();
  const kept = label ? null : `rl${id.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  /* a field's name sits as its arrangement says; a record type's is centred in its box */
  const anchors: Record<string, Anchor> = { medicationReference: a.reference.at[2], subject: a.subject.at[2] };
  return (
    <svg
      className={['rl', `rl-${layout}`, className].filter(Boolean).join(' ')}
      viewBox={a.viewBox}
      fill="none"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {kept && (
        <defs style={{ display: 'none' }}>
          {NAMES.map((name) => (
            <text key={name} id={`${kept}-${name}`} textAnchor={anchors[name] ?? 'middle'} dominantBaseline="central">
              {name}
            </text>
          ))}
        </defs>
      )}
      <Link {...a.reference} field="medicationReference" kept={kept} />
      <RecordBox box={a.request} name="MedicationRequest" kept={kept} />
      <RecordBox box={a.medication} name="Medication" target kept={kept} />
      {/* the patient's half: on a narrow card, the part that gives way */}
      <g className="rl-patient">
        <Link {...a.subject} field="subject" kept={kept} />
        <RecordBox box={a.patient} name="Patient" kept={kept} />
      </g>
    </svg>
  );
}
