/** 본문 대응: #cgroup, #container-root 절 머리 그림. 값은 본문의 예시다. */
import { sandboxFlow } from "../../shared/sandbox-flow.ts";

export const SBX_CGROUP = {
  id: "sbx-cgroup",
  ...sandboxFlow({
  tag: "cgroup 예산",
  question: "얼마나 더 쓸 수 있나?",
  nodes: {
    group: ["프로세스 묶음", "cgroup 하나", 0, 0],
    limit: ["허용 상한", "2 GiB", 0, 1],
    use: ["현재 사용", "1.5 GiB", 1, 1],
    head: ["남은 양", "0.5 GiB", 1, 2],
    over: ["초과 관측", "2.2 GiB → 0", 0, 2, "warn"],
  },
  edges: [["group", "limit"], ["limit", "use"], ["use", "head"], ["head", "over", true]],
  scenes: [
    ["상한", "묶음마다 상한이 정해진다", "memory 예", "group limit",
      "**허용 상한**은 프로세스 묶음 단위로 건다",
      "프로세스 묶음 하나에 memory 허용 상한 2 GiB를 걸었다고 하자.",
      ["프로세스 묶음", "허용 상한"]],
    ["남은 양", "상한에서 사용량을 뺀다", "2 − 1.5", "group limit use head",
      "**남은 양**은 상한에서 현재 사용을 뺀 값이다",
      "현재 사용이 1.5 GiB라면 새 작업에 남은 양은 0.5 GiB다.",
      ["현재 사용", "남은 양"]],
    ["초과", "음수는 0으로 자른다", "2.2 GiB가 관측되면", "group limit use head over",
      "**초과 관측**을 음수 예산으로 읽지 않는다",
      "사용량이 2.2 GiB로 읽히는 초과 관측이 나와도 남은 예산은 -0.2 GiB가 아니라 0이다.",
      ["초과 관측"]],
  ],
  }),
};

export const SBX_ROOT = {
  id: "sbx-root",
  ...sandboxFlow({
  tag: "권한 경계",
  question: "UID 0은 얼마나 위험할까?",
  nodes: {
    uid: ["UID 0", "컨테이너 안", 0, 0],
    gate: ["세 가지 관문", "capability 등", 1, 0],
    host: ["host 자원", "관리 권한 별개", 0, 1],
    open: ["열린 mount", "과한 capability", 0, 2, "warn"],
    blast: ["영향 확대", "탈출 성공 시", 1, 2, "warn"],
  },
  edges: [["uid", "host", true], ["open", "blast"]],
  scenes: [
    ["구분", "안의 0번과 host 관리자는 다르다", "출발", "uid host",
      "**UID 0**이 곧 host 자원의 주인은 아니다",
      "컨테이너 안에서 UID 0이어도 host 자원을 관리하는 권한과는 구분된다.",
      ["UID 0", "host 자원"]],
    ["관문", "사이에 무엇이 서 있는지 본다", "namespace·capability·mount", "uid host gate",
      "**세 가지 관문**을 함께 봐야 한다",
      "둘 사이에는 namespace, capability, mount라는 세 가지 관문이 있다.",
      ["세 가지 관문", "capability"]],
    ["확대", "열린 연결이 피해 범위를 키운다", "조건이 겹칠 때", "uid host gate open blast",
      "**열린 mount**와 탈출이 겹치면 영향이 커진다",
      "hostPath 같은 열린 mount와 과한 capability가 있고 runtime 탈출까지 성공하면 영향 확대로 이어진다. runAsNonRoot만으로는 나머지 통제를 대신하지 못한다.",
      ["열린 mount", "영향 확대"]],
  ],
  }),
};
