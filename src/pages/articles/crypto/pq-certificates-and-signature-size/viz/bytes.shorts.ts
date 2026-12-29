import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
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
  tag: "서명과 공개키",
  question: "새 서명은 얼마나 커질까?",
  scenes: [
    {
      label: "기존",
      title: "Ed25519로 보내는 서명과 공개키를 센다",
      subtitle: "5 × 64 + 2 × 32",
      diagram: {
        nodes: [SIGS("64바이트씩"), KEYS("32바이트씩"), TOTAL("384바이트")],
        edges: BASE,
        pulses: [{ from: "sigs", to: "total", kind: "payload" }],
        highlight: ["total"],
      },
      takeaway: "두 항목의 크기를 더하면 **384바이트**다.",
      narration: "이 예에서는 서명 5개와 공개키 2개를 보낸다. 서명은 하나에 64바이트, 공개키는 하나에 32바이트이므로 합계는 384바이트다.",
      mentions: ["서명 5개", "공개키 2개", "합계"],
    },
    {
      label: "교체",
      title: "ML-DSA-44로 바꾸면 14,724바이트다",
      subtitle: "5 × 2,420 + 2 × 1,312",
      diagram: {
        nodes: [SIGS("2,420바이트씩", "warn"), KEYS("1,312바이트씩", "warn"), TOTAL("14,724바이트", "warn")],
        edges: BASE,
        pulses: [{ from: "sigs", to: "total", kind: "payload" }],
        highlight: ["sigs", "keys"],
      },
      takeaway: "같은 구성에서 크기가 **약 38.3배**로 늘어난다.",
      narration: "서명 5개가 2,420바이트씩이면 12,100바이트다. 여기에 두 공개키가 1,312바이트씩 더해져 합계는 14,724바이트다.",
      mentions: ["서명 5개", "합계"],
    },
    {
      label: "초기 창",
      title: "TCP가 처음 보낼 수 있는 양과 비교한다",
      subtitle: "14,724 − 14,600",
      diagram: {
        nodes: [SIGS("2,420바이트씩"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "warn"), WINDOW("14,600바이트", "warn")],
        edges: [...BASE, { from: "total", to: "window", dashed: true }],
        highlight: ["window"],
      },
      takeaway: "**124바이트**가 남아 왕복이 한 번 늘 수 있다.",
      narration: "초기 창을 10세그먼트, 세그먼트 하나를 1,460바이트로 두면 14,600바이트다. 합계가 이 값을 넘어 나머지는 확인을 기다려야 한다.",
      mentions: ["초기 창", "합계"],
    },
    {
      label: "QUIC",
      title: "QUIC은 주소 확인 전 받은 양에 따라 한도가 달라진다",
      subtitle: "1,200바이트를 받았을 때",
      diagram: {
        nodes: [SIGS("2,420바이트씩"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "warn"), WINDOW("14,600바이트"), QUIC],
        edges: [...BASE, { from: "total", to: "window", dashed: true }, { from: "window", to: "quic", dir: "none" }],
        highlight: ["quic"],
      },
      takeaway: "이때 첫 응답은 **3,600바이트**까지다.",
      narration: "주소를 확인하기 전 QUIC 한도는 받은 양의 3배다. 1,200바이트를 받으면 3,600바이트다. 합계 14,724바이트 중 11,124바이트가 남는다.",
      mentions: ["QUIC 한도", "합계"],
    },
    {
      label: "증명",
      title: "인증서 여러 장의 서명을 줄이는 초안을 본다",
      subtitle: "높이 20인 나무를 가정한다",
      diagram: {
        nodes: [SIGS("대부분 대체", "muted"), KEYS("1,312바이트씩"), TOTAL("14,724바이트", "muted"), WINDOW("14,600바이트", "muted"), QUIC, PROOF],
        edges: [...BASE, { from: "quic", to: "proof" }],
        pulses: [{ from: "quic", to: "proof", kind: "payload" }],
        highlight: ["proof"],
      },
      takeaway: "**포함 증명**에 쓰는 해시의 합은 640바이트다.",
      narration: "최신 기준점을 가진 클라이언트라면 서명 5개 중 일부를 포함 증명으로 대체할 수 있다. 잎이 2의 20제곱 개일 때 해시 20개에 32바이트씩 든다.",
      mentions: ["포함 증명", "서명 5개"],
    },
    {
      label: "남는 것",
      title: "세 항목만 남는다고 가정한다",
      subtitle: "2,420 + 1,312 + 640",
      diagram: {
        nodes: [SIGS("대부분 대체", "muted"), KEYS("1,312바이트씩", "muted"), TOTAL("14,724바이트", "muted"), WINDOW("14,600바이트", "muted"), QUIC, PROOF, AFTER],
        edges: [...BASE, { from: "proof", to: "after" }],
        highlight: ["after"],
      },
      takeaway: "교체 뒤 세 항목의 합계는 **4,372바이트**다.",
      narration: "교체 뒤 남은 핸드셰이크 서명 한 개, 공개키 한 개, 포함 증명을 더한다. 2,420바이트와 1,312바이트, 640바이트를 합한 4,372바이트는 예시로 계산한 값이다.",
      mentions: ["교체 뒤", "포함 증명"],
    },
  ],
};
