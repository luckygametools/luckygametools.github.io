// Shared JavaScript for Lucky Game Tools.
var downloadUrl = "javascript:void(0);";
var downloadUrl1 = "https://gofile.io/d/bUXo6x9Q";
var downloadUrl2 = "https://ranoz.gg/file/gz4D1EI2";
var downloadUrl3 = "https://mega.nz/file/L0pFxayB#p7Gq2FElTA0VXNovkYvd5oXKUaCD0otgaruD6plpsFI";
var downloadUrl4 = "https://share.feijipan.com/s/Tf7JLmpK";
var downloadUrl5 = "https://pan.xunlei.com/s/VOnMw7z6sJRTnLXvW6uJwTKxA1?pwd=ncg3";

const friendLinks = [
  { name: "Telegram", url: "https://t.me/luckygametools" },
  { name: "Discord", url: "https://discord.gg/X4MTpDbcpT" },
  { name: "Youtube", url: "https://www.youtube.com/@GameToolsLucky" },
  { name: "BaiLuAI", url: "https://bailucode.com" },
  { name: "YuCursorTool", url: "https://970410.xyz/" },
  { name: "WePlayPower", url: "https://www.weplaypower.com/" }
];

const adsenseClient = "ca-pub-7261994485465423";
// Paste your Google AdSense Ad Unit Slot IDs below (Display / In-article / Multiplex) to activate
// high-viewability manual placements alongside Auto Ads. Empty slots remain safely inactive.
const manualAdSlots = Object.assign({
  contentTop: "",       // Responsive Display / In-article after 1st safe section
  contentMid: "",       // Responsive Display / In-article mid-page (lazy-loaded on scroll)
  contentBottom: "",    // Responsive Display before footer (lazy-loaded on scroll)
  toolBottom: "",       // Responsive Display below tool output, spaced away from inputs
  multiplexBottom: ""   // Multiplex (autorelaxed) grid before footer (lazy-loaded on scroll)
}, window.LGT_AD_SLOTS || {});

const AD_BLOCKED_PATH_PATTERN = /(?:^|\/)(?:patches(?:_en|_zh)?|privacy(?:_en|_zh)?|activety(?:_en|_zh)?|design-preview)\.html$/i;

const customFontFamily = "\"NanoDyongChyangSong CN 24\"";

function getSiteRootPrefix() {
  const path = location.pathname.replace(/\\/g, "/");
  return /\/(?:guides|features|tools)\//i.test(path) ? "../" : "";
}

function isZhPage() {
  const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
  const path = location.pathname.toLowerCase();
  return htmlLang.startsWith("zh") || /_zh\.html$|devlog\.html$/i.test(path);
}

function isAdDisabledPage() {
  if (AD_BLOCKED_PATH_PATTERN.test(location.pathname)) {
    return true;
  }

  const robotsMeta = document.querySelector("meta[name='robots']");
  const robotsContent = robotsMeta ? robotsMeta.getAttribute("content") || "" : "";

  if (document.documentElement.dataset.lgtAds === "off" || /\bnoindex\b/i.test(robotsContent)) {
    return true;
  }

  return false;
}

function runAfterFirstPaint(callback, timeout, delay) {
  const schedule = () => {
    const run = () => {
      try {
        Promise.resolve(callback()).catch(error => console.warn("Deferred task skipped:", error));
      } catch (error) {
        console.warn("Deferred task skipped:", error);
      }
    };
    const delayedRun = () => window.setTimeout(run, delay || 0);

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(delayedRun, { timeout: timeout || 1600 });
      return;
    }

    window.requestAnimationFrame(() => {
      window.setTimeout(run, delay || 0);
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schedule, { once: true });
    return;
  }

  schedule();
}

function waitForFontStylesheet(link) {
  return new Promise(resolve => {
    if (link.rel === "stylesheet" || link.dataset.lgtFontLoaded === "true") {
      resolve();
      return;
    }

    const done = () => {
      link.dataset.lgtFontLoaded = "true";
      resolve();
    };

    link.addEventListener("load", done, { once: true });
    link.addEventListener("error", done, { once: true });
  });
}

async function initDeferredFont() {
  const fontLinks = Array.from(document.querySelectorAll("link[href*='fontsapi.zeoseven.com'], link[href*='fontsapi-storage.zeoseven.com']"));

  if (!fontLinks.length || document.documentElement.classList.contains("lgt-font-ready")) {
    return;
  }

  document.documentElement.classList.add("lgt-font-deferred");

  await Promise.race([
    Promise.all(fontLinks.map(waitForFontStylesheet)),
    new Promise(resolve => window.setTimeout(resolve, 3200))
  ]);

  if (document.fonts && document.fonts.load) {
    const loaded = await Promise.race([
      document.fonts.load(`1em ${customFontFamily}`)
        .then(fonts => fonts.length > 0 && document.fonts.check(`1em ${customFontFamily}`))
        .catch(() => false),
      new Promise(resolve => window.setTimeout(() => resolve(false), 1800))
    ]);

    if (!loaded) {
      return;
    }
  }

  document.documentElement.classList.add("lgt-font-ready");
}

function googleTranslateElementInit() {
  const target = document.getElementById("google_translate_element");
  if (target && window.google && google.translate) {
    new google.translate.TranslateElement({ pageLanguage: "en" }, "google_translate_element");
  }
}

function copyEmail(thiz, email) {
  if (!navigator.clipboard) {
    return;
  }

  navigator.clipboard.writeText(email).then(() => {
    const tooltip = thiz.firstElementChild;
    if (!tooltip) {
      return;
    }

    const oldTooltipText = tooltip.textContent;
    tooltip.textContent = "Copied!";

    setTimeout(() => {
      tooltip.textContent = oldTooltipText;
    }, 2000);
  });
}

function initAnimatedBackground() {
  const container = document.querySelector(".twp");
  const Tw = window.TWallpaper && (window.TWallpaper.default || window.TWallpaper);

  if (!container || container.id === "tw-container" || !Tw) {
    return;
  }

  const setCanvasSize = () => {
    if (Tw.prototype) {
      Tw.prototype.width = Math.max(80, Math.floor(window.innerWidth / 12));
      Tw.prototype.height = Math.max(80, Math.floor(window.innerHeight / 12));
    }
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  const lowerPowerDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const shouldAnimate = !reducedMotion && !saveData && !lowerPowerDevice;

  const options = {
    fps: shouldAnimate ? 24 : 15,
    tails: shouldAnimate ? 64 : 40,
    animate: false,
    scrollAnimate: false,
    colors: ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b"],
    pattern: {
      image: "games.svg",
      background: "transparent",
      blur: 0,
      opacity: 0.34,
      mask: false
    }
  };

  const render = () => {
    setCanvasSize();
    container.innerHTML = "";
    const tw = new Tw(container, options);
    tw.init();
  };

  render();

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 200);
  });
}

function initDownloadLinks() {
  const links = {
    download: downloadUrl,
    download1: downloadUrl1,
    download2: downloadUrl2,
    download3: downloadUrl3,
    download4: downloadUrl4,
    download5: downloadUrl5
  };

  Object.entries(links).forEach(([id, url]) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = url;
    }
  });
}

function initImageModal() {
  let modal = document.getElementById("imageModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "imageModal";
    modal.className = "modal";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "close";
    closeBtn.setAttribute("aria-label", "Close image preview");
    closeBtn.innerHTML = "&times;";

    const modalImg = document.createElement("img");
    modalImg.className = "modal-content";
    modalImg.id = "modalImage";
    modalImg.alt = "Image preview";

    modal.appendChild(closeBtn);
    modal.appendChild(modalImg);
    document.body.appendChild(modal);
  }

  const modalImg = document.getElementById("modalImage");
  const close = modal.querySelector(".close");
  if (!modalImg || !close) {
    return;
  }

  document.addEventListener("click", function(e) {
    const target = e.target;
    if (target && target.tagName === "IMG" && !target.classList.contains("modal-content")) {
      modal.style.display = "flex";
      modalImg.src = target.dataset.fullsize || target.src;
    }
  });

  close.addEventListener("click", function() {
    modal.style.display = "none";
  });

  modal.addEventListener("click", function(e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      modal.style.display = "none";
    }
  });
}

function initFriendLinks() {
  const footer = document.getElementsByTagName("footer")[0];
  if (!footer || footer.querySelector(".friend-links")) {
    return;
  }

  const linkContainer = document.createElement("div");
  linkContainer.className = "friend-links";
  linkContainer.style.marginTop = "10px";
  linkContainer.appendChild(document.createTextNode("Link: "));

  friendLinks.forEach(link => {
    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.name;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.margin = "0 8px";
    a.style.color = "#99ccff";
    a.style.textDecoration = "none";
    a.addEventListener("mouseover", () => a.style.textDecoration = "underline");
    a.addEventListener("mouseout", () => a.style.textDecoration = "none");
    linkContainer.appendChild(a);
  });

  footer.appendChild(linkContainer);
}

function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navbarToggle = document.getElementById("navbarToggle");
  const navbarCollapse = document.getElementById("navbarCollapse");

  if (navbar) {
    let isScrolled = null;
    let ticking = false;
    const updateScrolledState = () => {
      ticking = false;
      const nextScrolled = window.scrollY > 50;
      if (nextScrolled !== isScrolled) {
        navbar.classList.toggle("scrolled", nextScrolled);
        isScrolled = nextScrolled;
      }
    };
    const requestUpdate = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrolledState);
      }
    };

    updateScrolledState();
    window.addEventListener("scroll", requestUpdate, { passive: true });
  }

  if (navbarToggle && navbarCollapse) {
    navbarToggle.addEventListener("click", () => {
      const isActive = navbarToggle.classList.toggle("active");
      navbarCollapse.classList.toggle("active", isActive);
      navbarToggle.setAttribute("aria-expanded", String(isActive));
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navbarToggle.classList.remove("active");
        navbarCollapse.classList.remove("active");
        navbarToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

function initGoogleTranslateBannerOffset() {
  const root = document.documentElement;
  let lastHeight = -1;

  const getBannerHeight = () => {
    const candidates = Array.from(document.querySelectorAll("iframe.goog-te-banner-frame, iframe.skiptranslate, .goog-te-banner-frame"));
    const banner = candidates.find(element => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      return style.display !== "none" && style.visibility !== "hidden" && rect.height > 20 && rect.width > 100 && rect.top <= 8;
    });

    if (banner) {
      return Math.ceil(banner.getBoundingClientRect().height);
    }

    const bodyTop = parseInt(document.body.style.top || "0", 10);
    return Number.isFinite(bodyTop) && bodyTop > 20 ? bodyTop : 0;
  };

  const updateOffset = () => {
    const nextHeight = getBannerHeight();
    if (nextHeight === lastHeight) {
      if (nextHeight > 0 && document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px";
      }
      return;
    }

    lastHeight = nextHeight;
    root.style.setProperty("--lgt-translate-banner-height", `${nextHeight}px`);
    root.classList.toggle("lgt-translate-banner", nextHeight > 0);

    if (nextHeight > 0) {
      document.body.style.top = "0px";
    }
  };

  updateOffset();

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(updateOffset);
    resizeObserver.observe(document.body);
  }

  const mutationObserver = new MutationObserver(updateOffset);
  mutationObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["style", "class"]
  });

  window.addEventListener("resize", updateOffset, { passive: true });
  window.setTimeout(updateOffset, 500);
  window.setTimeout(updateOffset, 1500);
  window.setTimeout(updateOffset, 3000);
}

function initDuelVisualHover() {
  const root = document.documentElement;

  if (!root.classList.contains("lgt-duel-visual")) {
    return;
  }

  const media = window.matchMedia("(min-width: 1440px) and (min-height: 641px) and (hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let rafId = 0;
  let pointerX = -1;
  let pointerY = -1;

  const clearHover = () => {
    root.classList.remove("lgt-duel-hover-left", "lgt-duel-hover-right");
  };

  const getTranslateBannerHeight = () => {
    const value = window.getComputedStyle(root).getPropertyValue("--lgt-translate-banner-height");
    const height = parseFloat(value);
    return Number.isFinite(height) ? height : 0;
  };

  const updateHover = () => {
    rafId = 0;

    if (!media.matches || reducedMotion.matches) {
      clearHover();
      return;
    }

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let layerWidth = Math.min(Math.max(300, viewportWidth * 0.2), 390);
    let sideOffset = Math.max(0, (viewportWidth - 1200) / 2 - layerWidth);
    let edgeBleed = 36;
    let innerReach = 0;

    if (viewportWidth >= 2560) {
      layerWidth = Math.min(Math.max(640, viewportWidth * 0.28), 760);
      sideOffset = 0;
      edgeBleed = 72;
      innerReach = Math.min(Math.max(150, viewportWidth * 0.07), 220);
    } else if (viewportWidth >= 2200) {
      layerWidth = Math.min(Math.max(480, viewportWidth * 0.25), 640);
      sideOffset = 0;
      edgeBleed = 56;
      innerReach = Math.min(Math.max(110, viewportWidth * 0.055), 160);
    } else if (viewportWidth >= 1920) {
      layerWidth = Math.min(Math.max(480, viewportWidth * 0.25), 640);
      sideOffset = 0;
      edgeBleed = 56;
      innerReach = Math.min(Math.max(80, viewportWidth * 0.05), 120);
    }

    const layerTop = 90 + getTranslateBannerHeight();
    const magnet = 56;

    const inVerticalRange = pointerY >= layerTop && pointerY <= viewportHeight;
    const inLeftRange = pointerX >= Math.max(0, sideOffset - edgeBleed) && pointerX <= sideOffset + layerWidth + innerReach + magnet;
    const rightStart = viewportWidth - sideOffset - layerWidth - innerReach - magnet;
    const rightEnd = Math.min(viewportWidth, viewportWidth - sideOffset + edgeBleed);
    const inRightRange = pointerX >= rightStart && pointerX <= rightEnd;

    root.classList.toggle("lgt-duel-hover-left", inVerticalRange && inLeftRange);
    root.classList.toggle("lgt-duel-hover-right", inVerticalRange && inRightRange);
  };

  const scheduleHoverUpdate = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!rafId) {
      rafId = window.requestAnimationFrame(updateHover);
    }
  };

  window.addEventListener("pointermove", scheduleHoverUpdate, { passive: true });
  window.addEventListener("pointerleave", clearHover, { passive: true });
  window.addEventListener("blur", clearHover);
  media.addEventListener("change", clearHover);
  reducedMotion.addEventListener("change", clearHover);
}

function initScrollPerformanceMode() {
  const root = document.documentElement;
  let scrollTimer;

  const markScrolling = () => {
    if (!root.classList.contains("lgt-is-scrolling")) {
      root.classList.add("lgt-is-scrolling");
    }

    clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(() => {
      root.classList.remove("lgt-is-scrolling");
    }, 160);
  };

  window.addEventListener("scroll", markScrolling, { passive: true });
  window.addEventListener("wheel", markScrolling, { passive: true });
  window.addEventListener("touchmove", markScrolling, { passive: true });
}

function loadAdSense() {
  if (isAdDisabledPage()) {
    return;
  }

  const srcPrefix = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
  const hasAdSense = Array.from(document.scripts).some(script => script.src && script.src.startsWith(srcPrefix));

  if (hasAdSense) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `${srcPrefix}?client=${adsenseClient}`;
  document.head.appendChild(script);
}

function createManualAd(slotName, className, options) {
  const slot = manualAdSlots[slotName];

  if (!slot) {
    return null;
  }

  const opts = options || {};
  const format = opts.format || "auto";
  const wrapper = document.createElement("aside");
  wrapper.className = `lgt-ad-slot ${className || ""}`.trim();
  wrapper.setAttribute("aria-label", "Advertisement");
  wrapper.dataset.lgtSlotName = slotName;

  const label = document.createElement("span");
  label.className = "lgt-ad-label";
  label.textContent = isZhPage() ? "廣告" : "Advertisement";

  const ad = document.createElement("ins");
  ad.className = "adsbygoogle";
  ad.style.display = "block";
  ad.dataset.adClient = adsenseClient;
  ad.dataset.adSlot = slot;
  ad.dataset.adFormat = format;

  if (format === "auto") {
    ad.dataset.fullWidthResponsive = "true";
  }

  wrapper.appendChild(label);
  wrapper.appendChild(ad);

  return wrapper;
}

function watchAdFillStatus(wrapper) {
  const ins = wrapper && wrapper.querySelector("ins.adsbygoogle");
  if (!ins || !("MutationObserver" in window)) {
    return;
  }

  const checkStatus = () => {
    if (ins.getAttribute("data-ad-status") === "unfilled") {
      wrapper.classList.add("lgt-ad-slot--collapsed");
    }
  };

  const observer = new MutationObserver(checkStatus);
  observer.observe(ins, { attributes: true, attributeFilter: ["data-ad-status"] });
  checkStatus();
}

function pushManualAd(wrapper) {
  if (!wrapper || wrapper.dataset.lgtPushed === "true") {
    return;
  }

  wrapper.dataset.lgtPushed = "true";
  watchAdFillStatus(wrapper);

  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  } catch (error) {
    console.warn("AdSense ad request skipped:", error);
  }
}

function scheduleManualAdPush(wrapper, lazy) {
  if (!wrapper) {
    return;
  }

  if (!lazy || !("IntersectionObserver" in window)) {
    pushManualAd(wrapper);
    return;
  }

  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      pushManualAd(wrapper);
    }
  }, { rootMargin: "350px 0px" });

  observer.observe(wrapper);
}

function insertAdAfter(target, ad, lazy) {
  if (!target || !ad || ad.dataset.lgtInserted === "true") {
    return;
  }

  target.insertAdjacentElement("afterend", ad);
  ad.dataset.lgtInserted = "true";
  scheduleManualAdPush(ad, lazy);
}

function insertAdBefore(target, ad, lazy) {
  if (!target || !ad || ad.dataset.lgtInserted === "true") {
    return;
  }

  target.insertAdjacentElement("beforebegin", ad);
  ad.dataset.lgtInserted = "true";
  scheduleManualAdPush(ad, lazy);
}

function initManualAdSlots() {
  if (isAdDisabledPage()) {
    return;
  }

  if (document.documentElement.dataset.lgtAdsInitialized === "true") {
    return;
  }

  document.documentElement.dataset.lgtAdsInitialized = "true";

  const hasConfiguredSlot = Object.values(manualAdSlots).some(Boolean);
  if (!hasConfiguredSlot) {
    return;
  }

  loadAdSense();

  const isToolPage = location.pathname.includes("/tools/");
  const container = document.querySelector(".container.content, .main-content .container, body > .container");

  if (!container) {
    return;
  }

  if (isToolPage) {
    const toolAnchor = container.querySelector(".main-grid, .info, .card:last-child") || container.lastElementChild;
    insertAdAfter(toolAnchor, createManualAd("toolBottom", "lgt-ad-slot--tool"), false);
    return;
  }

  const sections = Array.from(container.querySelectorAll(":scope > .section, :scope > .download-section"));
  const safeSections = sections.filter(section => !section.classList.contains("download-section"));

  const firstSafeSection = safeSections[0];
  const midIndex = safeSections.length >= 4 ? Math.floor(safeSections.length / 2) : -1;
  const midSafeSection = midIndex > 0 ? safeSections[midIndex] : null;
  const lastSafeSection = safeSections.length >= 3 ? safeSections[safeSections.length - 1] : null;

  insertAdAfter(firstSafeSection, createManualAd("contentTop", "lgt-ad-slot--content"), false);

  if (midSafeSection && midSafeSection !== firstSafeSection && midSafeSection !== lastSafeSection) {
    insertAdAfter(midSafeSection, createManualAd("contentMid", "lgt-ad-slot--content"), true);
  }

  if (lastSafeSection && lastSafeSection !== firstSafeSection && lastSafeSection !== midSafeSection) {
    insertAdAfter(lastSafeSection, createManualAd("contentBottom", "lgt-ad-slot--content"), true);
  }

  const footer = container.querySelector("footer") || document.querySelector("footer");
  if (footer && manualAdSlots.multiplexBottom) {
    insertAdBefore(
      footer,
      createManualAd("multiplexBottom", "lgt-ad-slot--multiplex", { format: "autorelaxed" }),
      true
    );
  }
}

function initLegalFooter() {
  const path = location.pathname.replace(/\\/g, "/");
  if (/(?:^|\/)(?:activety(?:_en|_zh)?|design-preview|privacy(?:_en|_zh)?|404)\.html$/i.test(path)) {
    return;
  }

  const prefix = getSiteRootPrefix();
  const zh = isZhPage();
  const privacyHref = `${prefix}${zh ? "privacy_zh.html" : "privacy_en.html"}`;
  const homeHref = `${prefix}${zh ? "README_zh.html" : "README_en.html"}`;
  const guidesHref = `${prefix}${zh ? "guides/index_zh.html" : "guides/index_en.html"}`;
  const toolsHref = `${prefix}${zh ? "tools/index_zh.html" : "tools/index_en.html"}`;

  let footer = document.querySelector("footer");
  if (!footer) {
    const host = document.querySelector(".container.content, .main-content .container, body > .container") || document.body;
    footer = document.createElement("footer");
    footer.style.textAlign = "center";
    footer.style.marginTop = "32px";
    footer.style.padding = "16px 0 8px";
    footer.style.color = "rgba(199, 213, 224, 0.78)";
    const copy = document.createElement("p");
    copy.textContent = "© 2024-2026 LuckyGameTools";
    footer.appendChild(copy);
    host.appendChild(footer);
  }

  if (footer.querySelector(".lgt-footer-legal") || footer.querySelector("a[href*='privacy_']")) {
    return;
  }

  const legal = document.createElement("div");
  legal.className = "lgt-footer-legal";

  const links = [
    { href: homeHref, text: zh ? "首頁" : "Home" },
    { href: guidesHref, text: zh ? "資料庫" : "Guides" },
    { href: toolsHref, text: zh ? "工具箱" : "Tools" },
    { href: privacyHref, text: zh ? "隱私權政策" : "Privacy Policy" }
  ];

  links.forEach((item, index) => {
    if (index > 0) {
      legal.appendChild(document.createTextNode("·"));
    }
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.text;
    legal.appendChild(a);
  });

  footer.appendChild(legal);
}

function initDiscoveryStrip() {
  if (isAdDisabledPage()) {
    return;
  }

  const container = document.querySelector(".container.content, .main-content .container, body > .container");
  if (!container || container.querySelector(".lgt-discovery-strip")) {
    return;
  }

  const prefix = getSiteRootPrefix();
  const zh = isZhPage();
  const currentPath = location.pathname.replace(/\\/g, "/").toLowerCase();

  const pool = zh
    ? [
        { path: "tools/appid-lookup_zh.html", tag: "線上工具", title: "Steam AppID 反查工具" },
        { path: "tools/steamid_zh.html", tag: "線上工具", title: "SteamID 查詢與多格式轉換" },
        { path: "tools/steamid32-64_zh.html", tag: "線上工具", title: "SteamID64 / SteamID32 互轉" },
        { path: "guides/steam-manifest-and-download-errors_zh.html", tag: "排查指南", title: "Steam Manifest 與下載錯誤排查" },
        { path: "guides/what-is-steam-family-sharing_zh.html", tag: "知識指南", title: "Steam 家庭共享規則與限制" },
        { path: "guides/what-is-steam-workshop_zh.html", tag: "知識指南", title: "Steam 創意工坊與 Mod 備份" },
        { path: "guides/what-is-steam-offline-mode_zh.html", tag: "知識指南", title: "Steam 離線模式設定與排查" },
        { path: "guides/what-is-denuvo_zh.html", tag: "知識指南", title: "什麼是 D加密（Denuvo）？" },
        { path: "guides/what-is-steam-appid_zh.html", tag: "知識指南", title: "什麼是 Steam AppID？" }
      ]
    : [
        { path: "tools/appid-lookup_en.html", tag: "Online Tool", title: "Steam AppID Finder & Lookup" },
        { path: "tools/steamid_en.html", tag: "Online Tool", title: "SteamID Lookup & Converter" },
        { path: "tools/steamid32-64_en.html", tag: "Online Tool", title: "SteamID64 / AccountID Converter" },
        { path: "guides/steam-manifest-and-download-errors_en.html", tag: "Troubleshooting", title: "Fix Steam Manifest & Download Errors" },
        { path: "guides/what-is-steam-family-sharing_en.html", tag: "Guide", title: "Steam Family Sharing Rules & Limits" },
        { path: "guides/what-is-steam-workshop_en.html", tag: "Guide", title: "Steam Workshop Paths & Mod Backup" },
        { path: "guides/what-is-steam-offline-mode_en.html", tag: "Guide", title: "Steam Offline Mode Setup & Fixes" },
        { path: "guides/what-is-denuvo_en.html", tag: "Guide", title: "What Is Denuvo Startup Protection?" },
        { path: "guides/what-is-steam-appid_en.html", tag: "Guide", title: "What Is a Steam AppID?" }
      ];

  const items = pool.filter(item => !currentPath.endsWith("/" + item.path.toLowerCase())).slice(0, 4);
  if (!items.length) {
    return;
  }

  const nav = document.createElement("nav");
  nav.className = "lgt-discovery-strip";
  nav.setAttribute("aria-label", zh ? "熱門指南與線上工具" : "Popular Guides & Online Tools");

  const heading = document.createElement("div");
  heading.className = "lgt-discovery-heading";
  heading.textContent = zh ? "熱門指南與線上工具" : "Popular Guides & Online Tools";
  nav.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "lgt-discovery-grid";

  items.forEach(item => {
    const a = document.createElement("a");
    a.className = "lgt-discovery-card";
    a.href = `${prefix}${item.path}`;
    a.dataset.lgtDiscovery = item.path;

    const tag = document.createElement("span");
    tag.className = "lgt-discovery-tag";
    tag.textContent = item.tag;

    const title = document.createElement("span");
    title.className = "lgt-discovery-title";
    title.textContent = item.title;

    a.appendChild(tag);
    a.appendChild(title);
    grid.appendChild(a);
  });

  nav.appendChild(grid);

  const footer = container.querySelector("footer");
  if (footer) {
    footer.insertAdjacentElement("beforebegin", nav);
  } else {
    container.appendChild(nav);
  }
}

function initEngagementTracking() {
  if (typeof window.gtag !== "function") {
    return;
  }

  const fired = { 50: false, 90: false };
  const onScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 200) {
      return;
    }
    const pct = (window.scrollY / docHeight) * 100;
    if (!fired[50] && pct >= 50) {
      fired[50] = true;
      window.gtag("event", "lgt_scroll_depth", { percent: 50, page_path: location.pathname });
    }
    if (!fired[90] && pct >= 90) {
      fired[90] = true;
      window.gtag("event", "lgt_scroll_depth", { percent: 90, page_path: location.pathname });
      window.removeEventListener("scroll", onScroll);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });

  document.addEventListener("click", event => {
    const card = event.target && event.target.closest ? event.target.closest("a.lgt-discovery-card") : null;
    if (card) {
      window.gtag("event", "lgt_discovery_click", {
        target_path: card.dataset.lgtDiscovery || card.getAttribute("href"),
        source_path: location.pathname
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", function() {
  initDownloadLinks();
  initImageModal();
  initLegalFooter();
  initFriendLinks();
  initDiscoveryStrip();
  initNavbar();
  initGoogleTranslateBannerOffset();
  initScrollPerformanceMode();
  initEngagementTracking();
});

runAfterFirstPaint(initDeferredFont, 1800);
runAfterFirstPaint(initAnimatedBackground, 1200, 700);
runAfterFirstPaint(loadAdSense, 900, 300);
runAfterFirstPaint(initManualAdSlots, 1100, 450);
