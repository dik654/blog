// 장면 1 overview, 장면 2 namespace, 장면 3 cgroup, 장면 4 attack-path, 장면 5 container-root
// 12장 흐름의 "승인·격리" 칸에서 갈라지는 글. 구체물은 agent 프로세스 하나이고 값은 본문의 예시다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { sandboxFlow } from "../../../../../pages/articles/ai/shared/sandbox-flow.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sbx-process",
  ...sandboxFlow({
  tag: "12장 갈라짐",
  question: "컨테이너는 무엇을 나눌까?",
  path: ["3권 에이전트", "12장 승인·격리", "갈라진 글"],
  nodes: {
    ch: ["승인·격리", "12장 흐름의 칸", 0, 0, "muted"],
    proc: ["프로세스 하나", "agent 실행", 0, 1],
    ns: ["namespace", "PID 12로 보임", 1, 1],
    cg: ["cgroup", "memory 2 GiB", 1, 2],
    path: ["열린 경로", "token·외부 전송", 0, 2, "warn"],
    root: ["UID 0", "host root 아님", 0, 3],
  },
  edges: [["ch", "proc", true], ["proc", "ns"], ["ns", "cg"], ["cg", "path"], ["path", "root"]],
  scenes: [
    ["출발", "컨테이너도 host 커널 위의 프로세스다", "00절 · 보이는 것과 쓰는 양", "ch proc",
      "**프로세스 하나**에 제한을 얹은 것이 컨테이너다",
      "12장 흐름의 승인·격리 칸에서 갈라진 글이다. 벽 안쪽을 들여다보면 별도 컴퓨터가 아니라 프로세스 하나가 있고, 일반 runc 컨테이너라면 host 커널을 함께 쓴다.",
      ["승인·격리", "프로세스 하나"]],
    ["이름", "namespace는 보이는 목록을 바꾼다", "01절 · 보이는 이름", "ch proc ns",
      "**namespace**는 보이는 것만 바꾸고 양은 막지 않는다",
      "같은 프로세스가 host에서는 PID 43120인데 namespace 안에서는 PID 12로 보이고, 전체 mount 대신 /workspace만 보일 수 있다.",
      ["namespace", "PID 12"]],
    ["사용량", "cgroup은 쓸 수 있는 양을 잰다", "02절 · 예산", "ch proc ns cg",
      "**cgroup**은 양을 제한할 뿐 목적지는 정하지 않는다",
      "이번에는 cgroup이 프로세스 묶음의 사용량을 세고 상한을 건다. 예에서는 memory 2 GiB 가운데 1.5 GiB를 써서 0.5 GiB가 남는다.",
      ["cgroup", "2 GiB"]],
    ["경로", "신호가 결과까지 이어지는지 본다", "03절 · 공격 경로", "ch proc ns cg path",
      "**열린 경로**는 edge가 모두 가능할 때만 완성된다",
      "파일 읽기 같은 신호 하나로는 아직 피해가 아니다. token·route·mount가 열린 채 외부 전송까지 이어질 때 열린 경로가 되고, 중간 하나를 막으면 그 경로는 끊긴다.",
      ["열린 경로", "token", "외부 전송"]],
    ["권한", "UID 0이 곧 host root는 아니다", "04절 · 권한 경계", "ch proc ns cg path root",
      "**UID 0** 하나로 안전도 침해도 단정하지 않는다",
      "컨테이너 안의 UID 0은 host root 아님이 맞다. 그래도 hostPath와 과도한 capability가 열려 있고 runtime 탈출까지 성공하면 host 자원에 미치는 영향이 커진다.",
      ["UID 0", "host root 아님"]],
  ],
  }),
};
