import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Shield } from 'lucide-react';
import { getListingBySlug } from '../data/listings';
import Navbar from '../components/Navbar';

export default function ListingDetail() {
  const { slug } = useParams<{ slug: string }>();
  const listing = slug ? getListingBySlug(slug) : undefined;

  if (!listing) {
    return (
      <div className="min-h-screen bg-[var(--bg)] p-10 text-center">
        <Navbar />
        <div className="mt-20">
          <h1 className="text-3xl font-display mb-4">Angebot nicht gefunden</h1>
          <Link to="/" className="nm-btn nm-btn-primary">Zurück zum Mainboard</Link>
        </div>
      </div>
    );
  }

  const isRent = listing.type === 'rent';

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--t1)]">
      <Navbar />

      <div className="nm-detail">
        <div className="nm-detail-header">
          <Link to="/" className="nm-btn nm-btn-outline flex items-center gap-2 !px-4 !py-2 text-sm">
            <ArrowLeft size={16} /> Zurück
          </Link>
          <div>
            <div className="text-xs font-mono text-[var(--t3)] tracking-[1px] mb-1">
              {listing.source} · #{listing.id}
            </div>
            <h1 className="nm-detail-title">
              {listing.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          <span className={`nm-badge ${isRent ? 'nm-badge-rent' : 'nm-badge-sell'}`}>
            {isRent ? 'Miete' : 'Verkauf'}
          </span>
          {listing.badges?.map(b => (
            <span key={b} className={`nm-badge ${b === 'hot' ? 'nm-badge-hot' : b === 'new' ? 'nm-badge-new' : 'nm-badge-verified'}`}>
              {b}
            </span>
          ))}
          <span className="text-[var(--t2)] text-sm self-center ml-2">Kategorie: {listing.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="nm-admin-card">
              <h3 className="font-display text-xl mb-4">Beschreibung</h3>
              <p className="text-[var(--t2)] leading-relaxed text-[15px]">
                {listing.fullDesc || listing.shortDesc + ' Dieses Asset wurde von NexusMarket geprüft und erfüllt unsere Qualitätskriterien (Traffic-Historie, saubere Buchhaltung, technischer Zustand). Vollständige Due-Diligence Unterlagen sind nach Unterzeichnung der NDA verfügbar.'}
              </p>

              <div className="mt-6 pt-6 border-t border-[var(--border)]">
                <div className="text-xs uppercase tracking-widest text-[var(--t3)] mb-3 font-mono">Technologie-Stack</div>
                <div className="flex flex-wrap gap-2">
                  {listing.techStack.map((tech, idx) => (
                    <span key={idx} className="nm-tech-tag text-sm px-3 py-1">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="nm-admin-card">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="text-[var(--a3)]" />
                <h3 className="font-display text-xl">NexusMarket Käuferschutz</h3>
              </div>
              <ul className="space-y-2 text-sm text-[var(--t2)]">
                <li>✓ 14 Tage Prüfphase nach Vertragsschluss</li>
                <li>✓ Escrow für sichere Abwicklung (bei Verkäufen)</li>
                <li>✓ Vollständige Übergabe: Zugänge, Domains, Source, Verträge</li>
                <li>✓ 30 Tage Post-Sale Support durch Verkäufer</li>
              </ul>
            </div>

            <div className="nm-admin-card text-sm">
              <div className="flex items-center gap-2 mb-3 text-[var(--t3)]">
                <FileText size={18} />
                <span>Vertragsdokumente</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => alert('Demo: PDF würde hier heruntergeladen werden')} className="nm-btn nm-btn-outline text-xs py-1.5">
                  Kauf-/Mietvertrag (PDF)
                </button>
                <button onClick={() => alert('Demo: NDA PDF')} className="nm-btn nm-btn-outline text-xs py-1.5">
                  NDA (PDF)
                </button>
                <button onClick={() => alert('Demo: DOCX')} className="nm-btn nm-btn-outline text-xs py-1.5">
                  Übergabeprotokoll (DOCX)
                </button>
              </div>
              <p className="mt-4 text-[10px] text-[var(--t3)]">Alle Dokumente sind nach Kontaktaufnahme und Identitätsprüfung verfügbar.</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="nm-admin-card">
              <div className="text-xs text-[var(--t3)] mb-1 font-mono">PREIS</div>
              <div className="text-4xl font-display font-bold mb-1" style={{ color: isRent ? 'var(--a1)' : 'var(--a3)' }}>
                €{listing.price.toLocaleString('de-DE')}
                {isRent && <span className="text-base font-normal">/Monat</span>}
              </div>
              <div className="text-[var(--t2)] text-sm mb-6">{listing.priceNote}</div>

              <button 
                onClick={() => alert(`Demo: Anfrage für #${listing.id} wurde simuliert. In echter App würde hier ein Formular / Chat öffnen.`)}
                className="w-full nm-btn nm-btn-primary justify-center py-3 text-base"
              >
                Jetzt {isRent ? 'mieten' : 'kaufen'} anfragen
              </button>
              <button 
                onClick={() => window.location.href = 'mailto:info@nexusmarket.de?subject=' + encodeURIComponent('Anfrage zu #' + listing.id)}
                className="w-full mt-2 nm-btn nm-btn-outline justify-center"
              >
                Per E-Mail kontaktieren
              </button>
            </div>

            <div className="nm-admin-card text-sm">
              <div className="text-xs uppercase tracking-widest text-[var(--t3)] mb-3">Kennzahlen</div>
              <div className="space-y-3">
                {listing.monthlyRevenue && <div className="flex justify-between"><span className="text-[var(--t2)]">Monatsumsatz</span><span className="font-semibold text-[var(--a3)]">€{listing.monthlyRevenue.toLocaleString('de-DE')}</span></div>}
                {listing.mrr && <div className="flex justify-between"><span className="text-[var(--t2)]">MRR</span><span className="font-semibold text-[var(--a1)]">€{listing.mrr.toLocaleString('de-DE')}</span></div>}
                {listing.traffic && <div className="flex justify-between"><span className="text-[var(--t2)]">Traffic / Monat</span><span className="font-semibold">{listing.traffic.toLocaleString('de-DE')}</span></div>}
                {listing.users && <div className="flex justify-between"><span className="text-[var(--t2)]">Aktive Nutzer</span><span className="font-semibold">{listing.users.toLocaleString('de-DE')}</span></div>}
                {listing.ageYears && <div className="flex justify-between"><span className="text-[var(--t2)]">Alter</span><span className="font-semibold">{listing.ageYears} Jahre</span></div>}
              </div>
            </div>

            <div className="text-[10px] text-center text-[var(--t3)] pt-2">
              Alle Angaben ohne Gewähr. Stand: Juni 2026. <br />
              NexusMarket GmbH · Berlin
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border)] text-center">
          <Link to="/" className="text-[var(--t2)] hover:text-[var(--a1)] text-sm">← Alle Angebote ansehen</Link>
        </div>
      </div>
    </div>
  );
}
