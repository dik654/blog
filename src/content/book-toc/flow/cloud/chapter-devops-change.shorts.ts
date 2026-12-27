import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층 흐름(4권 1부 1장, devops-change). 부 층에서 이 장이 차지한 칸의 확대다: zoom.origin이 그 칸 가운데(222, 25)다.
 * 장면 i ↔ 본문 절: devops-cicd-pipeline-operations, deploy-change-management, iac-cloud-cost (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글에 있는 값이다. position 표는 .ops-logs/flow_cloud_devops-change_contract.md와 manifest에 같은 값으로 있다.
 */
const ZOOM = { path: ["운영과 자격", "배포의 길", "바꾸고 배포"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string): ShortNode => ({ id: "req", label: "변경 하나", role, x: C[0], y: R[0], tone: "accent" });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "파이프라인", role: "꾸러미 만들기", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "단계 배포", role: "넓히고 되돌림", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "IaC와 비용", role: "장부와 청구서", x: C[0], y: R[1], tone });

export const CLOUD_CHAPTER_DEVOPS_CHANGE_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-devops-change",
  tag: "4권 1부 1장",
  question: "커밋은 어떻게 사용자에게 갈까?",
  scenes: [
    {
      label: "출발",
      title: "커밋 하나가 사용자에게 가려 한다",
      subtitle: "장의 흐름: 만들고 내보낸다",
      diagram: {
        nodes: [REQ("커밋"), S1(), S2(), S3()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**변경 하나**가 꾸러미가 되고 조금씩 퍼진다",
      narration: "커밋 형태의 변경 하나를 따라간다. 파이프라인에서 꾸러미가 되고, 단계 배포로 사용자에게 퍼지며, IaC와 비용에서 그 밑의 인프라 장부를 본다.",
      mentions: ["변경 하나", "파이프라인", "단계 배포", "IaC와 비용"],
    },
    {
      label: "빌드",
      title: "빌려 쓴 기계에서 꾸러미가 된다",
      subtitle: "CI/CD 파이프라인",
      diagram: {
        nodes: [REQ("꾸러미"), S1("accent"), S2(), S3()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**파이프라인**은 남의 것이 끼는 칸을 조여야 한다",
      narration: "파이프라인은 코드를 받고 빌드하고 테스트해 꾸러미를 만든다. 테스트 1,000개가 저마다 0.1%씩 흔들린다고 가정하면 PR이 빨간불을 볼 확률은 63.2%다.",
      mentions: ["파이프라인", "꾸러미"],
    },
    {
      label: "배포",
      title: "1%에서 100%까지 넓히며 판정한다",
      subtitle: "배포와 변경 관리",
      diagram: {
        nodes: [REQ("1→100%"), S1(), S2("accent"), S3()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**단계 배포**는 새 버전 몫을 따로 재야 한다",
      narration: "단계 배포의 가정 사례에서 5% 사용자에게 20%가 실패해도 전체 오류는 1%뿐이다. 새 버전 몫을 따로 보고 나쁘면 비율을 0으로 돌린다. 1→100%는 판정을 통과할 때만 간다.",
      mentions: ["단계 배포", "1→100%"],
    },
    {
      label: "장부",
      title: "인프라 코드는 장부와 청구서를 남긴다",
      subtitle: "IaC와 비용",
      diagram: {
        nodes: [REQ("상태와 요금"), S1(), S2(), S3("accent")],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**IaC와 비용**은 두 장부가 어긋날 때 사고가 난다",
      narration: "IaC와 비용에는 장부가 둘이다. 도구는 실제 클라우드가 아니라 상태 파일을 보고, 청구서는 늦게 온다. 가정한 10TB 백업은 NAT 관문 처리 요금만 604.16달러다.",
      mentions: ["IaC와 비용"],
    },
  ],
};
