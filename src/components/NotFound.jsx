import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function NotFound({ onGoHome }) {
  return (
    <main className="not-found">
      <div className="not-found__card">
        <p className="not-found__code">ERROR 404</p>
        <h1 className="not-found__title">Page not found</h1>
        <p className="not-found__desc">
          The route you tried to visit does not exist on {siteConfig.brandName}&apos;s portfolio.
        </p>
        <button
          id="not-found-home-btn"
          type="button"
          className="btn btn-primary"
          onClick={onGoHome}
        >
          <ArrowLeft size={16} />
          <span>Back to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
