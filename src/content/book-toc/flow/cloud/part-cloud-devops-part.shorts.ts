import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(4권 1부 코드가 사용자에게 가는 길) 흐름. 권 층 1부 장면(C1·R0)의 확대다.
 * 본문 대응: 목차 원장의 두 장(devops-change → devops-watch).
 */
const ZOOM = { path: ["Cloud", "운영과 자격", "배포의 길"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "바꾸고 배포", role: "파이프라인", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "감시와 대비", role: "울림·만료", x: C[1], y: R[1], tone });

export const CLOUD_PART_DEVOPS_PART_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-devops",
  tag: "1부 배포의 길",
  question: "이 변경은 안전할까?",
  scenes: [
    {
      label: "문제",
      title: "작은 파일 하나가 전체에 퍼질 수 있다",
      subtitle: "1부의 흐름: 내보내고 지켜본다",
      diagram: {
        nodes: [REQ("아직 안 나감"), C1(), C2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**가 어디까지 번질지 먼저 정한다",
      narration: "2025년 11월 Cloudflare에서는 규칙 파일이 두 배로 커진 채 전체 네트워크에 깔렸다. 변경 하나라도 코드와 다른 길로 나가면 문을 건너뛸 수 있다.",
      mentions: ["변경 하나"],
    },
    {
      label: "1장",
      title: "파이프라인을 지나 일부부터 나간다",
      subtitle: "다음 층에서 확대: 1장의 세 글",
      diagram: {
        nodes: [REQ("일부에게 먼저"), C1("accent"), C2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**바꾸고 배포**할 때 되돌릴 길을 함께 둔다",
      narration: "바꾸고 배포하는 길에서 변경은 파이프라인의 빌드와 테스트를 거친다. 일부에게 먼저 보내 보고 넓히거나 되돌리며, 인프라 코드와 비용도 함께 살핀다.",
      mentions: ["바꾸고 배포", "파이프라인", "변경"],
    },
    {
      label: "2장",
      title: "나간 뒤에는 울림과 만료를 지켜본다",
      subtitle: "다음 층에서 확대: 2장의 네 글",
      diagram: {
        nodes: [REQ("사용자 앞에 있음"), C1(), C2("accent"), { id: "exp", label: "인증서 만료", role: "배포 없이 멈춤", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2", "exp"],
      },
      takeaway: "**감시와 대비**는 아무것도 안 바꾼 날에도 필요하다",
      narration: "나간 변경은 지표와 알림으로 지켜본다. 2020년 2월 Teams처럼 배포가 없어도 인증서 만료로 로그인이 멈추므로, 감시와 대비에는 만료 목록과 사고 대응이 든다.",
      mentions: ["감시와 대비", "만료", "변경"],
    },
  ],
};
