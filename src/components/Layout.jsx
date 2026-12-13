import { createElement, useState } from 'react';
import {
  LayoutDashboard, UserCircle, Building2, FlaskConical, ClipboardCheck,
  BarChart2, Brain, Menu, Activity, TrendingUp,
} from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { computeApplicationScore } from '../utils/scoring';
import { SaveStatus } from './ui';
import { DATA_SOURCES } from '../data/sources';
import joleneHeadshot from '../images/jolene-headshot.jpg';
import pennStateLogo from '../images/penn-state-logo.png';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',  Icon: LayoutDashboard },
  { id: 'plan',      label: 'Plan',       Icon: ClipboardCheck },
  { id: 'profile',   label: 'Profile',    Icon: UserCircle },
  { id: 'schools',   label: 'Schools',    Icon: Building2 },
  { id: 'simulator', label: 'Simulator',  Icon: FlaskConical },
  { id: 'report',    label: 'Report',     Icon: BarChart2 },
  { id: 'advisor',   label: 'Advisor',    Icon: Brain },
];

// Sidebar text/color constants — hardcoded so they don't inherit light-theme variables
const SB = {
  bg:         '#182333',
  hover:      '#1e2e43',
  active:     '#1d3a58',
  border:     '#1c2b3a',
  text:       '#7898b0',
  textHover:  '#a0bece',
  textActive: '#e2f0f9',
  subtext:    '#4e6882',
};

function ScoreBadge({ score }) {
  const color = score >= 80 ? '#2aaa8a' : score >= 65 ? '#4498d9' : score >= 50 ? '#c47a10' : '#c43228';
  const label = score >= 80 ? 'Outstanding' : score >= 65 ? 'Strong' : score >= 50 ? 'Developing' : 'Early Stage';
  return (
    <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 8, border: `1px solid ${SB.border}`, background: 'rgba(0,0,0,0.2)' }}>
      <div style={{ fontSize: 10, color: SB.subtext, marginBottom: 3, display: 'flex', alignItems: 'center', gap: 5 }}>
        <TrendingUp size={10} color={SB.subtext} /> Application Score
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{score}</span>
        <span style={{ fontSize: 11, color: SB.subtext, fontWeight: 400 }}>/100</span>
        <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 600, color }}>{label}</span>
      </div>
      <a
        href={DATA_SOURCES.aamcFacts2025.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'inline-block', marginTop: 6, fontSize: 9.5, color: '#4498d9', textDecoration: 'none', fontWeight: 700 }}
      >
        Score context: AAMC FACTS
      </a>
    </div>
  );
}

function SidebarInner({ activeTab, setActiveTab, onClose, profile, score }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SB.bg }}>
      {/* Logo */}
      <div style={{ padding: '18px 16px 14px', borderBottom: `1px solid ${SB.border}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 30, height: 30, background: '#1a78ca', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Activity size={15} color="#fff" />
        </div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: SB.textActive, letterSpacing: '-0.01em', lineHeight: 1.2 }}>MedPredictor</div>
          <div style={{ fontSize: 10, color: SB.subtext }}>Application Planner</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '10px 8px', overflowY: 'auto' }}>
        <div style={{ fontSize: 9.5, fontWeight: 700, color: SB.subtext, letterSpacing: '0.09em', textTransform: 'uppercase', padding: '4px 8px 8px' }}>Navigation</div>
        {NAV_ITEMS.map(({ id, label, Icon: NavIcon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => { setActiveTab(id); onClose?.(); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 9,
                width: '100%', padding: '8px 10px', borderRadius: 7,
                background: active ? SB.active : 'transparent',
                border: active ? `1px solid rgba(255,255,255,0.07)` : '1px solid transparent',
                color: active ? SB.textActive : SB.text,
                cursor: 'pointer', fontSize: 13, fontWeight: active ? 600 : 400,
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: 2, textAlign: 'left', transition: 'all 0.12s',
              }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.background = SB.hover; e.currentTarget.style.color = SB.textHover; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = SB.text; } }}
            >
              {createElement(NavIcon, { size: 14, style: { flexShrink: 0, color: active ? '#4498d9' : SB.text, transition: 'color 0.12s' } })}
              <span style={{ flex: 1 }}>{label}</span>
              {id === 'advisor' && (
                <span style={{ fontSize: 9, fontWeight: 700, padding: '1px 5px', borderRadius: 4, background: 'rgba(42,170,138,0.2)', color: '#2aaa8a', border: '1px solid rgba(42,170,138,0.3)' }}>Guide</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Profile footer */}
      <div style={{ padding: '12px 14px 16px', borderTop: `1px solid ${SB.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 4 }}>
          <img src={joleneHeadshot} alt="Jolene" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', border: `2px solid rgba(255,255,255,0.1)`, flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: SB.textActive, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {profile.name.split(' ')[0]} {profile.name.split(' ').slice(-1)[0]}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <img src={pennStateLogo} alt="Penn State" style={{ height: 10, opacity: 0.5, filter: 'brightness(2)' }} />
              <span style={{ fontSize: 10, color: SB.subtext }}>{profile.year}</span>
            </div>
          </div>
        </div>
        <div style={{ margin: '10px 0 8px' }}>
          <SaveStatus />
        </div>
        <ScoreBadge score={score} />
      </div>
    </div>
  );
}

export default function Layout({ activeTab, setActiveTab, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile } = useProfileStore();
  const { total } = computeApplicationScore(profile);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg-page)' }}>
      {/* Desktop sidebar */}
      <aside style={{ width: 216, flexShrink: 0 }} className="sidebar-desktop">
        <SidebarInner
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          profile={profile}
          score={total}
        />
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)' }} onClick={() => setMobileOpen(false)} />
          <aside style={{ width: 220, position: 'relative', zIndex: 1 }}>
            <SidebarInner
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onClose={() => setMobileOpen(false)}
              profile={profile}
              score={total}
            />
          </aside>
        </div>
      )}

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* Mobile top bar */}
        <header className="mobile-topbar" style={{ display: 'none', alignItems: 'center', justifyContent: 'space-between', padding: '11px 16px', background: SB.bg, borderBottom: `1px solid ${SB.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => setMobileOpen(true)} style={{ background: 'none', border: 'none', color: SB.text, cursor: 'pointer', padding: 2 }}><Menu size={18} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Activity size={14} color="#4498d9" />
              <span style={{ fontSize: 14, fontWeight: 700, color: SB.textActive }}>MedPredictor</span>
            </div>
          </div>
          <img src={joleneHeadshot} alt="" style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
        </header>

        {/* Scrollable page content — no maxWidth, fills everything */}
        <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .sidebar-desktop { display: block !important; }
          .mobile-topbar   { display: none !important; }
        }
        @media (max-width: 767px) {
          .sidebar-desktop { display: none !important; }
          .mobile-topbar   { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
