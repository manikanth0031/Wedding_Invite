import { events, mapsUrl } from '../data/weddingData.js';
import Ornament from './Ornament.jsx';

function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

function escapeCalendarText(text) {
  return text.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;');
}

function downloadCalendarEvent(event) {
  const date = event.date.replaceAll('-', '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tarun and Sridevi//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-${event.date}@tarun-sridevi-wedding`,
    `DTSTAMP:${new Date().toISOString().replaceAll(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    `DTSTART;VALUE=DATE:${date}`,
    `SUMMARY:${escapeCalendarText(`${event.title} — Tarun & Sridevi`)}`,
    `DESCRIPTION:${escapeCalendarText(event.description)}`,
    `LOCATION:${escapeCalendarText(event.directions ? mapsUrl : 'At Home')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  const file = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-tarun-sridevi.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Events() {
  return (
    <section className="section events-section" id="events">
      <div className="section-inner">
        <p className="eyebrow">Save the dates</p>
        <h2 className="section-title">Our Celebrations</h2>
        <p className="section-intro">Four beautiful moments, one joyful beginning.</p>
        <Ornament>✿</Ornament>
        <div className="event-grid">
          {events.map((event) => (
            <article className={`event-card ${event.ornament}`} key={event.id}>
              <div className="event-art" aria-hidden="true">{event.symbol}</div>
              <p className="event-day">{event.day}</p>
              <h3>{event.title}</h3>
              <p className="event-date">{formatDate(event.date)}</p>
              <p className="event-description">{event.description}</p>
              <div className="event-venue">
                {event.directions ? <span className="pin-icon" aria-hidden="true">⌖</span> : null}
                <span>{event.venue}</span>
              </div>
              <div className="event-actions">
                <button className="calendar-button" type="button" onClick={() => downloadCalendarEvent(event)}>
                  Add to calendar <span aria-hidden="true">＋</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
