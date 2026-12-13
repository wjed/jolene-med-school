import { useState, useMemo } from 'react';
import { Building2, MapPin, Filter, Search, ChevronDown, Star } from 'lucide-react';
import { useProfileStore } from '../store/profileStore';
import { getRankedSchools } from '../utils/scoring';
import { MED_SCHOOL_SOURCE_INFO, TIER_LABELS, TIER_COLORS } from '../data/medSchools';
import { DataQuality, EvidenceNote, SourceLinks } from './Evidence';

const CLASS_CFG = {
  safety:   { label: 'Safety',    color: 'var(--success)',  bg: 'rgba(15,138,104,0.07)', border: 'rgba(15,138,104,0.22)' },
  target:   { label: 'Target',    color: 'var(--blue-500)', bg: 'rgba(26,120,202,0.07)', border: 'rgba(26,120,202,0.22)' },
  reach:    { label: 'Reach',     color: 'var(--warning)',  bg: 'rgba(168,96,16,0.07)',  border: 'rgba(168,96,16,0.22)' },
  longshot: { label: 'Long Shot', color: 'var(--text-muted)', bg: 'rgba(102,130,152,0.06)', border: 'rgba(102,130,152,0.2)' },
};

function ProbBar({ prob }) {
  const color = prob >= 35 ? 'var(--success)' : prob >= 12 ? 'var(--blue-500)' : prob >= 4 ? 'var(--warning)' : 'var(--text-disabled)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ flex: 1, height: 4, background: 'var(--bg-hover)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${Math.min(prob, 95)}%`, background: color, borderRadius: 2, transition: 'width 0.5s ease' }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 600, width: 44, textAlign: 'right', color }}>{prob >= 1 ? `~${prob.toFixed(0)}%` : '<1%'}</span>
    </div>
  );
}

export default function SchoolMatcher() {
  const { profile, toggleSchoolShortlist, clearSchoolShortlist } = useProfileStore();
  const [classFilter, setClassFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState('all');
  const [degreeFilter, setDegreeFilter] = useState('all');
  const [shortlistOnly, setShortlistOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const ranked = useMemo(() => getRankedSchools(profile), [profile]);
  const shortlisted = useMemo(() => new Set(profile.schoolShortlist ?? []), [profile.schoolShortlist]);
  const shortlistSchools = useMemo(() => ranked.filter((school) => shortlisted.has(school.id)), [ranked, shortlisted]);
  const filtered = ranked.filter(s => {
    if (classFilter !== 'all' && s.classification !== classFilter) return false;
    if (tierFilter !== 'all' && String(s.tier) !== tierFilter) return false;
    if (degreeFilter !== 'all' && s.degree !== degreeFilter) return false;
    if (shortlistOnly && !shortlisted.has(s.id)) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.state.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const counts = {
    safety:   ranked.filter(s => s.classification === 'safety').length,
    target:   ranked.filter(s => s.classification === 'target').length,
    reach:    ranked.filter(s => s.classification === 'reach').length,
    longshot: ranked.filter(s => s.classification === 'longshot').length,
  };
  const degreeCounts = {
    MD: ranked.filter(s => s.degree === 'MD').length,
    DO: ranked.filter(s => s.degree === 'DO').length,
  };
  const shortlistCounts = {
    total: shortlistSchools.length,
    MD: shortlistSchools.filter(s => s.degree === 'MD').length,
    DO: shortlistSchools.filter(s => s.degree === 'DO').length,
    pa: shortlistSchools.filter(s => s.state === 'PA').length,
    reachable: shortlistSchools.filter(s => s.classification !== 'longshot').length,
  };

  return (
    <div style={{ padding: '28px 32px', width: '100%' }}>
      {/* Header */}
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Building2 size={18} color="var(--blue-500)" /> School Matcher
        </h1>
        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {ranked.length} U.S. MD/DO school entries loaded. Probabilities use your GPA, MCAT, activities, and state of residence.
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', background: '#fff', border: '1px solid var(--border-light)', borderRadius: 10, padding: '14px 16px', marginBottom: 16, boxShadow: '0 1px 3px rgba(15,30,50,0.05)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--text-primary)', fontSize: 13, fontWeight: 700 }}>
            <Star size={14} color="var(--warning)" fill={shortlistCounts.total ? 'var(--warning)' : 'none'} />
            School shortlist
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 11, lineHeight: 1.5, marginTop: 2 }}>
            Star schools to build a working application list. Shortlist saves with the rest of the profile.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-blue">{shortlistCounts.total} saved</span>
          <span className="badge badge-success">{shortlistCounts.reachable} reachable</span>
          <span className="badge badge-warning">{shortlistCounts.pa} PA</span>
          <span className="badge">{shortlistCounts.MD} MD / {shortlistCounts.DO} DO</span>
          {shortlistCounts.total > 0 && (
            <button onClick={clearSchoolShortlist} className="btn-ghost" style={{ fontSize: 11, padding: '5px 9px' }}>
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        <button onClick={() => setClassFilter('all')}
          style={{ padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: classFilter === 'all' ? 'var(--border-default)' : '#fff', border: `1px solid ${classFilter === 'all' ? 'var(--border-strong)' : 'var(--border-light)'}`, color: classFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
          All <span style={{ fontSize: 11, marginLeft: 4, opacity: 0.7 }}>{ranked.length}</span>
        </button>
        <button onClick={() => setShortlistOnly(value => !value)}
          style={{ padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: shortlistOnly ? 'rgba(168,96,16,0.08)' : '#fff', border: `1px solid ${shortlistOnly ? 'rgba(168,96,16,0.25)' : 'var(--border-light)'}`, color: shortlistOnly ? 'var(--warning)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
          <Star size={11} fill={shortlistOnly ? 'var(--warning)' : 'none'} /> Shortlist <span style={{ fontSize: 11, opacity: 0.7 }}>{shortlistCounts.total}</span>
        </button>
        {Object.entries(CLASS_CFG).map(([key, cfg]) => (
          <button key={key} onClick={() => setClassFilter(classFilter === key ? 'all' : key)}
            style={{ padding: '6px 14px', borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: classFilter === key ? cfg.bg : '#fff', border: `1px solid ${classFilter === key ? cfg.border : 'var(--border-light)'}`, color: classFilter === key ? cfg.color : 'var(--text-muted)' }}>
            {cfg.label} <span style={{ fontSize: 11, marginLeft: 4, opacity: 0.7 }}>{counts[key]}</span>
          </button>
        ))}
      </div>

      {/* Search + filter row */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-disabled)' }} />
          <input className="field-input" style={{ paddingLeft: 32 }} type="text" placeholder="Search schools or states..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button onClick={() => setShowFilters(f => !f)} className="btn-ghost">
          <Filter size={13} /> Tier <ChevronDown size={11} />
        </button>
      </div>

      {showFilters && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14, padding: '12px 14px', background: '#fff', border: '1px solid var(--border-light)', borderRadius: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 4, alignSelf: 'center' }}>Degree:</span>
          {[['all', `All (${ranked.length})`], ['MD', `MD (${degreeCounts.MD})`], ['DO', `DO (${degreeCounts.DO})`]].map(([k, v]) => (
            <button key={k} onClick={() => setDegreeFilter(k)}
              style={{ padding: '4px 10px', borderRadius: 5, fontSize: 11, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: degreeFilter === k ? 'var(--border-default)' : '#fff', border: `1px solid ${degreeFilter === k ? 'var(--border-strong)' : 'var(--border-light)'}`, color: degreeFilter === k ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              {v}
            </button>
          ))}
          <span style={{ fontSize: 11, color: 'var(--text-muted)', marginRight: 4, alignSelf: 'center' }}>Tier:</span>
          {[['all', 'All Tiers'], ...Object.entries(TIER_LABELS)].map(([k, v]) => (
            <button key={k} onClick={() => setTierFilter(k)}
              style={{ padding: '4px 10px', borderRadius: 5, fontSize: 11, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", background: tierFilter === k ? 'var(--border-default)' : '#fff', border: `1px solid ${tierFilter === k ? 'var(--border-strong)' : 'var(--border-light)'}`, color: tierFilter === k ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              {v}
            </button>
          ))}
        </div>
      )}

      <div style={{ marginBottom: 14 }}>
        <EvidenceNote sourceIds={['msar', 'msarReports', 'chooseDo', 'lcme', 'coca']} tone="warning">
          School medians and probabilities are planning inputs. Rows marked "planning estimate" need direct verification through
          MSAR, Choose DO, accreditation directories, and the school website before finalizing the list.
        </EvidenceNote>
      </div>

      {/* School list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)', fontSize: 13 }}>
            {shortlistOnly ? 'No shortlisted schools match your current filters.' : 'No schools match your filters.'}
          </div>
        )}
        {filtered.map(school => {
          const cfg = CLASS_CFG[school.classification];
          const inState = school.inStateBonus && profile.state === school.state;
          const isShortlisted = shortlisted.has(school.id);
          return (
            <div key={school.id}
              style={{ background: '#fff', border: '1px solid var(--border-light)', borderRadius: 9, padding: '14px 18px', boxShadow: '0 1px 2px rgba(15,30,50,0.05)', transition: 'border-color 0.15s, box-shadow 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(15,30,50,0.09)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(15,30,50,0.05)'; }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap', marginBottom: 4 }}>
                    <button
                      type="button"
                      aria-pressed={isShortlisted}
                      title={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
                      onClick={() => toggleSchoolShortlist(school.id)}
                      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: 6, border: `1px solid ${isShortlisted ? 'rgba(168,96,16,0.28)' : 'var(--border-light)'}`, background: isShortlisted ? 'rgba(168,96,16,0.08)' : 'var(--bg-raised)', color: isShortlisted ? 'var(--warning)' : 'var(--text-disabled)', cursor: 'pointer', flexShrink: 0 }}
                    >
                      <Star size={13} fill={isShortlisted ? 'currentColor' : 'none'} />
                    </button>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{school.name}</span>
                    {inState && (
                      <span style={{ fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4, background: 'rgba(15,138,104,0.1)', color: 'var(--success)', border: '1px solid rgba(15,138,104,0.25)' }}>In-State</span>
                    )}
                    {school.pediatricsFocus >= 4 && (
                      <span style={{ fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4, background: 'rgba(26,120,202,0.08)', color: 'var(--blue-500)', border: '1px solid rgba(26,120,202,0.2)', display: 'flex', alignItems: 'center', gap: 3 }}>
                        <Star size={9} /> Peds
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={10} />{school.state}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>{school.degree}</span>
                    <span style={{ fontSize: 11, color: TIER_COLORS[school.tier] }}>{TIER_LABELS[school.tier]}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Median GPA: <span style={{ color: 'var(--text-secondary)' }}>{school.gpa}</span></span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Median MCAT: <span style={{ color: 'var(--text-secondary)' }}>{school.mcat}</span></span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Acceptance: <span style={{ color: 'var(--text-secondary)' }}>{school.acceptRate}%</span></span>
                    <DataQuality quality={school.dataQuality} />
                  </div>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 5, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, flexShrink: 0 }}>{cfg.label}</span>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Estimated admission probability</div>
                <ProbBar prob={school.probability} />
                <SourceLinks ids={school.degree === 'MD' ? ['msar', 'aamcFacts2025'] : ['chooseDo', 'aacomMcat']} prefix="Score context" compact />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginTop: 9, paddingTop: 9, borderTop: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: 11, color: 'var(--text-disabled)' }}>
                  {school.city}, {school.stateName} {school.ownership ? `- ${school.ownership}` : ''}
                </span>
                <a href={school.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 11, color: 'var(--blue-500)', textDecoration: 'none', fontWeight: 600 }}>
                  Verify source
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <p style={{ fontSize: 11, color: 'var(--text-disabled)', textAlign: 'center', marginTop: 20 }}>
        Probabilities are planning estimates. Source: {MED_SCHOOL_SOURCE_INFO.schoolListSource}. Verify official school pages, MSAR, and Choose DO before applying.
      </p>
    </div>
  );
}
