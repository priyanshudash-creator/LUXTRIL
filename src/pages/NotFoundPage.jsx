import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page not found · LUXTRIL"
        description="The page you requested could not be found on LUXTRIL."
        path="/404"
      />
      <section className="section-pad">
        <div className="container" style={{ textAlign: 'center', maxWidth: 620 }}>
          <span className="eyebrow">404 · Not Found</span>
          <h1 className="display-xl" style={{ marginBlock: '20px 18px' }}>
            That chair isn&apos;t <em>here.</em>
          </h1>
          <p className="body-copy" style={{ marginBottom: 32 }}>
            The link may have moved or no longer exists. Head back to explore salons,
            services or contact our team.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <Link to="/" className="btn btn-gold">
              Back to Home <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/explore" className="btn btn-outline">
              Explore Salons
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
