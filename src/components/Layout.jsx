import { useEffect, useRef } from 'react';
import { useProfileStore } from '../store/profileStore';
import { DATA_SOURCES } from '../data/sources';
import { SaveStatus } from './ui';
import { ExternalLink } from './Evidence';
import joleneHeadshot from '../images/jolene-headshot.jpg';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview' },
  { id: 'schools', label: 'Schools' },
  { id: 'plan', label: 'Checklist' },
  { id: 'profile', label: 'Profile' },
];

export default function Layout({ activeTab, setActiveTab, children }) {
  const profile = useProfileStore((state) => state.profile);
  const navRef = useRef(null);
  const firstName = profile.name?.trim().split(/\s+/)[0] || 'Jolene';

  useEffect(() => {
    // On narrow screens the tab row scrolls sideways; keep the current tab in view.
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTab]);

  function openTab(id) {
    setActiveTab(id);
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand">
            <img src={joleneHeadshot} alt="" width="44" height="44" />
            <span className="brand-name">{firstName}'s med school plan</span>
          </div>
          <SaveStatus />
        </div>
        <nav className="tabs" aria-label="Sections" ref={navRef}>
          <div className="tabs-inner">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="tab"
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => openTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main id="main" className="page" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <p>
          The odds and scores here come from a simple model and are only estimates. Check every school in MSAR or Choose DO,
          and on its own website, before you apply.
        </p>
        <p>
          National numbers from <ExternalLink href={DATA_SOURCES.aamcFacts2025.url}>AAMC FACTS</ExternalLink>. What you enter
          stays in this browser.
        </p>
      </footer>
    </>
  );
}
