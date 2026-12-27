import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개: overview, checks, boundary. 나머지 절은 기존 그림을 h2 바로 아래로 올려 쓴다
 * (why-paper-binds: PaperBindsViz, separation: SeparationRoutesViz, entrenchment: AmendmentGatesViz, judicial-review: JudicialLayerViz).
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 결론, 설명, 설명에서 부르는 상자 이름] */
type Beat = readonly [use: number, label: string, title: string, takeaway: string, narration: string, mentions: readonly string[]];

/** firstMark: 상자 둘뿐인 첫 장면 아래에 적는 비교 기준 */
function scenes(subtitle: string, firstMark: string, items: readonly Item[], beats: readonly Beat[]) {
  return beats.map(([use, label, title, takeaway, narration, mentions]) => {
    const nodes: ShortNode[] = items.slice(0, use).map(([text, role, tone], i) => ({
      id: `n${i}`,
      label: text,
      role,
      ...SLOTS[i],
      tone: tone ?? (i === use - 1 ? "accent" : "base"),
    }));
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "request" as const }],
        highlight: [`n${use - 1}`],
        marks: use === 2 ? [{ x: 144, y: R[2] - 14, text: firstMark }] : [],
      },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = {
  id: "pl-cs-ov",
  tag: "명령 E",
  question: "조문만으로 멈출까?",
  scenes: scenes(
    "영장 없는 폐쇄 명령 (가정)",
    "영장이 빠졌다",
    [["명령 E", "영장 없이 90일"], ["헌법 조항", "사전 영장 필요"], ["경찰 집행", "글자론 안 멈춤"], ["함께 대응", "판정·보류·보도"]],
    [
      [2, "충돌", "명령과 조항이 어긋난다", "**명령 E**는 조항이 요구한 영장이 없다", "헌법 조항은 언론사 폐쇄에 사전 영장이 필요하다고 정한다. 명령 E는 그 영장 없이 90일 폐쇄를 지시한다.", ["명령 E", "헌법 조항"]],
      [3, "집행", "문장이 있어도 집행은 남는다", "**경찰 집행**은 글자만으로 멈추지 않는다", "위반이 분명해 보여도 경찰 집행은 조문만으로 멈추지 않는다. 행정부가 경찰과 예산을 쥐고 있기 때문이다.", ["경찰 집행"]],
      [4, "대응", "여러 행위자가 같은 선을 본다", "**함께 대응**할 때 글자가 제약이 된다", "법원의 판정, 공무원의 보류, 언론과 야당의 알림, 유권자의 책임 추궁이 모이는 함께 대응이 있어야 글자가 제약으로 이어진다.", ["함께 대응"]],
    ],
  ),
};

export const CHECKS_HEAD_SHORT: ShortExplainerSpec = {
  id: "pl-cs-checks",
  tag: "상호 견제",
  question: "어떻게 서로 막을까?",
  scenes: scenes(
    "명령 E에 끼어드는 수단 (가정)",
    "첫 번째 잣대",
    [["명령 E", "영장 없이 90일"], ["권한 근거", "의회가 정함"], ["영장 심사", "법원이 판단"], ["책임 수단", "예산·조사·탄핵"], ["바꿀 범위", "점점 좁아짐", "warn"]],
    [
      [2, "근거", "의회가 권한의 근거를 정한다", "행정부 권한에는 **권한 근거**가 필요하다", "명령 E를 따질 때 의회가 정한 권한 근거가 첫 번째 잣대가 된다.", ["명령 E", "권한 근거"]],
      [3, "심사", "법원이 영장 없는 명령을 본다", "**영장 심사**가 혼자 밀어붙이는 길을 막는다", "법원은 영장 심사로 명령을 다툰다. 위헌심사의 형식은 나라마다 다르다.", ["영장 심사"]],
      [4, "책임", "의회가 책임을 물을 수 있다", "**책임 수단**은 나라마다 다르다", "예산·조사·탄핵 같은 책임 수단을 쓸 수도 있다. 어느 하나가 모든 체계에 반드시 있는 것은 아니다.", ["책임 수단"]],
      [5, "대가", "승인이 늘면 변경도 어려워진다", "**바꿀 범위**가 좁아지면 정상 변경도 막힌다", "승인해야 하는 사람이 늘수록 모두가 동의하는 바꿀 범위는 좁아지거나 그대로다. 남용을 막는 장치가 정상적인 변경도 막는 이유다.", ["바꿀 범위"]],
    ],
  ),
};

export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = {
  id: "pl-cs-bound",
  tag: "조문의 한계",
  question: "조문만 보면 될까?",
  scenes: scenes(
    "같은 조문, 다른 조건",
    "조문은 같다",
    [["같은 조문", "사전 영장"], ["닿는 지역", "알고 대응 가능"], ["안 닿는 곳", "운용이 달라짐", "warn"], ["기관 조합", "묶거나 따로"]],
    [
      [2, "닿을 때", "신호를 알고 반응할 수 있다", "**닿는 지역**에서는 조문이 제약이 될 수 있다", "같은 조문이 있고 위반 신호를 알고 대응할 수 있는 닿는 지역이라면 제약이 생길 수 있다.", ["같은 조문", "닿는 지역"]],
      [3, "안 닿을 때", "정보와 집행이 닿지 않는다", "**안 닿는 곳**에서는 종이로 남는다", "정보와 집행이 안 닿는 곳에서는 조문이 무엇이든 실제 운용이 달라진다.", ["안 닿는 곳"]],
      [4, "다음 질문", "헌법마다 장치의 조합이 다르다", "**기관 조합**이 거부권자 목록을 바꾼다", "입법과 행정을 한 덩어리로 묶느냐 따로 뽑느냐 하는 기관 조합에 따라 거부권자 목록부터 달라진다. 다음 글의 물음이다.", ["기관 조합"]],
    ],
  ),
};
