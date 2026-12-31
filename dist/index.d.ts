import * as marked from 'marked';
import { Tokens } from 'marked';

/**
 * Parse Inline Markdown to HTML.
 * Requires a valid license for commercial use in Node.js environment.
 * Call configureLicense() before using this function in server-side code.
 * Browser usage does not require license configuration.
 */
declare const renderMarkdownCompact: (text: string) => {
    parsed: string;
    lexed: marked.Token[];
    time: number;
};

/**
 * Artifact 互动组件嵌入 Widget 语法（#24）
 *
 * 支持单行或闭合块级语法（不带版本号，默认自动跟随组件最新版）：
 *   :::artifact{token="7de621483d057a5837a4d5b1" title="正弦波演示"}
 *   或
 *   :::artifact{token="7de621483d057a5837a4d5b1" height="420"}
 *   :::
 */

type ArtifactEmbedUrlBuilder = (token: string) => string;

/**
 * 题库题目按 hashid 嵌入语法（mathcrowd-marked-lib#30）
 *
 * 支持单行或闭合块级语法：
 *   :::problem{rNX8L}
 *   或
 *   :::problem{rNX8L}
 *   :::
 *
 * 原则：
 * - 仅校验 hashid 并通过宿主配置的可信 URL 构造器输出带 data-problem-id 标记的
 *   H5 iframe 与原题链接，不在库内请求题库或处理用户 token；
 * - 导出静态快照时可通过 `problemMode: 'link'` 或 `replaceProblemEmbeds()` 替换为
 *   静态内容或链接，避免依赖 iframe。
 */

type ProblemEmbedUrlBuilder = (hashid: string) => string | null;
type ProblemSourceUrlBuilder = (hashid: string) => string;
type ProblemEmbedMode = 'iframe' | 'link';
interface ProblemEmbedRenderOptions {
    embedUrlBuilder?: ProblemEmbedUrlBuilder;
    sourceUrlBuilder?: ProblemSourceUrlBuilder;
    mode?: ProblemEmbedMode;
}
declare function isValidProblemHashid(value: string): boolean;
/**
 * 提取 Markdown 中所有合法的 `:::problem{hashid}` ID（按出现顺序去重，自动跳过代码块）。
 */
declare function extractProblemIds(markdown: string): string[];
/**
 * 在已渲染（或经 sanitizeHtml 净化后）的 HTML 中，将题目嵌入 `<figure data-problem-id="...">`
 * 替换为宿主提供的静态快照内容或链接，供离线导出快照使用。
 */
declare function replaceProblemEmbeds(html: string, replacer: (hashid: string, matchedHtml: string) => string): string;

/**
 * Locale support for built-in type names (theorem, proof, etc.)
 */
type Locale = 'zh' | 'en';

/**
 * Parse Markdown to HTML.
 * Requires a valid license for commercial use in Node.js environment.
 * Call configureLicense() before using this function in server-side code.
 * Browser usage does not require license configuration.
 */
declare const renderMarkdown: (text: string, options?: {
    locale?: Locale;
    footnoteOffset?: number;
    embedUrlBuilder?: ArtifactEmbedUrlBuilder;
    problemEmbedUrlBuilder?: ProblemEmbedUrlBuilder;
    problemSourceUrlBuilder?: ProblemSourceUrlBuilder;
    problemMode?: ProblemEmbedMode;
}) => {
    parsed: string;
    lexed: Tokens.Generic[];
    time: number;
};

/**
 * 静态 mmarked 语法与引用完整性校验器（mathcrowd-marked-lib#27, #28, #29）。
 *
 * 纯静态扫描、零副作用（不触发许可证用量统计或未授权告警），
 * 正确跳过标准代码块与行内代码片段，输出精确 1-based 行号。
 */
type MmarkedLintSeverity = 'error' | 'warning';
type MmarkedLintCode = 'UNCLOSED_FENCE' | 'UNCLOSED_MATH_BLOCK' | 'BLANK_LINE_IN_MATH_BLOCK' | 'UNPARSED_THEOREM' | 'UNPARSED_SOLUTION' | 'UNPARSED_ALERT' | 'ALERT_AS_THEOREM' | 'SWALLOWED_CODE_BLOCK' | 'INVALID_ALERT_TYPE' | 'THEOREM_MISSING_ID_SLOT' | 'BARE_ALERT_TEXT' | 'DANGLING_ARTIFACT' | 'DANGLING_PROBLEM' | 'BROKEN_CROSS_REF' | 'BROKEN_FOOTNOTE_REF' | 'MULTILINE_TOOLTIP' | 'DANGLING_CITATION' | 'MANUAL_THEOREM_NUMBER' | 'FULLWIDTH_ALERT_MARKER' | 'BARE_LATEX_ENV' | 'UNPARSED_BOLD';
interface MmarkedLintDiagnostic {
    code: MmarkedLintCode;
    severity: MmarkedLintSeverity;
    line: number;
    message: string;
}
interface LintMmarkedOptions {
    /** 可选：已知合法的 :::artifact token 集合；提供时会校验 token 是否存在 */
    knownArtifactTokens?: Iterable<string>;
    /** 可选：已知合法的 :::problem hashid 集合；提供时会校验 hashid 是否存在 */
    knownProblemIds?: Iterable<string>;
    /** 可选：已渲染 HTML，补充检测渲染产物中残留的未解析围栏或被吞并代码块 */
    parsedHtml?: string;
    /** 可选：按规则 code 跳过指定检查 */
    disabledRules?: readonly MmarkedLintCode[];
}
declare function lintMmarked(markdown: string, options?: LintMmarkedOptions): MmarkedLintDiagnostic[];

interface MmarkedSkill {
    name: string;
    description: string;
    /** SKILL.md 正文（不含 frontmatter） */
    content: string;
    version: string;
}
declare const mmarkedSkill: MmarkedSkill;

interface Tex2SvgOptions {
    /** Add <title> element with TeX source inside each SVG for SEO */
    title?: boolean;
    /** Add aria-label attribute with TeX source to each SVG element for accessibility */
    aria?: boolean;
}
/**
 * convert TeX to SVG in HTML.
 * 使用预配置的单例实例，提升性能并保持配置一致性
 */
declare const tex2svg: (html: string, options?: Tex2SvgOptions) => string;

interface LicenseConfig {
    /** API key for license verification */
    apiKey: string;
}
interface LicenseValidationResult {
    valid: boolean;
    message?: string;
    expiresAt?: Date;
    tier?: 'free' | 'basic' | 'pro' | 'enterprise';
    /**
     * True when no authoritative answer could be obtained: network error, 5xx,
     * 429 (rate limited), timeout, or fetch unavailable.
     *
     * In that case `valid: false` means "unknown", NOT "unlicensed" — callers
     * must not treat it as a negative verdict, and the result is never cached.
     * Only the server explicitly answering `{ valid: false }` is authoritative.
     */
    indeterminate?: boolean;
}
interface UsageStats {
    /** Total number of function calls */
    totalCalls: number;
    /** Number of renderMarkdown calls */
    renderMarkdownCalls: number;
    /** Number of renderMarkdownCompact calls */
    renderMarkdownCompactCalls: number;
    /** First usage timestamp */
    firstUsedAt: number;
    /** Last usage timestamp */
    lastUsedAt: number;
    /** API key (for tracking) */
    apiKey?: string;
    /** Node.js version */
    nodeVersion?: string;
    /** Last reported timestamp (to avoid duplicate reports) */
    lastReportedAt?: number;
    /** Session ID for aggregating stats across deployments */
    sessionId?: string;
}
/**
 * Configure global license settings
 * Note: License validation only works in Node.js environment
 */
declare function configureLicense(config: LicenseConfig): void;
/**
 * Get current license configuration
 */
declare function getLicenseConfig(): LicenseConfig | null;
/**
 * Main license validation function
 */
declare function validateLicense(): Promise<LicenseValidationResult>;
/**
 * Check if library is licensed (sync version for quick checks)
 * This checks the cache only. For full remote validation, use validateLicense()
 * Note: In browser environment, always returns false (license validation is Node.js only)
 */
declare function isLicensed(): boolean;

export { configureLicense, extractProblemIds, getLicenseConfig, isLicensed, isValidProblemHashid, lintMmarked, mmarkedSkill, renderMarkdown, renderMarkdownCompact, replaceProblemEmbeds, tex2svg, validateLicense };
export type { ArtifactEmbedUrlBuilder, LicenseConfig, LicenseValidationResult, LintMmarkedOptions, Locale, MmarkedLintCode, MmarkedLintDiagnostic, MmarkedLintSeverity, MmarkedSkill, ProblemEmbedMode, ProblemEmbedRenderOptions, ProblemEmbedUrlBuilder, ProblemSourceUrlBuilder, UsageStats };
