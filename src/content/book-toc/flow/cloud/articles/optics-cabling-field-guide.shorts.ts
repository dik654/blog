// 장면 1 overview, 2 reach-code, 3 link-budget, 4 copper-ladder, 5 breakout, 6 compat,
// 장면 7 price-distance, 8 console-oob, 9 checklist
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/optics-cabling-field-guide. 장 흐름(서버를 올리고 지켜본다)의 곁가지 "광·케이블" 칸(C1·R3)을 확대한 그림이다.
 * 주인공은 선 한 줄(C0·R0)이고 절을 지날 때마다 주문서에 정해지는 것이 하나씩 붙는다.
 * 숫자(400G, 500m, 0.88 dB, 4.2m, 5m, 64 → 128, 4.9배·0.9배, 90배·4배, 8랙)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 올리기", "광·케이블"], origin: { x: 222, y: 247 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const LINE = (role: string, tone: Tone = "base") => N("line", "선 한 줄", role, C[0], R[0], tone);
const NAME = (label: string, role: string, tone: Tone = "base") => N("name", label, role, C[1], R[0], tone);
const LOSS = (role: string, tone: Tone = "base") => N("loss", "손실 예산", role, C[1], R[1], tone);
const LEN = (role: string, tone: Tone = "base") => N("len", "경로 길이", role, C[0], R[1], tone);
const SPLIT = (role: string, tone: Tone = "base") => N("split", "분기", role, C[0], R[2], tone);
const COMPAT = (role: string, tone: Tone = "base") => N("compat", "호환 광", role, C[1], R[2], tone);
const PRICE = (role: string, tone: Tone = "base") => N("price", "값의 배수", role, C[1], R[3], tone);
const CONS = (role: string, tone: Tone = "base") => N("cons", "콘솔 선", role, C[0], R[3], tone);

const E_NAME: ShortEdge = { from: "line", to: "name" };
const E_LOSS: ShortEdge = { from: "name", to: "loss" };
const E_LEN: ShortEdge = { from: "loss", to: "len" };
const E_SPLIT: ShortEdge = { from: "len", to: "split" };
const E_COMPAT: ShortEdge = { from: "split", to: "compat" };
const E_PRICE: ShortEdge = { from: "compat", to: "price" };
const E_CONS: ShortEdge = { from: "price", to: "cons", dir: "none", dashed: true };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-oc-line",
  tag: "선 한 줄의 주문",
  question: "선 한 줄, 뭘 살까?",
  scenes: [
    {
      label: "주문",
      title: "400G 선 한 줄에 후보가 셋 올라온다",
      subtitle: "1절 · 두 랙 건너 서버까지",
      diagram: { nodes: [LINE("400G · 두 랙", "accent"), NAME("후보 셋", "DAC·AOC·모듈")], edges: [E_NAME], pulses: [{ from: "line", to: "name", kind: "request" }], marks: [{ x: 144, y: 110, text: "리프에서 서버까지", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "값은 여러 배 차이", anchor: "middle", tone: "muted" }], zoom: ZOOM, highlight: ["line"] },
      takeaway: "**선 한 줄**의 **후보 셋**은 값이 여러 배까지 벌어진다",
      narration: "리프에서 두 랙 건너 서버까지 400G 선 한 줄을 주문하려 하면 구리, 광 케이블, 모듈과 광섬유가 모두 후보로 올라온다.",
      mentions: ["선 한 줄", "400G", "두 랙"],
    },
    {
      label: "이름",
      title: "DR4라는 글자가 거리와 커넥터를 말한다",
      subtitle: "2절 · 거리 코드",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12", "accent")], edges: [E_NAME], marks: [{ x: 144, y: 110, text: "D는 거리, 4는 레인", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "QDD-400G-DR4-S", anchor: "middle", tone: "muted" }], zoom: ZOOM, highlight: ["name"] },
      takeaway: "**DR4**는 단일 모드 500m에 **MPO-12**를 쓴다",
      narration: "모듈 이름의 DR4에서 단일 모드 500m와 MPO-12 커넥터를 읽는다.",
      mentions: ["DR4", "500m", "MPO-12"],
    },
    {
      label: "손실",
      title: "500m 안이어도 연결점이 많으면 안 닿는다",
      subtitle: "3절 · 손실 예산(가정)",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB", "accent")], edges: [E_NAME, E_LOSS], pulses: [{ from: "name", to: "loss", kind: "request" }], zoom: ZOOM, highlight: ["loss"] },
      takeaway: "**손실 예산** 3 dB에서 **남는 0.88 dB**를 센다",
      narration: "(가정) 300m에 연결점 4쌍이면 손실 예산 3 dB에서 2.12 dB를 쓰고 남는 0.88 dB가 여유다.",
      mentions: ["손실 예산", "남는 0.88 dB"],
    },
    {
      label: "길이",
      title: "경로를 더하면 4.2m, 구리는 못 덮는다",
      subtitle: "4절 · DAC와 AOC(가정)",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m", "accent")], edges: [E_NAME, E_LOSS, E_LEN], zoom: ZOOM, highlight: ["len"] },
      takeaway: "**경로 길이** 4.2m는 구리 3m를 넘는다",
      narration: "(가정) 경로 길이를 구간별로 더하면 4.2m라서 구리 DAC 3m를 넘고 AOC 5m를 고른다.",
      mentions: ["경로 길이", "4.2m", "AOC 5m"],
    },
    {
      label: "분기",
      title: "포트 한 칸을 둘로 갈라 연결을 늘린다",
      subtitle: "5절 · breakout",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m"), SPLIT("64 → 128", "accent")], edges: [E_NAME, E_LOSS, E_LEN, E_SPLIT], zoom: ZOOM, highlight: ["split"] },
      takeaway: "**분기**로 포트 수가 **64 → 128**이 된다",
      narration: "800G 포트를 400G 둘로 가르는 분기를 쓰면 64 → 128로 서버 쪽 포트가 늘어난다.",
      mentions: ["분기", "64 → 128"],
    },
    {
      label: "호환",
      title: "동작하는가와 지원되는가를 따로 묻는다",
      subtitle: "6절 · 호환 모듈",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m"), SPLIT("64 → 128"), COMPAT("동작 · 지원", "accent")], edges: [E_NAME, E_LOSS, E_LEN, E_SPLIT, E_COMPAT], zoom: ZOOM, highlight: ["compat"] },
      takeaway: "**호환 광**은 **동작 · 지원**을 따로 묻는다",
      narration: "호환 광은 스위치가 받아 링크를 올리는지와 고장 때 공급자가 봐 주는지, 곧 동작 · 지원이 다른 질문이다.",
      mentions: ["호환 광", "동작 · 지원"],
    },
    {
      label: "값",
      title: "속도가 오르면 호환 배수가 줄어든다",
      subtitle: "7절 · 2026-12-25 표시가",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m"), SPLIT("64 → 128"), COMPAT("동작 · 지원"), PRICE("90배 → 4배", "accent")], edges: [E_NAME, E_LOSS, E_LEN, E_SPLIT, E_COMPAT, E_PRICE], zoom: ZOOM, highlight: ["price"] },
      takeaway: "**값의 배수**는 속도를 따라 **90배 → 4배**로 준다",
      narration: "상표 대 호환의 값의 배수는 25G SR 50~90배에서 800G SR8 약 4배로, 90배 → 4배의 모양이다.",
      mentions: ["값의 배수", "90배 → 4배"],
    },
    {
      label: "콘솔",
      title: "망이 죽은 날에는 직렬 선이 남는다",
      subtitle: "8절 · 콘솔 서버(가정)",
      diagram: { nodes: [LINE("400G · 두 랙"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m"), SPLIT("64 → 128"), COMPAT("동작 · 지원"), PRICE("90배 → 4배"), CONS("8랙에 1대", "accent")], edges: [E_NAME, E_LOSS, E_LEN, E_SPLIT, E_COMPAT, E_PRICE, E_CONS], zoom: ZOOM, highlight: ["cons"] },
      takeaway: "**콘솔 선**은 **8랙에 1대**의 콘솔 서버로 모은다",
      narration: "(가정) 랙당 장비 세 대면 직렬 24개짜리 콘솔 서버가 8랙에 1대이고, 이 콘솔 선은 운영 망이 죽어도 남는다.",
      mentions: ["콘솔 선", "8랙에 1대"],
    },
    {
      label: "확인",
      title: "주문 전에 여덟 항목을 채운다",
      subtitle: "9절 · 주문서",
      diagram: { nodes: [LINE("여덟 항목", "accent"), NAME("DR4", "500m · MPO-12"), LOSS("남는 0.88 dB"), LEN("4.2m → AOC 5m"), SPLIT("64 → 128"), COMPAT("동작 · 지원"), PRICE("90배 → 4배"), CONS("8랙에 1대")], edges: [E_NAME, E_LOSS, E_LEN, E_SPLIT, E_COMPAT, E_PRICE, E_CONS], zoom: ZOOM, highlight: ["line"] },
      takeaway: "**선 한 줄**의 주문서에서 **여덟 항목**의 빈칸을 찾는다",
      narration: "선 한 줄을 보내기 전에 여덟 항목이 주문서에 채워졌는지 본다. 빈칸은 견적 밖에 남은 값이다.",
      mentions: ["선 한 줄", "여덟 항목"],
    },
  ],
};
