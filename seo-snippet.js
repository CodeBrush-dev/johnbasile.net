// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.johnbasile.net",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.johnbasile.net/","title_tag":"Jazz Guitarist New York | John Basile","meta_description":"New York jazz guitarist and media composer John Basile. Explore jazz recordings, albums and cues from Stringtime Productions for film, TV and media."},{"page_url":"https://www.johnbasile.net/about","title_tag":"Jazz Guitarist New York Bio | John Basile","meta_description":"Learn about New York jazz guitarist and media composer John Basile, his Boston jazz roots, albums, and improvisation-driven career."},{"page_url":"https://www.johnbasile.net/copy-of-film-cues","title_tag":"Jazz Albums New York | John Basile Music","meta_description":"Listen to jazz albums and recordings by New York guitarist and media composer John Basile, featuring tracks from Penny Lane, Amplitudes and more."},{"page_url":"https://www.johnbasile.net/general-5","title_tag":"Jazz Recordings NYC | John Basile Discography","meta_description":"Explore the NYC jazz recordings and albums of guitarist and media composer John Basile, including tributes, organ trios and solo guitar duets."},{"page_url":"https://www.johnbasile.net/film-scores","title_tag":"Film Cues New York | John Basile Cues","meta_description":"Discover New York film cues and original scores by media composer and jazz guitarist John Basile, featuring dramatic scenes and bespoke music."},{"page_url":"https://www.johnbasile.net/stringtime-productions","title_tag":"Stringtime Productions | John Basile Cues","meta_description":"Stringtime Productions offers one-stop library cues for films, commercials and media. Browse John Basile cues and jazz-infused production music."},{"page_url":"https://www.johnbasile.net/videos","title_tag":"Jazz Guitarist New York Videos | John Basile","meta_description":"Watch New York jazz guitarist and media composer John Basile perform Blue Bossa, Zingaro and more live jazz guitar videos."},{"page_url":"https://www.johnbasile.net/contact","title_tag":"Music Composer NYC Contact | John Basile","meta_description":"Contact New York jazz guitarist and music composer John Basile for performances, Stringtime Productions cues, and custom film scores."}],"keywords":["Jazz Guitarist New York","Media Composer New York","Jazz Music Boston","Stringtime Productions","Jazz Recordings NYC","John Basile Cues","Jazz Albums New York","Music Composer NYC","Jazz Improvisation Techniques","Film Cues New York"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "@id": "https://www.johnbasile.net/#musicgroup",
  "name": "John Basile",
  "url": "https://www.johnbasile.net/",
  "image": [
    "https://static.wixstatic.com/media/80f0e1_22edd8dfb54d42699d5aedc91bd3896c~mv2.jpg/v1/fill/w_442,h_540,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/019D1DB7-9D98-4D54-BE07-41EE45BEB042_1_2.jpg",
    "https://static.wixstatic.com/media/80f0e1_a0914e5ff8414f5eaa760889567f77b7~mv2.jpg/v1/fill/w_309,h_286,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Final%20John%20BasileCover_edited.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/80f0e1_c14a356201d444248dd418cf1cfecb62%7Emv2.png/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/80f0e1_c14a356201d444248dd418cf1cfecb62%7Emv2.png",
  "description": "Official site of New York City-based jazz guitarist, composer, and media producer John Basile. Features music production, discography, film cues, Stringtime Productions library, videos, and contact information.",
  "genre": [
    "Jazz",
    "Jazz Guitar"
  ],
  "foundingLocation": {
    "@type": "Place",
    "name": "New York City, NY"
  },
  "member": {
    "@type": "Person",
    "name": "John Basile",
    "description": "New York City-based jazz guitarist and composer, media composer/producer and founder of Stringtime Productions, LLC.",
    "sameAs": []
  },
  "sameAs": [],
  "makesOffer": {
    "@type": "Offer",
    "description": "One-stop library cues for films, commercials, and all media via Stringtime Productions. For licensing information please contact 914-261-0600.",
    "areaServed": {
      "@type": "Place",
      "name": "Worldwide"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
