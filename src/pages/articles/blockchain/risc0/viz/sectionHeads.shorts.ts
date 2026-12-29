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

const cells2 = [["프로그램", "곱셈 요청"], ["호스트", "17과 23"], ["게스트", "곱셈"], ["증명자", "실행 증거"], ["영수증", "391과 증거"], ["검증자", "실행 대조"], ["앱", "사용 판단"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use52-s2",
  tag: "역할",
  question: "누가 증거를 만들까?",
  scenes: [
    {
      label: "증명자",
      title: "증명자 · 실행 증거",
      subtitle: "같은 요청을 받은 다섯 주체",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**증명자** · 실행 증거",
      narration: "호스트가 17과 23을 주면 게스트가 계산한다. 증명자는 그 실행의 증거를 만든다.",
      mentions: ["호스트", "17과 23", "게스트", "증명자"],
    },
    {
      label: "검증자",
      title: "검증자 · 실행 대조",
      subtitle: "같은 요청을 받은 다섯 주체",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**검증자** · 실행 대조",
      narration: "검증자는 영수증의 391을 읽고 허용한 실행에서 나온 값인지 확인한다.",
      mentions: ["영수증", "검증자"],
    },
    {
      label: "앱",
      title: "앱 · 사용 판단",
      subtitle: "같은 요청을 받은 다섯 주체",
      diagram: trace(cells2),
      takeaway: "**앱** · 사용 판단",
      narration: "앱은 검증자가 확인한 결과를 받은 뒤 입력의 출처와 사용자 권한을 확인한다.",
      mentions: ["검증자"],
    },
  ],
};

const cells3 = [["프로그램", "게스트"], ["첫 번째 수", "17"], ["두 번째 수", "23"], ["입력 검사", "1은 거절"], ["곱셈", "17 × 23"], ["범위 검사", "u64 안"], ["공개값", "391"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "use52-s3",
  tag: "계산",
  question: "어떤 입력을 거절할까?",
  scenes: [
    {
      label: "입력 검사",
      title: "입력 검사 · 1은 거절",
      subtitle: "곱셈을 허용하는 조건",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**입력 검사** · 1은 거절",
      narration: "첫 번째 수는 17이고 두 번째 수는 23이다. 입력 검사에서는 1을 거절한다.",
      mentions: ["첫 번째 수", "17", "두 번째 수", "23"],
    },
    {
      label: "범위 검사",
      title: "범위 검사 · u64 안",
      subtitle: "곱셈을 허용하는 조건",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**범위 검사** · u64 안",
      narration: "게스트가 곱셈 결과가 자료형에 들어가는지 범위 검사를 한다.",
      mentions: ["게스트", "곱셈", "범위 검사"],
    },
    {
      label: "공개값",
      title: "공개값 · 391",
      subtitle: "곱셈을 허용하는 조건",
      diagram: trace(cells3),
      takeaway: "**공개값** · 391",
      narration: "공개값은 두 수의 곱 391이다. 두 입력의 출처는 이 계산만으로 확인할 수 없다.",
      mentions: ["공개값", "391"],
    },
  ],
};

const cells4 = [["프로그램", "곱셈 게스트"], ["입력", "17과 23"], ["곱", "391"], ["공개 선택", "곱만 기록"], ["자료형", "u64"], ["공개 기록", "바이트"], ["읽은 값", "391"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use52-s4",
  tag: "기록",
  question: "391은 어디에 남을까?",
  scenes: [
    {
      label: "공개 선택",
      title: "공개 선택 · 곱만 기록",
      subtitle: "계산에 쓰는 값과 외부에서 읽는 값",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**공개 선택** · 곱만 기록",
      narration: "곱셈 게스트는 두 수를 읽고 곱만 기록한다. 공개 선택에 따라 외부로 나갈 값이 정해진다.",
      mentions: ["곱셈 게스트", "공개 선택", "곱만 기록"],
    },
    {
      label: "공개 기록",
      title: "공개 기록 · 바이트",
      subtitle: "계산에 쓰는 값과 외부에서 읽는 값",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**공개 기록** · 바이트",
      narration: "자료형은 u64다. 그 형식으로 391을 바이트로 바꿔 공개 기록에 남긴다.",
      mentions: ["391", "자료형", "u64", "공개 기록"],
    },
    {
      label: "읽은 값",
      title: "읽은 값 · 391",
      subtitle: "계산에 쓰는 값과 외부에서 읽는 값",
      diagram: trace(cells4),
      takeaway: "**읽은 값** · 391",
      narration: "읽은 값이 391인지 보려면 기록할 때 쓴 자료형과 순서를 따라야 한다.",
      mentions: ["391", "자료형", "읽은 값", "391"],
    },
  ],
};

const cells5 = [["프로그램", "게스트 소스"], ["빌드", "파일과 ID"], ["실행 파일", "ELF"], ["식별자", "ImageID"], ["배포 설정", "허용한 ID"], ["검증자", "ID 대조"], ["판정", "지정한 실행"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "use52-s5",
  tag: "식별자",
  question: "어느 파일의 결과일까?",
  scenes: [
    {
      label: "식별자",
      title: "식별자 · ImageID",
      subtitle: "배포할 때 정한 실행 파일",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**식별자** · ImageID",
      narration: "빌드하면 실행 파일과 그 식별자가 나온다. 이 둘은 짝을 이룬다.",
      mentions: ["빌드", "실행 파일", "식별자"],
    },
    {
      label: "검증자",
      title: "검증자 · ID 대조",
      subtitle: "배포할 때 정한 실행 파일",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**검증자** · ID 대조",
      narration: "검증자는 요청을 받기 전에 허용한 ID를 배포 설정에서 정해 둔다.",
      mentions: ["배포 설정", "허용한 ID", "검증자"],
    },
    {
      label: "판정",
      title: "판정 · 지정한 실행",
      subtitle: "배포할 때 정한 실행 파일",
      diagram: trace(cells5),
      takeaway: "**판정** · 지정한 실행",
      narration: "지정한 실행의 식별자와 실제 실행의 식별자가 일치해야 한다.",
      mentions: ["식별자", "지정한 실행"],
    },
  ],
};

const cells6 = [["프로그램", "실행 완료"], ["영수증", "세 필드"], ["내부 증명", "inner"], ["공개 기록", "journal"], ["부가 정보", "metadata"], ["버전 기준", "배포 설정"], ["판단", "별도 확인"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use52-s6",
  tag: "세 필드",
  question: "어느 칸을 신뢰할까?",
  scenes: [
    {
      label: "공개 기록",
      title: "공개 기록 · journal",
      subtitle: "증명이 인증하는 범위를 읽는다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**공개 기록** · journal",
      narration: "영수증에는 내부 증명과 공개 기록이 있다. 검증자는 두 항목의 관계를 확인한다.",
      mentions: ["영수증", "내부 증명", "공개 기록"],
    },
    {
      label: "버전 기준",
      title: "버전 기준 · 배포 설정",
      subtitle: "증명이 인증하는 범위를 읽는다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**버전 기준** · 배포 설정",
      narration: "부가 정보는 연동에 쓰고 버전 기준은 배포 설정에서 읽는다.",
      mentions: ["부가 정보", "버전 기준", "배포 설정"],
    },
    {
      label: "판단",
      title: "판단 · 별도 확인",
      subtitle: "증명이 인증하는 범위를 읽는다",
      diagram: trace(cells6),
      takeaway: "**판단** · 별도 확인",
      narration: "승인 판단에 쓸 프로그램 버전은 별도 확인이 필요하다.",
      mentions: ["프로그램", "판단", "별도 확인"],
    },
  ],
};

const cells8 = [["프로그램", "지정한 ID"], ["영수증", "공개값 391"], ["형식 검사", "필드 대조"], ["증명 확인", "무결성"], ["기대 내역", "정상 실행"], ["실제 내역", "증명한 실행"], ["요약값", "일치해야 함"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "use52-s8",
  tag: "검증",
  question: "어떤 두 값을 비교할까?",
  scenes: [
    {
      label: "증명 확인",
      title: "증명 확인 · 무결성",
      subtitle: "검증 호출이 반환되기 전",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**증명 확인** · 무결성",
      narration: "영수증의 형식 검사 뒤에는 내부 증명의 무결성을 확인한다.",
      mentions: ["영수증", "형식 검사", "무결성"],
    },
    {
      label: "실제 내역",
      title: "실제 내역 · 증명한 실행",
      subtitle: "검증 호출이 반환되기 전",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**실제 내역** · 증명한 실행",
      narration: "검증자는 기대 내역을 만들고 증명이 인증하는 실제 내역을 읽는다.",
      mentions: ["기대 내역", "실제 내역"],
    },
    {
      label: "요약값",
      title: "요약값 · 일치해야 함",
      subtitle: "검증 호출이 반환되기 전",
      diagram: trace(cells8),
      takeaway: "**요약값** · 일치해야 함",
      narration: "두 요약값이 같아야 한다. 다르면 실행 검증을 통과하지 못한다.",
      mentions: ["요약값"],
    },
  ],
};

const cells9 = [["프로그램", "검증할 실행"], ["기록", "공개값 391"], ["기본 검사", "무결성"], ["남은 질문", "어느 게스트?"], ["기대 조건", "지정한 ID"], ["성공 여부", "정상 종료"], ["최종 확인", "verify 호출"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "use52-s9",
  tag: "호출 범위",
  question: "정상 종료도 확인했을까?",
  scenes: [
    {
      label: "남은 질문",
      title: "남은 질문 · 어느 게스트?",
      subtitle: "두 검증 호출의 차이",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**남은 질문** · 어느 게스트?",
      narration: "기본 검사가 끝나도 남은 질문이 있다. 실행한 게스트가 무엇인지 알아야 한다.",
      mentions: ["기본 검사", "남은 질문"],
    },
    {
      label: "성공 여부",
      title: "성공 여부 · 정상 종료",
      subtitle: "두 검증 호출의 차이",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**성공 여부** · 정상 종료",
      narration: "지정한 ID를 확인한 뒤에 정상 종료했는지 확인한다.",
      mentions: ["지정한 ID", "정상 종료"],
    },
    {
      label: "최종 확인",
      title: "최종 확인 · verify 호출",
      subtitle: "두 검증 호출의 차이",
      diagram: trace(cells9),
      takeaway: "**최종 확인** · verify 호출",
      narration: "최종 확인에는 허용한 식별자를 넣은 verify 호출을 쓴다.",
      mentions: ["최종 확인", "verify 호출"],
    },
  ],
};

const cells11 = [["프로그램", "배포 후보"], ["정상 예", "391 승인"], ["거절 예", "390 불일치"], ["정책 검사", "출처와 권한"], ["실행 통계", "행과 명령"], ["별도 측정", "시간과 메모리"], ["출력 기록", "검증한 391"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "use52-s11",
  tag: "배포",
  question: "배포 전에 무엇을 적을까?",
  scenes: [
    {
      label: "정책 검사",
      title: "정책 검사 · 출처와 권한",
      subtitle: "검증 결과와 운영 기록을 구분한다",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "**정책 검사** · 출처와 권한",
      narration: "정상 예는 391이고 거절 예는 390이다. 이어서 입력 출처와 권한을 확인하는 정책 검사를 한다.",
      mentions: ["정상 예", "거절 예", "정책 검사", "출처와 권한"],
    },
    {
      label: "별도 측정",
      title: "별도 측정 · 시간과 메모리",
      subtitle: "검증 결과와 운영 기록을 구분한다",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "**별도 측정** · 시간과 메모리",
      narration: "실행 통계에는 행과 명령 수가 남는다. 시간과 메모리는 별도 측정이 필요하다.",
      mentions: ["실행 통계", "행과 명령", "별도 측정", "시간과 메모리"],
    },
    {
      label: "출력 기록",
      title: "출력 기록 · 검증한 391",
      subtitle: "검증 결과와 운영 기록을 구분한다",
      diagram: trace(cells11),
      takeaway: "**출력 기록** · 검증한 391",
      narration: "출력 기록이 어디서 왔는지, 어떤 검사와 측정을 마쳤는지 적어 둔다.",
      mentions: ["출력 기록"],
    },
  ],
};
