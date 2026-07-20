export type LaunchCopy = {
  readonly hookLead: string;
  readonly hookAccent: string;
  readonly connected: string;
  readonly stopped: string;
  readonly start: string;
  readonly idleHint: string;
  readonly live: string;
  readonly activeSession: string;
  readonly waiting: string;
  readonly sourceLanguageBadge: string;
  readonly source: string;
  readonly translation: string;
  readonly positioning: string;
  readonly release: string;
  readonly action: string;
  readonly creator: string;
  readonly fixtureName: string;
};

export const LAUNCH_COPY_KEYS = [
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
] as const satisfies readonly (keyof LaunchCopy)[];

export const JA_LAUNCH_COPY = {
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
} as const satisfies LaunchCopy;

export const EN_LAUNCH_COPY = {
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
} as const satisfies LaunchCopy;

export const LAUNCH_LOCALES = ["ja", "en"] as const;
export type LaunchLocale = (typeof LAUNCH_LOCALES)[number];

type LaunchVariantByLocale = {
  readonly ja: {
    readonly locale: "ja";
    readonly copy: typeof JA_LAUNCH_COPY;
  };
  readonly en: {
    readonly locale: "en";
    readonly copy: typeof EN_LAUNCH_COPY;
  };
};

export const LAUNCH_VARIANTS = {
  ja: { locale: "ja", copy: JA_LAUNCH_COPY },
  en: { locale: "en", copy: EN_LAUNCH_COPY },
} as const satisfies LaunchVariantByLocale;

export type LaunchVariant = LaunchVariantByLocale[keyof LaunchVariantByLocale];

export const JA_LAUNCH_VARIANT = LAUNCH_VARIANTS.ja;
export const EN_LAUNCH_VARIANT = LAUNCH_VARIANTS.en;
export const DEFAULT_LAUNCH_VARIANT = JA_LAUNCH_VARIANT;

export const LAUNCH_COPY_BY_LOCALE = {
  ja: LAUNCH_VARIANTS.ja.copy,
  en: LAUNCH_VARIANTS.en.copy,
} as const satisfies Readonly<Record<LaunchLocale, LaunchCopy>>;

export const getVisibleCopy = (copy: LaunchCopy): readonly string[] =>
  Object.freeze(LAUNCH_COPY_KEYS.map((key) => copy[key]));

export const VISIBLE_COPY_BY_LOCALE = {
  ja: getVisibleCopy(JA_LAUNCH_COPY),
  en: getVisibleCopy(EN_LAUNCH_COPY),
} as const satisfies Readonly<Record<LaunchLocale, readonly string[]>>;

export const LAUNCH_COPY = JA_LAUNCH_COPY;
export const VISIBLE_COPY = VISIBLE_COPY_BY_LOCALE.ja;

export const getEmptyStateCopy = (copy: LaunchCopy, live: boolean): string =>
  live ? copy.waiting : copy.idleHint;
