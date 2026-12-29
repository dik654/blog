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

const cells2 = [["요청 묶음", "블록 선택"], ["예전", "2021–2024"], ["연산별 회로", "Halo2"], ["변경", "Euclid"], ["가상 머신", "OpenVM"], ["블록 실행", "Rust 코드"], ["최종 변환", "Halo2 SNARK"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use50-s2",
  tag: "전환",
  question: "언제 무엇이 바뀌었을까?",
  scenes: [
    {
      label: "변경",
      title: "변경 · Euclid",
      subtitle: "2025년 Euclid 전후",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**변경** · Euclid",
      narration: "예전에는 EVM 명령마다 연산별 회로가 있었다. Euclid에서 이 방식이 바뀌었다.",
      mentions: ["예전", "연산별 회로", "Euclid"],
    },
    {
      label: "블록 실행",
      title: "블록 실행 · Rust 코드",
      subtitle: "2025년 Euclid 전후",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**블록 실행** · Rust 코드",
      narration: "이제 OpenVM 가상 머신에서 블록 실행을 검사하는 Rust 코드를 돌린다.",
      mentions: ["가상 머신", "OpenVM", "블록 실행", "Rust 코드"],
    },
    {
      label: "최종 변환",
      title: "최종 변환 · Halo2 SNARK",
      subtitle: "2025년 Euclid 전후",
      diagram: trace(cells2),
      takeaway: "**최종 변환** · Halo2 SNARK",
      narration: "Halo2라는 이름이 최종 변환에도 나온다. 처음과 맡은 일이 다르다.",
      mentions: ["Halo2", "최종 변환"],
    },
  ],
};

const cells3 = [["요청 묶음", "청크 요청"], ["실행 자료", "상태와 코드"], ["포크", "규칙 선택"], ["게스트", "블록 처리"], ["처리 결과", "ChunkInfo"], ["직렬화", "순서 고정"], ["PI 해시", "32바이트"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "use50-s3",
  tag: "입출력",
  question: "무엇을 받아 무엇을 낼까?",
  scenes: [
    {
      label: "게스트",
      title: "게스트 · 블록 처리",
      subtitle: "한 청크를 처리한다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**게스트** · 블록 처리",
      narration: "실행 자료에는 블록과 상태, 코드가 있다. 게스트는 지정한 포크에 따라 실행한다.",
      mentions: ["실행 자료", "포크", "게스트"],
    },
    {
      label: "직렬화",
      title: "직렬화 · 순서 고정",
      subtitle: "한 청크를 처리한다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**직렬화** · 순서 고정",
      narration: "처리 결과인 ChunkInfo를 정한 순서에 따라 직렬화한다.",
      mentions: ["처리 결과", "ChunkInfo", "직렬화"],
    },
    {
      label: "PI 해시",
      title: "PI 해시 · 32바이트",
      subtitle: "한 청크를 처리한다",
      diagram: trace(cells3),
      takeaway: "**PI 해시** · 32바이트",
      narration: "PI 해시가 차지하는 크기는 32바이트다. 원래 실행 자료와 구별한다.",
      mentions: ["실행 자료", "PI 해시", "32바이트"],
    },
  ],
};

const cells4 = [["요청 묶음", "거래 포함"], ["이전 상태", "S₀"], ["이전 대기열", "Q₀"], ["블록", "잔액 변경"], ["새 상태", "S₁"], ["새 대기열", "Q₁"], ["청크 정보", "두 쌍 기록"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use50-s4",
  tag: "사례",
  question: "거래가 바꾼 값은 무엇일까?",
  scenes: [
    {
      label: "블록",
      title: "블록 · 잔액 변경",
      subtitle: "결과를 계산해 본다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**블록** · 잔액 변경",
      narration: "이전 상태 S₀와 이전 대기열 Q₀에서 시작한다. 블록 안의 거래가 잔액을 바꾼다.",
      mentions: ["이전 상태", "S₀", "이전 대기열", "Q₀"],
    },
    {
      label: "새 대기열",
      title: "새 대기열 · Q₁",
      subtitle: "결과를 계산해 본다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**새 대기열** · Q₁",
      narration: "청크 처리를 마치면 새 상태는 S₁이고 새 대기열의 해시는 Q₁이다.",
      mentions: ["새 상태", "S₁", "새 대기열", "Q₁"],
    },
    {
      label: "청크 정보",
      title: "청크 정보 · 두 쌍 기록",
      subtitle: "결과를 계산해 본다",
      diagram: trace(cells4),
      takeaway: "**청크 정보** · 두 쌍 기록",
      narration: "청크 정보에는 실행 전후의 상태와 메시지 기록을 함께 담는다.",
      mentions: ["청크 정보"],
    },
  ],
};

const cells5 = [["요청 묶음", "블록을 받음"], ["이름 확인", "GalileoV2"], ["규칙 선택", "EVM"], ["검증기", "sbv 실행"], ["전후 비교", "S₀와 S₁"], ["메시지", "Q₀와 Q₁"], ["실행 결과", "출금 루트 포함"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "use50-s5",
  tag: "실행",
  question: "누가 결과를 계산할까?",
  scenes: [
    {
      label: "검증기",
      title: "검증기 · sbv 실행",
      subtitle: "GalileoV2로 가정한다",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**검증기** · sbv 실행",
      narration: "이름 확인과 규칙 선택을 마치면 sbv 검증기를 실행한다.",
      mentions: ["이름 확인", "규칙 선택", "검증기"],
    },
    {
      label: "메시지",
      title: "메시지 · Q₀와 Q₁",
      subtitle: "GalileoV2로 가정한다",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**메시지** · Q₀와 Q₁",
      narration: "상태를 전후 비교하고 메시지를 어디까지 처리했는지도 기록한다.",
      mentions: ["전후 비교", "메시지"],
    },
    {
      label: "실행 결과",
      title: "실행 결과 · 출금 루트 포함",
      subtitle: "GalileoV2로 가정한다",
      diagram: trace(cells5),
      takeaway: "**실행 결과** · 출금 루트 포함",
      narration: "실행 결과에 출금 루트도 포함한다. 실행이 실패하면 다음 단계로 넘어가지 않는다.",
      mentions: ["실행 결과"],
    },
  ],
};

const cells6 = [["요청 묶음", "필드 수집"], ["버전과 체인", "v와 c"], ["상태와 출금", "S₀와 S₁과 W"], ["거래 요약", "Dtx"], ["대기열", "Q₀와 Q₁"], ["블록 기록", "번호와 정보"], ["요약값", "H₁"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use50-s6",
  tag: "요약",
  question: "H₁은 무엇을 담을까?",
  scenes: [
    {
      label: "거래 요약",
      title: "거래 요약 · Dtx",
      subtitle: "H₁을 구성한다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**거래 요약** · Dtx",
      narration: "버전과 체인, 상태와 출금, 거래 요약 순으로 기록한다.",
      mentions: ["버전과 체인", "상태와 출금", "거래 요약"],
    },
    {
      label: "블록 기록",
      title: "블록 기록 · 번호와 정보",
      subtitle: "H₁을 구성한다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**블록 기록** · 번호와 정보",
      narration: "대기열 해시 다음에 첫 블록 번호와 각 블록 기록을 붙인다.",
      mentions: ["대기열", "블록 기록"],
    },
    {
      label: "요약값",
      title: "요약값 · H₁",
      subtitle: "H₁을 구성한다",
      diagram: trace(cells6),
      takeaway: "**요약값** · H₁",
      narration: "이 순서대로 이어 붙인 바이트에서 요약값 H₁을 계산한다.",
      mentions: ["요약값", "H₁"],
    },
  ],
};

const cells7 = [["요청 묶음", "증명 확인"], ["청크 증명", "STARK"], ["공개 입력", "H₁"], ["실행 파일", "EXE 식별값"], ["실행 설정", "VM 식별값"], ["기댓값", "빌드 때 고정"], ["검사", "둘 다 일치"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "use50-s7",
  tag: "프로그램",
  question: "어떤 프로그램이 실행됐을까?",
  scenes: [
    {
      label: "실행 파일",
      title: "실행 파일 · EXE 식별값",
      subtitle: "공개한 값은 같다고 가정한다",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "**실행 파일** · EXE 식별값",
      narration: "청크 증명에서 공개 입력 H₁을 읽고 실행 파일의 식별값을 확인한다.",
      mentions: ["청크 증명", "공개 입력", "H₁", "실행 파일"],
    },
    {
      label: "기댓값",
      title: "기댓값 · 빌드 때 고정",
      subtitle: "공개한 값은 같다고 가정한다",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**기댓값** · 빌드 때 고정",
      narration: "실행 설정도 빌드할 때 정한 기댓값과 대조한다.",
      mentions: ["실행 설정", "기댓값"],
    },
    {
      label: "검사",
      title: "검사 · 둘 다 일치",
      subtitle: "공개한 값은 같다고 가정한다",
      diagram: trace(cells7),
      takeaway: "**검사** · 둘 다 일치",
      narration: "두 식별값 검사에 모두 통과해야 이 프로그램의 실행으로 받아들인다.",
      mentions: ["검사"],
    },
  ],
};

const cells9 = [["요청 묶음", "청크 한 쌍"], ["체인 ID", "둘 다 X"], ["A의 끝", "S₁과 Q₁"], ["B의 시작", "S₁과 Q₁"], ["상태 확인", "S₁ 일치"], ["대기열 확인", "Q₁ 일치"], ["연속성", "둘 다 연결"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "use50-s9",
  tag: "연결",
  question: "어디에서 이어질까?",
  scenes: [
    {
      label: "B의 시작",
      title: "B의 시작 · S₁과 Q₁",
      subtitle: "청크 A 다음에 B가 온다",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**B의 시작** · S₁과 Q₁",
      narration: "체인 ID가 같은 A와 B를 고른다. A의 끝이 B의 시작과 맞아야 한다.",
      mentions: ["체인 ID", "A의 끝", "B의 시작"],
    },
    {
      label: "대기열 확인",
      title: "대기열 확인 · Q₁ 일치",
      subtitle: "청크 A 다음에 B가 온다",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**대기열 확인** · Q₁ 일치",
      narration: "상태 확인에는 S₁, 대기열 확인에는 Q₁을 쓴다.",
      mentions: ["상태 확인", "대기열 확인"],
    },
    {
      label: "연속성",
      title: "연속성 · 둘 다 연결",
      subtitle: "청크 A 다음에 B가 온다",
      diagram: trace(cells9),
      takeaway: "**연속성** · 둘 다 연결",
      narration: "두 값이 모두 맞으면 상태와 메시지의 연속성을 확인할 수 있다.",
      mentions: ["연속성"],
    },
  ],
};

const cells11 = [["요청 묶음", "번들 도착"], ["변환", "SNARK"], ["검증 키", "허용한 값"], ["앱 식별값", "EXE 대조"], ["환경 식별값", "VM 대조"], ["바이트코드", "EVM 실행"], ["검증 결과", "수용 여부"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "use50-s11",
  tag: "계약",
  question: "어느 키와 대조할까?",
  scenes: [
    {
      label: "앱 식별값",
      title: "앱 식별값 · EXE 대조",
      subtitle: "번들 한 건을 받는다",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "**앱 식별값** · EXE 대조",
      narration: "이더리움에서 검사할 수 있는 SNARK로 변환한다. 신뢰하는 검증 키로 앱 식별값을 대조한다.",
      mentions: ["변환", "SNARK", "검증 키", "앱 식별값"],
    },
    {
      label: "바이트코드",
      title: "바이트코드 · EVM 실행",
      subtitle: "번들 한 건을 받는다",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "**바이트코드** · EVM 실행",
      narration: "환경 식별값도 같을 때만 EVM 바이트코드를 실행한다.",
      mentions: ["환경 식별값", "바이트코드"],
    },
    {
      label: "검증 결과",
      title: "검증 결과 · 수용 여부",
      subtitle: "번들 한 건을 받는다",
      diagram: trace(cells11),
      takeaway: "**검증 결과** · 수용 여부",
      narration: "검증 결과로 수용 여부를 판단한다. 검증 키를 제출자가 고르게 해서는 안 된다.",
      mentions: ["검증 키", "검증 결과", "수용 여부"],
    },
  ],
};

const cells12 = [["요청 묶음", "작업 생성"], ["데이터베이스", "대기 중"], ["조정자", "포크와 유형"], ["증명자", "파일 선택"], ["제출", "OpenVM 증명"], ["재검증", "libzkp"], ["작업 상태", "완료"]] as const;

export const SECTION_12: ShortExplainerSpec = {
  id: "use50-s12",
  tag: "처리",
  question: "언제 완료로 표시할까?",
  scenes: [
    {
      label: "증명자",
      title: "증명자 · 파일 선택",
      subtitle: "작업 한 건을 추적한다",
      diagram: trace(cells12.slice(0, 4)),
      takeaway: "**증명자** · 파일 선택",
      narration: "데이터베이스에 있는 대기 작업을 조정자가 배분한다. 증명자는 필요한 파일을 고른다.",
      mentions: ["데이터베이스", "조정자", "증명자"],
    },
    {
      label: "재검증",
      title: "재검증 · libzkp",
      subtitle: "작업 한 건을 추적한다",
      diagram: trace(cells12.slice(0, 6)),
      takeaway: "**재검증** · libzkp",
      narration: "OpenVM 증명을 만들어 제출하면 조정자가 libzkp로 재검증한다.",
      mentions: ["조정자", "제출", "OpenVM 증명", "재검증"],
    },
    {
      label: "작업 상태",
      title: "작업 상태 · 완료",
      subtitle: "작업 한 건을 추적한다",
      diagram: trace(cells12),
      takeaway: "**작업 상태** · 완료",
      narration: "재검증을 통과해야 작업 상태가 완료로 바뀐다.",
      mentions: ["재검증", "작업 상태", "완료"],
    },
  ],
};

const cells13 = [["요청 묶음", "검증 성공"], ["확인한 내용", "S₀에서 S₁"], ["데이터 제공", "제때 받나"], ["지속성", "계속 동작하나"], ["비공개 여부", "누가 보나"], ["업그레이드", "누가 승인하나"], ["별도 확인", "운영 기록"]] as const;

export const SECTION_13: ShortExplainerSpec = {
  id: "use50-s13",
  tag: "범위",
  question: "어디까지 알 수 있을까?",
  scenes: [
    {
      label: "지속성",
      title: "지속성 · 계속 동작하나",
      subtitle: "한 건의 결과로 알 수 있는 것",
      diagram: trace(cells13.slice(0, 4)),
      takeaway: "**지속성** · 계속 동작하나",
      narration: "상태 변화는 검증했지만 데이터 제공과 서비스 지속성은 별개의 문제다.",
      mentions: ["데이터 제공", "지속성"],
    },
    {
      label: "업그레이드",
      title: "업그레이드 · 누가 승인하나",
      subtitle: "한 건의 결과로 알 수 있는 것",
      diagram: trace(cells13.slice(0, 6)),
      takeaway: "**업그레이드** · 누가 승인하나",
      narration: "비공개 여부와 업그레이드 승인 절차도 별도로 살핀다.",
      mentions: ["비공개 여부", "업그레이드"],
    },
    {
      label: "별도 확인",
      title: "별도 확인 · 운영 기록",
      subtitle: "한 건의 결과로 알 수 있는 것",
      diagram: trace(cells13),
      takeaway: "**별도 확인** · 운영 기록",
      narration: "운영 기록과 배포 이력을 함께 봐야 서비스에 관한 질문에 답할 수 있다.",
      mentions: ["운영 기록"],
    },
  ],
};

const cells14 = [["요청 묶음", "시험 기록"], ["공식 예제", "1건 통과"], ["연결 조건", "4건 통과"], ["전체 생성", "실행 안 함"], ["버전", "고정본"], ["비용", "단계별 측정"], ["실행 내역", "시험 범위 명시"]] as const;

export const SECTION_14: ShortExplainerSpec = {
  id: "use50-s14",
  tag: "점검",
  question: "실제로 무엇을 시험했을까?",
  scenes: [
    {
      label: "전체 생성",
      title: "전체 생성 · 실행 안 함",
      subtitle: "2026년 11월 1일 기록",
      diagram: trace(cells14.slice(0, 4)),
      takeaway: "**전체 생성** · 실행 안 함",
      narration: "공식 예제 1건과 연결 조건 4건을 시험했다. 전체 생성 과정은 실행하지 않았다.",
      mentions: ["공식 예제", "연결 조건", "전체 생성"],
    },
    {
      label: "비용",
      title: "비용 · 단계별 측정",
      subtitle: "2026년 11월 1일 기록",
      diagram: trace(cells14.slice(0, 6)),
      takeaway: "**비용** · 단계별 측정",
      narration: "성능을 비교하려면 버전을 고정하고 비용을 단계별로 측정해야 한다.",
      mentions: ["버전", "비용"],
    },
    {
      label: "실행 내역",
      title: "실행 내역 · 시험 범위 명시",
      subtitle: "2026년 11월 1일 기록",
      diagram: trace(cells14),
      takeaway: "**실행 내역** · 시험 범위 명시",
      narration: "실행 내역에는 시험한 조건과 수행하지 않은 범위를 함께 적는다.",
      mentions: ["실행 내역"],
    },
  ],
};
