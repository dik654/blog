import type { CodeRef } from "@/components/code/types";
import composeYaml from "./codebase/giwa-node/docker-compose.yaml?raw";

export const codeRefs: Record<string, CodeRef> = {
  "giwa-node-compose": {
    path: "docker-compose.yaml · GIWA node v0.6.1",
    code: composeYaml,
    lang: "yaml",
    highlight: [4, 61],
    desc: "GIWA 노드 v0.6.1의 Compose 정의다. JWT 생성기, 실행 계층 op-reth v2.3.3, 롤업 계층 op-node v1.19.5의 연결 순서와 공유 비밀값을 확인할 수 있다.",
    annotations: [
      {
        lines: [4, 13],
        color: "amber",
        note: "JWT 비밀값이 없거나 비어 있을 때만 새로 만들고 두 서비스가 같은 볼륨에서 읽는다.",
      },
      {
        lines: [14, 38],
        color: "emerald",
        note: "execution 서비스가 op-reth v2.3.3을 빌드하고 JSON-RPC와 Engine API, P2P, 상태 측정값을 제공한다.",
      },
      {
        lines: [39, 61],
        color: "sky",
        note: "consensus 서비스는 op-node v1.19.5를 빌드한다. execution 서비스가 시작되면 같은 환경 설정과 JWT 볼륨을 쓴다.",
      },
    ],
  },
};
