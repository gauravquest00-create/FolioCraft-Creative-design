import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page or case study could not be found.',
};

export default function NotFound() {
  return (
    <section className="not-found">
      <Container>
        <span className="mono-label">Error / Missing Route</span>
        <div className="not-found__code">404</div>
        <h1 style={{ marginBottom: '1rem', maxWidth: '16ch' }}>
          This page does not exist in the archive.
        </h1>
        <p style={{ marginBottom: '2.25rem' }}>
          The URL may have moved or the project slug is no longer available. Head back to the main
          index or browse the published case studies.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
          <Button href="/" variant="primary">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/projects" variant="secondary">
            <span>View Projects</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
