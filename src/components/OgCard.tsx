import { resume } from '@/content/resume';
import type { Metric } from '@/content/resume';

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200×630 social preview card, rendered by next/og at build time. */
export function OgCard({ eyebrow, title, subtitle, metrics }: { eyebrow: string; title: string; subtitle: string; metrics: Metric[] }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#fbfbf9',
        color: '#16181d',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#5d636f' }}>
          <div style={{ letterSpacing: 4, textTransform: 'uppercase' }}>{eyebrow}</div>
          <div>achdiathadit.vercel.app</div>
        </div>
        <div style={{ marginTop: 24, fontSize: 72, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{title}</div>
        <div style={{ marginTop: 24, fontSize: 32, lineHeight: 1.35, color: '#5d636f', maxWidth: 960 }}>{subtitle}</div>
      </div>
      <div style={{ display: 'flex' }}>
        <div style={{ display: 'flex', gap: 64 }}>
          {metrics.slice(0, 3).map((m) => (
            <div key={m.label} style={{ display: 'flex', flexDirection: 'column', maxWidth: 300 }}>
              <div style={{ fontSize: 52, fontWeight: 700, color: '#2448d8' }}>{m.value}</div>
              <div style={{ fontSize: 22, color: '#5d636f', marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 10, background: '#2448d8' }} />
    </div>
  );
}

export const homeOg = {
  eyebrow: 'Portfolio',
  title: resume.name,
  subtitle: `${resume.role}. Six years of hands-on software engineering, backed by corporate strategy at Toyota Astra Motor.`,
  metrics: resume.metrics.slice(1),
};
