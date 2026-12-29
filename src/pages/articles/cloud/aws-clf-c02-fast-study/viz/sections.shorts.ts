import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 절 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #need·#names·#comparison은 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovName = N("name", "저장 서비스", "이름은 기억", 0, 0);
const ovPick = N("pick", "고른 보기", "공급자가 수정", 1, 1, "warn");
const ovHw = N("hw", "하드웨어", "공급자 몫", 0, 1, "muted");
const ovCfg = N("cfg", "접근 정책", "공개 객체", 1, 0);

export const CLF_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "clf-symptom",
  tag: "1절 증상",
  question: "이름을 알고도 왜 틀렸나?",
  scenes: [
    {
      label: "오답",
      title: "이름은 맞혔는데 책임자를 반대로 골랐다",
      subtitle: "모의 문제(가정)",
      diagram: { nodes: [ovName, ovCfg, ovPick], edges: [go("name", "cfg"), go("cfg", "pick")], highlight: ["pick"] },
      takeaway: "**저장 서비스** 이름을 알아도 **고른 보기**는 틀릴 수 있다",
      narration: "(가정) 저장 서비스 이름은 기억했지만, 공개된 객체의 접근 정책을 공급자가 수정해야 한다는 보기를 골랐다.",
      mentions: ["저장 서비스", "접근 정책", "공급자가 수정"],
    },
    {
      label: "책임",
      title: "하드웨어와 내 설정은 맡는 쪽이 다르다",
      subtitle: "공유 책임",
      diagram: { nodes: [ovName, N("cfg", "접근 정책", "고객 몫", 1, 0, "accent"), ovPick, ovHw], edges: [go("name", "cfg"), go("cfg", "pick")], highlight: ["hw", "cfg"] },
      takeaway: "**하드웨어**는 공급자, **접근 정책**은 고객 몫이다",
      narration: "하드웨어 보안과 고객이 만든 데이터·권한 설정은 책임지는 쪽이 다르다. 접근 정책은 고객이 고친다.",
      mentions: ["하드웨어", "접근 정책"],
    },
    {
      label: "지도",
      title: "요청 하나가 지나는 곳마다 결정을 묻는다",
      subtitle: "외우는 순서",
      diagram: {
        nodes: [ovName, ovCfg, ovPick, ovHw, N("req", "요청 하나", "누가 정하나", 0, 2, "accent")],
        edges: [go("name", "cfg"), go("cfg", "pick"), go("hw", "req")],
        pulses: [ask("hw", "req")],
        highlight: ["req"],
      },
      takeaway: "이름을 같은 깊이로 외우기 전에 **요청 하나**를 따라간다",
      narration: "요청 하나가 실행·저장과 네트워크를 지나 비용·지원까지 가는 동안 누가 무엇을 정하는지 먼저 그린다.",
      mentions: ["요청 하나"],
    },
  ],
};

/* #black-box */
const bbQ = N("q", "문제 문장", "단서 찾기", 0, 0, "accent");
const bbA = N("a", "공유 책임", "누가 패치", 1, 1);
const bbB = N("b", "탄력성", "사용량 급증", 1, 0);
const bbC = N("c", "객체 저장", "키로 저장", 0, 1);
const bbD = N("d", "비용 관리", "예산 알림", 0, 2);

export const CLF_CLUES_SHORT: ShortExplainerSpec = {
  id: "clf-clues",
  tag: "2절 단서",
  question: "문장에서 무엇을 찾나?",
  scenes: [
    {
      label: "책임",
      title: "누가 패치하는지 물으면 공유 책임이다",
      subtitle: "첫 단서",
      diagram: { nodes: [bbQ, bbA], edges: [go("q", "a")], pulses: [ask("q", "a")], highlight: ["a"] },
      takeaway: "**문제 문장**의 ‘누가 패치’는 **공유 책임** 단서다",
      narration: "문제 문장에서 누가 패치하는가를 물으면 공유 책임을 떠올린다.",
      mentions: ["문제 문장", "공유 책임", "누가 패치"],
    },
    {
      label: "역할",
      title: "문제 표현마다 역할이 하나씩 붙는다",
      subtitle: "단서 네 개",
      diagram: { nodes: [bbQ, bbA, bbB, bbC], edges: [go("q", "a"), go("q", "b"), go("q", "c")], highlight: ["b", "c"] },
      takeaway: "**사용량 급증**은 **탄력성**, **키로 저장**은 **객체 저장**",
      narration: "사용량 급증은 탄력성, 파일을 키로 저장한다는 말은 객체 저장의 단서다.",
      mentions: ["사용량 급증", "탄력성", "키로 저장", "객체 저장"],
    },
    {
      label: "시점",
      title: "남은 보기는 시점과 입력으로 가른다",
      subtitle: "제품명보다 역할",
      diagram: { nodes: [bbQ, bbA, bbB, bbC, bbD], edges: [go("q", "a"), go("q", "b"), go("q", "c"), go("c", "d")], highlight: ["d"] },
      takeaway: "**비용 관리**까지 찾고 나서 관리 범위를 견준다",
      narration: "예산 알림은 비용 관리 단서다. 같은 역할 안에서는 관리 범위와 쓰는 시점, 받는 입력이 맞는 것을 고른다.",
      mentions: ["비용 관리", "예산 알림"],
    },
  ],
};

/* #case */
const csTime = N("t", "90분", "5,400초", 0, 0);
const csQ = N("q", "65문항", "50+15", 1, 0);
const csAvg = N("avg", "약 83초", "문항당 평균", 0, 1, "accent");
const csSure = N("sure", "1차 확정", "단서가 선명", 0, 2, "store");
const csMark = N("mark", "표시하고 통과", "마지막에 복귀", 1, 2);

export const CLF_TIME_SHORT: ShortExplainerSpec = {
  id: "clf-time",
  tag: "3절 시간",
  question: "한 문항에 몇 초인가?",
  scenes: [
    {
      label: "나눗셈",
      title: "5,400초를 65문항으로 나눈다",
      subtitle: "평균 시간",
      diagram: { nodes: [csTime, csQ, csAvg], edges: [go("t", "avg"), go("q", "avg")], highlight: ["avg"] },
      takeaway: "**90분**에 **65문항**이면 한 문항 **약 83초**다",
      narration: "90분은 5,400초다. 65문항으로 나누면 한 문항에 평균 약 83초를 쓴다.",
      mentions: ["90분", "65문항", "약 83초"],
    },
    {
      label: "미채점",
      title: "어느 15문항이 빠지는지는 알 수 없다",
      subtitle: "50+15",
      diagram: { nodes: [csTime, N("q", "65문항", "50+15", 1, 0, "accent"), csAvg], edges: [go("t", "avg"), go("q", "avg")], highlight: ["q"] },
      takeaway: "**65문항** 모두를 같은 태도로 푼다",
      narration: "점수에 들어가는 것은 50문항이고 15문항은 반영되지 않지만 어느 것인지 알 수 없다. 그러니 65문항을 똑같이 푼다.",
      mentions: ["65문항"],
    },
    {
      label: "순서",
      title: "선명한 것부터 확정하고 나머지는 표시",
      subtitle: "1차와 복귀",
      diagram: { nodes: [csTime, csQ, csAvg, csSure, csMark], edges: [go("t", "avg"), go("q", "avg"), go("avg", "sure"), go("sure", "mark")], highlight: ["sure", "mark"] },
      takeaway: "**1차 확정** 뒤 **표시하고 통과**한 문항으로 돌아온다",
      narration: "1차에서는 역할 단서가 선명한 문제를 확정한다. 두 선택지로 좁히지 못하면 표시하고 통과했다가 마지막에 돌아온다.",
      mentions: ["1차 확정", "표시하고 통과"],
    },
  ],
};

/* #picture */
const pcWhy = N("why", "도입 이유", "개념 24%", 0, 0);
const pcSec = N("sec", "책임 정하기", "보안 30%", 0, 1);
const pcTech = N("tech", "서비스 조합", "기술 34%", 0, 2);
const pcBill = N("bill", "비용과 지원", "청구 12%", 0, 3);
const pcMap = N("map", "한 그림", "이름이 모임", 1, 1, "accent");

export const CLF_ADOPT_SHORT: ShortExplainerSpec = {
  id: "clf-adopt",
  tag: "4절 도입 순서",
  question: "네 영역은 어떻게 잇나?",
  scenes: [
    {
      label: "시작",
      title: "가치와 이전 이유를 먼저 따진다",
      subtitle: "클라우드 개념",
      diagram: { nodes: [pcWhy, pcSec], edges: [go("why", "sec")], highlight: ["why"] },
      takeaway: "**도입 이유**를 정해야 **책임 정하기**로 간다",
      narration: "회사는 클라우드의 가치와 이전 이유부터 따지고, 다음으로 계정·데이터와 규정의 책임 정하기로 간다.",
      mentions: ["도입 이유", "책임 정하기"],
    },
    {
      label: "운영",
      title: "서비스를 조합하고 비용을 운영한다",
      subtitle: "이어지는 두 영역",
      diagram: { nodes: [pcWhy, pcSec, pcTech, pcBill], edges: [go("why", "sec"), go("sec", "tech"), go("tech", "bill")], pulses: [ask("sec", "tech")], highlight: ["tech", "bill"] },
      takeaway: "**서비스 조합** 다음에 **비용과 지원**이 온다",
      narration: "실행·저장·네트워크 서비스 조합이 끝나면 사용량과 청구, 지원 경로를 다루는 비용과 지원이 남는다.",
      mentions: ["서비스 조합", "비용과 지원"],
    },
    {
      label: "한 그림",
      title: "흩어진 이름이 한 흐름에 놓인다",
      subtitle: "Well-Architected 등",
      diagram: { nodes: [pcWhy, pcSec, pcTech, pcBill, pcMap], edges: [go("why", "sec"), go("sec", "tech"), go("tech", "bill"), go("sec", "map")], highlight: ["map"] },
      takeaway: "네 영역을 이으면 **한 그림**이 된다",
      narration: "Well-Architected, 공유 책임, 리전과 가용 영역, EC2·S3, 비용 도구와 Support가 모두 한 그림에 놓인다.",
      mentions: ["한 그림"],
    },
  ],
};

/* #mechanism */
const mcQ = N("q", "월 비용 문제", "배포 전·예상", 0, 0, "accent");
const mcCe = N("ce", "Cost Explorer", "기록이 필요", 1, 1, "muted");
const mcCalc = N("calc", "Pricing Calc.", "입력해 추정", 0, 1, "store");
const mcBud = N("bud", "Budgets", "한도 경보", 1, 0, "muted");
const mcBill = N("bill", "Billing 콘솔", "청구 확인", 1, 2, "muted");

export const CLF_NARROW_SHORT: ShortExplainerSpec = {
  id: "clf-narrow",
  tag: "7절 좁히기",
  question: "어떻게 하나만 남기나?",
  scenes: [
    {
      label: "동사",
      title: "배포 전과 예상이라는 말을 잡는다",
      subtitle: "첫 판단",
      diagram: { nodes: [mcQ, mcCe], edges: [go("q", "ce", { dashed: true })], highlight: ["ce"] },
      takeaway: "**배포 전·예상**이면 **Cost Explorer**는 탈락한다",
      narration: "배포 전·예상이라는 말을 잡으면, 아직 사용 기록이 없으니 과거를 보는 Cost Explorer는 탈락한다.",
      mentions: ["배포 전·예상", "Cost Explorer"],
    },
    {
      label: "선택",
      title: "구성과 사용량을 넣어 추정한다",
      subtitle: "남는 도구",
      diagram: { nodes: [mcQ, mcCe, mcCalc], edges: [go("q", "ce", { dashed: true }), go("q", "calc")], pulses: [ask("q", "calc")], highlight: ["calc"] },
      takeaway: "**입력해 추정**하는 **Pricing Calc.**를 고른다",
      narration: "사용량과 구성을 입력해 추정하는 AWS Pricing Calculator(그림의 Pricing Calc.)가 남는다.",
      mentions: ["입력해 추정", "Pricing Calc."],
    },
    {
      label: "탈락",
      title: "남은 보기가 틀린 이유도 한 줄씩",
      subtitle: "오답 기록",
      diagram: { nodes: [mcQ, mcCe, mcCalc, mcBud, mcBill], edges: [go("q", "ce", { dashed: true }), go("q", "calc")], highlight: ["bud", "bill"] },
      takeaway: "**Budgets**는 **한도 경보**, **Billing 콘솔**은 **청구 확인**",
      narration: "Budgets는 한도 경보이고 Billing 콘솔은 청구 확인이라 둘 다 예상을 묻는 문제에는 답이 아니다.",
      mentions: ["Budgets", "한도 경보", "Billing 콘솔", "청구 확인"],
    },
  ],
};

/* #source */
const scGuide = N("g", "공식 가이드", "영역 비중", 0, 0, "accent");
const scTask = N("t", "과제 문장", "알아야 할 것", 1, 1);
const scList = N("l", "서비스 목록", "순서≠중요도", 0, 1, "warn");
const scNew = N("n", "접수 전", "최신 PDF", 1, 0, "store");

export const CLF_GUIDE_SHORT: ShortExplainerSpec = {
  id: "clf-guide",
  tag: "8절 공식 범위",
  question: "무엇을 기준으로 삼나?",
  scenes: [
    {
      label: "기준",
      title: "비중과 과제 문장이 공부의 기준이다",
      subtitle: "AWS 공식 가이드",
      diagram: { nodes: [scGuide, scTask], edges: [go("g", "t")], highlight: ["g"] },
      takeaway: "**공식 가이드**는 **영역 비중**과 **과제 문장**을 준다",
      narration: "공식 가이드는 네 영역 비중과, 과제 문장마다 알아야 할 지식·기술을 제시한다.",
      mentions: ["공식 가이드", "영역 비중", "과제 문장"],
    },
    {
      label: "목록",
      title: "목록 순서는 중요도가 아니다",
      subtitle: "순서는 단서가 아니다",
      diagram: { nodes: [scGuide, scTask, scList], edges: [go("g", "t"), go("g", "l", { dashed: true })], highlight: ["l"] },
      takeaway: "**서비스 목록**을 위에서부터 외울 근거는 없다",
      narration: "가이드는 서비스 목록의 순서나 위치가 중요도를 뜻하지 않는다고 밝힌다.",
      mentions: ["서비스 목록"],
    },
    {
      label: "확인",
      title: "접수 전에 최신 PDF를 다시 본다",
      subtitle: "바뀔 수 있음",
      diagram: { nodes: [scGuide, scTask, scList, scNew], edges: [go("g", "t"), go("g", "l", { dashed: true }), go("t", "n")], highlight: ["n"] },
      takeaway: "**접수 전**에 **최신 PDF**로 범위를 확인한다",
      narration: "기술과 개념 목록은 전부를 담은 것이 아니고 바뀔 수 있어, 접수 전에 최신 PDF와 범위 내·범위 밖 서비스 목록을 확인한다.",
      mentions: ["접수 전", "최신 PDF"],
    },
  ],
};

/* #limits */
const lmDump = N("d", "유출 덤프", "검증 어려움", 0, 0, "warn");
const lmOff = N("o", "공식 연습", "과제 문장", 1, 1, "accent");
const lmRule = N("r", "오답 규칙", "역할·시점·책임", 1, 0, "store");
const lmPass = N("p", "합격선 700", "환산 점수", 0, 2);
const lmBig = N("b", "큰 영역 먼저", "작은 영역도", 1, 2);

export const CLF_LIMITS_SHORT: ShortExplainerSpec = {
  id: "clf-limits",
  tag: "10절 마무리",
  question: "막판에 무엇을 믿나?",
  scenes: [
    {
      label: "덤프",
      title: "덤프는 개념의 빈틈을 가린다",
      subtitle: "대신 공식 연습",
      diagram: { nodes: [lmDump, lmOff], edges: [go("d", "o", { dashed: true, dir: "none" })], highlight: ["o"] },
      takeaway: "**유출 덤프** 대신 **공식 연습**으로 범위를 확인한다",
      narration: "시험 문항을 빼냈다는 유출 덤프는 최신성·정확성을 검증하기 어렵다. 공식 연습과 가이드로 확인한다.",
      mentions: ["유출 덤프", "공식 연습"],
    },
    {
      label: "오답",
      title: "틀린 이유를 규칙으로 고친다",
      subtitle: "세 가지 축",
      diagram: { nodes: [lmDump, lmOff, lmRule], edges: [go("o", "r")], highlight: ["r"] },
      takeaway: "**오답 규칙**은 **역할·시점·책임**으로 적는다",
      narration: "틀린 이유는 역할·시점·책임의 오답 규칙으로 고쳐 둔다.",
      mentions: ["오답 규칙", "역할·시점·책임"],
    },
    {
      label: "합격선",
      title: "환산 700점, 영역별 과락은 없다",
      subtitle: "공부 순서",
      diagram: { nodes: [lmDump, lmOff, lmRule, lmPass, lmBig], edges: [go("o", "r"), go("p", "b")], highlight: ["p", "b"] },
      takeaway: "**합격선 700**, 그래도 **큰 영역 먼저** 끝낸다",
      narration: "합격선 700은 환산 점수이고 영역마다 따로 통과할 필요는 없다. 큰 영역 먼저 끝내되 작은 영역의 기본 문제도 놓치지 않는다.",
      mentions: ["합격선 700", "큰 영역 먼저"],
    },
  ],
};
