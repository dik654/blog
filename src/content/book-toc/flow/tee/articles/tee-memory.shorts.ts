// 장면 1 overview, 장면 2 private-shared, 장면 3 encryption-integrity, 장면 4 platform-boundaries, 장면 5 release-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { inspection } from "../inspection.ts";

const zoom = { path: ["1권 신뢰", "1장 경계"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te03",
  tag: "메모리",
  question: "급여 내역은 언제 바뀔까?",
  scenes: [
    {
      label: "처리 공간",
      title: "실행 중인 프로그램은 급여 내역을 읽는다",
      subtitle: "기밀 가상 머신에서 파일을 연 순간",
      diagram: inspection([["신뢰한 구성", "급여 계산"], ["전용 페이지", "급여 내역"], ["CPU 안", "평문으로 계산"], ["DRAM", "암호문 저장"]], zoom),
      takeaway: "**CPU 안**에서는 계산할 값을 평문으로 읽는다",
      narration: "신뢰한 구성에서 급여 파일을 열었다. 전용 페이지의 내용을 CPU 안에서 읽고 계산한다. 이 예에서는 그 내용을 DRAM에 다시 쓸 때 암호화한다.",
      mentions: ["신뢰한 구성", "전용 페이지", "CPU 안", "DRAM"],
    },
    {
      label: "입력 검사",
      title: "추가로 도착한 자료를 검사한다",
      subtitle: "호스트와 함께 쓰는 공간에서 넘어온 한 건",
      diagram: inspection([["공유 버퍼", "급여 패킷"], ["범위 확인", "복사할 길이"], ["전용 복사본", "형식과 순번"], ["급여 기록", "통과 시 1회"]], zoom),
      takeaway: "**전용 복사본**으로 검사를 마친 뒤 한 번만 반영한다",
      narration: "공유 버퍼에서 가져올 구간의 범위 확인을 마치면 전용 복사본을 만든다. 그 사본의 길이와 형식, 순번이 맞을 때만 급여 기록을 한 번 바꾼다.",
      mentions: ["공유 버퍼", "범위 확인", "전용 복사본", "급여 기록"],
    },
    {
      label: "이전 값",
      title: "온전한 기록도 이전 버전일 수 있다",
      subtitle: "시점 2에 갱신한 뒤 시점 1의 값이 보인 경우",
      diagram: inspection([["시점 1", "기존 값"], ["시점 2", "새 값 저장"], ["시점 3", "기존 값 발견"], ["최신성 검사", "이전 값 거부"]], zoom),
      takeaway: "**최신성 검사**로 이전에 유효했던 값을 가려낸다",
      narration: "시점 1에 쓴 값을 시점 2에 갱신했다. 시점 3에 처음 값이 보인다면 최신성 검사로 이전 기록임을 확인하고 반영을 보류한다.",
      mentions: ["시점 1", "시점 2", "시점 3", "최신성 검사"],
    },
    {
      label: "소유권",
      title: "서버에서 전용 영역을 확인한다",
      subtitle: "SEV-SNP 가상 머신을 선택한 예",
      diagram: inspection([["급여 앱", "가상 머신 안"], ["SEV-SNP", "보호 단위 확인"], ["RMP", "소유권 대조"], ["공유 페이지", "입출력용"]], zoom),
      takeaway: "**공유 페이지**의 입력은 따로 확인한다",
      narration: "급여 앱이 SEV-SNP 가상 머신에서 실행된다. RMP에서 페이지 소유권을 대조하고 장치와 함께 쓰는 공유 페이지를 따로 구분한다.",
      mentions: ["급여 앱", "SEV-SNP", "RMP", "공유 페이지"],
    },
    {
      label: "복구",
      title: "응답이 늦어 같은 요청이 다시 왔다",
      subtitle: "앞선 작업을 이미 반영한 경우",
      diagram: inspection([["작업 ID", "이전과 같음"], ["처리 기록", "이미 반영"], ["추가 반영", "0회"], ["보호할 메모리", "기존 값 유지"]], zoom),
      takeaway: "**작업 ID**로 중복을 확인해 같은 급여를 두 번 반영하지 않는다",
      narration: "작업 ID에 해당하는 처리 기록이 남아 있다. 이미 끝난 작업이므로 추가 반영은 0회다. 보호할 메모리에는 앞서 확정한 값을 유지한다.",
      mentions: ["작업 ID", "처리 기록", "추가 반영", "보호할 메모리"],
    },
  ],
};
