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

const cells1 = [["인증서", "사이트 한 곳"], ["서버 설정", "키 교환 변경"], ["연결 기록", "기존 인증서"], ["발급 기관", "새 형식 지원?"], ["브라우저", "읽을 수 있나?"], ["서명 단위", "2,420B"], ["전송 항목", "서명 5개"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "use10-s1",
  tag: "접속",
  question: "키 교환만 바꿨다면?",
  scenes: [
    {
      label: "발급 기관",
      title: "발급 기관 · 새 형식 지원?",
      subtitle: "키 교환을 바꾼 사이트",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**발급 기관** · 새 형식 지원?",
      narration: "사이트 한 곳의 서버 설정을 바꿨다. 연결 기록에 여전히 기존 인증서가 보인다.",
      mentions: ["인증서", "사이트 한 곳", "서버 설정", "연결 기록"],
    },
    {
      label: "서명 단위",
      title: "서명 단위 · 2,420B",
      subtitle: "키 교환을 바꾼 사이트",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**서명 단위** · 2,420B",
      narration: "새 형식으로 발급할 수 있는지 발급 기관에 묻고 브라우저가 읽을 수 있는지도 확인한다. 이때 서명 단위로 센 길이는 2,420바이트다.",
      mentions: ["발급 기관", "브라우저", "서명 단위"],
    },
    {
      label: "전송 항목",
      title: "전송 항목 · 서명 5개",
      subtitle: "키 교환을 바꾼 사이트",
      diagram: trace(cells1),
      takeaway: "**전송 항목** · 서명 5개",
      narration: "한 번 연결할 때의 전송 항목을 센다. 이 예에서 2,420바이트짜리 서명은 다섯 개다.",
      mentions: ["전송 항목"],
    },
  ],
};

const cells2 = [["인증서", "리프와 중간"], ["사슬 서명", "2개"], ["로그 서명", "2개"], ["접속 서명", "1개"], ["서명 합계", "12,100B"], ["두 공개키", "2,624B"], ["전송 하한", "14,724B"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use10-s2",
  tag: "합계",
  question: "14,724는 어디서 나올까?",
  scenes: [
    {
      label: "접속 서명",
      title: "접속 서명 · 1개",
      subtitle: "모두 ML-DSA-44일 때",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**접속 서명** · 1개",
      narration: "사슬 서명 두 개에 로그 서명 두 개와 접속 서명 하나를 더한다.",
      mentions: ["사슬 서명", "로그 서명", "접속 서명"],
    },
    {
      label: "두 공개키",
      title: "두 공개키 · 2,624B",
      subtitle: "모두 ML-DSA-44일 때",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**두 공개키** · 2,624B",
      narration: "다섯 개에 각각 2,420바이트가 들면 서명 합계는 12,100바이트다. 두 공개키도 각각 1,312바이트를 차지한다.",
      mentions: ["서명 합계", "두 공개키"],
    },
    {
      label: "전송 하한",
      title: "전송 하한 · 14,724B",
      subtitle: "모두 ML-DSA-44일 때",
      diagram: trace(cells2),
      takeaway: "**전송 하한** · 14,724B",
      narration: "전송 하한은 12,100바이트와 2,624바이트를 더한 14,724바이트다. 이름과 확장을 넣으면 더 커진다.",
      mentions: ["전송 하한"],
    },
  ],
};

const cells4 = [["인증서", "교체 시기"], ["통신 기록", "기밀 유지"], ["검증 키", "사용 수명"], ["발급 절차", "인증 기관"], ["신뢰 목록", "브라우저·OS"], ["로그 운영자", "기록 방식"], ["사이트 운영자", "적용 시점"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use10-s4",
  tag: "일정",
  question: "누가 일정을 맞춰야 할까?",
  scenes: [
    {
      label: "발급 절차",
      title: "발급 절차 · 인증 기관",
      subtitle: "교체 시점을 정하는 기준",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**발급 절차** · 인증 기관",
      narration: "통신 기록에 필요한 보호 기간과 검증 키를 쓸 기간은 서로 다를 수 있다. 발급 절차부터 살핀다.",
      mentions: ["통신 기록", "검증 키", "발급 절차"],
    },
    {
      label: "로그 운영자",
      title: "로그 운영자 · 기록 방식",
      subtitle: "교체 시점을 정하는 기준",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**로그 운영자** · 기록 방식",
      narration: "브라우저와 운영체제의 신뢰 목록을 관리하는 곳과 로그 운영자도 새 형식을 지원해야 한다.",
      mentions: ["신뢰 목록", "로그 운영자"],
    },
    {
      label: "사이트 운영자",
      title: "사이트 운영자 · 적용 시점",
      subtitle: "교체 시점을 정하는 기준",
      diagram: trace(cells4),
      takeaway: "**사이트 운영자** · 적용 시점",
      narration: "사이트 운영자는 각 기관이 준비될 시점과 검증 키를 쓸 기간을 대조해 교체 시기를 정한다.",
      mentions: ["교체 시기", "검증 키", "사이트 운영자"],
    },
  ],
};

const cells5 = [["인증서", "전송량 증가"], ["사설망", "양쪽 갱신"], ["시범 적용", "14,724B"], ["도입 대기", "표준과 구현"], ["대기 비용", "전환 지연"], ["구조 변경", "여러 서명"], ["대체 후보", "포함 증명"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "use10-s5",
  tag: "대응",
  question: "어떤 선택지가 있을까?",
  scenes: [
    {
      label: "도입 대기",
      title: "도입 대기 · 표준과 구현",
      subtitle: "한 사이트가 검토할 세 가지 대응",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**도입 대기** · 표준과 구현",
      narration: "양쪽을 함께 갱신할 수 있는 사설망에서 먼저 시범 적용한다. 더 작은 서명을 기다리는 선택도 가능하다.",
      mentions: ["사설망", "시범 적용"],
    },
    {
      label: "구조 변경",
      title: "구조 변경 · 여러 서명",
      subtitle: "한 사이트가 검토할 세 가지 대응",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**구조 변경** · 여러 서명",
      narration: "표준과 구현을 기다리는 동안 전환이 늦어진다. 구조 변경을 택하면 전송하는 서명 수를 줄이는 방법을 검토한다.",
      mentions: ["표준과 구현", "구조 변경"],
    },
    {
      label: "대체 후보",
      title: "대체 후보 · 포함 증명",
      subtitle: "한 사이트가 검토할 세 가지 대응",
      diagram: trace(cells5),
      takeaway: "**대체 후보** · 포함 증명",
      narration: "초안에 나온 대체 후보는 포함 증명이다. 클라이언트가 미리 어떤 정보를 갖고 있는지도 확인한다.",
      mentions: ["대체 후보", "포함 증명"],
    },
  ],
};

const cells7 = [["인증서", "2,420B 서명"], ["DNS 응답", "MTU 1,500B"], ["UDP 한 개", "공간 부족"], ["토큰 문자화", "패딩 포함"], ["base64 길이", "3,228글자"], ["HTTP 헤더", "장비별 상한"], ["펌웨어", "교체 가능?"], ["블록 공간", "전송량 증가"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "use10-s7",
  tag: "다른 전송",
  question: "서명을 어디에 담을까?",
  scenes: [
    {
      label: "토큰 문자화",
      title: "토큰 문자화 · 패딩 포함",
      subtitle: "서명 하나가 2,420바이트일 때",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "**토큰 문자화** · 패딩 포함",
      narration: "DNS 응답에서 MTU가 1,500바이트라면 서명 2,420바이트가 UDP 한 개에 다 들어가지 않는다. 토큰 문자화에서는 표현 길이가 달라진다.",
      mentions: ["DNS 응답", "UDP 한 개", "토큰 문자화"],
    },
    {
      label: "HTTP 헤더",
      title: "HTTP 헤더 · 장비별 상한",
      subtitle: "서명 하나가 2,420바이트일 때",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**HTTP 헤더** · 장비별 상한",
      narration: "패딩을 포함한 base64 길이는 3,228글자다. HTTP 헤더에 담을 때는 장비별 상한을 살핀다.",
      mentions: ["base64 길이", "3,228글자", "HTTP 헤더", "장비별 상한"],
    },
    {
      label: "블록 공간",
      title: "블록 공간 · 전송량 증가",
      subtitle: "서명 하나가 2,420바이트일 때",
      diagram: trace(cells7),
      takeaway: "**블록 공간** · 전송량 증가",
      narration: "펌웨어는 검증 키를 바꿀 수 있는지가 중요하다. 블록 공간은 큰 서명 한 건이 차지하는 양을 확인한다.",
      mentions: ["펌웨어", "블록 공간"],
    },
  ],
};

const cells8 = [["인증서", "X.509 형식"], ["ML-DSA", "RFC 9881"], ["ML-KEM", "RFC 9935"], ["합성 서명", "RFC 10073"], ["TLS 사용", "초안 06판"], ["나무 형식", "초안 09판"], ["실제 발급", "시기 미확인"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "use10-s8",
  tag: "규격",
  question: "표준과 초안은 어떻게 나뉠까?",
  scenes: [
    {
      label: "합성 서명",
      title: "합성 서명 · RFC 10073",
      subtitle: "2026년 12월 기준",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**합성 서명** · RFC 10073",
      narration: "인증서에서 ML-DSA와 ML-KEM은 각각 RFC 9881과 RFC 9935를 따른다. 합성 서명은 RFC 10073에 따로 나온다.",
      mentions: ["인증서", "ML-DSA", "RFC 9881", "ML-KEM"],
    },
    {
      label: "나무 형식",
      title: "나무 형식 · 초안 09판",
      subtitle: "2026년 12월 기준",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**나무 형식** · 초안 09판",
      narration: "TLS 사용 규격은 06판, 나무 형식은 09판이다. 둘 다 초안이다.",
      mentions: ["TLS 사용", "나무 형식"],
    },
    {
      label: "실제 발급",
      title: "실제 발급 · 시기 미확인",
      subtitle: "2026년 12월 기준",
      diagram: trace(cells8),
      takeaway: "**실제 발급** · 시기 미확인",
      narration: "실제 발급 시기는 문서 번호만으로 알 수 없다. 인증 기관과 제품별 지원 일정을 따로 확인한다.",
      mentions: ["실제 발급"],
    },
  ],
};

const cells9 = [["인증서", "대상 서비스"], ["내부 서비스", "함께 갱신"], ["비교 기준", "14,724B"], ["실제 크기", "직접 측정"], ["공개 웹", "갱신 자동화"], ["장기 사용 키", "일정 확보"], ["바이트 수", "형식별 기록"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "use10-s9",
  tag: "점검",
  question: "무엇을 측정해 둘까?",
  scenes: [
    {
      label: "실제 크기",
      title: "실제 크기 · 직접 측정",
      subtitle: "교체 계획에 남길 값",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**실제 크기** · 직접 측정",
      narration: "내부 서비스에서 양쪽을 함께 갱신해 본다. 14,724바이트와 실제 크기를 비교한다.",
      mentions: ["내부 서비스", "함께 갱신", "실제 크기"],
    },
    {
      label: "장기 사용 키",
      title: "장기 사용 키 · 일정 확보",
      subtitle: "교체 계획에 남길 값",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**장기 사용 키** · 일정 확보",
      narration: "공개 웹은 갱신 자동화를 준비한다. 장기 사용 키는 교체에 필요한 시간을 먼저 잡는다.",
      mentions: ["공개 웹", "갱신 자동화", "장기 사용 키"],
    },
    {
      label: "바이트 수",
      title: "바이트 수 · 형식별 기록",
      subtitle: "교체 계획에 남길 값",
      diagram: trace(cells9),
      takeaway: "**바이트 수** · 형식별 기록",
      narration: "각 형식에서 실제로 보낸 바이트 수를 남긴다. 다음 갱신 때는 그 수치를 기준으로 삼을 수 있다.",
      mentions: ["바이트 수"],
    },
  ],
};
