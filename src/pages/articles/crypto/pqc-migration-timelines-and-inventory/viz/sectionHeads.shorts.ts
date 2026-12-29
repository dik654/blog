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

const cells1 = [["설치 제품", "서버 한 대"], ["운영팀", "제품 이름"], ["사용 방식", "RSA 사용?"], ["인증 기록", "서명 종류"], ["담당 부서", "갱신 가능?"], ["남은 작업", "장비 교체?"], ["제품 목록", "일정의 근거"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "use11-s1",
  tag: "설치 기록",
  question: "무엇부터 기록할까?",
  scenes: [
    {
      label: "인증 기록",
      title: "인증 기록 · 서명 종류",
      subtitle: "가상 회사의 서버 한 대",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**인증 기록** · 서명 종류",
      narration: "운영팀이 서버 한 대에 설치한 제품 이름을 적는다. 인증 기록을 보면 어떤 방식의 서명을 쓰는지 확인할 수 있다.",
      mentions: ["서버 한 대", "운영팀", "제품 이름", "인증 기록"],
    },
    {
      label: "남은 작업",
      title: "남은 작업 · 장비 교체?",
      subtitle: "가상 회사의 서버 한 대",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**남은 작업** · 장비 교체?",
      narration: "담당 부서에 설정을 바꾸면 되는지 묻는다. 남은 작업이 장비 교체라면 준비 시간이 더 길 수 있다.",
      mentions: ["담당 부서", "남은 작업"],
    },
    {
      label: "제품 목록",
      title: "제품 목록 · 일정의 근거",
      subtitle: "가상 회사의 서버 한 대",
      diagram: trace(cells1),
      takeaway: "**제품 목록** · 일정의 근거",
      narration: "제품 목록에 사용 방식과 남은 작업을 적는다. 이 정보가 있어야 언제 전환을 시작할지 정할 수 있다.",
      mentions: ["사용 방식", "남은 작업", "제품 목록"],
    },
  ],
};

const cells4 = [["설치 제품", "펌웨어"], ["설계 시작", "지금"], ["출하까지", "2년"], ["기기 사용", "15년"], ["검증 키", "현장 갱신 불가"], ["수명 합산", "17년"], ["기준 초과", "2년"], ["준비 시점", "출하 전"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use11-s4",
  tag: "기기 수명",
  question: "출하 뒤에도 바꿀 수 있을까?",
  scenes: [
    {
      label: "기기 사용",
      title: "기기 사용 · 15년",
      subtitle: "기준 기간 15년을 가정한다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**기기 사용** · 15년",
      narration: "지금 설계를 시작한다. 출하까지 걸리는 2년 뒤에 기기 사용 기간 15년이 시작된다.",
      mentions: ["지금", "출하까지", "2년", "기기 사용"],
    },
    {
      label: "수명 합산",
      title: "수명 합산 · 17년",
      subtitle: "기준 기간 15년을 가정한다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**수명 합산** · 17년",
      narration: "검증 키를 현장에서 바꿀 수 없으면 기기 수명 전체를 고려한다. 지금부터 마지막으로 쓸 때까지는 17년이다.",
      mentions: ["지금", "검증 키", "17년"],
    },
    {
      label: "준비 시점",
      title: "준비 시점 · 출하 전",
      subtitle: "기준 기간 15년을 가정한다",
      diagram: trace(cells4),
      takeaway: "**준비 시점** · 출하 전",
      narration: "가정한 15년보다 2년 길다. 이 경우 검증 키의 준비 시점은 출하 전이다.",
      mentions: ["2년", "15년", "검증 키", "2년"],
    },
  ],
};

const cells6 = [["설치 제품", "저장 공간"], ["기존 서명", "64바이트"], ["배정한 칸", "128바이트"], ["새 서명", "2,420바이트"], ["서명 초과", "2,292바이트"], ["공개키 칸", "64바이트"], ["새 공개키", "1,312바이트"], ["키 초과", "1,248바이트"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use11-s6",
  tag: "공간",
  question: "어느 칸이 얼마나 모자랄까?",
  scenes: [
    {
      label: "새 서명",
      title: "새 서명 · 2,420바이트",
      subtitle: "ML-DSA-44로 바꾸는 예",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**새 서명** · 2,420바이트",
      narration: "기존 서명은 64바이트라서 128바이트를 배정한 칸에 들어간다. 새 서명은 2,420바이트다.",
      mentions: ["기존 서명", "64바이트", "배정한 칸", "128바이트"],
    },
    {
      label: "공개키 칸",
      title: "공개키 칸 · 64바이트",
      subtitle: "ML-DSA-44로 바꾸는 예",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**공개키 칸** · 64바이트",
      narration: "서명 초과분은 2,420에서 128을 뺀 2,292바이트다. 공개키 칸의 크기도 확인한다.",
      mentions: ["서명 초과", "2,292바이트", "공개키 칸"],
    },
    {
      label: "키 초과",
      title: "키 초과 · 1,248바이트",
      subtitle: "ML-DSA-44로 바꾸는 예",
      diagram: trace(cells6),
      takeaway: "**키 초과** · 1,248바이트",
      narration: "새 공개키에 필요한 1,312바이트에서 배정한 64바이트를 빼면 1,248바이트가 더 필요하다.",
      mentions: ["64바이트", "64바이트", "새 공개키", "1,312바이트"],
    },
  ],
};

const cells7 = [["설치 제품", "오래 쓸 장비"], ["부트 롬", "고정된 키"], ["업데이트", "현장에서 불가"], ["제조사 답변", "신규 지원 없음"], ["조치 결정", "교체 또는 폐기"], ["조달 기간", "납기 확인"], ["일정 기록", "필요일 역산"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "use11-s7",
  tag: "교체",
  question: "갱신할 수 없는 장비라면?",
  scenes: [
    {
      label: "제조사 답변",
      title: "제조사 답변 · 신규 지원 없음",
      subtitle: "부트 롬을 현장에서 바꿀 수 없는 예",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "**제조사 답변** · 신규 지원 없음",
      narration: "부트 롬 안의 키를 현장에서 바꿀 수 없다. 제조사 답변을 받아 다른 갱신 방법을 지원하는지 확인한다.",
      mentions: ["부트 롬", "제조사 답변"],
    },
    {
      label: "조달 기간",
      title: "조달 기간 · 납기 확인",
      subtitle: "부트 롬을 현장에서 바꿀 수 없는 예",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**조달 기간** · 납기 확인",
      narration: "새 방식을 지원할 수 없으면 교체 또는 폐기를 검토한다. 필요한 조달 기간을 알아본다.",
      mentions: ["교체 또는 폐기", "조달 기간"],
    },
    {
      label: "일정 기록",
      title: "일정 기록 · 필요일 역산",
      subtitle: "부트 롬을 현장에서 바꿀 수 없는 예",
      diagram: trace(cells7),
      takeaway: "**일정 기록** · 필요일 역산",
      narration: "사용해야 하는 날짜에서 조달 기간을 빼고 일정 기록에 발주할 시점을 적는다.",
      mentions: ["조달 기간", "일정 기록"],
    },
  ],
};

const cells8 = [["설치 제품", "외부 서비스"], ["사용 기술", "현재 방식"], ["지원 버전", "출시일"], ["표준 대조", "이름과 번호"], ["공간 상한", "서명과 키"], ["현장 갱신", "교체 계획"], ["명세서", "구성 요소"], ["관리 책임자", "일정과 담당자"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "use11-s8",
  tag: "책임자",
  question: "공급자에게 무엇을 물을까?",
  scenes: [
    {
      label: "표준 대조",
      title: "표준 대조 · 이름과 번호",
      subtitle: "같은 질문 여섯 가지",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**표준 대조** · 이름과 번호",
      narration: "사용 기술과 새 방식을 지원하는 버전, 출시일을 묻는다. 표준 대조를 위해 이름과 번호도 확인한다.",
      mentions: ["사용 기술", "출시일", "표준 대조", "이름과 번호"],
    },
    {
      label: "현장 갱신",
      title: "현장 갱신 · 교체 계획",
      subtitle: "같은 질문 여섯 가지",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**현장 갱신** · 교체 계획",
      narration: "서명과 키에 적용되는 공간 상한을 묻고 현장 갱신 여부와 교체 계획을 확인한다.",
      mentions: ["공간 상한", "서명과 키", "현장 갱신", "교체 계획"],
    },
    {
      label: "관리 책임자",
      title: "관리 책임자 · 일정과 담당자",
      subtitle: "같은 질문 여섯 가지",
      diagram: trace(cells8),
      takeaway: "**관리 책임자** · 일정과 담당자",
      narration: "마지막은 구성 요소 명세서를 받을 수 있는지다. 여섯 가지 답을 같은 표에 모아 관리 책임자와 교체일을 적는다.",
      mentions: ["명세서", "구성 요소", "관리 책임자"],
    },
  ],
};
