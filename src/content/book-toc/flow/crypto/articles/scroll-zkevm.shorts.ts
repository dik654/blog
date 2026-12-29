// 장면 1 overview, 장면 2 migration, 장면 3 black-box, 장면 4 case, 장면 5 chunk-execution, 장면 6 public-input, 장면 7 chunk-proof, 장면 8 batch-aggregation, 장면 9 continuity, 장면 10 bundle, 장면 11 onchain-verifier, 장면 12 runtime, 장면 13 boundary, 장면 14 release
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
    zoom: { path: ["3권 프로그램", "2부 실행 사례", "17장 자원 기록"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "use50",
  tag: "처리 기록",
  question: "거래 한 묶음을 어떻게 확인할까?",
  scenes: [
    {
      label: "시작",
      title: "한 묶음의 거래로 상태가 바뀐다",
      subtitle: "블록 하나부터 따라간다",
      diagram: trace([["요청 묶음", "L2 거래"], ["실행 전", "S₀와 Q₀"], ["재실행", "블록 처리"], ["실행 후", "S₁과 Q₁"], ["공개값", "요약한 H₁"], ["최종 확인", "L1 계약"]]),
      takeaway: "거래가 바꾼 상태를 **L1 계약**에 보고한다.",
      narration: "요청 묶음의 실행 전 기록과 실행 후 기록을 함께 요약해 L1 계약에 보낸다.",
      mentions: ["요청 묶음", "실행 전", "실행 후", "L1 계약"],
    },
    {
      label: "전환",
      title: "같은 블록을 검사하는 방식이 달라졌다",
      subtitle: "2025년 Euclid 전후",
      diagram: trace([["요청 묶음", "블록 선택"], ["예전", "2021–2024"], ["연산별 회로", "Halo2"], ["변경", "Euclid"], ["가상 머신", "OpenVM"], ["블록 실행", "Rust 코드"], ["최종 변환", "Halo2 SNARK"]]),
      takeaway: "지금은 **OpenVM**에서 블록을 실행하고 **Halo2**로 마지막 증명을 만든다.",
      narration: "Euclid 이후 가상 머신이 블록 실행을 맡는다. Halo2는 최종 변환에 쓰인다.",
      mentions: ["Halo2", "Euclid", "가상 머신", "블록 실행"],
    },
    {
      label: "입출력",
      title: "청크를 다시 실행해 32바이트를 공개한다",
      subtitle: "한 청크를 처리한다",
      diagram: trace([["요청 묶음", "청크 요청"], ["실행 자료", "상태와 코드"], ["포크", "규칙 선택"], ["게스트", "블록 처리"], ["처리 결과", "ChunkInfo"], ["직렬화", "순서 고정"], ["PI 해시", "32바이트"]]),
      takeaway: "**실행 자료**로 블록을 처리해 PI 해시만 공개한다.",
      narration: "게스트가 실행 자료를 읽고 처리 결과를 만들면 PI 해시 32바이트를 공개한다.",
      mentions: ["실행 자료", "게스트", "처리 결과", "PI 해시"],
    },
    {
      label: "사례",
      title: "잔액을 바꾸는 거래가 한 청크에 들어간다",
      subtitle: "결과를 계산해 본다",
      diagram: trace([["요청 묶음", "거래 포함"], ["이전 상태", "S₀"], ["이전 대기열", "Q₀"], ["블록", "잔액 변경"], ["새 상태", "S₁"], ["새 대기열", "Q₁"], ["청크 정보", "두 쌍 기록"]]),
      takeaway: "**S₀**에서 **S₁**로 바뀌는 동안 대기열의 처리 위치도 기록한다.",
      narration: "블록이 바꾼 새 상태와 새 대기열을 청크 정보에 남긴다.",
      mentions: ["블록", "새 상태", "새 대기열", "청크 정보"],
    },
    {
      label: "실행",
      title: "포크에 맞는 규칙으로 블록을 다시 실행한다",
      subtitle: "GalileoV2로 가정한다",
      diagram: trace([["요청 묶음", "블록을 받음"], ["이름 확인", "GalileoV2"], ["규칙 선택", "EVM"], ["검증기", "sbv 실행"], ["전후 비교", "S₀와 S₁"], ["메시지", "Q₀와 Q₁"], ["실행 결과", "출금 루트 포함"]]),
      takeaway: "**검증기**가 실행에 성공해야 다음 단계로 넘어간다.",
      narration: "이름 확인을 마친 뒤 검증기가 블록을 처리하고 실행 결과를 만든다.",
      mentions: ["이름 확인", "검증기", "실행 결과"],
    },
    {
      label: "요약",
      title: "버전이 정한 순서대로 필드를 이어 붙인다",
      subtitle: "H₁을 구성한다",
      diagram: trace([["요청 묶음", "필드 수집"], ["버전과 체인", "v와 c"], ["상태와 출금", "S₀와 S₁과 W"], ["거래 요약", "Dtx"], ["대기열", "Q₀와 Q₁"], ["블록 기록", "번호와 정보"], ["요약값", "H₁"]]),
      takeaway: "**요약값**에는 시작과 끝, 출금과 거래, 대기열의 처리 내역이 함께 반영된다.",
      narration: "버전과 체인부터 블록 기록까지 한 줄로 이어 요약값 H₁을 구한다.",
      mentions: ["버전과 체인", "블록 기록", "요약값", "H₁"],
    },
    {
      label: "프로그램",
      title: "H₁을 낸 프로그램과 설정을 대조한다",
      subtitle: "공개한 값은 같다고 가정한다",
      diagram: trace([["요청 묶음", "증명 확인"], ["청크 증명", "STARK"], ["공개 입력", "H₁"], ["실행 파일", "EXE 식별값"], ["실행 설정", "VM 식별값"], ["기댓값", "빌드 때 고정"], ["검사", "둘 다 일치"]]),
      takeaway: "**실행 파일**과 **실행 설정**을 한 쌍으로 확인한다.",
      narration: "공개 입력이 같아도 실행 파일과 실행 설정을 기댓값에 맞춰 검사한다.",
      mentions: ["공개 입력", "실행 파일", "실행 설정", "기댓값"],
    },
    {
      label: "배치",
      title: "청크 세 개를 한 배치에 담는다",
      subtitle: "청크마다 증명이 하나다",
      diagram: trace([["요청 묶음", "증명 세 개"], ["식별값", "EXE와 VM"], ["빈 목록", "거절"], ["연결 검사", "체인과 S와 Q"], ["해시 대조", "청크별 32B"], ["배치 기록", "블롭과 헤더"]]),
      takeaway: "청크의 **연결 검사** 후 공개한 바이트를 대조한다.",
      narration: "식별값과 연결 검사를 통과하면 해시 대조를 거쳐 배치 기록을 만든다.",
      mentions: ["식별값", "연결 검사", "해시 대조", "배치 기록"],
    },
    {
      label: "연결",
      title: "앞 청크의 끝과 뒤 청크의 시작을 맞춘다",
      subtitle: "청크 A 다음에 B가 온다",
      diagram: trace([["요청 묶음", "청크 한 쌍"], ["체인 ID", "둘 다 X"], ["A의 끝", "S₁과 Q₁"], ["B의 시작", "S₁과 Q₁"], ["상태 확인", "S₁ 일치"], ["대기열 확인", "Q₁ 일치"], ["연속성", "둘 다 연결"]]),
      takeaway: "같은 체인에서 **상태 확인**과 **대기열 확인**을 모두 거친다.",
      narration: "A의 끝과 B의 시작에서 상태와 대기열의 연속성을 확인한다.",
      mentions: ["A의 끝", "B의 시작", "연속성"],
    },
    {
      label: "번들",
      title: "여러 배치를 한 번에 확정할 범위를 구한다",
      subtitle: "배치 세 개를 예로 든다",
      diagram: trace([["요청 묶음", "배치 증명"], ["첫 배치", "시작 루트"], ["중간 배치", "연결 확인"], ["마지막 배치", "최종 루트"], ["번들 정보", "시작과 끝"], ["확정 거래", "L1 한 번"]]),
      takeaway: "**번들 정보**는 첫 배치의 시작과 마지막 배치의 끝을 담는다.",
      narration: "중간 배치도 연결을 확인하고 번들 정보에 시작과 끝을 기록한다.",
      mentions: ["중간 배치", "번들 정보", "시작과 끝"],
    },
    {
      label: "계약",
      title: "이더리움에서 검증할 형식으로 바꾼다",
      subtitle: "번들 한 건을 받는다",
      diagram: trace([["요청 묶음", "번들 도착"], ["변환", "SNARK"], ["검증 키", "허용한 값"], ["앱 식별값", "EXE 대조"], ["환경 식별값", "VM 대조"], ["바이트코드", "EVM 실행"], ["검증 결과", "수용 여부"]]),
      takeaway: "**검증 키**에서 복원한 두 값과 맞아야 바이트코드를 실행한다.",
      narration: "검증 키로 앱 식별값과 환경 식별값을 확인한 뒤 바이트코드를 실행한다.",
      mentions: ["검증 키", "앱 식별값", "환경 식별값", "바이트코드"],
    },
    {
      label: "처리",
      title: "조정자가 작업을 맡기고 결과를 다시 검사한다",
      subtitle: "작업 한 건을 추적한다",
      diagram: trace([["요청 묶음", "작업 생성"], ["데이터베이스", "대기 중"], ["조정자", "포크와 유형"], ["증명자", "파일 선택"], ["제출", "OpenVM 증명"], ["재검증", "libzkp"], ["작업 상태", "완료"]]),
      takeaway: "**재검증**에 성공한 뒤에야 완료로 표시한다.",
      narration: "조정자는 증명자가 제출한 결과를 재검증하고 작업 상태를 바꾼다.",
      mentions: ["조정자", "증명자", "제출", "재검증"],
    },
    {
      label: "범위",
      title: "상태 변화 외에 따로 살펴야 할 일이 있다",
      subtitle: "한 건의 결과로 알 수 있는 것",
      diagram: trace([["요청 묶음", "검증 성공"], ["확인한 내용", "S₀에서 S₁"], ["데이터 제공", "제때 받나"], ["지속성", "계속 동작하나"], ["비공개 여부", "누가 보나"], ["업그레이드", "누가 승인하나"], ["별도 확인", "운영 기록"]]),
      takeaway: "**데이터 제공**과 서비스 운영은 따로 점검한다.",
      narration: "확인한 내용은 상태 변화다. 데이터 제공과 지속성, 비공개 여부는 운영 기록도 살펴야 한다.",
      mentions: ["확인한 내용", "데이터 제공", "지속성", "비공개 여부"],
    },
    {
      label: "점검",
      title: "시험한 경로와 실행하지 않은 부분을 구분한다",
      subtitle: "2026년 11월 1일 기록",
      diagram: trace([["요청 묶음", "시험 기록"], ["공식 예제", "1건 통과"], ["연결 조건", "4건 통과"], ["전체 생성", "실행 안 함"], ["버전", "고정본"], ["비용", "단계별 측정"], ["실행 내역", "시험 범위 명시"]]),
      takeaway: "**실행 내역**에 시험한 범위와 측정 조건을 함께 남긴다.",
      narration: "공식 예제와 연결 조건에 대한 결과를 실행 내역에 남긴다. 전체 생성은 시험하지 않았다.",
      mentions: ["공식 예제", "연결 조건", "전체 생성", "실행 내역"],
    },
  ],
};
