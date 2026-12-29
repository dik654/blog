import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["화면의 값", "배포 목록"], ["사이트 등록", "서명자"], ["등록 문서", "해시"], ["검증자", "2/3 서명"], ["등록 목록", "머클 증명"], ["갱신 검사", "높이와 시각"], ["도메인", "해시 대조"], ["신뢰 정책", "일치 확인"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc30-s2",
  tag: "등록",
  question: "무슨 기록을 먼저 볼까?",
  scenes: [
    {
      label: "검증자",
      title: "등록한 문서의 해시를 기록한다",
      subtitle: "검증자 2/3가 합의한 등록 상태",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "사이트마다 **등록 문서**가 정해진다.",
      narration: "사이트 등록 문서는 서명자와 정책을 정한다. 검증자 2/3가 합의한 상태에 그 해시가 들어 있다.",
      mentions: ["사이트 등록", "서명자", "등록 문서", "해시"],
    },
    {
      label: "갱신 검사",
      title: "받은 목록을 확인한다",
      subtitle: "검증자 2/3가 합의한 등록 상태",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**머클 증명**과 서명, 시점을 확인한다.",
      narration: "브라우저는 2/3 서명과 머클 증명을 확인한다. 높이와 시각도 이전보다 큰지 살핀다.",
      mentions: ["2/3 서명", "머클 증명", "높이와 시각"],
    },
    {
      label: "신뢰 정책",
      title: "도메인에 맞는 문서인지 대조한다",
      subtitle: "검증자 2/3가 합의한 등록 상태",
      diagram: trace(cells2),
      takeaway: "해시가 맞으면 **신뢰 정책**을 확인할 수 있다.",
      narration: "도메인의 등록 문서 해시를 사이트가 보낸 문서의 해시와 대조한다. 맞으면 신뢰 정책을 읽는다.",
      mentions: ["등록 문서", "해시", "도메인", "신뢰 정책"],
    },
  ],
};

const cells3 = [["화면의 값", "배포 목록"], ["경로", "app.js"], ["승인값", "파일 해시"], ["정책", "CSP"], ["승인 서명", "개발자"], ["기록 증명", "공개 로그"], ["사이트 묶음", "목록과 증명"], ["전달 파일", "bundle"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc30-s3",
  tag: "승인",
  question: "개발자는 무엇을 승인할까?",
  scenes: [
    {
      label: "정책",
      title: "파일마다 해시를 적는다",
      subtitle: "개발자가 공개한 승인 자료",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "배포 목록에는 **CSP**도 들어간다.",
      narration: "개발자가 app.js 경로에 파일 해시를 적고 실행 정책인 CSP도 기록한다.",
      mentions: ["경로", "app.js", "파일 해시", "정책"],
    },
    {
      label: "기록 증명",
      title: "목록에 서명하고 공개한 기록을 붙인다",
      subtitle: "개발자가 공개한 승인 자료",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**공개 로그**에 기록했다는 증명까지 확인한다.",
      narration: "개발자가 목록에 서명하고 공개 로그에 기록됐다는 증명을 붙인다.",
      mentions: ["개발자", "공개 로그"],
    },
    {
      label: "전달 파일",
      title: "사이트는 이 자료를 묶어 보낸다",
      subtitle: "개발자가 공개한 승인 자료",
      diagram: trace(cells3),
      takeaway: "**bundle.json**에는 등록 정보도 들어 있다.",
      narration: "등록 정보와 배포 목록, 공개 기록의 증명을 사이트 묶음 하나로 받아 확인할 수 있다.",
      mentions: ["배포 목록", "사이트 묶음"],
    },
  ],
};

const cells5 = [["화면의 값", "배포 목록"], ["검사 결과", "모두 일치"], ["실행 허용", "승인본"], ["코드 품질", "별도 확인"], ["개발 의도", "판단 밖"], ["공급망", "별도 점검"], ["가용성", "보장 밖"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc30-s5",
  tag: "범위",
  question: "어디까지 확인한 걸까?",
  scenes: [
    {
      label: "코드 품질",
      title: "받은 파일이 승인본과 일치한다",
      subtitle: "일치 여부를 확인한 경우",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**코드 품질**은 따로 확인한다.",
      narration: "검사 결과로 받은 파일과 승인본의 일치를 확인했다. 코드 품질에는 다른 근거가 필요하다.",
      mentions: ["검사 결과", "승인본", "코드 품질"],
    },
    {
      label: "공급망",
      title: "개발자의 의도는 판정할 수 없다",
      subtitle: "일치 여부를 확인한 경우",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "확장 자체의 **공급망**도 별개다.",
      narration: "승인한 개발 의도나 WEBCAT 자체의 공급망에 대해서는 이 검사로 결론 내릴 수 없다.",
      mentions: ["개발 의도", "공급망"],
    },
    {
      label: "가용성",
      title: "차단된 페이지에는 접속할 수 없다",
      subtitle: "일치 여부를 확인한 경우",
      diagram: trace(cells5),
      takeaway: "서비스 **가용성**을 보장할 수 없다.",
      narration: "일치하지 않는 파일은 실행 전에 차단된다. 가용성까지 보장하는 검사는 아니다.",
      mentions: ["가용성"],
    },
  ],
};

const cells6 = [["화면의 값", "배포 목록"], ["공개 시점", "3월 3일"], ["브라우저", "Firefox"], ["시험 단계", "알파"], ["확인 동작", "불일치 차단"], ["안정성", "감사 전"], ["검사 지연", "미측정"], ["실제 차단률", "미측정"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc30-s6",
  tag: "근거",
  question: "어떤 자료가 근거일까?",
  scenes: [
    {
      label: "시험 단계",
      title: "3월 3일 공개한 범위를 본다",
      subtitle: "2026년 공개 자료와 공식 문서",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "공개 대상은 **Firefox 알파**다.",
      narration: "공개 시점인 2026년 3월 3일 자료는 Firefox 확장의 알파 단계를 소개했다.",
      mentions: ["공개 시점", "3월 3일", "Firefox", "알파"],
    },
    {
      label: "안정성",
      title: "문서에 나온 동작과 한계를 짚는다",
      subtitle: "2026년 공개 자료와 공식 문서",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**불일치 차단**이 공개한 동작이다.",
      narration: "확인 동작은 불일치 차단이다. 당시 알파는 감사 전 단계였다.",
      mentions: ["알파", "확인 동작", "불일치 차단", "감사 전"],
    },
    {
      label: "실제 차단률",
      title: "대상 환경의 수치가 있는지 살핀다",
      subtitle: "2026년 공개 자료와 공식 문서",
      diagram: trace(cells6),
      takeaway: "검사 시간과 차단률은 **미측정**이다.",
      narration: "검사 지연이나 실제 차단률은 대상 환경에서 측정하지 않았다.",
      mentions: ["검사 지연", "실제 차단률"],
    },
  ],
};

const cells7 = [["화면의 값", "배포 목록"], ["사이트 기준", "등록 정보"], ["승인 근거", "서명과 증명"], ["실제 자료", "읽어 온 파일"], ["경로별 해시", "일치"], ["실행 정책", "CSP 일치"], ["세 조건", "통과"], ["실행 판단", "허용"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "bc30-s7",
  tag: "복습",
  question: "app.js가 도착하면?",
  scenes: [
    {
      label: "실제 자료",
      title: "서명한 목록과 받은 파일을 준비한다",
      subtitle: "사이트가 준 app.js와 배포 목록의 대조",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "먼저 **등록 정보**와 승인 근거를 살핀다.",
      narration: "등록 정보를 대조하고 서명과 증명을 확인하면 읽어 온 파일을 비교할 기준이 생긴다.",
      mentions: ["등록 정보", "서명과 증명", "읽어 온 파일"],
    },
    {
      label: "실행 정책",
      title: "파일과 정책을 모두 대조한다",
      subtitle: "사이트가 준 app.js와 배포 목록의 대조",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**해시와 CSP**가 모두 맞아야 한다.",
      narration: "경로별 해시와 실행 정책을 승인한 내용과 대조한다. 둘 중 하나라도 다르면 멈춘다.",
      mentions: ["경로별 해시", "실행 정책"],
    },
    {
      label: "실행 판단",
      title: "세 검사를 모두 통과한다",
      subtitle: "사이트가 준 app.js와 배포 목록의 대조",
      diagram: trace(cells7),
      takeaway: "이 예에서 **실행을 허용**한다.",
      narration: "세 조건을 모두 통과했다. 이제 브라우저는 읽어 온 파일의 실행을 허용한다.",
      mentions: ["읽어 온 파일", "세 조건", "통과", "허용"],
    },
  ],
};
