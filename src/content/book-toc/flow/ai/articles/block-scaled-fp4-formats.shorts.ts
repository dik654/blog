// 장면 1 overview, 장면 2 why-scale, 장면 3 hand-quantize, 장면 4 bits, 장면 5 names, 장면 6 block-size, 장면 7 kv, 장면 8 practice, 장면 9 hardware, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/block-scaled-fp4-formats. 장 그림(model compression)의 "4비트 블록" 칸을 확대한 그림이다.
 * 구체물은 27B 모델을 24GB 카드에 넣는 일과 네 값 블록 (0.02, 0.11, −0.30, 0.07)이다. 모두 글의 설명용 가정이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "4비트 블록"], origin: { x: 222, y: 138 } } as const;
type Tone = ShortNode["tone"];
const W = (role: string, tone: Tone = "muted"): ShortNode => ({ id: "w", label: "가중치", role, x: C[0], y: R[0], tone });
const n = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "accent"): ShortNode => ({ id, label, role, x, y, tone });
const BLK = (tone: Tone = "muted") => n("blk", "블록 4값", "0.02…−0.30", C[1], R[0], tone);
const SC = (role: string, tone: Tone = "accent") => n("sc", "배율", role, C[1], R[1], tone);
const center = (y: number, text: string, tone: Tone = "muted") => ({ x: 144, y: y + 24, text, tone, anchor: "middle" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-fp4",
  tag: "28장 4비트 블록",
  question: "27B를 24GB에?",
  scenes: [
    {
      label: "24GB",
      title: "16비트 54GB, 8비트 27GB는 넘친다",
      subtitle: "1절 · 27B와 24GB 카드",
      diagram: {
        nodes: [W("270억 개", "accent"), n("card", "카드", "24GB", C[1], R[0], "store")],
        edges: [{ from: "w", to: "card" }],
        marks: [center(R[1], "16비트 54GB · 8비트 27GB", "warn"), center(R[2], "4비트 근처가 필요", "accent")],
        zoom: ZOOM,
        highlight: ["w"],
      },
      takeaway: "**가중치**를 4비트 근처로 내려야 카드에 담긴다",
      narration: "270억 개 가중치를 24GB 카드에 올리려면 16비트 54GB도 8비트 27GB도 넘친다. 설명용 가정이며, 4비트 근처까지 내려야 길이 열린다.",
      mentions: ["가중치", "카드"],
    },
    {
      label: "눈금",
      title: "4비트 눈금은 크기 여덟 개뿐이다",
      subtitle: "2절 · 0 근처가 촘촘",
      diagram: {
        nodes: [W("4비트로"), n("flt", "부동소수", "0 근처 촘촘", C[1], R[0])],
        edges: [{ from: "w", to: "flt" }],
        marks: [center(R[1], "0·0.5·1·1.5·2·3·4·6", "accent"), center(R[2], "값은 배율로 옮겨 담음")],
        zoom: ZOOM,
        highlight: ["flt"],
      },
      takeaway: "**부동소수**는 작은 값 쪽을 촘촘히 본다",
      narration: "4비트 부동소수는 크기가 0, 0.5, 1, 1.5, 2, 3, 4, 6 여덟 개뿐이고 0 근처가 촘촘하다. 값은 배율로 눈금 안에 옮겨 담는다.",
      mentions: ["부동소수"],
    },
    {
      label: "블록",
      title: "네 값이 배율 하나를 나눠 쓴다",
      subtitle: "3절 · 0.05와 0.0625",
      diagram: {
        nodes: [W("4비트로"), BLK("accent"), SC("0.05")],
        edges: [{ from: "blk", to: "sc", label: "나눔" }],
        pulses: [{ from: "blk", to: "sc", kind: "payload" }],
        marks: [center(R[2], "0.0625면 오차 약 19배", "warn")],
        zoom: ZOOM,
        highlight: ["blk", "sc"],
      },
      takeaway: "**배율** 0.05가 0.0625보다 오차가 작다",
      narration: "블록 4값 0.02, 0.11, −0.30, 0.07에서 배율 0.05를 고르면 오차 제곱합이 1.5×10⁻⁴다. 2의 거듭제곱 0.0625면 약 19배다.",
      mentions: ["블록 4값", "배율", "0.0625"],
    },
    {
      label: "비트",
      title: "배율까지 세면 값당 4.25~4.5비트다",
      subtitle: "4절 · 27B의 바이트",
      diagram: {
        nodes: [W("4.5비트"), BLK(), SC("8비트 하나"), n("sz", "27B 크기", "15.2GB", C[0], R[1])],
        edges: [{ from: "w", to: "sz" }, { from: "blk", to: "sc", dir: "none" }],
        marks: [center(R[2], "32개면 4.25 · 14.3GB")],
        zoom: ZOOM,
        highlight: ["sz"],
      },
      takeaway: "**27B 크기**는 15.2GB까지 줄어든다",
      narration: "배율을 값 16개가 나눠 쓰면 값당 4.5비트라 27B 크기가 15.2GB가 된다. 32개가 나누면 4.25비트, 14.3GB다.",
      mentions: ["27B 크기", "배율"],
    },
    {
      label: "이름",
      title: "한 블록에 값 32개를 담는 형식과 16개를 담는 형식",
      subtitle: "5절 · MXFP4와 NVFP4",
      diagram: {
        nodes: [W("4비트"), SC("블록마다", "muted"), n("mx", "MXFP4", "값 32개·E8M0", C[0], R[1], "base"), n("nv", "NVFP4", "값 16개·E4M3", C[0], R[2])],
        edges: [{ from: "w", to: "mx" }, { from: "mx", to: "nv", dir: "none", dashed: true }],
        marks: [center(R[3], "NVFP4는 텐서 배율 하나 더")],
        zoom: ZOOM,
        highlight: ["mx", "nv"],
      },
      takeaway: "**NVFP4**에서는 한 블록에 든 값 16개가 배율 하나를 나눠 쓴다",
      narration: "MXFP4는 값 32개가 배율 하나를 나눠 쓴다. 배율은 2의 거듭제곱을 나타내는 E8M0 형식이다. NVFP4는 값 16개마다 E4M3 배율 하나를 두고 텐서 전체에 배율 하나를 더 둔다.",
      mentions: ["MXFP4", "NVFP4"],
    },
    {
      label: "이웃",
      title: "이웃의 3.0 하나가 작은 값을 지운다",
      subtitle: "6절 · 블록 크기",
      diagram: {
        nodes: [W("4비트"), BLK("warn"), SC("0.5", "warn"), n("nv", "NVFP4", "16개", C[0], R[2], "base"), n("out", "이웃 3.0", "이상치", C[1], R[2], "warn")],
        edges: [{ from: "out", to: "sc" }],
        marks: [center(R[3], "오차 제곱합 약 133배", "warn")],
        zoom: ZOOM,
        highlight: ["out"],
      },
      takeaway: "**이웃 3.0**이 배율을 0.5로 끌어올린다",
      narration: "이웃 3.0이 같은 블록이면 배율이 0.5가 되어 네 값이 (0, 0, −0.25, 0)이 된다. 블록을 줄이면 피해가 자기 블록에 갇힌다.",
      mentions: ["이웃 3.0", "배율"],
    },
    {
      label: "KV",
      title: "KV 한 칸은 576에서 352바이트다",
      subtitle: "7절 · 저장만 4.5비트",
      diagram: {
        nodes: [W("4비트"), BLK(), n("kv", "KV 한 칸", "576→352B", C[1], R[1]), n("fp8", "어텐션", "FP8로 복원", C[1], R[2], "base")],
        edges: [{ from: "kv", to: "fp8" }],
        marks: [center(R[3], "39% 감소 · 곱셈은 8비트", "warn")],
        zoom: ZOOM,
        highlight: ["kv"],
      },
      takeaway: "**KV 한 칸**은 39% 줄지만 곱셈은 8비트다",
      narration: "KV 한 칸의 잠재 512값을 4.5비트 블록으로, 위치 64값은 FP8로 두면 576바이트가 352바이트가 된다. 어텐션 전에는 FP8로 되돌린다.",
      mentions: ["KV 한 칸", "어텐션"],
    },
    {
      label: "만드는 길",
      title: "4비트 모델은 세 길로 만든다",
      subtitle: "8절 · 후처리부터 사전학습",
      diagram: {
        nodes: [W("4비트", "accent"), n("p1", "후처리", "8→4비트", C[1], R[0], "base"), n("p2", "인지 학습", "후속 학습", C[1], R[1], "base"), n("p3", "사전학습", "처음부터", C[1], R[2])],
        edges: [{ from: "w", to: "p1" }, { from: "p1", to: "p2", dir: "none" }, { from: "p2", to: "p3", dir: "none" }],
        marks: [center(R[3], "직접 변환은 품질이 크게 저하", "warn")],
        zoom: ZOOM,
        highlight: ["p3"],
      },
      takeaway: "**사전학습** 쪽으로 무게가 옮겨 간다",
      narration: "학습 없는 직접 변환은 품질이 크게 떨어졌다. 그래서 후처리, 인지 학습, 사전학습 세 길이 있고 각 수치는 조건이 붙은 보고다.",
      mentions: ["후처리", "인지 학습", "사전학습"],
    },
    {
      label: "커널",
      title: "커널이 형식을 알아야 빨라진다",
      subtitle: "9절 · 지금 이득은 메모리",
      diagram: {
        nodes: [W("4비트"), n("ker", "커널", "형식을 알아야", C[1], R[0]), n("mem", "메모리", "용량·대역폭", C[1], R[1], "base")],
        edges: [{ from: "w", to: "ker" }, { from: "ker", to: "mem" }],
        marks: [center(R[2], "FP4×FP8 = FP8×FP8 처리량")],
        zoom: ZOOM,
        highlight: ["ker"],
      },
      takeaway: "지금 4비트의 이득은 **메모리**에 있다",
      narration: "4비트는 저장 형식이라 커널이 알아야 빨라진다. 지금 하드웨어에서 FP4×FP8 처리량은 FP8×FP8과 같고 이득은 메모리 쪽이다.",
      mentions: ["커널", "메모리"],
    },
    {
      label: "한계",
      title: "1% 이하는 조건이 붙은 수치다",
      subtitle: "10절 · 어디서 깨지나",
      diagram: {
        nodes: [W("4비트"), n("cl", "1% 이하", "한 모델", C[1], R[0], "warn"), n("ind", "독립 연구", "W4A16까지", C[1], R[1])],
        edges: [{ from: "cl", to: "ind", dir: "none", dashed: true }],
        marks: [center(R[2], "그 아래 비트는 정확도 위험", "warn")],
        zoom: ZOOM,
        highlight: ["ind"],
      },
      takeaway: "**독립 연구**는 낮은 비트를 위험하게 본다",
      narration: "공급자의 1% 이하는 한 모델의 결과다. 독립 연구는 W8A8이나 W4A16까지는 무손실에 가깝고 그 아래는 위험하다고 본다.",
      mentions: ["1% 이하", "독립 연구"],
    },
  ],
};
