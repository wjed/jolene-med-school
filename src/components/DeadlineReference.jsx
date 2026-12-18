import { publishedDeadlines, shortDate } from '../utils/applications';
import { ExternalLink } from './Evidence';

export function DeadlineReference({ school, startYear }) {
  const row = publishedDeadlines(school, startYear);
  if (row.channel === 'BS/MD') return <p>Combined BS/MD pathway. Separate admissions calendar.</p>;
  return (
    <div className="deadline-reference">
      {row.year !== startYear && <p>Confirm dates for {startYear} entry with the school.</p>}
      <p>
        <strong>{row.year} entry{row.year === startYear ? '' : ' reference'} · {row.channel}</strong>
        {row.primary && <> · <ExternalLink href={row.primaryUrl}>Primary {shortDate(row.primary)}</ExternalLink></>}
        {row.secondaryUrl && <> · <ExternalLink href={row.secondaryUrl}>Secondary {row.secondary && shortDate(row.secondary)}
          {row.days && (row.secondary ? ' or ' : '') + row.days + ' days from invitation' + (row.secondary ? ', whichever comes first' : '')}
        </ExternalLink></>}
        {!row.primary && !row.secondaryUrl && ' · Check the program for dates.'}
      </p>
      {row.note?.primary && <p>Plan for the earlier date, {shortDate(row.note.primary)}. Confirm directly with the school.</p>}
      {row.note && <p><ExternalLink href={row.note.url}>School guidance</ExternalLink> · {row.note.text}</p>}
    </div>
  );
}
