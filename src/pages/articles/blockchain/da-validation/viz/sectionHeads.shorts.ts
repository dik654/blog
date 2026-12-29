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

const cells2 = [["거래 묶음", "원본 4개"], ["여덟 자리", "같은 배치"], ["증명 규칙", "같은 설정"], ["자료 명세", "예상 루트"], ["노드 선택", "같은 경로"], ["마감 시각", "같은 시계"], ["실행 환경", "장애 일정"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc16-s2",
  tag: "입력 고정",
  question: "무엇부터 맞출까?",
  scenes: [
    {
      label: "자료 명세",
      title: "같은 여덟 자리를 만든다",
      subtitle: "시험마다 한 조건만 바꾼다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**예상 루트**를 먼저 적는다.",
      narration: "원본 4개로 여덟 자리를 채워 자료 명세에 남긴다.",
      mentions: ["원본 4개", "여덟 자리", "자료 명세"],
    },
    {
      label: "마감 시각",
      title: "응답 조건을 맞춘다",
      subtitle: "시험마다 한 조건만 바꾼다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "같은 **시계**로 마감을 잰다.",
      narration: "노드 선택과 마감 시각을 고정한다.",
      mentions: ["노드 선택", "마감 시각"],
    },
    {
      label: "실행 환경",
      title: "장애 일정을 고정한다",
      subtitle: "시험마다 한 조건만 바꾼다.",
      diagram: trace(cells2),
      takeaway: "두 실행에 **같은 일정**을 쓴다.",
      narration: "실행 환경에 장애 일정까지 넣고 두 실행을 대조한다.",
      mentions: ["실행 환경", "장애 일정"],
    },
  ],
};

const cells3 = [["거래 묶음", "원본 자료"], ["게시자", "원본 요약"], ["인코더", "조각 번호"], ["약속 생성자", "증명 기록"], ["통신 기록", "응답 시각"], ["검증기", "판정 결과"], ["수집기", "읽기 전용"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc16-s3",
  tag: "기록 주체",
  question: "누가 어떤 값을 쓸까?",
  scenes: [
    {
      label: "약속 생성자",
      title: "원본과 조각을 대조한다",
      subtitle: "같은 실행 ID로 원본부터 판정까지 잇는다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "각 값에는 **기록 주체**가 있다.",
      narration: "게시자가 원본 요약을 남기고 인코더가 조각 번호를 적는다.",
      mentions: ["게시자", "원본 요약", "인코더", "조각 번호"],
    },
    {
      label: "검증기",
      title: "응답에서 판정을 얻는다",
      subtitle: "같은 실행 ID로 원본부터 판정까지 잇는다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**검증기**가 결과를 쓴다.",
      narration: "통신 기록의 응답 시각을 보고 검증기가 판정 결과를 쓴다.",
      mentions: ["통신 기록", "응답 시각", "검증기", "판정 결과"],
    },
    {
      label: "수집기",
      title: "기록을 한곳에 모은다",
      subtitle: "같은 실행 ID로 원본부터 판정까지 잇는다.",
      diagram: trace(cells3),
      takeaway: "수집기에는 **읽기**만 허용한다.",
      narration: "수집기는 판정 결과를 읽고 실행 기록에 붙인다.",
      mentions: ["판정 결과", "수집기"],
    },
  ],
};

const cells5 = [["거래 묶음", "P7 점검"], ["시험 하나", "끝내 안 옴"], ["유효 셋", "복원 불가"], ["누락 기록", "자료 부족"], ["시험 둘", "늦게 도착"], ["기한 초과", "별도 판정"], ["늦은 P7", "재사용 금지"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc16-s5",
  tag: "두 장애",
  question: "P7은 언제 도착했을까?",
  scenes: [
    {
      label: "누락 기록",
      title: "끝까지 오지 않은 경우다",
      subtitle: "P7만 바꾼 두 번의 시험이다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "자료가 부족해 **복원**할 수 없다.",
      narration: "시험 하나에서는 유효 셋만 남아 누락 기록을 쓴다.",
      mentions: ["시험 하나", "유효 셋", "누락 기록"],
    },
    {
      label: "기한 초과",
      title: "마감 뒤에 도착한 경우다",
      subtitle: "P7만 바꾼 두 번의 시험이다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**기한 초과**를 기록한다.",
      narration: "시험 둘에서는 늦게 도착한 조각이 있다. 기한 초과도 따로 적는다.",
      mentions: ["시험 둘", "늦게 도착", "기한 초과"],
    },
    {
      label: "늦은 P7",
      title: "다음 시험과 분리한다",
      subtitle: "P7만 바꾼 두 번의 시험이다.",
      diagram: trace(cells5),
      takeaway: "늦은 응답을 **재사용**하면 안 된다.",
      narration: "늦은 P7은 다음 시험에서 쓰지 않는다.",
      mentions: ["늦은 P7"],
    },
  ],
};

const cells6 = [["거래 묶음", "응답 넷"], ["D1", "첫째"], ["P4", "둘째"], ["P6", "셋째"], ["P4 반복", "번호 중복"], ["유효 셋", "하나 부족"], ["복원 불가", "중복 표시"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc16-s6",
  tag: "중복 검사",
  question: "P4가 두 번 오면 어떨까?",
  scenes: [
    {
      label: "P6",
      title: "서로 다른 세 자리를 받는다",
      subtitle: "P7 대신 P4가 한 번 더 왔다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "아직 **세 자리**뿐이다.",
      narration: "D1과 P4에 이어 P6이 셋째로 왔다.",
      mentions: ["D1", "P4", "P6", "셋째"],
    },
    {
      label: "유효 셋",
      title: "마지막 번호를 대조한다",
      subtitle: "P7 대신 P4가 한 번 더 왔다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "응답은 넷이지만 **하나 부족**하다.",
      narration: "P4 반복을 제거하니 유효 셋이다.",
      mentions: ["P4", "P4 반복", "유효 셋"],
    },
    {
      label: "복원 불가",
      title: "거절 사유를 남긴다",
      subtitle: "P7 대신 P4가 한 번 더 왔다.",
      diagram: trace(cells6),
      takeaway: "**중복**을 기록한다.",
      narration: "번호 중복 때문에 복원 불가라는 결과를 남긴다.",
      mentions: ["번호 중복", "복원 불가"],
    },
  ],
};

const cells7 = [["거래 묶음", "변경안"], ["요청 중지", "격리"], ["기록 보존", "원인 추적"], ["설정 복구", "요약값 확인"], ["같은 시험", "다시 재생"], ["기준 대조", "자원 포함"], ["요청 재개", "일치할 때"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "bc16-s7",
  tag: "복구 시험",
  question: "언제 다시 요청을 받을까?",
  scenes: [
    {
      label: "설정 복구",
      title: "변경안을 격리하고 되돌린다",
      subtitle: "판정과 복원 결과에 자원 상태까지 보탠다.",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "설정의 **요약값**을 확인한다.",
      narration: "기록 보존 뒤 설정 복구를 진행한다.",
      mentions: ["기록 보존", "설정 복구"],
    },
    {
      label: "기준 대조",
      title: "기준과 비교한다",
      subtitle: "판정과 복원 결과에 자원 상태까지 보탠다.",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**자원 상태**도 대조한다.",
      narration: "같은 시험을 다시 재생해 기준 대조를 마친다.",
      mentions: ["같은 시험", "다시 재생", "기준 대조"],
    },
    {
      label: "요청 재개",
      title: "조건이 맞으면 요청을 연다",
      subtitle: "판정과 복원 결과에 자원 상태까지 보탠다.",
      diagram: trace(cells7),
      takeaway: "**일치**를 확인하고 다시 받는다.",
      narration: "판정과 자원 상태가 일치할 때 요청 재개를 결정한다.",
      mentions: ["요청 재개", "일치할 때"],
    },
  ],
};

const cells8 = [["거래 묶음", "판정 결과"], ["복원 루트", "정합성"], ["처리 중", "요청 수"], ["버퍼 용량", "자원 한도"], ["재시작", "복구 확인"], ["되돌리기", "재진입 시간"], ["비용 측정", "대역폭 등"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc16-s8",
  tag: "측정 순서",
  question: "비용은 언제 잴까?",
  scenes: [
    {
      label: "버퍼 용량",
      title: "정합성과 자원을 먼저 확인한다",
      subtitle: "지연의 95백분위수는 마지막에 잰다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "요청 수도 **한도** 안에 있어야 한다.",
      narration: "복원 루트와 처리 중인 요청 수, 버퍼 용량을 확인한다.",
      mentions: ["복원 루트", "처리 중", "요청 수", "버퍼 용량"],
    },
    {
      label: "되돌리기",
      title: "재시작과 되돌리기를 시험한다",
      subtitle: "지연의 95백분위수는 마지막에 잰다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**재진입 시간**을 기록한다.",
      narration: "재시작과 되돌리기를 모두 시험한다.",
      mentions: ["재시작", "되돌리기"],
    },
    {
      label: "비용 측정",
      title: "마지막은 비용 비교다",
      subtitle: "지연의 95백분위수는 마지막에 잰다.",
      diagram: trace(cells8),
      takeaway: "**측정값**이 있어야 비교할 수 있다.",
      narration: "대역폭 등 비용 측정은 복구 확인이 끝난 뒤에 한다.",
      mentions: ["복구 확인", "비용 측정", "대역폭 등"],
    },
  ],
};

const cells9 = [["거래 묶음", "변경 제안"], ["입력 대조", "같은 조건"], ["시험 결과", "근거 필요"], ["자원 한도", "확인 필요"], ["복구 기록", "재검사"], ["성능 자료", "아직 없음"], ["제안 단계", "판단 보류"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc16-s9",
  tag: "채택 조건",
  question: "변경안은 채택됐을까?",
  scenes: [
    {
      label: "자원 한도",
      title: "판정의 근거부터 찾는다",
      subtitle: "결과가 같아도 운영 목표와 대조해야 한다.",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "같은 **입력**을 사용해야 한다.",
      narration: "입력 대조와 시험 결과가 변경 제안의 첫 근거다.",
      mentions: ["변경 제안", "입력 대조", "시험 결과"],
    },
    {
      label: "성능 자료",
      title: "남은 측정값을 살핀다",
      subtitle: "결과가 같아도 운영 목표와 대조해야 한다.",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "아직 **실측값**이 없다.",
      narration: "복구 기록과 성능 자료도 필요한데 성능은 아직 재지 않았다.",
      mentions: ["복구 기록", "성능 자료"],
    },
    {
      label: "제안 단계",
      title: "결정을 보류한다",
      subtitle: "결과가 같아도 운영 목표와 대조해야 한다.",
      diagram: trace(cells9),
      takeaway: "현재는 **제안 단계**다.",
      narration: "성능 자료가 없어 제안 단계에 머문다.",
      mentions: ["성능 자료", "제안 단계"],
    },
  ],
};

const cells10 = [["거래 묶음", "공식 명세"], ["Fulu", "열 보관 규칙"], ["셀레스티아", "2차원 배치"], ["비교 범위", "배치 확인"], ["실행 장비", "아직 미정"], ["복구 목표", "아직 미정"], ["실측 결과", "자료 없음"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "bc16-s10",
  tag: "근거",
  question: "명세로 어디까지 알까?",
  scenes: [
    {
      label: "비교 범위",
      title: "보관 단위와 배치를 비교한다",
      subtitle: "구현과 환경은 운영자가 정해야 한다.",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "두 명세의 **자료 배치**를 대조한다.",
      narration: "Fulu는 열 보관 규칙을, 셀레스티아는 2차원 배치를 설명한다.",
      mentions: ["Fulu", "열 보관 규칙", "셀레스티아", "2차원 배치"],
    },
    {
      label: "복구 목표",
      title: "실험 조건을 구분한다",
      subtitle: "구현과 환경은 운영자가 정해야 한다.",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**장비와 목표**는 정해지지 않았다.",
      narration: "실행 장비와 복구 목표는 명세에서 알 수 없다.",
      mentions: ["실행 장비", "복구 목표"],
    },
    {
      label: "실측 결과",
      title: "복구 시간은 직접 재야 한다",
      subtitle: "구현과 환경은 운영자가 정해야 한다.",
      diagram: trace(cells10),
      takeaway: "측정값이 없어 **판단을 보류**한다.",
      narration: "실측 결과가 없으므로 더 빨리 복구한다고 말할 수 없다.",
      mentions: ["실측 결과"],
    },
  ],
};
