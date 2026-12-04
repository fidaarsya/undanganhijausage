const stamp = (d, t) => d.replaceAll("-", "") + "T" + t.replace(":", "") + "00";
const desc = (ev, w) => `Undangan pernikahan ${w.groom.nick} & ${w.bride.nick} - ${ev.title}`;
export const gcalUrl = (ev, w) =>
  "https://calendar.google.com/calendar/render?" + new URLSearchParams({
    action: "TEMPLATE", text: `${ev.title} ${w.groom.nick} & ${w.bride.nick}`,
    dates: `${stamp(ev.date, ev.start)}/${stamp(ev.date, ev.end)}`, ctz: "Asia/Jakarta",
    location: `${ev.place}, ${ev.address}`, details: desc(ev, w),
  }).toString();
export function downloadIcs(ev, w) {
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Undangan//ID", "BEGIN:VEVENT", `UID:${ev.id}-${ev.date}@undangan`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;TZID=Asia/Jakarta:${stamp(ev.date, ev.start)}`, `DTEND;TZID=Asia/Jakarta:${stamp(ev.date, ev.end)}`,
    `SUMMARY:${ev.title} ${w.groom.nick} & ${w.bride.nick}`, `LOCATION:${ev.place}, ${ev.address}`, `DESCRIPTION:${desc(ev, w)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = `${ev.id}.ics`; a.click(); URL.revokeObjectURL(a.href);
}
