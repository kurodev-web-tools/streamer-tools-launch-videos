import { describe, expect, it } from "vitest";
import {
  EN_LAUNCH_COPY,
  getVisibleCopy,
  JA_LAUNCH_COPY,
  LAUNCH_COPY,
  LAUNCH_COPY_BY_LOCALE,
  LAUNCH_COPY_KEYS,
  type LaunchCopy,
  VISIBLE_COPY,
} from "./content";

const EXPECTED_KEYS = [
  "hookLead",
  "hookAccent",
  "connected",
  "stopped",
  "start",
  "idleHint",
  "live",
  "activeSession",
  "waiting",
  "sourceLanguageBadge",
  "source",
  "translation",
  "positioning",
  "release",
  "action",
  "creator",
  "fixtureName",
] as const;

const EXPECTED_JA_COPY: LaunchCopy = {
  hookLead: "海外コメント、",
  hookAccent: "見逃していませんか？",
  connected: "YouTube 接続済み",
  stopped: "停止中",
  start: "翻訳をスタート",
  idleHint: "Startを押すまで、翻訳は始まりません",
  live: "翻訳中",
  activeSession: "●  翻訳セッション実行中",
  waiting: "コメントを待っています…",
  sourceLanguageBadge: "EN",
  source: "Hello from Canada! Your stream is fun!",
  translation: "カナダから見ています！配信楽しいです！",
  positioning: "読むためのFree。",
  release: "Free版公開",
  action: "無料で試す",
  creator: "Creator事前登録受付中",
  fixtureName: "Demo Viewer",
};

const EXPECTED_EN_COPY: LaunchCopy = {
  hookLead: "Missing comments from",
  hookAccent: "overseas viewers?",
  connected: "YouTube connected",
  stopped: "Stopped",
  start: "Start translation",
  idleHint: "Press Start to begin",
  live: "Translating",
  activeSession: "●  Translation session active",
  waiting: "Waiting for comments…",
  sourceLanguageBadge: "JA",
  source: "カナダから見ています！配信楽しいです！",
  translation: "Watching from Canada! Your stream is so much fun!",
  positioning: "Read global comments. Free.",
  release: "Free version now available",
  action: "Try it free",
  creator: "Creator early access registration open",
  fixtureName: "Demo Viewer",
};

const LOCALE_CASES = [
  ["ja", JA_LAUNCH_COPY],
  ["en", EN_LAUNCH_COPY],
] as const;

const PRICE_PATTERN =
  /(?:[¥$€£]|(?:\b(?:USD|EUR|JPY|GBP|PLN|CAD|AUD|CNY|KRW|INR|BRL|CHF)\b\s*\d+(?:[.,]\d{1,2})?)|(?:\b\d+(?:[.,]\d{1,2})?\s*(?:USD|EUR|JPY|GBP|PLN|CAD|AUD|CNY|KRW|INR|BRL|CHF)\b)|(?:\d[\d,]*(?:\.\d+)?\s*(?:円|ドル|元|ウォン))|(?:\b(?:price|pricing|cost|costs|paid|fee|fees|charge|charges)\b)|月額|年額)/iu;
const LINK_PATTERN =
  /(?:https?:\/\/|www\.|\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63})(?:[/:?#][^\s]*)?\b)/iu;
const CONTACT_PATTERN = /@|(?:\+\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-])\d{2,4}[\s.-]\d{3,4}\b/iu;
const DELIVERED_CREATOR_PATTERN =
  /(?:\bCreator\s+(?:features?|access|edition|version|tools?|benefits?)\s+(?:(?:are|is)\s+)?(?:available|now\s+available|live|included|launched|released)\b|Creator(?:\s*(?:機能|版))?(?:公開|提供中|利用可能))/iu;
const FORBIDDEN_PUBLICATION_PATTERNS = [
  PRICE_PATTERN,
  LINK_PATTERN,
  CONTACT_PATTERN,
  DELIVERED_CREATOR_PATTERN,
] as const;
const hasForbiddenPublicationPattern = (surface: string): boolean =>
  FORBIDDEN_PUBLICATION_PATTERNS.some((pattern) => pattern.test(surface));

describe("launch video visible-copy boundary", () => {
  it("keeps readonly Japanese and English bundles on the same complete key contract", () => {
    // Given: the approved locale-sensitive visible-copy field contract
    // When: both locale bundles and the registry are inspected
    // Then: every locale has the same complete field coverage and exact values
    expect(LAUNCH_COPY_KEYS).toEqual(EXPECTED_KEYS);
    expect(Object.keys(JA_LAUNCH_COPY)).toEqual(EXPECTED_KEYS);
    expect(Object.keys(EN_LAUNCH_COPY)).toEqual(EXPECTED_KEYS);
    expect(LAUNCH_COPY_BY_LOCALE).toEqual({
      ja: JA_LAUNCH_COPY,
      en: EN_LAUNCH_COPY,
    });
    expect(JA_LAUNCH_COPY).toEqual(EXPECTED_JA_COPY);
    expect(EN_LAUNCH_COPY).toEqual(EXPECTED_EN_COPY);
  });

  it("preserves the Japanese hook split, source direction, and visible claims exactly", () => {
    // Given: the accepted Japanese launch-video copy
    // When: the Japanese bundle is read
    // Then: the existing Japanese-visible strings remain unchanged
    expect(JA_LAUNCH_COPY.hookLead).toBe("海外コメント、");
    expect(JA_LAUNCH_COPY.hookAccent).toBe("見逃していませんか？");
    expect(JA_LAUNCH_COPY.sourceLanguageBadge).toBe("EN");
    expect(JA_LAUNCH_COPY.source).toBe("Hello from Canada! Your stream is fun!");
    expect(JA_LAUNCH_COPY.translation).toBe("カナダから見ています！配信楽しいです！");
    expect(JA_LAUNCH_COPY.activeSession).toBe("●  翻訳セッション実行中");
    expect(LAUNCH_COPY).toEqual(JA_LAUNCH_COPY);
    expect(VISIBLE_COPY).toEqual(getVisibleCopy(JA_LAUNCH_COPY));
  });

  it("keeps the English hook, state labels, and Japanese-to-English fixture direction exact", () => {
    // Given: the approved English companion copy
    // When: the English bundle is read
    // Then: all English visible strings and the JA source badge remain exact
    expect(EN_LAUNCH_COPY).toEqual(EXPECTED_EN_COPY);
    expect(EN_LAUNCH_COPY.hookLead).toBe("Missing comments from");
    expect(EN_LAUNCH_COPY.hookAccent).toBe("overseas viewers?");
    expect(EN_LAUNCH_COPY.sourceLanguageBadge).toBe("JA");
    expect(EN_LAUNCH_COPY.source).toBe("カナダから見ています！配信楽しいです！");
    expect(EN_LAUNCH_COPY.translation).toBe("Watching from Canada! Your stream is so much fun!");
    expect(EN_LAUNCH_COPY.activeSession).toBe("●  Translation session active");
  });

  it("does not publish pricing, contact data, links, or delivered Creator features", () => {
    // Given: all locale copy that can appear in the rendered artifacts
    // When: each locale's visible strings are scanned as a publication surface
    // Then: sensitive or unapproved claim patterns remain absent in both locales
    for (const [locale, copy] of LOCALE_CASES) {
      const publicationSurface = getVisibleCopy(copy).join("\n");

      expect(hasForbiddenPublicationPattern(publicationSurface), locale).toBe(false);
    }
  });

  it("rejects representative delivered-claim, price, link, and phone samples", () => {
    // Given: representative publication strings that must never be delivered
    const forbiddenSamples = [
      "Creator features available",
      "Creator features now available",
      "Creator features launched",
      "Creator features released",
      "Creator features included",
      "USD 10",
      "10 USD per month",
      "www.example.com",
      "+1 555-123-4567",
    ] as const;

    // When: each sample is checked against the publication boundary
    // Then: every forbidden sample is rejected
    for (const sample of forbiddenSamples) {
      expect(hasForbiddenPublicationPattern(sample)).toBe(true);
    }
  });

  it("detects bare domains, Japanese amount units, and Creator access delivery without ordinary-language false positives", () => {
    // Given: additional forbidden samples and ordinary copy that must remain allowed
    const newlyForbiddenSamples = [
      "example.com",
      "980円",
      "Creator access is now available",
      "Creator edition is available",
      "Creator tools are live",
      "Creator benefits included",
      "Creator機能公開",
    ] as const;
    const ordinaryLanguageSamples = [
      "Plan your next stream",
      "Our annual event starts now",
      "Creator early access registration open",
    ] as const;

    // When: every sample is checked against the publication boundary
    // Then: only the forbidden samples are rejected
    for (const sample of newlyForbiddenSamples) {
      expect(hasForbiddenPublicationPattern(sample)).toBe(true);
    }
    for (const sample of ordinaryLanguageSamples) {
      expect(hasForbiddenPublicationPattern(sample)).toBe(false);
    }
  });
});
