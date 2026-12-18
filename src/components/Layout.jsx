import { createElement } from 'react';
import { useProfileStore } from '../store/profileStore';
import { DATA_SOURCES } from '../data/sources';
import { SaveStatus } from './ui';
import { ExternalLink } from './Evidence';
import joleneHeadshot from '../images/jolene-headshot.jpg';
import { NAV_ITEMS } from '../navigation';

export default function Layout({ activeTab, onNavigate, children }) {
  const profile = useProfileStore((state) => state.profile);
  const starred = (profile.schoolShortlist ?? []).length;
  const firstName = profile.name?.trim().split(/\s+/)[0] || 'Jolene';
  const school = profile.school?.replace(/ University$/, '');

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to Content</a>
      <header className="site-header">
        <div className="site-header-inner">
          <button type="button" className="brand" onClick={() => onNavigate('overview')}>
            <img src={joleneHeadshot} alt="" width="44" height="44" />
            <span className="brand-text">
              <span className="brand-name">{firstName}'s Med School Plan</span>
              <span className="brand-sub">{[school, profile.gradYear && `Class of ${profile.gradYear}`].filter(Boolean).join(', ')}</span>
            </span>
          </button>
          <SaveStatus />
        </div>
        <nav className="tabs" aria-label="Sections">
          <div className="tabs-inner">
            {NAV_ITEMS.map(({ id, label, icon }) => (
              <button
                key={id}
                type="button"
                className="tab"
                aria-current={activeTab === id ? 'page' : undefined}
                onClick={() => onNavigate(id)}
              >
                {createElement(icon, { className: 'tab-icon', size: 20, 'aria-hidden': true })}
                <span className="tab-label">{label}</span>
                {id === 'my-list' && starred > 0 && (
                  <span className="tab-count">
                    {starred}<span className="visually-hidden"> starred</span>
                  </span>
                )}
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
          The comparisons cover selected requirements and historical class data. Confirm the current rules with each admissions office before applying.
        </p>
        <p>
          National numbers from <ExternalLink href={DATA_SOURCES.aamcFacts2025.url}>AAMC FACTS</ExternalLink>. What you enter
          stays in this browser.
        </p>
      </footer>
    </>
  );
}
