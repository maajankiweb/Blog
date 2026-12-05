"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Cpu,
  ExternalLink,
  Flame,
  Globe,
  Handshake,
  Layers,
  Mail,
  Megaphone,
  Palette,
  Phone,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type { WPCategory, SidebarPost } from "@/lib/wordpress";
import { FALLBACK_INSTAGRAM_POSTS, type InstagramPost } from "@/lib/instagram";

export type { SidebarPost };

function decodeName(name: string): string {
  return name
    .replace(/&amp;/g, "&")
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .trim();
}

const SERVICES_LIST = [
  { label: "Technical SEO", icon: Search, href: "/contact" },
  { label: "Next.js Web Dev", icon: Code2, href: "/contact" },
  { label: "Headless WP", icon: Globe, href: "/contact" },
  { label: "E-Commerce", icon: ShoppingBag, href: "/products" },
  { label: "AI Automation", icon: Cpu, href: "/contact" },
  { label: "UI/UX & Brand", icon: Palette, href: "/contact" },
];

const CLIENTS_LIST = [
  { name: "BrewPluse POS", tag: "SaaS Platform" },
  { name: "MaaJanki WebTech", tag: "Digital Agency" },
  { name: "MJ Digital Store", tag: "Commerce" },
  { name: "Hostinger Cloud", tag: "Hosting Partner" },
  { name: "Razorpay India", tag: "Payments" },
  { name: "Next.js 16 Stack", tag: "Architecture" },
];

interface CategoryNode extends WPCategory {
  children: CategoryNode[];
}

function buildCategoryTree(categories: WPCategory[]): CategoryNode[] {
  const map = new Map<number, CategoryNode>();
  for (const cat of categories) {
    map.set(cat.id, { ...cat, children: [] });
  }
  const roots: CategoryNode[] = [];
  for (const node of map.values()) {
    if (node.parent && map.has(node.parent)) {
      map.get(node.parent)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

export interface BlogSidebarProps {
  categories?: WPCategory[];
  posts?: SidebarPost[];
  activeCategoryId?: number;
  onSelectCategory?: (categoryId?: number) => void;
  showCategories?: boolean;
  showPopularPosts?: boolean;
  showCallbackForm?: boolean;
  showServices?: boolean;
  showInstagram?: boolean;
  showServiceAd?: boolean;
  showClients?: boolean;
  showCalendar?: boolean;
  showContact?: boolean;
}

export default function BlogSidebar({
  categories = [],
  posts = [],
  activeCategoryId,
  onSelectCategory,
  showCategories = true,
  showPopularPosts = true,
  showCallbackForm = true,
  showServices = true,
  showInstagram = true,
  showServiceAd = true,
  showClients = true,
  showCalendar = true,
  showContact = true,
}: BlogSidebarProps) {
  // ── 1. Categories & Sub-Categories State ──────────────────────
  const [catsOpen, setCatsOpen] = useState(true);
  const categoryTree = useMemo(() => buildCategoryTree(categories), [categories]);
  const [expandedParents, setExpandedParents] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    for (const c of categories) {
      if (c.parent === 0) initial[c.id] = true;
    }
    return initial;
  });

  const toggleParentCat = (id: number) => {
    setExpandedParents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // ── 2. Popular Posts Carousel State ───────────────────────────
  const popularPosts = useMemo(() => posts.slice(0, 5), [posts]);
  const [popIndex, setPopIndex] = useState(0);

  // ── 3. Request a Call Back Form State ─────────────────────────
  const [cbName, setCbName] = useState("");
  const [cbEmail, setCbEmail] = useState("");
  const [cbMobile, setCbMobile] = useState("");
  const [cbService, setCbService] = useState("SEO Services");
  const [cbMessage, setCbMessage] = useState("");
  const [cbStatus, setCbStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [cbFeedback, setCbFeedback] = useState("");

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbStatus("submitting");
    setCbFeedback("");
    try {
      const res = await fetch("/api/callback/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cbName,
          email: cbEmail,
          mobile: cbMobile,
          service: cbService,
          message: cbMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCbStatus("error");
        setCbFeedback(data.error || "Please fill all required fields.");
        return;
      }
      setCbStatus("success");
      setCbFeedback(data.message || "Request submitted! We will call you back shortly.");
      setCbName("");
      setCbEmail("");
      setCbMobile("");
      setCbMessage("");
    } catch {
      setCbStatus("error");
      setCbFeedback("Network error. Please try again.");
    }
  };

  // ── 4. Live Instagram Posts State ─────────────────────────────
  const [igPosts, setIgPosts] = useState<InstagramPost[]>(FALLBACK_INSTAGRAM_POSTS);
  const [igIndex, setIgIndex] = useState(0);

  useEffect(() => {
    if (!showInstagram) return;
    let active = true;
    fetch("/api/instagram/")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.posts) && data.posts.length > 0) {
          setIgPosts(data.posts);
        }
      })
      .catch(() => {
        // Keep fallback posts
      });
    return () => {
      active = false;
    };
  }, [showInstagram]);

  // ── 5. Content Calendar State ─────────────────────────────────
  const [calDate, setCalDate] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState<number>(() => new Date().getDate());
  const [istClock, setIstClock] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        });
        setIstClock(`${formatted} IST`);
      } catch {
        setIstClock("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const calYear = calDate.getFullYear();
  const calMonth = calDate.getMonth();
  const monthLabel = calDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const firstDayOfWeek = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const postsByDay = useMemo(() => {
    const map = new Map<number, SidebarPost[]>();
    for (const p of posts) {
      const d = new Date(p.date);
      if (d.getFullYear() === calYear && d.getMonth() === calMonth) {
        const day = d.getDate();
        const list = map.get(day) || [];
        list.push(p);
        map.set(day, list);
      }
    }
    return map;
  }, [posts, calYear, calMonth]);

  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === calYear && today.getMonth() === calMonth;

  const selectedFullDate = new Date(calYear, calMonth, selectedDay).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
  const selectedDayPosts = postsByDay.get(selectedDay) || [];

  const activePopPost = popularPosts[popIndex];
  const activeIgPost = igPosts[igIndex] || igPosts[0];

  const renderCategoryNode = (node: CategoryNode, depth = 0) => {
    const isActive = activeCategoryId === node.id;
    const hasChildren = node.children.length > 0;
    const isExpanded = expandedParents[node.id] ?? true;

    const inner = (
      <>
        <span className="flex items-center gap-2.5 min-w-0">
          <span
            className={`w-4 h-4 rounded-[5px] border flex items-center justify-center shrink-0 transition-colors ${
              isActive
                ? "bg-[#DC2564] border-[#DC2564] text-white"
                : "border-slate-300 bg-white group-hover:border-[#DC2564]/60"
            }`}
          >
            {isActive && <Check className="w-3 h-3 stroke-[3]" />}
          </span>
          <span className="truncate">{decodeName(node.name)}</span>
        </span>
        <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
          {node.count}
        </span>
      </>
    );

    return (
      <div key={node.id} className={depth > 0 ? "pl-4 border-l border-slate-200 ml-2.5" : ""}>
        <div className="flex items-center gap-1">
          {onSelectCategory ? (
            <button
              type="button"
              onClick={() => onSelectCategory(node.id)}
              className={`group flex-1 flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors min-w-0 ${
                isActive
                  ? "bg-[#FDF2F5] text-[#DC2564] font-semibold"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {inner}
            </button>
          ) : (
            <Link
              href={`/category/${node.slug}`}
              className={`group flex-1 flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors min-w-0 ${
                isActive
                  ? "bg-[#FDF2F5] text-[#DC2564] font-semibold"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {inner}
            </Link>
          )}

          {hasChildren && (
            <button
              type="button"
              aria-label={`Toggle ${decodeName(node.name)} subcategories`}
              aria-expanded={isExpanded}
              onClick={() => toggleParentCat(node.id)}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-[#DC2564] hover:bg-slate-50 shrink-0"
            >
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="mt-0.5 space-y-0.5">
            {node.children.map((child) => renderCategoryNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. CATEGORIES & SUB-CATEGORIES WIDGET */}
      {showCategories && categoryTree.length > 0 && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <button
            type="button"
            onClick={() => setCatsOpen((v) => !v)}
            className="w-full flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-2.5 text-sm font-extrabold text-slate-900">
              <Layers className="w-4 h-4 text-[#DC2564]" />
              <span>Categories</span>
            </span>
            {catsOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {catsOpen && (
            <div className="mt-4 space-y-1">
              {onSelectCategory && (
                <button
                  type="button"
                  onClick={() => onSelectCategory(undefined)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    !activeCategoryId
                      ? "bg-[#FDF2F5] text-[#DC2564]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`w-4 h-4 rounded-[5px] border flex items-center justify-center ${
                        !activeCategoryId
                          ? "bg-[#DC2564] border-[#DC2564] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {!activeCategoryId && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span>All Topics</span>
                  </span>
                </button>
              )}

              {categoryTree.map((node) => renderCategoryNode(node, 0))}
            </div>
          )}
        </div>
      )}

      {/* 2. POPULAR POSTS CAROUSEL WIDGET */}
      {showPopularPosts && popularPosts.length > 0 && activePopPost && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Flame className="w-4 h-4 text-[#DC2564]" />
              <span>Popular Posts</span>
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous popular post"
                disabled={popIndex === 0}
                onClick={() => setPopIndex((i) => Math.max(0, i - 1))}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#DC2564] hover:text-[#DC2564] disabled:opacity-35 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next popular post"
                disabled={popIndex >= popularPosts.length - 1}
                onClick={() =>
                  setPopIndex((i) => Math.min(popularPosts.length - 1, i + 1))
                }
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#DC2564] hover:text-[#DC2564] disabled:opacity-35 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <Link
            href={`/blog/${activePopPost.slug}`}
            className="group block bg-slate-50 border border-slate-200/80 hover:border-[#DC2564]/45 rounded-xl overflow-hidden transition-all"
          >
            {activePopPost.imageUrl && (
              <div className="relative aspect-[16/10] w-full bg-slate-200 overflow-hidden">
                <Image
                  src={activePopPost.imageUrl}
                  alt={activePopPost.title}
                  fill
                  sizes="320px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-4">
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FDF2F5] text-[#DC2564] mb-2">
                {activePopPost.categoryName}
              </span>
              <h4 className="font-bold text-sm text-slate-900 line-clamp-2 group-hover:text-[#DC2564] transition-colors leading-snug mb-3">
                {activePopPost.title}
              </h4>
              <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                <span suppressHydrationWarning>
                  {new Date(activePopPost.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="w-7 h-7 rounded-full border border-[#DC2564]/40 text-[#DC2564] group-hover:bg-[#DC2564] group-hover:text-white flex items-center justify-center transition-colors">
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* 3. REQUEST A CALL BACK WIDGET */}
      {showCallbackForm && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 mb-4">
            <Send className="w-4 h-4 text-[#DC2564]" />
            <span>Request a Call Back</span>
          </h3>
          <form
            onSubmit={handleCallbackSubmit}
            className="space-y-3"
            {...({
              toolname: "request_callback",
              tooldescription: "Request a callback from MJ Digital Agency for SEO, Web Development, or Digital Marketing services.",
            } as any)}
          >
            <input
              type="text"
              required
              maxLength={60}
              placeholder="Name *"
              value={cbName}
              onChange={(e) => setCbName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#DC2564] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors"
            />
            <input
              type="email"
              required
              placeholder="Email ID *"
              value={cbEmail}
              onChange={(e) => setCbEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#DC2564] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors"
            />
            <input
              type="tel"
              required
              maxLength={15}
              placeholder="Mobile No *"
              value={cbMobile}
              onChange={(e) => setCbMobile(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#DC2564] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors"
            />
            <select
              value={cbService}
              onChange={(e) => setCbService(e.target.value)}
              aria-label="Choose Service"
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#DC2564] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 outline-none transition-colors"
            >
              <option value="SEO Services">SEO Services</option>
              <option value="Web Development">Web Development (Next.js / WP)</option>
              <option value="PPC / Google Ads">PPC / Google Ads</option>
              <option value="Social Media Marketing">Social Media Marketing</option>
              <option value="Branding & Graphic Design">Branding &amp; Graphic Design</option>
              <option value="Content Writing">Content Writing</option>
              <option value="Other">Other</option>
            </select>
            <textarea
              rows={3}
              maxLength={200}
              placeholder="Your Message"
              value={cbMessage}
              onChange={(e) => setCbMessage(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#DC2564] rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 outline-none transition-colors resize-none"
            />
            {cbFeedback && (
              <p
                className={`text-xs font-medium ${
                  cbStatus === "success" ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {cbFeedback}
              </p>
            )}
            <button
              type="submit"
              disabled={cbStatus === "submitting"}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#DC2564] hover:bg-[#B81D52] disabled:opacity-60 text-white font-extrabold text-xs transition-colors shadow-xs"
            >
              <span>{cbStatus === "submitting" ? "Sending..." : "Submit Now"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* 4. OUR SERVICES 2-COL GRID WIDGET */}
      {showServices && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 mb-4">
            <Megaphone className="w-4 h-4 text-[#DC2564]" />
            <span>Our Services</span>
          </h3>
          <div className="grid grid-cols-2 gap-2.5 mb-3.5">
            {SERVICES_LIST.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.label}
                  href={srv.href}
                  className="bg-slate-50 hover:bg-[#FDF2F5] border border-slate-200/80 hover:border-[#DC2564]/40 rounded-xl p-3 flex flex-col items-center text-center gap-1.5 transition-all hover:-translate-y-0.5 group"
                >
                  <Icon className="w-4 h-4 text-[#DC2564]" />
                  <span className="text-xs font-semibold text-slate-800 group-hover:text-[#DC2564]">
                    {srv.label}
                  </span>
                </Link>
              );
            })}
          </div>
          <Link
            href="/contact"
            className="block w-full text-center py-2.5 px-4 rounded-xl bg-[#FDF2F5] border border-[#FBCFE8] text-[#DC2564] hover:bg-[#DC2564] hover:text-white font-bold text-xs transition-colors"
          >
            View All Services →
          </Link>
        </div>
      )}

      {/* 5. LIVE INSTAGRAM COMPLETE POST WIDGET (@maajankiwebtech) */}
      {showInstagram && activeIgPost && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <FaInstagram className="w-4 h-4 text-[#DC2743]" />
              <span>Instagram Posts</span>
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous Instagram post"
                onClick={() =>
                  setIgIndex((i) => (i - 1 + igPosts.length) % igPosts.length)
                }
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#DC2743] hover:text-[#DC2743] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next Instagram post"
                onClick={() => setIgIndex((i) => (i + 1) % igPosts.length)}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:border-[#DC2743] hover:text-[#DC2743] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 rounded-xl overflow-hidden">
            {/* Square 1:1 Actual Instagram Post Image */}
            <a
              href={activeIgPost.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative aspect-square w-full bg-slate-900 overflow-hidden group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeIgPost.imageUrl}
                alt={`Instagram post by @maajankiwebtech (${activeIgPost.shortcode})`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-black/70 text-white backdrop-blur-xs px-2.5 py-1 rounded-full">
                <FaInstagram className="w-3 h-3 text-[#f09433]" />
                <span>{activeIgPost.type}</span>
              </span>
            </a>

            {/* Post Footer (Only Post, No Caption) */}
            <div className="p-3.5 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-[#DC2743]" />
                <span>{activeIgPost.date}</span>
              </span>
              <a
                href={activeIgPost.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#DC2743] hover:underline"
              >
                <span>Open Post</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <a
            href="https://www.instagram.com/maajankiwebtech/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-white font-extrabold text-[11px] tracking-wider uppercase shadow-sm hover:opacity-95 transition-opacity bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888]"
          >
            <FaInstagram className="w-3.5 h-3.5" />
            <span>Follow @maajankiwebtech</span>
          </a>
        </div>
      )}

      {/* 6. SERVICE ADVERTISEMENT POST WIDGET */}
      {showServiceAd && (
        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl overflow-hidden shadow-md text-white">
          <div className="text-center py-1.5 border-b border-slate-800 text-[10px] font-bold tracking-[0.18em] uppercase text-slate-400">
            Advertisement
          </div>
          <div className="p-5 space-y-3.5">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#FBCFE8] bg-[#DC2564]/20 border border-[#DC2564]/30 px-2.5 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              <span>Agency Services</span>
            </div>
            <h4 className="font-black text-base leading-snug">
              Need a High-Converting Next.js Website or Technical SEO Audit?
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Launch a fast, SEO-ready website, headless WordPress platform, or digital store engineered by MJ Digital.
            </p>
            <div className="pt-1 flex items-center gap-2.5">
              <Link
                href="/contact"
                className="flex-1 text-center py-2.5 px-3.5 rounded-xl bg-[#DC2564] hover:bg-[#B81D52] text-white font-bold text-xs transition-colors"
              >
                Book Free Consultation
              </Link>
              <a
                href="https://maajankiwebtech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors"
              >
                Agency ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 7. OUR CLIENTS & ECOSYSTEM 2x3 GRID WIDGET */}
      {showClients && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 mb-4">
            <Handshake className="w-4 h-4 text-[#DC2564]" />
            <span>Our Clients &amp; Stack</span>
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {CLIENTS_LIST.map((client) => (
              <div
                key={client.name}
                className="bg-slate-50 border border-slate-200/80 hover:border-[#DC2564]/40 rounded-xl p-3 flex flex-col items-center justify-center text-center transition-colors"
              >
                <span className="text-xs font-extrabold text-slate-900 leading-tight">
                  {client.name}
                </span>
                <span className="text-[10px] font-medium text-slate-500 mt-0.5">
                  {client.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. CONTENT CALENDAR WIDGET */}
      {showCalendar && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <CalendarIcon className="w-4 h-4 text-[#DC2564]" />
              <span>Content Calendar</span>
            </h3>
            <span
              suppressHydrationWarning
              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#DC2564] bg-[#FDF2F5] border border-[#FBCFE8] px-2.5 py-0.5 rounded-full shrink-0"
            >
              <Clock className="w-3 h-3" />
              <span>{istClock || "IST"}</span>
            </span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => {
                setCalDate(new Date(calYear, calMonth - 1, 1));
                setSelectedDay(1);
              }}
              className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-[#DC2564] hover:bg-[#FDF2F5] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-extrabold text-slate-900">
              {monthLabel}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => {
                setCalDate(new Date(calYear, calMonth + 1, 1));
                setSelectedDay(1);
              }}
              className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center text-[#DC2564] hover:bg-[#FDF2F5] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i} className="text-[10px] font-bold text-slate-400 py-1">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} className="aspect-square" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const hasPosts = postsByDay.has(day);
              const isSelected = selectedDay === day;
              const isToday = isCurrentMonth && today.getDate() === day;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`aspect-square rounded-lg text-[11px] font-semibold flex flex-col items-center justify-center relative transition-colors border ${
                    isSelected
                      ? "bg-[#FDF2F5] border-[#DC2564] text-[#DC2564] font-bold"
                      : isToday
                        ? "bg-slate-100 border-slate-300 text-slate-900 font-bold"
                        : "bg-slate-50/70 border-slate-100 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span>{day}</span>
                  {hasPosts && (
                    <span className="w-1 h-1 rounded-full bg-[#DC2564] absolute bottom-1" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-4 text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#DC2564]" />
              <span>Post published</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span>Today</span>
            </span>
          </div>

          <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <p className="text-[11px] font-bold text-slate-900">
              {selectedFullDate}
            </p>
            {selectedDayPosts.length > 0 ? (
              <div className="space-y-1">
                {selectedDayPosts.map((p) => (
                  <Link
                    key={p.id}
                    href={`/blog/${p.slug}`}
                    className="block text-xs font-medium text-[#DC2564] hover:underline line-clamp-1"
                  >
                    → {p.title}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                No dispatches published on this day.
              </p>
            )}
            <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                  selectedDayPosts[0]
                    ? `Read: ${selectedDayPosts[0].title}`
                    : "MJ Digital Blog & Consultation"
                )}&dates=${`${calYear}${String(calMonth + 1).padStart(2, "0")}${String(selectedDay).padStart(2, "0")}`}/${`${calYear}${String(calMonth + 1).padStart(2, "0")}${String(selectedDay).padStart(2, "0")}`}&details=${encodeURIComponent(
                  selectedDayPosts[0]
                    ? `https://blog.maajankiwebtech.com/blog/${selectedDayPosts[0].slug}`
                    : "https://blog.maajankiwebtech.com"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#DC2564] hover:underline"
              >
                <CalendarIcon className="w-3 h-3" />
                <span>Add to Google Calendar</span>
              </a>
              <a
                href={`https://calendar.google.com/calendar/r?cid=${encodeURIComponent(
                  "https://blog.maajankiwebtech.com/api/calendar.ics"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 hover:text-slate-800"
              >
                <span>Sync Feed</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 9. CONTACT & SOCIALS WIDGET */}
      {showContact && (
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900">
            Connect With MJ Digital
          </h3>
          <div className="space-y-2 text-xs">
            <a
              href="mailto:info@maajankiwebtech.com"
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 hover:border-[#DC2564]/40 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#DC2564] shrink-0" />
              <span className="truncate font-medium">info@maajankiwebtech.com</span>
            </a>
            <a
              href="tel:+919006543913"
              className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 hover:border-[#DC2564]/40 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#DC2564] shrink-0" />
              <span className="font-medium">+91-9006543913</span>
            </a>
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            {[
              {
                label: "Instagram",
                href: "https://www.instagram.com/maajankiwebtech/",
                icon: FaInstagram,
              },
              {
                label: "YouTube",
                href: "https://www.youtube.com/@Ashishkmj",
                icon: FaYoutube,
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/company/maajankiwebtech",
                icon: FaLinkedinIn,
              },
              {
                label: "Facebook",
                href: "https://www.facebook.com/maajankiwebtechllp",
                icon: FaFacebookF,
              },
              {
                label: "X",
                href: "https://twitter.com/maajankiwebtech",
                icon: FaXTwitter,
              },
            ].map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="w-9 h-9 rounded-full bg-[#14213D] hover:bg-[#DC2564] text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
