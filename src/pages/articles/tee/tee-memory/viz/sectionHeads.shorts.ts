import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { inspection } from "../../../../../content/book-toc/flow/tee/inspection.ts";

export const PLATFORM: ShortExplainerSpec = {
  id: "te03-platform",
  tag: "보호 단위",
  question: "어느 공간까지 보호할까?",
  scenes: [
    {
      label: "SGX",
      title: "프로세스 안에서 보호할 부분을 고른다",
      subtitle: "급여를 계산하는 코드와 자료",
      diagram: inspection([["급여 앱", "프로세스"], ["인클레이브", "보호할 부분"], ["EPC", "페이지 관리"], ["운영체제", "실행 시간 배정"]]),
      takeaway: "프로세스 안의 **인클레이브**가 보호 단위다",
      narration: "급여 앱의 일부를 인클레이브에 넣는다. 보호된 페이지를 담는 영역인 EPC를 확인하고, 운영체제가 페이지 관리와 실행 시간 배정에 어떻게 관여하는지 살핀다.",
      mentions: ["급여 앱", "인클레이브", "EPC", "운영체제"],
    },
    {
      label: "SEV-SNP",
      title: "기밀 가상 머신에 속한 페이지를 찾는다",
      subtitle: "호스트와 함께 쓰는 곳도 표시한다",
      diagram: inspection([["급여 앱", "가상 머신"], ["RMP", "소유권 기록"], ["전용 페이지", "급여 계산"], ["공유 페이지", "장치 입출력"]]),
      takeaway: "**RMP**에서 페이지가 누구에게 속하는지 확인한다",
      narration: "이번에는 급여 앱을 통째로 기밀 가상 머신에서 실행한다. RMP의 소유권 기록으로 전용 페이지를 확인한다. 장치 입출력에 쓰는 공유 페이지도 별도로 표시한다.",
      mentions: ["급여 앱", "RMP", "전용 페이지", "공유 페이지"],
    },
    {
      label: "TDX",
      title: "가상 머신과 호스트 사이에 어떤 모듈이 있을까?",
      subtitle: "공유 주소와 증명 기록까지 확인한다",
      diagram: inspection([["급여 앱", "신뢰 도메인"], ["TDX 모듈", "경계 중재"], ["버전 기록", "펌웨어 포함"], ["공유 주소", "게스트 물리 주소"]]),
      takeaway: "**TDX 모듈**이 신뢰 도메인과 호스트 사이를 중재한다",
      narration: "급여 앱이 신뢰 도메인 안에서 실행된다. TDX 모듈과 펌웨어의 버전 기록을 증명 자료와 대조한다. 게스트 물리 주소 중 공유 주소도 구분한다.",
      mentions: ["급여 앱", "TDX 모듈", "버전 기록", "공유 주소"],
    },
  ],
};

export const RECOVERY: ShortExplainerSpec = {
  id: "te03-recovery",
  tag: "급여 기록",
  question: "같은 급여를 두 번 반영했을까?",
  scenes: [
    {
      label: "정상",
      title: "급여 요청 한 건을 정상적으로 처리한다",
      subtitle: "정상 처리 횟수를 확인하는 시험",
      diagram: inspection([["새 요청", "작업 ID 확인"], ["입력 검사", "통과"], ["처리 기록", "1회 확정"], ["응답", "결과 전달"]]),
      takeaway: "**처리 기록**에서 한 번만 반영했는지 확인한다",
      narration: "새 요청의 작업 ID를 확인한다. 입력 검사를 통과하고 계산까지 성공하면 한 번만 확정한다. 처리 기록을 남긴 뒤 응답을 보낸다.",
      mentions: ["새 요청", "입력 검사", "처리 기록", "응답"],
    },
    {
      label: "재요청",
      title: "응답을 기다리던 쪽에서 같은 요청을 보낸다",
      subtitle: "처리가 끝난 뒤 응답이 늦어진 경우",
      diagram: inspection([["재요청", "같은 작업 ID"], ["처리 기록", "1회 확정"], ["추가 반영", "0회"], ["응답", "중복 구분"]]),
      takeaway: "**처리 기록**이 있으면 다시 반영하지 않는다",
      narration: "응답이 늦어 재요청이 왔다. 처리 기록을 보니 같은 작업 ID로 한 번 확정했다. 중복 요청에 따른 추가 반영은 0회여야 한다.",
      mentions: ["재요청", "처리 기록", "추가 반영", "응답"],
    },
    {
      label: "중단",
      title: "페이지 전환이 끝났는지 확인할 수 없다",
      subtitle: "중단 뒤 저장한 기록과 장치 상태를 대조한다",
      diagram: inspection([["전환 중단", "복구 시작"], ["상태 기록", "소유자와 세대"], ["주소 대조", "확인 불가"], ["재사용", "보류"]]),
      takeaway: "**주소 대조**가 끝나기 전에는 페이지를 다시 쓰지 않는다",
      narration: "전환 중단 뒤 상태 기록에서 소유자와 세대를 읽었다. 주소 대조를 마칠 수 없다면 이전 연결이 남았는지 알 수 없다. 페이지 재사용을 보류한다.",
      mentions: ["전환 중단", "상태 기록", "주소 대조", "재사용"],
    },
  ],
};
