// Builds and downloads an .ics file so "Add to calendar" works with any calendar app.
export function bookingIcs(b) {
    const [h, m] = b.slot.split(':');
    const start = `${b.scheduledDate.replaceAll('-', '')}T${h}${m}00`;
    return [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TidyRun//Booking//EN', 'BEGIN:VEVENT',
        `UID:${b.id}@tidyrun.ca`, `DTSTART;TZID=America/St_Johns:${start}`, 'DURATION:PT3H',
        `SUMMARY:TidyRun · ${b.serviceName}`, `LOCATION:${b.addressText}`, `DESCRIPTION:${b.reference} — ${b.summary}`,
        'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
}

export function downloadBookingIcs(b) {
    const url = URL.createObjectURL(new Blob([bookingIcs(b)], { type: 'text/calendar' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `${b.reference}.ics` });
    a.click();
    URL.revokeObjectURL(url);
}
