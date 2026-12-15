import { useState } from 'react';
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

function downloadCalendarEvent(event, time) {
  const date = event.date.replaceAll('-', '');
  const start = time ? `${date}T${time.replace(':', '')}00` : date;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tarun and Sridevi//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.id}-${event.date}@tarun-sridevi-wedding`,
    `DTSTAMP:${new Date().toISOString().replaceAll(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    time ? `DTSTART:${start}` : `DTSTART;VALUE=DATE:${start}`,
    `SUMMARY:${escapeCalendarText(`${event.title} — Tarun Kumar & Sridevi`)}`,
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
  const [times, setTimes] = useState(() => Object.fromEntries(events.map((event) => [event.id, event.time])));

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
              {event.directions && (
                <a className="text-link directions-link" href={mapsUrl} target="_blank" rel="noreferrer">
                  Get Directions <span aria-hidden="true">↗</span>
                </a>
              )}
              <div className="event-actions">
                <label className="time-field">
                  <span>Time <small>(optional)</small></span>
                  <input
                    type="time"
                    value={times[event.id]}
                    aria-label={`Optional time for ${event.title}`}
                    onChange={(e) => setTimes((current) => ({ ...current, [event.id]: e.target.value }))}
                  />
                </label>
                <button className="calendar-button" type="button" onClick={() => downloadCalendarEvent(event, times[event.id])}>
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
