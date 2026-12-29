import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·source 절은 기존 그림이 절 첫 그림을 맡는다. */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];

function draw(boxes: readonly Box[], edges: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  const nodes: ShortNode[] = boxes.map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }));
  return { nodes, edges: edges.map(([from, to]) => ({ from, to })), highlight };
}

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-fin-over",
  tag: "자금과 책임",
  question: "100을 누가 대나?",
  scenes: [
    {
      label: "조달",
      title: "세 갈래 돈이 100이 된다",
      subtitle: "설명용 가정",
      diagram: draw([["eq", "주식", "30", 0, 0], ["debt", "은행대출", "60·5년", 1, 0], ["plant", "공장", "100", 0, 1, "accent"]], [["eq", "plant"]], ["plant"]),
      takeaway: "**주식**과 **은행대출**에 유보금 10을 더해 100",
      narration: "(가정) 주식 30과 5년 은행대출 60에 유보금 10을 보태 100짜리 공장을 세운다.",
      mentions: ["주식", "은행대출", "100"],
    },
    {
      label: "순서",
      title: "빚을 갚고 남는 것이 주주 몫",
      subtitle: "사업이 성공할 때",
      diagram: draw([["plant", "공장", "100", 0, 0], ["bank", "은행", "원리금 먼저", 1, 0, "accent"], ["owner", "주주", "남는 이익", 1, 1]], [["plant", "bank"], ["bank", "owner"]], ["bank", "owner"]),
      takeaway: "**은행**이 먼저, **주주**는 남는 이익",
      narration: "사업이 성공하면 은행이 약정한 원리금을 먼저 받고 주주는 남는 이익을 얻는다.",
      mentions: ["은행", "주주", "원리금"],
    },
    {
      label: "사고",
      title: "화재가 나면 보험 계약부터 본다",
      subtitle: "자산 40 손실",
      diagram: draw([["plant", "공장", "100", 0, 0], ["fire", "화재", "−40", 1, 0, "warn"], ["cover", "보험 계약", "범위·부담금", 1, 1, "accent"]], [["plant", "fire"], ["fire", "cover"]], ["fire", "cover"]),
      takeaway: "**화재** 손실은 **보험 계약**의 범위를 먼저 따진다",
      narration: "화재로 자산 40을 잃으면 보험 계약이 보상하는 범위와 자기부담금을 먼저 확인한다.",
      mentions: ["화재", "보험 계약"],
    },
  ],
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-fin-box",
  tag: "세 권리",
  question: "무엇을 받을 권리?",
  scenes: [
    {
      label: "주식",
      title: "상환일 없이 남는 가치에 참여한다",
      subtitle: "첫째 권리",
      diagram: draw([["share", "주식", "상환일 없음", 0, 0, "accent"], ["rest", "남는 가치", "잔여 몫", 1, 1]], [["share", "rest"]], ["share", "rest"]),
      takeaway: "**주식**은 **남는 가치**에 참여하는 권리다",
      narration: "주식은 정해진 상환일 없이 회사의 남는 가치에 참여하는 권리다.",
      mentions: ["주식", "남는 가치"],
    },
    {
      label: "대출",
      title: "만기와 이자가 정해진 선순위다",
      subtitle: "둘째 권리",
      diagram: draw([["share", "주식", "상환일 없음", 0, 0], ["rest", "남는 가치", "잔여 몫", 1, 0], ["loan", "대출", "만기·이자", 0, 1, "accent"], ["dep", "예금", "은행의 부채", 1, 1]], [["share", "rest"]], ["loan", "dep"]),
      takeaway: "**대출**과 **예금**은 갚기로 한 약속이다",
      narration: "대출은 만기와 이자가 정해진 선순위 청구권이고 예금은 은행이 고객에게 갚아야 할 부채다.",
      mentions: ["대출", "예금", "이자"],
    },
    {
      label: "보험",
      title: "계약한 일이 생겨야 받는다",
      subtitle: "셋째 권리",
      diagram: draw([["share", "주식", "상환일 없음", 0, 0], ["rest", "남는 가치", "잔여 몫", 1, 0], ["loan", "대출", "만기·이자", 0, 1], ["dep", "예금", "은행의 부채", 1, 1], ["prem", "보험료", "환급 아님", 0, 2], ["event", "계약한 사고", "한도·면책", 1, 2, "warn"]], [["share", "rest"], ["prem", "event"]], ["prem", "event"]),
      takeaway: "**보험료**는 **계약한 사고**가 나야 돌려주는 값이 생긴다",
      narration: "보험료는 사고가 없으면 돌려받는 예금이 아니다. 계약한 사고가 났을 때 한도와 면책 조건 안에서 받는다.",
      mentions: ["보험료", "계약한 사고", "한도"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-fin-pic",
  tag: "긴 흐름",
  question: "통로는 어떻게 넓어졌나?",
  scenes: [
    {
      label: "동업",
      title: "아는 사이에서 돈을 모은다",
      subtitle: "상인과 가족",
      diagram: draw([["family", "가족 동업", "아는 사이", 0, 0, "accent"], ["own", "개인 재산", "책임이 번짐", 1, 1, "warn"]], [["family", "own"]], ["family", "own"]),
      takeaway: "**가족 동업**의 책임은 **개인 재산**까지 갈 수 있었다",
      narration: "상인과 가족의 동업은 아는 관계에서 돈을 모았지만 책임이 개인 재산까지 이어질 수 있었다.",
      mentions: ["가족 동업", "개인 재산"],
    },
    {
      label: "회사",
      title: "작은 몫을 큰 사업에 모은다",
      subtitle: "19세기",
      diagram: draw([["family", "가족 동업", "아는 사이", 0, 0], ["own", "개인 재산", "책임이 번짐", 1, 0], ["corp", "주식회사", "유한책임", 0, 1, "accent"], ["big", "큰 사업", "철도·공장", 1, 1]], [["family", "own"], ["family", "corp"], ["corp", "big"]], ["corp", "big"]),
      takeaway: "**주식회사**가 작은 몫을 **큰 사업**에 모은다",
      narration: "19세기 주식회사와 유한책임의 확대는 많은 투자자의 작은 몫을 철도·공장에 모을 통로를 넓혔다.",
      mentions: ["주식회사", "큰 사업", "유한책임"],
    },
    {
      label: "기관",
      title: "은행 밖의 돈줄도 커진다",
      subtitle: "은행·보험·기금",
      diagram: draw([["family", "가족 동업", "아는 사이", 0, 0], ["own", "개인 재산", "책임이 번짐", 1, 0], ["corp", "주식회사", "유한책임", 0, 1], ["big", "큰 사업", "철도·공장", 1, 1], ["inst", "기관투자자", "연기금·보험", 0, 2, "accent"], ["mkt", "채권·주식", "새 조달 길", 1, 2]], [["family", "own"], ["family", "corp"], ["corp", "big"], ["corp", "inst"], ["inst", "mkt"]], ["inst", "mkt"]),
      takeaway: "**기관투자자**가 크며 **채권·주식**의 길도 커진다",
      narration: "은행과 보험에 이어 연기금·투자신탁 같은 기관투자자가 커지며 기업은 채권과 주식시장에서도 돈을 구했다.",
      mentions: ["기관투자자", "채권·주식"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-fin-need",
  tag: "남는 위험",
  question: "위험은 어디로 가나?",
  scenes: [
    {
      label: "유한책임",
      title: "손실은 막고 유인은 바뀔 수 있다",
      subtitle: "회사의 약한 고리",
      diagram: draw([["limit", "유한책임", "투자액까지", 0, 0, "accent"], ["risk", "위험 선호", "감시 문제", 1, 1, "warn"]], [["limit", "risk"]], ["limit", "risk"]),
      takeaway: "**유한책임**은 **위험 선호**의 유인도 만들 수 있다",
      narration: "유한책임은 손실을 투자액으로 제한하지만 주주가 더 위험한 사업을 선호할 유인도 만들 수 있다.",
      mentions: ["유한책임", "위험 선호"],
    },
    {
      label: "은행",
      title: "짧은 예금과 긴 대출의 시차",
      subtitle: "은행의 약한 고리",
      diagram: draw([["limit", "유한책임", "투자액까지", 0, 0], ["risk", "위험 선호", "감시 문제", 1, 0], ["deposit", "예금", "언제든 인출", 0, 1, "accent"], ["cash", "현금 부족", "인출이 겹침", 1, 1, "warn"]], [["limit", "risk"], ["deposit", "cash"]], ["deposit", "cash"]),
      takeaway: "**예금** 인출이 겹치면 **현금 부족**이 올 수 있다",
      narration: "은행은 언제든 찾을 수 있는 예금을 늦게 돌려받는 대출에 이었으니 인출이 겹치면 현금이 부족할 수 있다.",
      mentions: ["예금", "현금 부족"],
    },
    {
      label: "보험",
      title: "사고가 몰리면 풀링이 약해진다",
      subtitle: "보험의 약한 고리",
      diagram: draw([["limit", "유한책임", "투자액까지", 0, 0], ["risk", "위험 선호", "감시 문제", 1, 0], ["deposit", "예금", "언제든 인출", 0, 1], ["cash", "현금 부족", "인출이 겹침", 1, 1], ["many", "몰린 사고", "홍수·전쟁", 0, 2, "accent"], ["pool", "풀링 약화", "함께 지기", 1, 2, "warn"]], [["limit", "risk"], ["deposit", "cash"], ["many", "pool"]], ["many", "pool"]),
      takeaway: "**몰린 사고**는 **풀링 약화**를 부른다",
      narration: "홍수·전쟁처럼 사고가 몰리거나 위험이 큰 사람만 가입하면 풀링이 약해진다.",
      mentions: ["몰린 사고", "풀링 약화"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-fin-name",
  tag: "세 이름",
  question: "무엇이 달라졌나?",
  scenes: [
    {
      label: "결합",
      title: "돈을 모아 지분으로 나눈다",
      subtitle: "첫째 이름",
      diagram: draw([["pool", "자본 결합", "법인 장부", 0, 0, "accent"], ["rights", "지분·의결권", "잔여청구권", 1, 1]], [["pool", "rights"]], ["pool", "rights"]),
      takeaway: "**자본 결합**은 **지분·의결권**으로 돈을 나눈다",
      narration: "기업 자본 결합은 투자자의 돈을 법인 장부에 모아 지분과 의결권, 잔여청구권으로 나누는 방식이다.",
      mentions: ["자본 결합", "지분·의결권"],
    },
    {
      label: "책임",
      title: "은행이 실패하면 누가 지나",
      subtitle: "둘째 이름",
      diagram: draw([["pool", "자본 결합", "법인 장부", 0, 0], ["rights", "지분·의결권", "잔여청구권", 1, 0], ["bank", "책임 체제", "은행 실패", 0, 1, "accent"], ["who", "손실 범위", "주주·국가", 1, 1]], [["pool", "rights"], ["bank", "who"]], ["bank", "who"]),
      takeaway: "**책임 체제**는 **손실 범위**를 정한 규칙이다",
      narration: "은행 책임 체제는 은행이 실패할 때 주주·경영자·예금자·국가가 어디까지 지는지 정한 규칙이다.",
      mentions: ["책임 체제", "손실 범위"],
    },
    {
      label: "전환",
      title: "저축이 기관을 거쳐 배분된다",
      subtitle: "셋째 이름",
      diagram: draw([["pool", "자본 결합", "법인 장부", 0, 0], ["rights", "지분·의결권", "잔여청구권", 1, 0], ["bank", "책임 체제", "은행 실패", 0, 1], ["who", "손실 범위", "주주·국가", 1, 1], ["save", "장기 저축", "가계", 0, 2], ["inst", "기관투자", "연기금·보험", 1, 2, "accent"]], [["pool", "rights"], ["bank", "who"], ["save", "inst"]], ["save", "inst"]),
      takeaway: "**장기 저축**이 **기관투자**를 거쳐 시장으로 간다",
      narration: "기관투자 전환은 가계의 장기 저축이 연기금·보험사·기금을 거쳐 주식·채권과 부동산에 배분되는 변화다.",
      mentions: ["장기 저축", "기관투자"],
    },
  ],
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-fin-mech",
  tag: "돈의 길",
  question: "저축은 어디로 돌아오나?",
  scenes: [
    {
      label: "배분",
      title: "기관이 위험과 시기에 맞춰 넣는다",
      subtitle: "저축의 출발",
      diagram: draw([["home", "가계", "예금·보험", 0, 0, "accent"], ["inst", "금융기관", "대출·채권", 1, 1]], [["home", "inst"]], ["home", "inst"]),
      takeaway: "**가계** 돈을 **금융기관**이 대출·채권·주식에 넣는다",
      narration: "가계가 예금·보험·연금·주식을 고르면 금융기관이 돈을 내줄 시기와 위험에 맞춰 배분한다.",
      mentions: ["가계", "금융기관"],
    },
    {
      label: "생산",
      title: "설비가 매출을 만들고 돈이 나간다",
      subtitle: "기업 안에서",
      diagram: draw([["home", "가계", "예금·보험", 0, 0], ["inst", "금융기관", "대출·채권", 1, 0], ["firm", "기업", "설비 100", 1, 1, "accent"], ["out", "지급", "임금·이자", 0, 1]], [["home", "inst"], ["inst", "firm"], ["firm", "out"]], ["firm", "out"]),
      takeaway: "**기업**은 매출에서 **지급**하고 남으면 배당·투자한다",
      narration: "기업은 설비에 100을 써서 매출을 만들고 임금·재료·이자·보험료를 지급한 뒤 배당하거나 다시 투자한다.",
      mentions: ["기업", "지급"],
    },
    {
      label: "손실",
      title: "보장 범위 뒤에 청구 순서가 온다",
      subtitle: "사고가 나면",
      diagram: draw([["home", "가계", "예금·보험", 0, 0], ["inst", "금융기관", "대출·채권", 1, 0], ["firm", "기업", "설비 100", 1, 1], ["out", "지급", "임금·이자", 0, 1], ["cover", "보장 범위", "보험 계약", 1, 2, "accent"], ["order", "청구 순서", "채권자·주주", 0, 2]], [["home", "inst"], ["inst", "firm"], ["firm", "out"], ["firm", "cover"], ["cover", "order"]], ["cover", "order"]),
      takeaway: "**보장 범위**를 가린 뒤 **청구 순서**가 몫을 정한다",
      narration: "손실이 나면 보험 계약의 보장 범위를 먼저 판단하고 자산과 부채의 청구 순서가 채권자와 주주의 몫을 정한다.",
      mentions: ["보장 범위", "청구 순서"],
    },
  ],
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-fin-comp",
  tag: "두 이름 사이",
  question: "은행이냐 시장이냐?",
  scenes: [
    {
      label: "과정",
      title: "회사와 큰 투자자를 함께 묻는다",
      subtitle: "19세기 이후 · 미국과 영국",
      diagram: draw([["firm", "기업", "자본시장", 0, 0, "accent"], ["inst", "기관투자자", "연기금·보험", 1, 1]], [["firm", "inst"]], ["firm", "inst"]),
      takeaway: "**기업**의 시장 이용과 **기관투자자**를 함께 본다",
      narration: "LSE 과정은 상장·채권·자본구조와 연기금·보험사의 성장을 한 흐름에서 묻는다.",
      mentions: ["기업", "기관투자자"],
    },
    {
      label: "채권",
      title: "시장 조달에도 은행이 있다",
      subtitle: "첫째 연결",
      diagram: draw([["firm", "기업", "자본시장", 0, 0], ["inst", "기관투자자", "연기금·보험", 1, 0], ["bond", "채권 발행", "기업", 0, 1], ["bank", "은행", "매입·인수", 1, 1, "accent"]], [["firm", "inst"], ["bond", "bank"]], ["bond", "bank"]),
      takeaway: "**채권 발행**에도 **은행**이 끼어든다",
      narration: "기업이 채권을 발행해도 은행이 사거나 결제·인수를 맡을 수 있다.",
      mentions: ["채권 발행", "은행"],
    },
    {
      label: "보험",
      title: "장기 약속이 선택을 묶는다",
      subtitle: "둘째 연결",
      diagram: draw([["firm", "기업", "자본시장", 0, 0], ["inst", "기관투자자", "연기금·보험", 1, 0], ["bond", "채권 발행", "기업", 0, 1], ["bank", "은행", "매입·인수", 1, 1], ["hold", "주식 보유", "보험사", 0, 2], ["promise", "지급 약속", "선택 제약", 1, 2, "warn"]], [["firm", "inst"], ["bond", "bank"], ["promise", "hold"]], ["hold", "promise"]),
      takeaway: "**지급 약속**이 보험사의 **주식 보유**를 제약한다",
      narration: "보험사가 주식을 보유해도 장기 지급 약속이 투자 선택을 제약한다. 은행 아니면 시장으로만 나누면 이 연결을 놓친다.",
      mentions: ["주식 보유", "지급 약속"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-fin-lim",
  tag: "다른 길",
  question: "100이 같으면 다 같을까?",
  scenes: [
    {
      label: "공급자",
      title: "주식시장 밖에도 장기 자금이 있다",
      subtitle: "여러 나라",
      diagram: draw([["family", "가족·상호", "협동조합", 0, 0, "accent"], ["state", "국영은행", "개발은행", 1, 1]], [], ["family", "state"]),
      takeaway: "**가족·상호** 금융과 **국영은행**도 돈을 댔다",
      narration: "가족기업·상호금융·협동조합·국영은행·개발은행이 장기 자금을 공급했다.",
      mentions: ["가족·상호", "국영은행"],
    },
    {
      label: "조건",
      title: "법과 신용망이 모양을 바꾼다",
      subtitle: "다른 규칙",
      diagram: draw([["family", "가족·상호", "협동조합", 0, 0], ["state", "국영은행", "개발은행", 1, 0], ["law", "식민 법", "외국 은행", 0, 1, "warn"], ["local", "지역 신용", "종교 계약", 1, 1]], [], ["law", "local"]),
      takeaway: "**식민 법**과 **지역 신용**에 따라 소유가 달라진다",
      narration: "식민 법과 외국 은행의 지배, 종교적 계약과 지역 신용망도 기업 규모와 소유를 다르게 만들었다.",
      mentions: ["식민 법", "지역 신용"],
    },
    {
      label: "부담",
      title: "같은 100이어도 결과가 다르다",
      subtitle: "누가 지나",
      diagram: draw([["family", "가족·상호", "협동조합", 0, 0], ["state", "국영은행", "개발은행", 1, 0], ["law", "식민 법", "외국 은행", 0, 1], ["local", "지역 신용", "종교 계약", 1, 1], ["vote", "의결·구제", "누가 갖나", 0, 2, "accent"], ["cost", "환경 비용", "노동자·주민", 1, 2, "warn"]], [], ["vote", "cost"]),
      takeaway: "**의결·구제**와 **환경 비용**까지 봐야 한다",
      narration: "조달 구조가 같아도 누가 의결권을 갖고 구제받는지, 노동자와 주민이 진 환경 비용은 다를 수 있다.",
      mentions: ["의결·구제", "환경 비용"],
    },
  ],
};
