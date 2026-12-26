import type { ReactNode } from 'react';
import Cta from '@/components/Cta';
import PageSignal from '@/components/PageSignal';
import { MAILBOX, SERVICES } from '@/lib/site';

const ALL = SERVICES.map(() => true);
const ONLY = SERVICES.map((_, i) => SERVICES.map((_, n) => n === i));
const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][SERVICES.length] ?? String(SERVICES.length);

/** The top of a page. The signal lights every service's channel, or only `service`. */
export function Hero({ title, service, children }: { title: string; service?: string; children?: ReactNode }) {
  const i = service ? SERVICES.findIndex((s) => s.id === service) : -1;
  return (
    <section className={title.length > 40 ? 'pg-hero sv-long' : 'pg-hero'}>
      <PageSignal
        on={i < 0 ? ALL : ONLY[i]}
        caption={
          i < 0 ? `${COUNT} channels, one for each service` : `Channel ${i + 1} of ${SERVICES.length}: ${SERVICES[i].short}`
        }
      />
      <h1>{title}</h1>
      {children}
    </section>
  );
}

/** A section: its name on the left, its content on the right. */
export function Row({ id, title, sub, children }: { id?: string; title: string; sub?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="pg-row">
      <header>
        <h2>{title}</h2>
        {typeof sub === 'string' ? <p>{sub}</p> : sub}
      </header>
      <div>{children}</div>
    </section>
  );
}

export type Fact = { label: string; value?: ReactNode; mono?: boolean };

/** One label and one value per line. A row without a value is left out. */
export function Facts({ rows }: { rows: readonly Fact[] }) {
  return (
    <dl className="sv-facts">
      {rows.map((r) =>
        r.value ? (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd className={r.mono ? 'is-mono' : undefined}>{r.value}</dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}

export function List({ items, out }: { items: readonly string[]; out?: boolean }) {
  return (
    <ul className={out ? 'sv-list is-out' : 'sv-list'}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

/** Numbered steps. */
export function Steps({ items }: { items: ReadonlyArray<{ title: string; body: ReactNode }> }) {
  return (
    <ol className="pg-list pg-list--num">
      {items.map((s, i) => (
        <li key={s.title}>
          <b aria-hidden="true">{i + 1}</b>
          <div>
            <h3>{s.title}</h3>
            {typeof s.body === 'string' ? <p>{s.body}</p> : s.body}
          </div>
        </li>
      ))}
    </ol>
  );
}

export const Mail = () => (
  <a href={`mailto:${MAILBOX.address}`} className="pg-in">
    {MAILBOX.address}
  </a>
);

/** The closing block: one question, the button, and the address for people who prefer mail. */
export function End({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="pg-end">
      <h2>{title}</h2>
      {children}
      <div className="pg-actions">
        <Cta />
        <p style={{ marginTop: 0 }}>
          Or write to <Mail />
        </p>
      </div>
    </section>
  );
}
