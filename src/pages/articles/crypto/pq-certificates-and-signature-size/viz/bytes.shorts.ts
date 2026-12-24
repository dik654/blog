import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: count(서명 5개·공개키 2개) → bytes(14,724바이트) → window(초기 창과 QUIC 3배) → proof(포함 증명).
 * 숫자(구성은 설명용 가정, 크기는 표준 문서 값):
 *   - 서명 5개 = 인증서 사슬 둘의 서명 + 투명성 증명 둘 + 핸드셰이크 서명 하나. 공개키 2개 = 리프, 중간 인증서.
 *   - 기존(Ed25519 원시 크기): 5 × 64 + 2 × 32 = 384. ML-DSA-44(RFC 9881): 5 × 2,420 + 2 × 1,312 = 12,100 + 2,624 = 14,724.
 *   - 초기 창 10 × 1,460 = 14,600(RFC 6928, 실험적 문서의 식), 14,724 − 14,600 = 124. QUIC 서버 한도 3 × 1,200 = 3,600(RFC 9000 8.1절).
 *   - 포함 증명: 항목 2^20개 나무, 해시 32바이트(가정) → 20 × 32 = 640. 남는 것(가정) 2,420 + 1,312 + 640 = 4,372.
 */

const SIGS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sigs", label: "서명 5개", role, x: C[0], y: R[0], tone });
const KEYS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "keys", label: "공개키 2개", role, x: C[1], y: R[0], tone });
const TOTAL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "total", label: "합계", role, x: C[0], y: R[1], tone: tone ?? "store" });
const WINDOW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "window", label: "초기 창", role, x: C[1], y: R[1], tone });
const QUIC: ShortNode = { id: "quic", label: "QUIC 한도", role: "3 × 1,200 = 3,600", x: C[0], y: R[2], tone: "warn" };
const PROOF: ShortNode = { id: "proof", label: "포함 증명", role: "해시 20개, 640B", x: C[1], y: R[2], tone: "accent" };
const AFTER: ShortNode = { id: "after", label: "교체 뒤", role: "약 4,372B(가정)", x: C[0], y: R[3], tone: "store" };

const BASE = [
  { from: "sigs", to: "total", dir: "none" as const },
  { from: "keys", to: "total", dir: "none" as const },
];

export const PQ_CERT_BYTES_SHORT: ShortExplainerSpec = {
  id: "pq-handshake-byte-stack",
  tag: "인증서와 서명 크기 · 바이트 쌓기",
  question: "서명을 ML-DSA로 바꾸면 핸드셰이크에 몇 바이트가 더 실릴까?",
  scenes: [
    {
      label: "기존",
      title: "기존에는 서명과 공개키가 아주 작습니다",
      subtitle: "5 × 64 + 2 × 32 = 384바이트",
      diagram: {
        nodes: [SIGS("64바이트씩"), KEYS("32바이트씩"), TOTAL("384바이트")],
        edges: BASE,
        pulses: [{ from: "sigs", to: "total", kind: "payload" }],
        highlight: ["total"],
      },
      takeaway: "기존 서명 5개와 공개키 2개는 **384바이트**입니다",
      narration: "서버를 처음 방문하면 서명 5개와 공개키 2개가 실립니다. 원시 크기로 서명 64바이트씩과 공개키 32바이트씩이면 합계가 384바이트입니다.",
      mentions: ["서명 5개", "공개키 2개", "합계"],
    },
    {
      label: "교체",
      title: "ML-DSA-44로 바꾸면 합계가 14,724바이트입니다",
      subtitle: "5 × 2,420 + 2 × 1,312",
      diagram: {
        nodes: [SIGS("2,420바이트씩", "warn"), KEYS("1,312바이트씩", "warn"), TOTAL("14,724바이트", "warn")],
        edges: BASE,
        pulses: [{ from: "sigs", to: "total", kind: "payload" }],
        highlight: ["sigs", "keys"],
      },
      takeaway: "같은 구성이 **14,724바이트**로 38배 커집니다",
      narration: "서명 5개가 2,420바이트씩이면 12,100바이트, 공개키가 1,312바이트씩이면 2,624바이트이고 합계는 14,724바이트입니다. 기존의 38배가 넘습니다.",
      mentions: ["서명 5개", "합계"],
    },
    {
      label: "초기 창",
      title: "TCP의 첫 전송량 14,600바이트를 124바이트 넘습니다",
      subtitle: "10 × 1,460 = 14,600",
      diagram: {
        nodes: [SIGS("2,420바이트씩"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "warn"), WINDOW("14,600바이트", "warn")],
        edges: [...BASE, { from: "total", to: "window", dashed: true }],
        highlight: ["window"],
      },
      takeaway: "초기 창을 **124바이트** 넘겨 왕복이 하나 늘 수 있습니다",
      narration: "초기 창을 10개 세그먼트, 세그먼트를 1,460바이트로 가정하면 첫 전송량이 14,600바이트입니다. 합계가 그것을 넘으면 나머지는 응답을 기다린 뒤에 갑니다.",
      mentions: ["초기 창", "합계"],
    },
    {
      label: "QUIC",
      title: "QUIC 서버는 처음에 받은 양의 3배까지만 보냅니다",
      subtitle: "클라이언트 첫 데이터그램 1,200바이트",
      diagram: {
        nodes: [SIGS("2,420바이트씩"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "warn"), WINDOW("14,600바이트"), QUIC],
        edges: [...BASE, { from: "total", to: "window", dashed: true }, { from: "window", to: "quic", dir: "none" }],
        highlight: ["quic"],
      },
      takeaway: "QUIC은 첫 응답을 **3,600바이트**로 제한합니다",
      narration: "QUIC 한도는 주소가 확인되기 전에 받은 데이터의 3배입니다. 클라이언트가 1,200바이트를 보냈다면 3,600바이트이고 합계 14,724바이트는 한참 넘어 여러 번에 나뉩니다.",
      mentions: ["QUIC 한도", "합계"],
    },
    {
      label: "증명",
      title: "서명 여럿을 해시 경로 하나로 바꾸는 인증서가 있습니다",
      subtitle: "나무 높이 20이면 해시 20개",
      diagram: {
        nodes: [SIGS("대부분 대체", "muted"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "muted"), WINDOW("14,600바이트", "muted"), QUIC, PROOF],
        edges: [...BASE, { from: "quic", to: "proof" }],
        pulses: [{ from: "quic", to: "proof", kind: "payload" }],
        highlight: ["proof"],
      },
      takeaway: "**포함 증명** 640바이트가 서명을 대신합니다",
      narration: "서명 5개 가운데 대부분을 없앱니다. 인증서를 해시 나무에 넣고 사이트는 자기 인증서가 나무에 들었다는 포함 증명만 보냅니다. 항목 2의 20제곱 개 나무면 해시 20개, 32바이트씩이라 640바이트입니다.",
      mentions: ["포함 증명", "서명 5개"],
    },
    {
      label: "남는 것",
      title: "남는 합계는 4,372바이트쯤입니다(가정)",
      subtitle: "핸드셰이크 서명 2,420 + 공개키 1,312 + 증명 640",
      diagram: {
        nodes: [SIGS("대부분 대체", "muted"), KEYS("1,312바이트씩", "muted"), TOTAL("14,724바이트", "muted"), WINDOW("14,600바이트", "muted"), QUIC, PROOF, AFTER],
        edges: [...BASE, { from: "proof", to: "after" }],
        highlight: ["after"],
      },
      takeaway: "교체 뒤 합계는 **약 4,372바이트**로 줄어듭니다(가정)",
      narration: "핸드셰이크 서명 하나와 공개키 하나, 포함 증명 하나만 남는다고 가정하면 2,420 더하기 1,312 더하기 640이 4,372바이트입니다. 실제 구조는 표준 문서가 정합니다.",
      mentions: ["교체 뒤", "포함 증명"],
    },
  ],
};
