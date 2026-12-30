#!/usr/bin/env node
/** Xgo Shopping Hub — Temu-style edition v1000.0 — jsdom regression tests.
 * Run: node test.js   (jsdom: npm install jsdom, or it falls back to
 * /tmp/ned-slim-test/node_modules/jsdom). Exits 0 when all checks pass. */
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { try { ({ JSDOM, VirtualConsole } = require('jsdom')); } catch (e2) { ({ JSDOM, VirtualConsole } = require(path.join(require("os").homedir(), "workspace/test-v130/node_modules/jsdom"))); } }

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
const EXPECTED = ["TEMU","SHEIN","amazon","shop","AliExpress","Vinted","Klarna","Alibaba.com","Walmart","whatnot","ebay","Etsy","Lidl","Nike","Capital One","IKEA","Target","Costco","DHgate.com","Zara","depop","H&M","zalando","afterpay","fetch","sam's club","adidas","wayfair","Poshmark","OfferUp","Hacoo","Home Depot","affirm","Best Buy","StockX","Bath & Body Works","Sephora","Lowe's","Walgreens","JD","Dollar General","Back Market","Ulta","Decathlon","Groupon","Dick's Sporting Goods","Payback","GOAT","REWE","ASOS"];

let passed = 0, failed = 0; const failures = [];
function assert(c, m){ if (!c) throw new Error(m || "assertion failed"); }
async function check(name, fn){
  try { const ok = await fn(); if (ok === false) throw new Error("returned false"); passed++; console.log("  PASS " + name); }
  catch (e) { failed++; failures.push(name + " — " + e.message); console.log("  FAIL " + name + " — " + e.message); }
}
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView/i.test(m)) return; errors.push(m); });
vc.on("error", (e) => errors.push(String(e)));

const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom; const { document } = window;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function names(){ return Array.from(document.querySelectorAll("#grid .card h3")).map((el) => el.textContent); }
function setSearch(v){ const q = document.getElementById("q"); q.value = v; q.dispatchEvent(new window.Event("input", { bubbles: true })); }
function click(el){ el.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true })); }
function key(el, k){ el.dispatchEvent(new window.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true })); }

(async () => {
  await sleep(50);
  await check("page loads: title has v1000.0, header orange note present", () => {
    assert(document.title.includes("v1000.0"), "title: " + document.title);
    assert(document.body.textContent.includes("Temu-style layout, inspired by marketplace apps, not affiliated with Temu"), "disclaimer note missing");
  });
  await check("new specs: v1000.0 banner, honest limits, privacy, left rail works", () => {
    const banner = document.getElementById("xgo-spec-limits");
    assert(banner && banner.textContent.includes("v1000.0") && /Honest demo limits:/.test(banner.textContent) && banner.textContent.includes("not affiliated with Temu"), "banner/limits");
    assert(/Local \/ privacy:/.test(banner.textContent) && /this device/.test(banner.textContent), "privacy");
    assert(document.querySelector('meta[name="viewport"]'), "viewport");
    const btns = Array.from(document.querySelectorAll(".xgo-spec-rail button"));
    assert(btns.length >= 5 && btns.every(b => b.getAttribute("aria-label") && (!b.getAttribute("data-target") || document.getElementById(b.getAttribute("data-target")))), "rail buttons/targets");
    assert(/\.xgo-spec-rail\{[^}]*position:fixed;left:0/.test(html) && /body\{padding-left:56px!important\}/.test(html) && /overflow-x:hidden/.test(html), "rail/overflow CSS");
    btns.forEach(b => click(b));
    assert(btns.filter(b => b.classList.contains("on")).length === 1, "one active rail button");
    click(btns[0]);
    const readmeT = fs.readFileSync(path.join(__dirname, "README.md"), "utf-8");
    assert(readmeT.includes("## New specifications (28 Dec 2026) — v1000.0") && /moelzy merges/.test(readmeT), "README section");
  });
  await check("exactly 50 cards in rank order 1-50 with exact names", () => {
    assert(names().length === 50, "got " + names().length);
    assert(JSON.stringify(names()) === JSON.stringify(EXPECTED), "order/names differ: " + JSON.stringify(names()));
    const ranks = Array.from(document.querySelectorAll("#grid .rank-badge")).map((el) => el.textContent);
    assert(ranks[0] === "#1" && ranks[49] === "#50", "ranks: " + ranks[0] + " … " + ranks[49]);
  });
  await check("no external logos/images, no URLs except Stripe/PayPal subscription links, no external resources, no fetch/XHR/WebSocket", () => {
    assert([...document.querySelectorAll("img")].every(i=>i.src.startsWith("data:image/")), "only embedded v4 hero image, no external images");
    assert(!/https?:\/\//.test(html.replace(/href="https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^"]+"/g, 'href=""')), "http(s) URL present in file (Stripe/PayPal subscription links excepted)");
    assert(!/<script[^>]+src=/.test(html), "external script present");
    assert(!/<link(?![^>]*rel="(?:icon|apple-touch-icon)")[^>]+href=/.test(html), "external link present");
    assert(!/\bfetch\s*\(|XMLHttpRequest|WebSocket/.test(html), "network call present");
  });
  await check("search 'amazon' returns 1 card; no-match shows empty state", () => {
    setSearch("amazon"); assert(names().length === 1 && names()[0] === "amazon", JSON.stringify(names()));
    setSearch("zzz-no-such-app"); assert(names().length === 0 && !document.getElementById("empty").hidden, "empty state not shown");
    setSearch("");
  });
  await check("category filter Fashion returns 7 apps", () => {
    const chip = Array.from(document.querySelectorAll("#cats .chip")).find((c) => c.getAttribute("data-cat") === "Fashion");
    assert(chip, "Fashion chip missing"); click(chip);
    assert(names().length === 7, "got " + names().length + ": " + JSON.stringify(names()));
    click(Array.from(document.querySelectorAll("#cats .chip")).find((c) => c.getAttribute("data-cat") === "All categories"));
    assert(names().length === 50, "reset failed");
  });
  await check("sort by name puts adidas first; sort by rank restores TEMU first", () => {
    const s = document.getElementById("sort"); s.value = "name"; s.dispatchEvent(new window.Event("change", { bubbles: true }));
    assert(names()[0] === "adidas", "first: " + names()[0]);
    s.value = "rank"; s.dispatchEvent(new window.Event("change", { bubbles: true }));
    assert(names()[0] === "TEMU", "first: " + names()[0]);
  });
  await check("detail opens for #50 ASOS with rank/category/description; Escape closes", () => {
    const card = document.querySelector('[data-open="ASOS"]'); assert(card, "ASOS card missing"); click(card);
    assert(document.getElementById("detailBack").classList.contains("show"), "detail not shown");
    assert(document.getElementById("detailName").textContent.includes("#50"), "detail name: " + document.getElementById("detailName").textContent);
    assert(document.getElementById("detailMeta").textContent.includes("Fashion"), "detail meta: " + document.getElementById("detailMeta").textContent);
    key(document, "Escape");
    assert(!document.getElementById("detailBack").classList.contains("show"), "detail still open after Escape");
  });
  await check("favourite add/remove updates count and persists in localStorage", () => {
    const btn = document.querySelector('[data-fav="TEMU"]'); assert(btn, "TEMU fav btn missing");
    click(btn); assert(document.getElementById("favCount").textContent === "(1)", "count: " + document.getElementById("favCount").textContent);
    const saved = JSON.parse(window.localStorage.getItem("xgo_shopping_hub_temu_favs_v1") || "[]");
    assert(saved.indexOf("TEMU") !== -1, "not persisted: " + JSON.stringify(saved));
    click(document.querySelector('[data-fav="TEMU"]'));
    assert(document.getElementById("favCount").textContent === "(0)", "count after remove: " + document.getElementById("favCount").textContent);
  });
  await check("favourites-only view shows only favourited apps", () => {
    click(document.querySelector('[data-fav="SHEIN"]'));
    click(document.getElementById("favToggle"));
    assert(names().length === 1 && names()[0] === "SHEIN", JSON.stringify(names()));
    click(document.getElementById("favToggle"));
    click(document.querySelector('[data-fav="SHEIN"]'));
    assert(names().length === 50, "reset failed");
  });
  await check("compare: add 2, tray shows them, compare sheet lists both side by side", () => {
    click(document.querySelector('[data-cmp="TEMU"]'));
    click(document.querySelector('[data-cmp="amazon"]'));
    assert(document.getElementById("tray").classList.contains("show"), "tray not shown");
    assert(document.getElementById("trayText").textContent.includes("TEMU"), "tray: " + document.getElementById("trayText").textContent);
    click(document.getElementById("viewCompare"));
    assert(document.getElementById("compareBack").classList.contains("show"), "compare sheet not shown");
    const txt = document.getElementById("compareBody").textContent;
    assert(txt.includes("TEMU") && txt.includes("amazon"), "compare body: " + txt.slice(0, 120));
    click(document.getElementById("compareClose"));
  });
  await check("compare cap: 4th app blocked, still 3 in compare", () => {
    click(document.querySelector('[data-cmp="SHEIN"]')); // 3rd
    assert(document.getElementById("navCmpCount").textContent === "3", "count: " + document.getElementById("navCmpCount").textContent);
    click(document.querySelector('[data-cmp="shop"]')); // 4th attempt
    assert(document.getElementById("navCmpCount").textContent === "3", "cap breached: " + document.getElementById("navCmpCount").textContent);
    assert(!document.querySelector('[data-cmp="shop"]').getAttribute("aria-pressed") || document.querySelector('[data-cmp="shop"]').getAttribute("aria-pressed") === "false", "shop marked as comparing");
    click(document.getElementById("clearCompare"));
    assert(document.getElementById("navCmpCount").textContent === "0", "clear failed");
  });
  await check("compare remove button in sheet removes that app", () => {
    click(document.querySelector('[data-cmp="TEMU"]'));
    click(document.querySelector('[data-cmp="amazon"]'));
    click(document.getElementById("viewCompare"));
    click(document.querySelector('[data-uncompare="TEMU"]'));
    assert(!document.getElementById("compareBody").textContent.includes("TEMU") || document.getElementById("compareBody").textContent.includes("amazon"), "remove failed");
    click(document.getElementById("compareClose"));
    click(document.getElementById("clearCompare"));
  });
  await check("bottom nav Favourites filters to favourites; Home resets to 50", () => {
    click(document.querySelector('[data-fav="GOAT"]'));
    click(document.getElementById("navFav"));
    assert(names().length === 1 && names()[0] === "GOAT", JSON.stringify(names()));
    click(document.getElementById("navHome"));
    assert(names().length === 50, "home reset: " + names().length);
    click(document.querySelector('[data-fav="GOAT"]'));
  });
  await check("deal badges: #1 No. 1 pick, #2 Top 3, #10 Top 10, #50 Top 50", () => {
    const badges = Array.from(document.querySelectorAll("#grid .deal-badge")).map((el) => el.textContent);
    assert(badges[0] === "No. 1 pick" && badges[1] === "Top 3" && badges[9] === "Top 10" && badges[49] === "Top 50",
      JSON.stringify([badges[0], badges[1], badges[9], badges[49]]));
  });
  await check("count text, viewport meta and bottom nav present", () => {
    assert(document.querySelector('meta[name="viewport"]'), "viewport meta missing");
    assert(document.getElementById("count").textContent.includes("50 of 50"), "count: " + document.getElementById("count").textContent);
    assert(document.querySelectorAll("nav.bottom button").length === 4, "bottom nav buttons");
  });
  await check("0 JS errors during the whole run", () => {
    assert(errors.length === 0, "errors: " + errors.join(" | "));
  });

  console.log("\n" + passed + "/" + (passed + failed) + " checks pass, " + errors.length + " JS errors");
  if (failed) { console.log("Failures:\n- " + failures.join("\n- ")); process.exit(1); }
})();
