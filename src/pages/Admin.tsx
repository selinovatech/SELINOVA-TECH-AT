import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { listings } from '../data/listings';
import { Listing } from '../types/listing';
import Navbar from '../components/Navbar';
import { Users, TrendingUp, FileText, Plus, Edit2, Trash2 } from 'lucide-react';

type Tab = 'overview' | 'listings' | 'contracts' | 'users';

export default function Admin() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as Tab) || 'overview';
  const [tab, setTab] = useState<Tab>(initialTab);

  const [localListings, setLocalListings] = useState<Listing[]>(listings);
  const [showNewModal, setShowNewModal] = useState(false);

  const changeTab = (newTab: Tab) => {
    setTab(newTab);
    setSearchParams({ tab: newTab });
  };

  // Mock stats
  const totalVolume = localListings.reduce((sum, l) => sum + (l.type === 'sell' ? l.price : l.price * 12), 0);
  const activeRentals = localListings.filter(l => l.type === 'rent').length;

  const handleDelete = (id: string) => {
    if (confirm('Angebot wirklich löschen? (Demo)')) {
      setLocalListings(prev => prev.filter(l => l.id !== id));
    }
  };

  const handleQuickRentToggle = (id: string) => {
    setLocalListings(prev => prev.map(l => 
      l.id === id 
        ? { ...l, type: l.type === 'rent' ? 'sell' : 'rent' } 
        : l
    ));
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--t1)]">
      <Navbar />

      <div className="nm-admin-layout">
        {/* Sidebar */}
        <div className="nm-admin-sidebar">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="nm-logo-icon">⬡</div>
            <div>
              <div className="font-display font-bold">NexusMarket</div>
              <div className="text-[10px] text-[var(--t3)] -mt-0.5">ADMIN</div>
            </div>
          </div>

          <div className="text-[10px] font-mono uppercase tracking-[1.5px] text-[var(--t3)] px-2 mb-2">VERWALTUNG</div>
          
          <button onClick={() => changeTab('overview')} className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 text-sm ${tab === 'overview' ? 'bg-[var(--bg3)] text-[var(--a1)]' : 'hover:bg-[var(--bg3)]'}`}>
            <TrendingUp size={16} /> Dashboard
          </button>
          <button onClick={() => changeTab('listings')} className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 text-sm ${tab === 'listings' ? 'bg-[var(--bg3)] text-[var(--a1)]' : 'hover:bg-[var(--bg3)]'}`}>
            <FileText size={16} /> Angebote ({localListings.length})
          </button>
          <button onClick={() => changeTab('contracts')} className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 text-sm ${tab === 'contracts' ? 'bg-[var(--bg3)] text-[var(--a1)]' : 'hover:bg-[var(--bg3)]'}`}>
            <FileText size={16} /> Verträge
          </button>
          <button onClick={() => changeTab('users')} className={`w-full text-left px-3 py-2 rounded-lg mb-1 flex items-center gap-2 text-sm ${tab === 'users' ? 'bg-[var(--bg3)] text-[var(--a1)]' : 'hover:bg-[var(--bg3)]'}`}>
            <Users size={16} /> Nutzer &amp; Verkäufer
          </button>

          <div className="my-6 border-t border-[var(--border)]" />

          <button 
            onClick={() => { setShowNewModal(true); changeTab('listings'); }}
            className="w-full nm-btn nm-btn-primary justify-center gap-2 mt-2"
          >
            <Plus size={16} /> Neues Angebot
          </button>

          <div className="mt-auto pt-8 text-[10px] text-[var(--t3)] px-2">
            Angemeldet als: <span className="text-[var(--a1)]">admin@selinova.tech</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="nm-admin-main">
          {tab === 'overview' && (
            <>
              <h1 className="text-3xl font-display mb-1">Admin Dashboard</h1>
              <p className="text-[var(--t2)] mb-8">Willkommen zurück. Heute: 3 neue Anfragen, 1 Deal in Closing.</p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="nm-admin-card">
                  <div className="text-xs text-[var(--t3)]">GESAMTVOLUMEN (YTD)</div>
                  <div className="text-3xl font-display mt-1">€{(totalVolume / 1000000).toFixed(1)}M</div>
                </div>
                <div className="nm-admin-card">
                  <div className="text-xs text-[var(--t3)]">AKTIVE MIETEN</div>
                  <div className="text-3xl font-display mt-1 text-[var(--a1)]">{activeRentals}</div>
                </div>
                <div className="nm-admin-card">
                  <div className="text-xs text-[var(--t3)]">OFFENE ANFRAGEN</div>
                  <div className="text-3xl font-display mt-1">14</div>
                </div>
                <div className="nm-admin-card">
                  <div className="text-xs text-[var(--t3)]">CONVERSION RATE</div>
                  <div className="text-3xl font-display mt-1">31%</div>
                </div>
              </div>

              <div className="nm-admin-card">
                <h3 className="mb-4 font-semibold">Schnellzugriff</h3>
                <div className="flex gap-3 flex-wrap">
                  <button onClick={() => changeTab('listings')} className="nm-btn nm-btn-outline">Alle Angebote verwalten</button>
                  <button onClick={() => setShowNewModal(true)} className="nm-btn nm-btn-primary">Angebot anlegen</button>
                  <Link to="/" className="nm-btn nm-btn-outline">Zum öffentlichen Mainboard</Link>
                </div>
              </div>
            </>
          )}

          {tab === 'listings' && (
            <>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h1 className="text-3xl font-display">Angebote verwalten</h1>
                  <p className="text-[var(--t2)]">Gesamt: {localListings.length}</p>
                </div>
                <button onClick={() => setShowNewModal(true)} className="nm-btn nm-btn-primary">+ Neues Angebot</button>
              </div>

              <div className="nm-admin-card overflow-x-auto">
                <table className="nm-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Titel</th>
                      <th>Typ</th>
                      <th>Preis</th>
                      <th>Umsatz/Mo</th>
                      <th>Quelle</th>
                      <th className="text-right">Aktionen</th>
                    </tr>
                  </thead>
                  <tbody>
                    {localListings.map(l => (
                      <tr key={l.id}>
                        <td className="font-mono text-xs text-[var(--t3)]">#{l.id}</td>
                        <td className="font-medium max-w-[280px] truncate">{l.title}</td>
                        <td>
                          <button 
                            onClick={() => handleQuickRentToggle(l.id)}
                            className={`text-xs px-2.5 py-px rounded ${l.type === 'sell' ? 'bg-emerald-900/60 text-emerald-400' : 'bg-cyan-900/60 text-[var(--a1)]'}`}
                          >
                            {l.type === 'sell' ? 'Verkauf' : 'Miete'}
                          </button>
                        </td>
                        <td className="font-semibold">€{l.price.toLocaleString('de-DE')}{l.type === 'rent' ? '/Mo' : ''}</td>
                        <td>{l.monthlyRevenue || l.mrr ? `€${(l.monthlyRevenue || l.mrr || 0).toLocaleString('de-DE')}` : '—'}</td>
                        <td className="text-xs text-[var(--t2)]">{l.source}</td>
                        <td className="text-right">
                          <button 
                            onClick={() => alert('Edit-Modal würde hier öffnen (Demo)')}
                            className="p-1.5 text-[var(--t2)] hover:text-[var(--a1)]"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button 
                            onClick={() => handleDelete(l.id)}
                            className="p-1.5 text-[var(--t2)] hover:text-red-400 ml-1"
                          >
                            <Trash2 size={15} />
                          </button>
                          <Link 
                            to={`/angebot/${l.slug}`} 
                            className="ml-3 text-xs px-3 py-1 rounded bg-[var(--bg3)] hover:bg-[var(--border)]"
                          >
                            Ansehen
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {(tab === 'contracts' || tab === 'users') && (
            <div className="nm-admin-card py-12 text-center">
              <h2 className="text-2xl mb-2">{tab === 'contracts' ? 'Vertragsverwaltung' : 'Nutzer & Verkäufer'}</h2>
              <p className="text-[var(--t2)]">Dieser Bereich ist in der MVP-Version als Platzhalter implementiert.<br />Die Original-HTML-Prototype enthält mehr UI-Details in <code>designs/admin-panel.html</code>.</p>
              <button onClick={() => changeTab('listings')} className="mt-6 nm-btn nm-btn-primary">Zu den Angeboten</button>
            </div>
          )}
        </div>
      </div>

      {/* New Listing Modal (very basic) */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[200]" onClick={() => setShowNewModal(false)}>
          <div className="nm-admin-card w-full max-w-md" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl mb-4">Neues Angebot (Demo)</h3>
            <p className="text-sm text-[var(--t2)] mb-4">
              In einer vollen Implementierung würde hier ein Formular mit Validierung, Bild-Upload, 
              Vertrags-Upload und automatischer Slug-Generierung stehen.
            </p>
            <div className="flex gap-3">
              <button className="flex-1 nm-btn nm-btn-primary" onClick={() => {
                alert('Demo: Neues Angebot wurde "angelegt".');
                setShowNewModal(false);
              }}>
                Simuliert anlegen
              </button>
              <button className="flex-1 nm-btn nm-btn-outline" onClick={() => setShowNewModal(false)}>Abbrechen</button>
            </div>
            <div className="mt-4 text-[10px] text-[var(--t3)]">
              Tipp: Du kannst in der Tabelle oben Typ per Klick umschalten (Verkauf ↔ Miete).
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
