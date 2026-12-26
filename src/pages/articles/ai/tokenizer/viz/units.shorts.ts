import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview 둘째 문단(grapheme·code point·UTF-8 byte는 수가 다르다).
 * 값은 글의 ‘각’ 예: U+AC01, NFD U+1100 U+1161 U+11A8, UTF-8 EA B0 81.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const GLYPH = (): ShortNode => N("glyph", "화면 글자", "각", C[0], R[0], "accent");
const CP = (tone: ShortNode["tone"] = "base"): ShortNode => N("cp", "코드 포인트", "U+AC01", C[1], R[0], tone);
const NFD = (tone: ShortNode["tone"] = "base"): ShortNode => N("nfd", "NFD", "자모 세 개", C[0], R[1], tone);
const BYTES = (tone: ShortNode["tone"] = "base"): ShortNode => N("bytes", "UTF-8", "EA B0 81", C[1], R[1], tone);
const REST: readonly ShortNode[] = [CP("muted"), NFD("muted"), BYTES("muted")];

export const UNITS_SHORT: ShortExplainerSpec = {
  id: "tokenizer-units",
  tag: "글자의 단위",
  question: "화면에서 한 글자로 보이는 ‘각’은 컴퓨터 안에서 몇 개로 세어질까?",
  scenes: [
    {
      label: "화면 글자",
      title: "사람 눈에는 ‘각’ 한 글자다",
      subtitle: "세는 단위가 아직 정해지지 않았다",
      diagram: { nodes: [GLYPH(), ...REST], highlight: ["glyph"] },
      takeaway: "**화면 글자** 하나가 곧 토큰 하나는 아니다",
      narration: "화면 글자 하나로 보이는 ‘각’이 출발점이다. 사람이 세는 글자 수와 컴퓨터가 세는 단위는 같지 않고, 아래 세 칸이 그 단위들이다.",
      mentions: ["화면 글자"],
    },
    {
      label: "코드 포인트",
      title: "NFC에서는 코드 포인트 하나다",
      subtitle: "글자에 붙인 추상 번호",
      diagram: { nodes: [GLYPH(), CP(), NFD("muted"), BYTES("muted")], edges: [{ from: "glyph", to: "cp" }], pulses: [{ from: "glyph", to: "cp", kind: "request" }], highlight: ["cp"] },
      takeaway: "‘각’은 **코드 포인트** U+AC01 하나이다",
      narration: "‘각’은 NFC로 맞추면 코드 포인트 하나 U+AC01이다. 코드 포인트는 글자에 붙인 추상 번호이고 저장 방식은 아니다.",
      mentions: ["코드 포인트", "U+AC01"],
    },
    {
      label: "NFD",
      title: "NFD에서는 자모 셋으로 풀린다",
      subtitle: "같은 글자, 다른 코드 포인트 열",
      diagram: { nodes: [GLYPH(), CP(), NFD("warn"), BYTES("muted")], edges: [{ from: "glyph", to: "cp" }, { from: "glyph", to: "nfd" }], marks: [{ x: 2, y: 140, text: "U+1100 U+1161 U+11A8", tone: "warn", anchor: "start" }], highlight: ["nfd"] },
      takeaway: "같은 글자가 **NFD**에서는 코드 포인트 **셋**이다",
      narration: "같은 ‘각’이 NFD에서는 자모 세 개 U+1100 U+1161 U+11A8로 풀린다. 코드 포인트 열이 달라지므로 normalizer를 바꾸면 토큰 수와 원문 위치가 달라질 수 있다.",
      mentions: ["NFD", "자모 세 개", "코드 포인트"],
    },
    {
      label: "UTF-8",
      title: "저장하면 바이트이고 ‘각’은 셋이다",
      subtitle: "토큰과는 아직 아무 관계가 없다",
      diagram: { nodes: [GLYPH(), CP(), NFD("muted"), BYTES("store")], edges: [{ from: "glyph", to: "cp" }, { from: "cp", to: "bytes" }], pulses: [{ from: "cp", to: "bytes", kind: "payload" }], highlight: ["bytes"] },
      takeaway: "NFC ‘각’은 **UTF-8** 바이트 **EA B0 81** 셋이다",
      narration: "저장하면 UTF-8 바이트가 되고, NFC ‘각’은 EA B0 81 세 바이트이다. 글자, 코드 포인트, 바이트 어느 단위도 학습된 vocabulary의 토큰과 자동으로 같지 않다.",
      mentions: ["UTF-8", "EA B0 81", "코드 포인트"],
    },
  ],
};
