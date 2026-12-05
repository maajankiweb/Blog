export interface InstagramPost {
  id: string;
  shortcode: string;
  type: "Post" | "Reel" | "Carousel";
  imageUrl: string;
  caption: string;
  date: string;
  timestamp: string;
  permalink: string;
}

export const FALLBACK_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "DggsCcBDb2B",
    shortcode: "DggsCcBDb2B",
    type: "Post",
    imageUrl: "/images/instagram/DggsCcBDb2B.jpg",
    date: "Dec 3, 2026",
    timestamp: "2026-12-04T03:00:06.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/DggsCcBDb2B/",
    caption:
      "Unlock your digital potential with MaaJanki Web Tech LLP!\n\n🌐 From Local SEO to Social Media, Paid Ads to Live Chat, we've got you covered.\n\nLet's build your online growth together. 🚀\n\n#DigitalGrowth #SEO #OnlineMarketing #MaaJankiWebTech",
  },
  {
    id: "Df9jEnmDIxU",
    shortcode: "Df9jEnmDIxU",
    type: "Post",
    imageUrl: "/images/instagram/Df9jEnmDIxU.jpg",
    date: "Nov 20, 2026",
    timestamp: "2026-11-20T11:30:20.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/Df9jEnmDIxU/",
    caption:
      "Your promotional poster has three jobs before someone scrolls past:\n\n1. Explain the offer.\n2. Speak to the right audience.\n3. Show the next action.\n\nFor a shop, clinic, coaching centre or startup, keep the product or service clear, make the price or offer easy to spot, and use one direct CTA such as Call, WhatsApp or Visit.\n\nAdd decoration after the message is clear.\n\nNeed social media post designs, promotional banners or product creatives? DM “DESIGN”.\n\n#GraphicDesign #PromotionalDesign #SocialMediaDesign #SmallBusinessIndia #BrandCreatives #MaajankiWebTech",
  },
  {
    id: "Df1StJ7lf1N",
    shortcode: "Df1StJ7lf1N",
    type: "Post",
    imageUrl: "/images/instagram/Df1StJ7lf1N.jpg",
    date: "Nov 16, 2026",
    timestamp: "2026-11-17T06:31:19.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/Df1StJ7lf1N/",
    caption:
      "Your digital presence is often the first impression people have of your business.\n\nIf your website is outdated, your social media is inconsistent, or customers cannot quickly understand what you offer, you may be losing opportunities before the first conversation begins.\n\nWe help businesses and professionals build a stronger online presence through websites, apps, social media marketing, SEO, and professional graphic design.\n\nA better digital presence starts with one clear step. Send us a message and tell us what you want to improve.\n\n#DigitalPresence #WebsiteDevelopment #BusinessGrowth #OnlineBusiness #DigitalMarketing #BrandStrategy #MaaJankiWebTech",
  },
  {
    id: "DfuUkYHm47G",
    shortcode: "DfuUkYHm47G",
    type: "Post",
    imageUrl: "/images/instagram/DfuUkYHm47G.jpg",
    date: "Nov 14, 2026",
    timestamp: "2026-11-14T13:32:51.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/DfuUkYHm47G/",
    caption:
      "Local business ki online visibility improve karni hai? 🔎✨ Start with these 3 SEO basics this week:\n\n1️⃣ Google Business Profile ko complete aur updated rakhiye.\n2️⃣ Location-based keywords ko website ke important pages par naturally use kijiye.\n3️⃣ Happy customers se genuine reviews ke liye politely ask kijiye.\n\nYe small steps customers ko aapka business search karne aur samajhne mein help kar sakte hain. Checklist save kijiye aur kisi business-owner friend ke saath share kijiye.\n\nAapke business ke liye sabse challenging step kaunsa hai—Profile, keywords ya reviews? Comment karke batayein.\n\nMaa Janki Web Tech | maajankiwebtech.com\n\n#SEO #DigitalMarketing #SmallBusiness #LocalSEO #GoogleBusinessProfile #SEOTipsIndia #SmallBusinessIndia #LocalBusinessMarketing #MaaJankiWebTech #Bagaha #WestChamparan",
  },
  {
    id: "DftxVvQFfMU",
    shortcode: "DftxVvQFfMU",
    type: "Post",
    imageUrl: "/images/instagram/DftxVvQFfMU.jpg",
    date: "Nov 14, 2026",
    timestamp: "2026-11-14T08:25:01.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/DftxVvQFfMU/",
    caption:
      "Build a stronger digital presence with MaaJanki Web Tech 🚀\n\nFrom fast, responsive websites and custom web development to SEO and performance-focused digital marketing, we help growing businesses improve visibility and generate better opportunities.\n\nBook your free 30-minute website audit today.\n\n#MaaJankiWebTech #WebDevelopment #SEO #DigitalMarketing #WebsiteDesign #BusinessGrowth",
  },
  {
    id: "DftxVw7FTXX",
    shortcode: "DftxVw7FTXX",
    type: "Post",
    imageUrl: "/images/instagram/DftxVw7FTXX.jpg",
    date: "Nov 14, 2026",
    timestamp: "2026-11-14T08:25:01.000Z",
    permalink: "https://www.instagram.com/maajankiwebtech/p/DftxVw7FTXX/",
    caption:
      "Run your cafe smarter with BrewPluse ☕📲\n\nCafe POS, QR table ordering, kitchen display, digital menus, waiter ordering, and inventory tools in one connected platform.\n\nSoftware subscription: ₹0/month.\nEligible order fee: ₹1 per order.\n\nStart your cafe setup today.\n\n#BrewPluse #CafePOS #RestaurantTech #QROrdering #KitchenDisplay #CafeManagement #CoffeeShop",
  },
];

let cachedPosts: InstagramPost[] | null = null;
let lastFetchAt = 0;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function formatDateLabel(isoDate: string): string {
  try {
    return new Date(isoDate).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  const now = Date.now();
  if (cachedPosts && now - lastFetchAt < CACHE_TTL_MS) {
    return cachedPosts;
  }

  // 1. Official Instagram Graph API (if INSTAGRAM_ACCESS_TOKEN is configured)
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (accessToken) {
    try {
      const res = await fetch(
        `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=${encodeURIComponent(accessToken)}`,
        { signal: AbortSignal.timeout(6000), cache: "no-store" }
      );
      if (res.ok) {
        const json = await res.json();
        const items = Array.isArray(json?.data) ? json.data : [];
        if (items.length > 0) {
          const mapped: InstagramPost[] = items.map((item: any) => ({
            id: String(item.id),
            shortcode: String(item.id),
            type:
              item.media_type === "VIDEO"
                ? "Reel"
                : item.media_type === "CAROUSEL_ALBUM"
                  ? "Carousel"
                  : "Post",
            imageUrl: item.thumbnail_url || item.media_url || "/images/instagram/DggsCcBDb2B.jpg",
            caption: item.caption || "",
            date: formatDateLabel(item.timestamp),
            timestamp: item.timestamp || new Date().toISOString(),
            permalink: item.permalink || "https://www.instagram.com/maajankiwebtech/",
          }));
          cachedPosts = mapped;
          lastFetchAt = now;
          return mapped;
        }
      }
    } catch {
      // Fall through to next strategy
    }
  }

  // 2. Optional JSON Feed URL (e.g. Behold.so or custom feed)
  const feedUrl = process.env.INSTAGRAM_FEED_URL || process.env.NEXT_PUBLIC_BEHOLD_FEED_URL;
  if (feedUrl) {
    try {
      const res = await fetch(feedUrl, { signal: AbortSignal.timeout(6000), cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        const rawList = Array.isArray(json) ? json : Array.isArray(json?.posts) ? json.posts : [];
        if (rawList.length > 0) {
          const mapped: InstagramPost[] = rawList.slice(0, 12).map((item: any, idx: number) => ({
            id: String(item.id || idx),
            shortcode: String(item.id || idx),
            type: item.mediaType === "VIDEO" ? "Reel" : "Post",
            imageUrl: item.thumbnailUrl || item.mediaUrl || "/images/instagram/DggsCcBDb2B.jpg",
            caption: item.caption || item.prunedCaption || "",
            date: formatDateLabel(item.timestamp || new Date().toISOString()),
            timestamp: item.timestamp || new Date().toISOString(),
            permalink: item.permalink || "https://www.instagram.com/maajankiwebtech/",
          }));
          cachedPosts = mapped;
          lastFetchAt = now;
          return mapped;
        }
      }
    } catch {
      // Fall through to public web profile check
    }
  }

  // 3. Public Instagram Web Profile Info (auto-updates if Instagram allows server request)
  try {
    const res = await fetch(
      "https://www.instagram.com/api/v1/users/web_profile_info/?username=maajankiwebtech",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
          "X-IG-App-ID": "936619743392459",
          Accept: "*/*",
        },
        signal: AbortSignal.timeout(5000),
        cache: "no-store",
      }
    );
    if (res.ok) {
      const json = await res.json();
      const edges = json?.data?.user?.edge_owner_to_timeline_media?.edges || [];
      if (edges.length > 0) {
        const mapped: InstagramPost[] = edges.slice(0, 12).map((edge: any) => {
          const node = edge.node;
          const ts = node.taken_at_timestamp
            ? new Date(node.taken_at_timestamp * 1000).toISOString()
            : new Date().toISOString();
          return {
            id: String(node.id || node.shortcode),
            shortcode: String(node.shortcode),
            type: node.is_video ? "Reel" : "Post",
            imageUrl: node.thumbnail_src || node.display_url,
            caption: node.edge_media_to_caption?.edges?.[0]?.node?.text || "",
            date: formatDateLabel(ts),
            timestamp: ts,
            permalink: `https://www.instagram.com/maajankiwebtech/p/${node.shortcode}/`,
          };
        });
        cachedPosts = mapped;
        lastFetchAt = now;
        return mapped;
      }
    }
  } catch {
    // Fall back to curated live snapshot from @maajankiwebtech
  }

  cachedPosts = FALLBACK_INSTAGRAM_POSTS;
  lastFetchAt = now;
  return FALLBACK_INSTAGRAM_POSTS;
}
