// 장면 1 overview, 장면 2 service-account-token, 장면 3 egress, 장면 4 writable-surface, 장면 5 control-matrix
// 12장 흐름의 "승인·격리" 칸에서 갈라지는 글. 구체물은 img-job-91 Pod 하나다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { sandboxFlow } from "../../../../../pages/articles/ai/shared/sandbox-flow.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sbx-deploy",
  ...sandboxFlow({
  tag: "12장 갈라짐",
  question: "남은 효과는 누가 막을까?",
  path: ["3권 에이전트", "12장 승인·격리", "갈라진 글"],
  nodes: {
    ch: ["승인·격리", "12장 흐름의 칸", 0, 0, "muted"],
    pod: ["img-job-91", "격리한 Pod", 0, 1],
    api: ["API server", "Secret은 403", 1, 0],
    net: ["egress 정책", "metadata IP 차단", 1, 1],
    work: ["/work", "Pod 수명", 0, 2, "store"],
    table: ["통제 행렬", "판단자와 종료", 1, 2],
  },
  edges: [["ch", "pod", true], ["pod", "net"]],
  scenes: [
    ["남은 효과", "격리한 Pod도 밖에 흔적을 남긴다", "00절 · 런타임 밖", "ch pod",
      "**img-job-91**의 효과는 런타임 이름만으로 닫히지 않는다",
      "12장 흐름의 승인·격리 칸에서 갈라진 글이다. img-job-91은 샌드박스 안에서 돌아도 API를 읽을 자격증명, 결과를 내보낼 네트워크, 파일을 쓸 공간을 쥐고 있다.",
      ["승인·격리", "img-job-91"]],
    ["신원", "토큰 확인과 권한 확인은 따로다", "01절 · API 동작", "ch pod api",
      "**API server**는 인증 뒤에 요청 동작을 다시 본다",
      "API server는 토큰으로 누구인지 확인한 다음 RBAC 규칙을 대조한다. 같은 토큰이라도 자기 Job 조회는 통과하고 Secret 조회는 거절된다.",
      ["API server", "Secret"]],
    ["통신", "어디로 보낼지는 네트워크가 정한다", "02절 · 목적지 연결", "ch pod api net",
      "**egress 정책**이 허용한 목적지만 연결된다",
      "결과 업로드는 Kubernetes API가 아니라 egress 정책을 지난다. object gateway로 가는 연결은 열고 metadata IP로 가는 연결은 막는다.",
      ["egress 정책", "metadata IP"]],
    ["쓰기", "컨테이너 종료와 Pod 삭제는 다르다", "03절 · 쓰기 공간과 수명", "ch pod api net work",
      "**/work**의 파일은 Pod가 삭제될 때 정리된다",
      "루트 파일시스템은 읽기 전용이고 쓸 수 있는 곳은 /work뿐이다. 컨테이너가 끝나도 Pod가 남아 있으면 파일도 남는다.",
      ["/work"]],
    ["정리", "효과마다 판단자와 종료를 적는다", "04절 · 상태 소유권", "ch pod api net work table",
      "**통제 행렬**은 효과마다 누가 정하는지 잇는다",
      "마지막에는 API 동작, 외부 통신, 임시 파일, 외부 결과를 각각 누가 허용하고 무엇을 보고 언제 사라지는지 통제 행렬 한 줄씩으로 남긴다.",
      ["통제 행렬"]],
  ],
  }),
};
