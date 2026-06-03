import { Link } from 'react-router-dom';
import { Listing } from '../types/listing';

interface ListingCardProps {
  listing: Listing;
}

const badgeClass: Record<string, string> = {
  hot: 'nm-badge-hot',
  new: 'nm-badge-new',
  verified: 'nm-badge-verified',
};

const typeBadge: Record<string, { label: string; cls: string }> = {
  sell: { label: 'Verkauf', cls: 'nm-badge-sell' },
  rent: { label: 'Miete', cls: 'nm-badge-rent' },
};

export default function ListingCard({ listing }: ListingCardProps) {
  const typeInfo = typeBadge[listing.type];
  const priceColor = listing.type === 'sell' ? 'var(--a3)' : 'var(--a1)';

  return (
    <div className="nm-card">
      <div className="nm-card-header">
        <div>
          <div className="nm-card-source">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--a3)]" />
            {listing.source} · ID #{listing.id}
          </div>
          <div className="nm-card-title">{listing.title}</div>
          <div className="nm-card-badges">
            <span className={`nm-badge ${typeInfo.cls}`}>
              {typeInfo.label}
            </span>
            {listing.badges?.map(b => (
              <span key={b} className={`nm-badge ${badgeClass[b]}`}>
                {b === 'hot' && '🔥 Hot'}
                {b === 'new' && '✨ Neu'}
                {b === 'verified' && '✓ Verifiziert'}
              </span>
            ))}
          </div>
        </div>
        <div 
          className="nm-card-type-icon" 
          style={{ 
            background: listing.type === 'sell' ? 'rgba(16,185,129,.15)' : 'rgba(0,229,255,.12)',
            color: listing.type === 'sell' ? 'var(--a3)' : 'var(--a1)'
          }}
        >
          {listing.icon}
        </div>
      </div>

      <div className="nm-card-body">
        <div className="nm-card-desc">{listing.shortDesc}</div>

        <div className="nm-card-tech">
          {listing.techStack.slice(0, 4).map((t, i) => (
            <span key={i} className="nm-tech-tag">{t}</span>
          ))}
        </div>

        <div className="nm-card-meta">
          {listing.monthlyRevenue && (
            <div className="nm-meta-item">
              <div className="nm-meta-label">MONATSUMSATZ</div>
              <div className="nm-meta-value" style={{ color: 'var(--a3)' }}>
                €{listing.monthlyRevenue.toLocaleString('de-DE')}
              </div>
            </div>
          )}
          {listing.mrr && (
            <div className="nm-meta-item">
              <div className="nm-meta-label">MRR</div>
              <div className="nm-meta-value" style={{ color: 'var(--a1)' }}>
                €{listing.mrr.toLocaleString('de-DE')}
              </div>
            </div>
          )}
          {listing.traffic && (
            <div className="nm-meta-item">
              <div className="nm-meta-label">TRAFFIC/Mo</div>
              <div className="nm-meta-value">{listing.traffic.toLocaleString('de-DE')}</div>
            </div>
          )}
          {listing.users && (
            <div className="nm-meta-item">
              <div className="nm-meta-label">NUTZER</div>
              <div className="nm-meta-value">{listing.users.toLocaleString('de-DE')}</div>
            </div>
          )}
          {listing.ageYears && (
            <div className="nm-meta-item">
              <div className="nm-meta-label">ALTER</div>
              <div className="nm-meta-value">{listing.ageYears} Jahre</div>
            </div>
          )}
        </div>
      </div>

      <div className="nm-card-footer">
        <div>
          <div className="nm-price-main" style={{ color: priceColor }}>
            {listing.type === 'rent' ? (
              <>€{listing.price}<span style={{ fontSize: '.75rem', fontWeight: 400 }}>/Mo</span></>
            ) : (
              <>€{listing.price.toLocaleString('de-DE')}</>
            )}
          </div>
          <div className="nm-price-sub">{listing.priceNote}</div>
        </div>

        <div className="nm-card-actions">
          <Link 
            to={`/angebot/${listing.slug}`} 
            className="nm-card-btn nm-card-btn-ghost"
          >
            Details
          </Link>
          <button 
            className="nm-card-btn nm-card-btn-primary"
            onClick={() => alert(`Kontakt für #${listing.id} – (Demo)`)}
          >
            Kontakt
          </button>
        </div>
      </div>
    </div>
  );
}
