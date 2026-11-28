import type { HwKind, Plan } from "../types";
import { stepContents, tipFor } from "../plan/contents";
import { tr } from "../i18n";

/**
 * What the hands-free voice says, in Vietnamese. The step's own title and
 * detail stay exactly as the guide draws them (English, like the page), while
 * everything the app says around them is Vietnamese: step numbers, what you
 * need, which tools, tips, and the prompts for "next".
 *
 * The words come out through Google Translate's read-aloud voice (free, no
 * key) via /api/tts-vi; see voice.ts for the routing.
 */

const L = {
  on: "Đã bật giọng đọc. Tôi sẽ đọc từng bước.",
  sayNext: "Khi làm xong, nói “tiếp”, hoặc bấm nút Xong.",
  tapNext: "Làm xong thì bấm nút Xong để sang bước tiếp theo.",
  off: "Đã tắt giọng đọc.",
  first: "Đây là bước đầu tiên.",
  nothing: "Bước này không cần thêm gì.",
  slower: "Được, tôi đọc chậm lại.",
  normal: "Trở lại tốc độ bình thường.",
  commands: "Bạn có thể nói tiếp, quay lại hoặc đọc lại. Hỏi còn bao nhiêu bước, hoặc nói dừng để tôi im.",
  checking: "Chờ một chút.",
  noAnswer: "Hiện tôi không tra được. Nút Trợ giúp có sẵn vài câu trả lời nhanh.",
  halfway: "Đi được một nửa rồi.",
  last: "Bước cuối.",
  two: "Bước này dễ hơn khi có hai người.",
  tip: "Trẻ con hay leo, nên luôn bắt chặt vào tường.",
  built: "Xong rồi. Đã lắp xong. Giỏi quá.",
} as const;

export type VoiceLines = { [K in keyof typeof L]: string } & {
  step: (plan: Plan, i: number) => string[];
  needs: (plan: Plan, i: number) => string | null;
  tools: (plan: Plan, i: number) => string | null;
  where: (i: number, n: number) => string;
  builtFor: (plan: Plan) => string;
  answer: (text: string) => string[];
};

/** Fitting names, so "bốn chốt gỗ" beats "four wooden dowels" read with a Vietnamese accent. */
const HW: Record<string, string> = {
  dowel: "chốt gỗ",
  camScrew: "vít cam",
  cam: "khoá cam",
  legScrew: "vít chân",
  bolt: "bu lông",
  pin: "chốt",
  plate: "bản vít",
  bracket: "bản nối",
  runner: "ray trượt",
  hinge: "bản lề",
  knob: "núm",
  handle: "tay nắm",
  screw: "con ốc",
  nail: "cái đinh",
  glide: "đệm chân",
  plug: "tắc kê",
  stud: "vít ren",
  clamp: "cái cặp",
  angle: "ke góc",
  nut: "đai ốc",
  washer: "long đen",
  clip: "kẹp",
  strap: "dây đai",
  foot: "đệm chân",
  cap: "nắp",
  spacer: "vòng đệm",
};

const hwName = (kind: HwKind) => HW[kind] ?? "chi tiết";

/** Tool names are dictionary headings ("Cờ lê lục giác"); in a sentence they're not. */
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Numbers 0 to 20 as words: "mười hai" reads better than "12" in a voice. */
const NUM = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai", "mười ba", "mười bốn", "mười lăm", "mười sáu", "mười bảy", "mười tám", "mười chín", "hai mươi"];

const num = (n: number) => NUM[n] ?? String(n);

function join(items: string[]) {
  if (items.length < 2) return items[0] ?? "";
  return items.slice(0, -1).join(", ") + " và " + items[items.length - 1];
}

/** "Bạn cần bốn chốt gỗ và hai bu lông." */
export function viNeedsLine(plan: Plan, i: number) {
  const hw = stepContents(plan, i).hardware.filter((h) => !h.type.notIncluded);
  if (!hw.length) return null;
  const parts = hw.map((h) => `${num(h.count)} ${hwName(h.type.kind)}`);
  return `Bạn cần ${join(parts)}.`;
}

/** Tools that first appear on this step. */
export function viToolsLine(plan: Plan, i: number) {
  const seen = new Set(plan.steps.slice(0, i).flatMap((s) => s.tools));
  const fresh = plan.steps[i].tools.filter((x) => !seen.has(x));
  if (!fresh.length) return null;
  return `Lấy ${join(fresh.map((x) => lower(tr(`tool.${x}`, undefined, "vi"))))}.`;
}

/** The clips for one step, in the order they are spoken. */
export function viStepLines(plan: Plan, i: number): string[] {
  const s = plan.steps[i];
  const n = plan.steps.length;
  const out: string[] = [];
  if (n >= 6 && i === Math.floor(n / 2)) out.push(L.halfway);
  out.push(i === n - 1 && n >= 2 ? L.last : `Bước ${num(i + 1)}.`);
  if (s.people === 2) out.push(L.two);
  out.push("Việc cần làm:", s.title);
  if (s.repeat && s.repeat > 1) {
    out.push(
      plan.spec.archetype === "drawers"
        ? `Làm vậy cho cả ${num(s.repeat)} ngăn kéo. Số lượng chỉ tính một cái.`
        : `Làm vậy cho cả ${num(s.repeat)}. Số lượng chỉ tính một cái.`,
    );
  }
  const needs = viNeedsLine(plan, i);
  if (needs) out.push(needs);
  const tools = viToolsLine(plan, i);
  if (tools) out.push(tools);
  if (s.detail) out.push(s.detail);
  if (s.warnings.includes("tip")) out.push(L.tip);
  const tip = tipFor(plan, i);
  if (tip) out.push(tip);
  return out;
}

export function viWhereLine(i: number, n: number) {
  return `Bạn đang ở bước ${num(i + 1)} trong ${num(n)} bước.`;
}

export function viBuiltLine(plan: Plan) {
  return plan.spec.source === "catalog" ? `Xong rồi. ${plan.spec.name} của bạn đã lắp xong. Giỏi quá.` : L.built;
}

/**
 * The same set of lines, chosen once per language. GuideApp reads from this,
 * so a switch of language changes what the voice says without touching each
 * call site.
 */
export const VI_LINES: VoiceLines = {
  ...L,
  step: viStepLines,
  needs: viNeedsLine,
  tools: viToolsLine,
  where: viWhereLine,
  builtFor: viBuiltLine,
  answer: (text: string) => [text],
};

/** An answer split into pieces short enough for one free voice request each. */
export function viSpokenAnswer(text: string) {
  const clean = text
    .replace(/[*_#`>]/g, "")
    .replace(/\[\s*(part|panel|fitting|step)\s+[^\]]*\]/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const out: string[] = [];
  let cur = "";
  for (const s of (clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).map((x) => x.trim()).filter(Boolean)) {
    if (cur && cur.length + s.length + 1 > 280) {
      out.push(cur);
      cur = "";
    }
    cur = cur ? cur + " " + s : s;
  }
  if (cur) out.push(cur);
  return out.slice(0, 6).map((x) => x.slice(0, 300));
}
