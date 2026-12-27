import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(4권 운영과 자격) 흐름. 책 층 4권 장면(C0·R2)의 확대다.
 * 본문 대응: 목차 원장 4권의 두 부(cloud-devops-part → cloud-certs-part)와 부 요약.
 */
const ZOOM = { path: ["Cloud", "운영과 자격"], origin: { x: 66, y: 173 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone });
const P1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p1", label: "배포와 감시", role: "내보내고 지킴", x: C[1], y: R[0], tone });
const P2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "p2", label: "자격 범위", role: "빈칸 확인", x: C[1], y: R[1], tone });

export const CLOUD_VOLUME_OPERATE_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-vol-operate",
  tag: "4권 운영과 자격",
  question: "변경은 어떻게 나갈까?",
  scenes: [
    {
      label: "출발",
      title: "고친 코드가 사용자 앞에 가야 한다",
      subtitle: "4권의 흐름: 배포에서 자격까지",
      diagram: {
        nodes: [REQ("커밋만 된 상태"), P1(), P2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**는 커밋만으로 사용자에게 닿지 않는다",
      narration: "누군가 코드를 고쳐 커밋했다. 이 변경 하나가 사용자에게 가려면 빌드와 배포를 거쳐야 하고, 가는 동안 지켜볼 것도 있다.",
      mentions: ["변경 하나", "커밋"],
    },
    {
      label: "1부",
      title: "바꾸고, 내보내고, 지켜보고, 대비한다",
      subtitle: "다음 층에서 확대: 1부의 두 장",
      diagram: {
        nodes: [REQ("일부에게 먼저"), P1("accent"), P2()],
        edges: [{ from: "req", to: "p1" }],
        pulses: [{ from: "req", to: "p1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p1"],
      },
      takeaway: "**배포와 감시**로 변경이 번지는 범위를 붙잡는다",
      narration: "배포와 감시에서는 변경 하나를 일부 사용자에게 먼저 보내 지켜본 뒤 넓히거나 되돌린다. 만료와 사고에도 미리 대비한다.",
      mentions: ["배포와 감시", "변경 하나"],
    },
    {
      label: "2부",
      title: "설명해 보면 비어 있는 칸이 드러난다",
      subtitle: "다음 층에서 확대: 2부의 두 장",
      diagram: {
        nodes: [REQ("설명해 보는 대상"), P1(), P2("accent")],
        edges: [{ from: "p1", to: "p2" }],
        pulses: [{ from: "p1", to: "p2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["p2"],
      },
      takeaway: "**자격 범위**를 앞에서 본 경로에 대 본다",
      narration: "변경이 지나온 길을 직접 설명해 본다. 공식 시험의 자격 범위를 그 길에 겹치면 아직 답하지 못하는 칸이 보인다.",
      mentions: ["자격 범위", "설명", "변경"],
    },
  ],
};
