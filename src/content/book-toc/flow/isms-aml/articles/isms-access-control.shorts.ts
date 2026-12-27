// 장면 1 overview, 장면 2 network-segmentation, 장면 3 db-access-control
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrPermit = recordPath([
  ["업무 권한", "조회 신청", "한 건 허용"],
  ["접속 경로", "연결 조건", "경로 승인"],
  ["조회 결과", "반출 요청", "반출 거절"],
], {
  path: ["1권 운영 기록", "2장 접근", "조회 권한"], origin: { x: 222, y: 99 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-permit", tag: "조회 권한", question: "주소 한 건을 볼 수 있다면 명단도 받을 수 있을까?",
  scenes: [
    {
      label: "업무 권한", title: "배송 문의를 한 건 받았다",
      subtitle: "업무에 필요한 범위부터 정한다",
      diagram: drawIrPermit(1, ["같은 상담 계정", "주소 한 건", "조회 허용", "고객 전체", "내려받기 금지"]),
      takeaway: "**주소 한 건**을 확인하는 일과 전체 명단을 받는 일은 권한이 다르다.",
      narration: "상담 담당자가 배송 문의를 처리한다. 해당 주문의 주소는 볼 수 있지만 모든 고객의 명단을 파일로 받을 이유는 없다. 누가 어떤 일을 하는지부터 따진다.",
      mentions: ["주소 한 건"],
    },
    {
      label: "접속 경로", title: "어디를 거쳐 접속했을까?",
      subtitle: "관리하는 기기에서 승인한 시간에 접속한다",
      diagram: drawIrPermit(2, ["접속에 필요한 조건", "기기", "회사 관리", "시간", "승인 범위"]),
      takeaway: "**회사 관리** 기기인지 확인하고 허용한 경로로만 연결한다.",
      narration: "회사에서 관리하는 단말로 승인한 시간에 접속했다. 연결이 열렸다는 기록만으로는 고객 주소를 어디까지 읽어도 되는지 알 수 없다. 이제 실제 자료를 다루는 곳에서 권한을 확인한다.",
      mentions: ["회사 관리"],
    },
    {
      label: "조회 결과", title: "실제 조회 내역은 어디에 남을까?",
      subtitle: "승인 내역과 데이터베이스 기록을 비교한다",
      diagram: drawIrPermit(3, ["같은 신청 번호", "읽은 행", "한 건", "파일 반출", "거절"]),
      takeaway: "**읽은 행**이 한 건인지, 파일 반출이 거절됐는지 기록으로 확인한다.",
      narration: "상담 요청을 처리한 직원과 데이터베이스에 접속한 서비스 계정은 다를 수 있다. 같은 요청 번호로 두 기록을 연결하고 실제 조회한 범위와 반출 결과를 대조한다.",
      mentions: ["읽은 행"],
    },
  ],
};
