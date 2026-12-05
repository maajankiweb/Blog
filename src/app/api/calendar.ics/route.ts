import { getPosts, cleanHtmlText } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

function toIcsDate(dateStr: string): string {
  const d = new Date(dateStr);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}${m}${day}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export async function GET() {
  const siteUrl = "https://blog.maajankiwebtech.com";
  let posts: any[] = [];

  try {
    posts = await getPosts({ perPage: 30 });
  } catch {
    posts = [];
  }

  const events = posts
    .map((post) => {
      const start = toIcsDate(post.date);
      const nextDay = new Date(post.date);
      nextDay.setUTCDate(nextDay.getUTCDate() + 1);
      const end = toIcsDate(nextDay.toISOString());
      const title = escapeIcsText(cleanHtmlText(post.title?.rendered || "MJ Digital Post"));
      const desc = escapeIcsText(
        cleanHtmlText(post.excerpt?.rendered || "").slice(0, 240)
      );
      const url = `${siteUrl}/blog/${post.slug}`;

      return [
        "BEGIN:VEVENT",
        `UID:post-${post.id}@blog.maajankiwebtech.com`,
        `DTSTAMP:${start}T090000Z`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${desc}\\nRead more: ${url}`,
        `URL:${url}`,
        "END:VEVENT",
      ].join("\r\n");
    })
    .join("\r\n");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MJ Digital Blog//Content Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:MJ Digital Blog Content Calendar",
    "X-WR-TIMEZONE:Asia/Kolkata",
    events,
    "END:VCALENDAR",
  ].join("\r\n");

  return new Response(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'inline; filename="mj-digital-content-calendar.ics"',
      "Cache-Control": "public, max-age=0, s-maxage=300",
    },
  });
}
