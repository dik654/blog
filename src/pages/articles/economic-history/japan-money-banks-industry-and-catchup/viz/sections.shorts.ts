import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * economic-history/japan-money-banks-industry-and-catchup의 절 머리 흐름 그림.
 * 4·7절은 기존 연표·고리 그림이 절 머리를 맡는다. 주인공은 글 머리 그림과 같은 기록 한 줄이다.
 */
type Cell = readonly [label: string, role: string];

const AT = [
  [1, 0],
  [1, 1],
  [0, 1],
  [0, 2],
  [1, 2],
] as const;

/** 기록 한 줄에서 상자를 차례로 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function chain(note: string, cells: readonly Cell[]) {
  const nodes: ShortNode[] = [{ id: "record", label: "기록 한 줄", role: note, x: C[0], y: R[0], tone: "accent" }];
  cells.forEach(([label, role], i) => {
    const [col, row] = AT[i];
    nodes.push({ id: `n${i}`, label, role, x: C[col], y: R[row], tone: i === cells.length - 1 ? "accent" : "base" });
  });
  const edges = cells.map((_, i) => ({ from: i === 0 ? "record" : `n${i - 1}`, to: `n${i}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], highlight: [last.to] };
}

/* 1절 overview */
const O0: Cell = ["기계·복구", "100이 필요"];
const O1: Cell = ["기업", "이익에서 20"];
const O2: Cell = ["은행", "60을 대출"];
const O3: Cell = ["정부", "기반에 20"];
export const JP_OVERVIEW: ShortExplainerSpec = {
  id: "hi-jp-over",
  tag: "1절 세 손",
  question: "100은 누가 낼까?",
  scenes: [
    { label: "기업", title: "기업은 이익에서 20을 낸다", subtitle: "(가정) 필요한 돈 100", diagram: chain("필요한 100", [O0, O1]), takeaway: "**기계·복구**에 드는 돈을 **기업**이 먼저 낸다", narration: "(가정) 기계를 들이고 공장을 복구하는 데 100이 든다. 기업이 이익에서 20을 낸다.", mentions: ["기계·복구", "기업", "이익에서 20"] },
    { label: "은행", title: "은행은 60을 빌려준다", subtitle: "갚을 의무가 생긴다", diagram: chain("필요한 100", [O0, O1, O2]), takeaway: "**은행**의 돈은 **60을 대출**한 것이다", narration: "은행은 60을 대출한다. 빌려준 돈이라 기업의 몫과는 위험도 권리도 다르다.", mentions: ["은행", "60을 대출"] },
    { label: "정부", title: "정부는 전력·항만에 20을 보탠다", subtitle: "합계는 100", diagram: chain("필요한 100", [O0, O1, O2, O3]), takeaway: "**정부**의 **기반에 20**까지 더해 100이 된다", narration: "정부가 전력·항만 같은 기반에 20을 보탠다. 세 손의 위험과 통제권은 서로 다르다.", mentions: ["정부", "기반에 20"] },
  ],
};

/* 2절 black-box */
const B1: Cell = ["정부 재정", "토지세·국채"];
const B2: Cell = ["엔", "통일한 단위"];
const B3: Cell = ["은행", "예금→대출"];
const B4: Cell = ["기업", "투자·판매"];
export const JP_PATH: ShortExplainerSpec = {
  id: "hi-jp-path",
  tag: "2절 돈길",
  question: "돈은 어디를 지날까?",
  scenes: [
    { label: "재정", title: "정부는 재정을 꾸리고 단위를 맞춘다", subtitle: "국가 쪽의 일", diagram: chain("자금 경로", [B1, B2]), takeaway: "**정부 재정**은 **토지세·국채**, 단위는 **엔**", narration: "정부 재정의 재료는 토지세·국채였고, 정부는 엔이라는 통일한 단위를 두었다.", mentions: ["정부 재정", "토지세·국채", "엔"] },
    { label: "은행", title: "은행은 예금을 모아 빌려준다", subtitle: "신용의 길", diagram: chain("자금 경로", [B1, B2, B3]), takeaway: "**은행**에서 **예금→대출**이 일어난다", narration: "은행은 예금을 모아 대출한다. 그림의 예금→대출이 그 일이다.", mentions: ["은행", "예금→대출"] },
    { label: "기업", title: "기업은 투자하고 국내외에 판다", subtitle: "시장 쪽의 일", diagram: chain("자금 경로", [B1, B2, B3, B4]), takeaway: "**기업**의 **투자·판매**가 뒤를 잇는다", narration: "기업은 기계·기술·노동에 투자해 만든 것을 국내외에 판다. 전후에는 외환·수입 통제와 미국 시장 접근도 함께 작동했다.", mentions: ["기업", "투자·판매"] },
  ],
};

/* 3절 case */
const C1: Cell = ["자기자금 20", "주주·유보"];
const C2: Cell = ["대출 60", "원금과 이자"];
const C3: Cell = ["설비 80", "20+60"];
const C4: Cell = ["기반 20", "함께 쓴다"];
export const JP_CASE: ShortExplainerSpec = {
  id: "hi-jp-case",
  tag: "3절 공장 100",
  question: "빚은 얼마일까?",
  scenes: [
    { label: "두 돈", title: "내 돈과 빌린 돈은 책임이 다르다", subtitle: "(가정) 설명용 공장", diagram: chain("공장 100", [C1, C2]), takeaway: "**대출 60**에는 **원금과 이자**가 따른다", narration: "자기자금 20은 주주·유보 이익이 위험을 떠안고, 은행의 대출 60은 원금과 이자를 갚아야 한다.", mentions: ["자기자금 20", "주주·유보", "대출 60", "원금과 이자"] },
    { label: "설비", title: "두 돈이 설비 80이 된다", subtitle: "기업이 마련한 몫", diagram: chain("공장 100", [C1, C2, C3]), takeaway: "**설비 80**은 **20+60**이다", narration: "두 돈을 모아 설비 80을 산다. 식으로는 20+60이다.", mentions: ["설비 80", "20+60"] },
    { label: "기반", title: "기반시설 20은 여럿이 함께 쓴다", subtitle: "합계 100", diagram: chain("20+60+20=100", [C1, C2, C3, C4]), takeaway: "**기반 20**은 기업 혼자의 돈이 아니다", narration: "정부가 댄 기반 20은 여러 기업과 주민이 함께 쓴다. 합이 100이어도 소유권과 위험은 같아지지 않는다.", mentions: ["기반 20", "100"] },
  ],
};

/* 5절 need */
const N1: Cell = ["우선 배정", "석탄·철강"];
const N2: Cell = ["산업 성장", "관찰한 일"];
const N3: Cell = ["다른 요인", "저축·수요"];
const N4: Cell = ["순효과", "비용까지"];
export const JP_NEED: ShortExplainerSpec = {
  id: "hi-jp-need",
  tag: "5절 원인",
  question: "정책 덕분일까?",
  scenes: [
    { label: "지원", title: "먼저 배정한 산업이 자랐다", subtitle: "여기까지는 관찰", diagram: chain("산업정책", [N1, N2]), takeaway: "**우선 배정**과 **산업 성장**만으로는 원인을 모른다", narration: "정부는 석탄·철강에 우선 배정을 했고 산업 성장이 있었다. 지원이 없었을 때보다 나았는지는 이것만으로 알 수 없다.", mentions: ["우선 배정", "석탄·철강", "산업 성장"] },
    { label: "다른 것", title: "다른 것들도 함께 움직였다", subtitle: "경쟁·노동·기술", diagram: chain("산업정책", [N1, N2, N3]), takeaway: "**다른 요인**이 섞여 있다", narration: "민간 경쟁, 교육받은 노동, 해외 기술, 저축·수요 같은 다른 요인도 함께 움직였다.", mentions: ["다른 요인", "저축·수요"] },
    { label: "순효과", title: "실패와 조정 비용도 넣는다", subtitle: "비교의 조건", diagram: chain("산업정책", [N1, N2, N3, N4]), takeaway: "**순효과**는 **비용까지** 넣어 비교한다", narration: "실패한 지원과 쇠퇴 산업의 조정 비용까지 넣어야 순효과를 견줄 수 있다. 비용까지 빼놓지 않는다.", mentions: ["순효과", "비용까지"] },
  ],
};

/* 6절 names */
const M0: Cell = ["공장 100", "세 도구로"];
const M1: Cell = ["통화 통일", "공통 결제"];
const M2: Cell = ["우선 생산", "병목 먼저"];
const M3: Cell = ["구조전환", "기술 학습"];
export const JP_NAMES: ShortExplainerSpec = {
  id: "hi-jp-names",
  tag: "6절 이름",
  question: "무엇을 바꿨을까?",
  scenes: [
    { label: "결제", title: "돈의 단위를 하나로 모은다", subtitle: "통화 통일", diagram: chain("세 가지 도구", [M0, M1]), takeaway: "**통화 통일**은 **공통 결제** 장부를 만든다", narration: "공장 100을 둘러싼 일 가운데 통화 통일은 지역별 화폐와 단위를 공통 결제 장부로 바꾸는 일이다.", mentions: ["공장 100", "통화 통일", "공통 결제"] },
    { label: "배분", title: "모자란 것을 먼저 보낸다", subtitle: "우선 생산", diagram: chain("세 가지 도구", [M0, M1, M2]), takeaway: "**우선 생산**은 **병목 먼저** 푼다", narration: "우선 생산 정책은 부족한 석탄·철강·자금을 고른 산업에 먼저 배정했다. 병목 먼저 푸는 방식이다.", mentions: ["우선 생산", "병목 먼저"] },
    { label: "이동", title: "노동과 자본이 산업을 옮긴다", subtitle: "추격형 구조전환", diagram: chain("세 가지 도구", [M0, M1, M2, M3]), takeaway: "**구조전환**은 **기술 학습**과 함께 간다", narration: "추격형 구조전환은 노동과 자본이 산업 사이를 옮기며 선도국의 기술 학습을 하는 과정이다.", mentions: ["구조전환", "기술 학습"] },
  ],
};

/* 8절 source */
const S1: Cell = ["1871년", "엔 도입"];
const S2: Cell = ["1872년", "국립은행 제도"];
const S3: Cell = ["1877년", "전쟁·물가"];
const S4: Cell = ["1882년", "일본은행"];
export const JP_SOURCE: ShortExplainerSpec = {
  id: "hi-jp-source",
  tag: "8절 연표",
  question: "박물관은 뭘 적나?",
  scenes: [
    { label: "1871·72", title: "엔 다음에 국립은행 제도가 온다", subtitle: "일본은행 화폐박물관", diagram: chain("화폐 연표", [S1, S2]), takeaway: "**국립은행 제도**의 은행은 민간이었다", narration: "1871년 엔 도입에 이어 1872년 국립은행 제도가 생긴다. 이 은행은 국영이 아니라 법에 따른 민간은행이었다.", mentions: ["1871년", "엔 도입", "1872년", "국립은행 제도"] },
    { label: "1877", title: "전쟁 금융이 물가를 흔든다", subtitle: "인플레이션", diagram: chain("화폐 연표", [S1, S2, S3]), takeaway: "**1877년**에는 **전쟁·물가** 문제가 온다", narration: "1877년의 항목은 전쟁 금융과 인플레이션이다. 줄여 전쟁·물가라 적었다.", mentions: ["1877년", "전쟁·물가"] },
    { label: "1882", title: "일본은행을 세운다", subtitle: "산업화의 충분조건은 아니다", diagram: chain("화폐 연표", [S1, S2, S3, S4]), takeaway: "**1882년** **일본은행**이 선다", narration: "1882년 일본은행이 선다. 통화 통일은 거래비용을 줄였지만 산업화의 충분조건은 아니었다.", mentions: ["1882년", "일본은행"] },
  ],
};

/* 9절 comparison */
const R1: Cell = ["우선 생산", "1947~1948년"];
const R2: Cell = ["석탄 증가", "전부터 늘어"];
const R3: Cell = ["섬유 감산", "부작용"];
const R4: Cell = ["인플레이션", "금고채 인수"];
export const JP_DOUBT: ShortExplainerSpec = {
  id: "hi-jp-doubt",
  tag: "9절 유보",
  question: "효과는 확실할까?",
  scenes: [
    { label: "석탄", title: "석탄은 늘었지만 전부터 늘었다", subtitle: "덕분인지는 불분명", diagram: chain("산업정책", [R1, R2]), takeaway: "**석탄 증가**는 정책 **전부터 늘어** 있었다", narration: "우선 생산은 1947~1948년의 정책이다. 1947년 1월 뒤 석탄 증가가 보이지만 전부터 늘어 왔으므로 정책 덕분인지는 분명하지 않다.", mentions: ["우선 생산", "1947~1948년", "석탄 증가", "전부터 늘어"] },
    { label: "섬유", title: "섬유 생산은 줄었다", subtitle: "정책의 부작용", diagram: chain("산업정책", [R1, R2, R3]), takeaway: "**섬유 감산**은 이 정책의 **부작용**이었다", narration: "섬유 감산은 우선 생산의 부작용이었다.", mentions: ["섬유 감산", "부작용"] },
    { label: "물가", title: "푼 돈이 물가를 키웠다", subtitle: "일본은행의 채권 매입", diagram: chain("산업정책", [R1, R2, R3, R4]), takeaway: "**인플레이션**이 **금고채 인수**로 커졌다고 본다", narration: "일본은행이 부흥금융금고 채권을 사들여 돈을 푼 일, 곧 금고채 인수가 인플레이션을 키웠다고 본다.", mentions: ["인플레이션", "금고채 인수"] },
  ],
};

/* 10절 limits */
const L0: Cell = ["일본", "고도성장"];
const L1: Cell = ["당시 조건", "에도·냉전"];
const L2: Cell = ["다른 나라", "비율만 복사"];
const L3: Cell = ["평균 뒤", "돌봄·공해"];
export const JP_LIMITS: ShortExplainerSpec = {
  id: "hi-jp-limit",
  tag: "10절 한계",
  question: "따라 하면 될까?",
  scenes: [
    { label: "조건", title: "일본에는 그때의 조건이 있었다", subtitle: "상업화·점령·세계시장", diagram: chain("일본의 경로", [L0, L1]), takeaway: "**당시 조건**을 빼고 읽지 않는다", narration: "일본의 고도성장에는 배경이 있었다. 에도기의 상업화, 토지·교육 제도, 미국 점령과 냉전 질서, 큰 세계시장이 당시 조건이었다. 그림의 에도·냉전은 그 줄임말이다.", mentions: ["일본", "고도성장", "당시 조건", "에도·냉전"] },
    { label: "복사", title: "비율을 맞춰도 결과는 다르다", subtitle: "대출과 보조금", diagram: chain("일본의 경로", [L0, L1, L2]), takeaway: "**다른 나라**의 **비율만 복사**로는 모자란다", narration: "다른 나라가 같은 은행 대출 비중과 산업 보조금을 둔다고 같은 결과가 나오지는 않는다. 비율만 복사하는 셈이기 때문이다.", mentions: ["다른 나라", "비율만 복사"] },
    { label: "평균", title: "성장 평균은 많은 삶을 가린다", subtitle: "숫자 밖의 변화", diagram: chain("일본의 경로", [L0, L1, L2, L3]), takeaway: "**평균 뒤**에 **돌봄·공해**가 숨을 수 있다", narration: "고도성장의 평균 뒤에는 여성의 무급 돌봄과 비정규·중소기업 노동, 공해 지역, 식민지 경험이 가려질 수 있다. 돌봄·공해는 그 일부다.", mentions: ["평균 뒤", "돌봄·공해"] },
  ],
};
