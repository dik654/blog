// 북아메리카 글의 절 첫 그림. 값·연대·가정 표시는 본문과 같다.
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자 하나를 더하는 장면. from은 이 상자로 선을 긋는 앞 상자 번호이고, 관계가 없으면 비운다. */
type Step = {
  box: readonly [label: string, role: string, tone?: ShortNode["tone"]];
  from?: number;
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
};

const SLOTS = [[0, 0], [1, 1], [0, 2], [1, 3]] as const;

/** 첫 장면은 상자 둘로 시작하고, 뒤 장면은 하나씩 더한다. */
function grow(first: Step["box"], steps: readonly Step[]): readonly ShortScene[] {
  const boxes = [first, ...steps.map((s) => s.box)];
  return steps.map(({ box: _box, from: _from, ...text }, i) => {
    const shown = boxes.slice(0, i + 2);
    const nodes: ShortNode[] = shown.map(([label, role, tone], k) => ({
      id: `n${k}`, label, role, x: C[SLOTS[k][0]], y: R[SLOTS[k][1]], tone: tone ?? (k === i + 1 ? "accent" : "base"),
    }));
    const edges = steps.slice(0, i + 1).flatMap((s, k) => (s.from === undefined ? [] : [{ from: `n${s.from}`, to: `n${k + 1}` }]));
    const from = steps[i].from;
    return {
      ...text,
      diagram: {
        nodes,
        edges,
        pulses: from === undefined ? [] : [{ from: `n${from}`, to: `n${i + 1}`, kind: "payload" as const }],
        highlight: [`n${i + 1}`],
      },
    };
  });
}

export const NA_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "hi-na-over",
  tag: "면화 장부",
  question: "같은 100, 몫은?",
  scenes: grow(["판매액 100", "(가정) 면화"], [
    { box: ["비용 30", "20 + 10"], from: 0, label: "비용", title: "두 장부에 같은 비용을 둔다", subtitle: "(가정) 종자·운송", takeaway: "**판매액 100**에서 **비용 30**을 뺀다", narration: "(가정) 판매액 100에서 종자·도구 20과 운송·보험 10, 합쳐 비용 30이 나간다.", mentions: ["판매액 100", "비용 30"] },
    { box: ["소유주 70", "임금 0", "warn"], from: 1, label: "노예제", title: "임금이 없으면 70이 남는다", subtitle: "노예제 장부", takeaway: "**임금 0**이면 **소유주 70**이다", narration: "노예제 장부에서는 임금 0으로 처리되고 소유주 70이 남는다. 이 몫은 소유자가 통제한다.", mentions: ["임금 0", "소유주 70"] },
    { box: ["소유주 35", "임금 35 지급"], from: 1, label: "임금", title: "임금을 주면 35가 남는다", subtitle: "자유노동 장부", takeaway: "**임금 35 지급**이면 **소유주 35**다", narration: "같은 생산을 자유노동으로 바꿔 임금 35 지급을 하면 소유주 35가 남는다.", mentions: ["임금 35 지급", "소유주 35"] },
  ]),
};

export const NA_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "hi-na-box",
  tag: "네 가지 질문",
  question: "무엇을 따로 볼까?",
  scenes: grow(["원주민의 땅", "사용·통치"], [
    { box: ["처분 재산", "조약·법·이주", "warn"], from: 0, label: "땅", title: "땅이 처분할 재산이 된다", subtitle: "땅의 소유", takeaway: "**원주민의 땅**이 **처분 재산**이 된다", narration: "원주민의 땅은 조약·법률·강제 이주를 거쳐 처분 재산이 됐다.", mentions: ["원주민의 땅", "처분 재산"] },
    { box: ["사람의 통제", "이동·노동·가족", "warn"], label: "노동", title: "사람의 자유는 따로 묻는다", subtitle: "노동의 자유", takeaway: "**사람의 통제**는 땅과 다른 문제다", narration: "노예제에서는 사람의 통제가 이동·노동·가족까지 미쳤다.", mentions: ["사람의 통제", "이동·노동·가족"] },
    { box: ["운송·금융", "비용과 자금"], label: "돈", title: "싼 운송과 자금은 누구 몫일까", subtitle: "운송비와 금융", takeaway: "**운송·금융**의 손익이 누구에게 갔는지 묻는다", narration: "운송·금융이 비용을 낮추고 자금을 댔어도 누가 이익과 손실을 받았는지는 따로 묻는다.", mentions: ["운송·금융"] },
  ]),
};

export const NA_CASE_SHORT: ShortExplainerSpec = {
  id: "hi-na-case",
  tag: "(가정) 100",
  question: "70은 임금일까?",
  scenes: grow(["판매액 100", "(가정) 비교"], [
    { box: ["남은 70", "100−20−10"], from: 0, label: "70", title: "강제노동 장부의 잔여", subtitle: "100−20−10=70", takeaway: "**남은 70**은 소유자가 통제한다", narration: "(가정) 판매액 100에서 20과 10을 빼면 남은 70이다. 100−20−10=70의 잔여다.", mentions: ["판매액 100", "남은 70", "100−20−10"] },
    { box: ["식량·거처", "계약과 다르다", "warn"], label: "거처", title: "배급은 계약이 아니다", subtitle: "임금·계약과 구분", takeaway: "**식량·거처**는 자유로운 계약을 대신하지 않는다", narration: "강제노동자에게 식량·거처를 줬어도 임금이 아니며 자유로운 계약을 대신하지 않는다.", mentions: ["식량·거처"] },
    { box: ["남은 35", "임금 35 지급"], from: 0, label: "35", title: "임금노동 장부의 잔여", subtitle: "100−20−10−35=35", takeaway: "**임금 35 지급** 뒤 **남은 35**다", narration: "임금 35 지급 장부에서는 남은 35다. 안전·차별·부채·실업 문제는 남지만 현금 청구권과 이직 가능성이 있다.", mentions: ["임금 35 지급", "남은 35"] },
  ]),
};

export const NA_PICTURE_SHORT: ShortExplainerSpec = {
  id: "hi-na-pic",
  tag: "1600~2000년",
  question: "무엇이 겹쳤나?",
  scenes: grow(["식민 정착", "원주민 질서"], [
    { box: ["노예제", "남부 수출 작물", "warn"], label: "노예제", title: "노예제가 금융·해운과 이어진다", subtitle: "대서양 연결", takeaway: "**식민 정착**과 **노예제**가 겹친다", narration: "식민 정착은 원주민의 질서를 흔들었고, 노예제는 남부 수출 작물을 북부·대서양의 금융·해운과 이었다.", mentions: ["식민 정착", "노예제", "남부 수출 작물"] },
    { box: ["대륙 시장", "운하·철도·은행"], label: "19세기", title: "대륙 시장과 대량생산", subtitle: "19세기", takeaway: "**대륙 시장**을 운하·철도·은행이 만든다", narration: "19세기에는 운하·철도·은행과 전신이 대륙 시장을 만들고, 이민 노동과 기업 조직이 대량생산을 키웠다.", mentions: ["대륙 시장", "운하·철도·은행"] },
    { box: ["다시 갈림", "일자리·자산"], from: 2, label: "20세기", title: "지역의 일자리와 자산이 갈린다", subtitle: "대공황에서 탈산업화", takeaway: "내전 뒤에도 격차는 남고 **일자리·자산**이 다시 갈린다", narration: "내전·해방 뒤에도 토지와 신용의 격차가 남았고, 대공황·뉴딜·세계대전·교외화·탈산업화에서 일자리·자산은 다시 갈림을 겪었다.", mentions: ["일자리·자산", "다시 갈림"] },
  ]),
};

export const NA_NEED_SHORT: ShortExplainerSpec = {
  id: "hi-na-need",
  tag: "산출과 권리",
  question: "늘면 정당할까?",
  scenes: grow(["산출 증가", "철도·면화"], [
    { box: ["철도 효과", "반사실 추정"], from: 0, label: "철도", title: "철도의 몫은 계산으로 다퉜다", subtitle: "포겔·피시로", takeaway: "**철도 효과**는 **반사실 추정**으로 다퉜다", narration: "산출 증가 가운데 철도 효과는 반사실 추정과 투자 수익 계산으로 다퉜다.", mentions: ["산출 증가", "철도 효과", "반사실 추정"] },
    { box: ["면화 품종", "따는 양 약 4배"], from: 0, label: "면화", title: "면화는 품종을 함께 본다", subtitle: "1801~1862년", takeaway: "**면화 품종**이 **따는 양 약 4배**의 주된 원인으로 꼽힌다", narration: "옴스테드와 로드는 하루에 따는 양 약 4배 증가의 주된 원인을 새 면화 품종으로 본다.", mentions: ["면화 품종", "따는 양 약 4배"] },
    { box: ["권리 박탈", "장부를 나눈다", "warn"], label: "권리", title: "편익이 강제를 지우지 않는다", subtitle: "따로 남기는 장부", takeaway: "산출 증가가 **권리 박탈**을 정당화하지 않는다", narration: "산출 증가와 권리 박탈은 장부를 나눈다. 강제가 만든 산출은 노예제가 정당했다는 뜻이 아니다.", mentions: ["산출 증가", "권리 박탈", "장부를 나눈다"] },
  ]),
};

export const NA_NAMES_SHORT: ShortExplainerSpec = {
  id: "hi-na-name",
  tag: "세 이름",
  question: "무엇이 다를까?",
  scenes: grow(["성장률 하나", "여러 제도"], [
    { box: ["재산 전환", "영토를 매매로"], from: 0, label: "토지", title: "정착민 재산 전환", subtitle: "측량·조약·법률", takeaway: "**재산 전환**은 영토를 매매할 땅으로 바꿨다", narration: "성장률 하나 안의 재산 전환은 영토를 매매로 넘길 수 있는 토지로 바꾼 과정이다.", mentions: ["성장률 하나", "재산 전환"] },
    { box: ["노예 장부", "사람을 담보로", "warn"], from: 0, label: "사람", title: "노예 자본 장부", subtitle: "계약과 회계", takeaway: "**노예 장부**는 사람을 재산으로 적었다", narration: "노예 장부는 사람을 담보로 삼고 사고팔 수 있는 재산으로 다뤘다.", mentions: ["노예 장부", "사람을 담보"] },
    { box: ["시장 통합", "가격과 주문"], from: 0, label: "시장", title: "대륙 시장 통합", subtitle: "편익과 충격", takeaway: "**시장 통합**은 투기·파산·공황도 함께 만들었다", narration: "시장 통합은 먼 지역의 가격과 주문을 이었고, 평균 운송비를 낮출 수 있지만 투기·파산·독점·공황도 만들었다.", mentions: ["시장 통합", "가격과 주문"] },
  ]),
};

export const NA_SOURCE_SHORT: ShortExplainerSpec = {
  id: "hi-na-src",
  tag: "강의 안내",
  question: "목록은 무엇인가?",
  scenes: grow(["LSE EH304", "강의 안내"], [
    { box: ["긴 질문", "1600~2000년"], from: 0, label: "범위", title: "긴 시간의 질문 순서", subtitle: "식민부터 전후까지", takeaway: "**LSE EH304**는 **1600~2000년**을 나눠 묻는다", narration: "LSE EH304는 1600~2000년의 북아메리카를 식민 발전부터 전후 정책까지 긴 질문으로 나눈다.", mentions: ["LSE EH304", "1600~2000년", "긴 질문"] },
    { box: ["누락 검사표", "증명은 아니다"], from: 1, label: "읽는 법", title: "목록은 인과를 증명하지 않는다", subtitle: "검사표로 읽기", takeaway: "목록은 **누락 검사표**다", narration: "이 목록은 누락 검사표이며 인과의 증명은 아니다.", mentions: ["누락 검사표"] },
    { box: ["다른 경로", "나라·사람마다"], label: "확인", title: "주제마다 다시 확인한다", subtitle: "한 경로가 아니다", takeaway: "**다른 경로**를 주제마다 확인한다", narration: "캐나다·미국·멕시코와 카리브해, 원주민·노예·이민자·여성의 다른 경로를 다시 확인해야 한다.", mentions: ["다른 경로"] },
  ]),
};

export const NA_COMPARE_SHORT: ShortExplainerSpec = {
  id: "hi-na-cmp",
  tag: "연준 역사",
  question: "시장이 크면 안전?",
  scenes: grow(["분산된 은행", "주·국법은행"], [
    { box: ["은행 공황", "경직된 통화", "warn"], from: 0, label: "공황", title: "공황이 되풀이됐다", subtitle: "19세기", takeaway: "**분산된 은행**과 **은행 공황**이 배경이다", narration: "분산된 은행 체제에서 은행 공황이 되풀이됐고 통화는 수요에 맞춰 늘기 어려웠다.", mentions: ["분산된 은행", "은행 공황"] },
    { box: ["연방준비법", "1913.12.23"], from: 1, label: "법률", title: "1913년에 법이 서명된다", subtitle: "윌슨 대통령 서명", takeaway: "**연방준비법**은 준비은행을 8~12개로 정했다", narration: "연방준비법은 준비은행을 8~12개 두도록 했고 실제로 12개가 세워졌다.", mentions: ["연방준비법"] },
    { box: ["대공황", "막지 못했다", "warn"], from: 2, label: "한계", title: "중앙은행만으로는 모자랐다", subtitle: "뒤의 제도 변화", takeaway: "연준이 있어도 **대공황**은 **막지 못했다**", narration: "중앙은행이 생겼다는 사실만으로는 대공황을 막지 못했다. 뒤에 예금보험·감독·재정정책이 따로 바뀌었다.", mentions: ["대공황", "막지 못했다"] },
  ]),
};

export const NA_LIMITS_SHORT: ShortExplainerSpec = {
  id: "hi-na-lim",
  tag: "일반화의 한계",
  question: "어디까지 말할까?",
  scenes: grow(["미국 산업화", "한 가지 경로"], [
    { box: ["다른 연표", "캐나다·멕시코"], label: "나라", title: "이웃 나라의 연표는 다르다", subtitle: "카리브해도 다르다", takeaway: "**미국 산업화**와 **다른 연표**가 있다", narration: "캐나다·멕시코와 카리브해의 다른 연표는 미국 산업화의 서부 확장·대량생산과 다르다.", mentions: ["미국 산업화", "다른 연표", "캐나다·멕시코"] },
    { box: ["나라 안 차이", "북동·남·서부"], from: 0, label: "지역", title: "한 나라 안에서도 다르다", subtitle: "노동과 금융 구조", takeaway: "**나라 안 차이**도 크다", narration: "나라 안 차이도 있다. 북동부 공업, 남부 작물, 서부 광산·농업은 노동과 금융 구조가 달랐다.", mentions: ["나라 안 차이"] },
    { box: ["못 세는 상실", "증언도 읽는다", "warn"], label: "상실", title: "100 장부가 못 담는 것", subtitle: "문서와 증언", takeaway: "**못 세는 상실**은 **증언도 읽는다**", narration: "설명용 장부로는 못 세는 상실이 있다. 토지 문서·인구·임금·가격 기록과 함께 당사자의 증언도 읽는다.", mentions: ["못 세는 상실", "증언도 읽는다"] },
  ]),
};
