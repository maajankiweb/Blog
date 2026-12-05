import { NextResponse } from "next/server";

export function GET() {
  const siteUrl = "https://blog.maajankiwebtech.com";
  const disallowLines = [
    "Disallow: /api/",
    "Disallow: /_next/",
    "Disallow: /cart",
    "Disallow: /checkout",
    "Disallow: /my-account",
  ].join("\n");

  const userAgents = [
    ["*"],
    ["Googlebot", "Googlebot-Image", "Googlebot-News", "Google-Extended", "GoogleOther"],
    ["Bingbot", "msnbot", "BingPreview"],
    ["GPTBot", "ChatGPT-User", "OAI-SearchBot"],
    ["ClaudeBot", "anthropic-ai", "Claude-Web"],
    ["PerplexityBot"],
    ["Applebot", "Applebot-Extended", "cohere-ai", "FacebookBot", "Bytespider", "CCBot", "YandexBot"],
  ];

  const blocks = userAgents.map((agents) => {
    const uaLines = agents.map((ua) => `User-Agent: ${ua}`).join("\n");
    return `${uaLines}\nAllow: /\n${disallowLines}\nContent-Signal: search=yes, ai-train=no`;
  });

  const body = [
    ...blocks,
    "",
    `Host: ${siteUrl}`,
    `Sitemap: ${siteUrl}/sitemap.xml`,
    `Sitemap: ${siteUrl}/feed.xml`,
    "",
  ].join("\n\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": "search=yes, ai-train=no",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
