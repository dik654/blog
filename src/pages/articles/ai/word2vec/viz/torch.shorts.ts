import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #pytorch-lookup — Embedding.forward → F.embedding → torch.embedding → index_select(0, indices).
 * 숫자: indices=[2,3,3] → W[2]=[1,2,0], W[3]=[0,1,1], W[3]=[0,1,1]. 원문 대입 추적이며 PyTorch 전체 빌드 실행이 아니다.
 */
export const W2V_TORCH_SHORT: ShortExplainerSpec = {
  id: "w2v-torch",
  tag: "Word2Vec · PyTorch 조회",
  question: "PyTorch는 0을 곱하지 않고 어떻게 행을 고르나?",
  scenes: [
    {
      label: "forward",
      title: "Embedding이 ID와 표를 넘긴다",
      subtitle: "v2.13.0 원문",
      diagram: {
        nodes: [
          { id: "module", label: "Embedding", role: "forward(ID)", x: C[0], y: R[0], tone: "accent" },
          { id: "func", label: "F.embedding", role: "옵션을 처리", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "module", to: "func" }],
        pulses: [{ from: "module", to: "func", kind: "payload" }],
        highlight: ["module", "func"],
      },
      takeaway: "**Embedding.forward**가 입력 ID와 표를 넘긴다",
      narration: "Embedding.forward는 입력 ID와 표를 F.embedding에 넘긴다. 추가 정규화가 없는 기본 조건에서는 곧 다음 조회로 이어진다.",
      mentions: ["Embedding", "F.embedding"],
    },
    {
      label: "index_select",
      title: "C++에서 행을 골라 읽는다",
      subtitle: "weight.index_select(0, indices)",
      diagram: {
        nodes: [
          { id: "module", label: "Embedding", role: "forward(ID)", x: C[0], y: R[0], tone: "muted" },
          { id: "func", label: "F.embedding", role: "옵션을 처리", x: C[1], y: R[1], tone: "muted" },
          { id: "native", label: "C++ 조회", role: "torch.embedding", x: C[1], y: R[2], tone: "base" },
          { id: "select", label: "index_select", role: "0번 축에서 고름", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "module", to: "func" }, { from: "func", to: "native" }, { from: "native", to: "select" }],
        pulses: [{ from: "native", to: "select", kind: "payload" }],
        highlight: ["native", "select"],
      },
      takeaway: "곱셈이 아니라 **index_select**가 행을 고른다",
      narration: "ID가 1차원이면 C++ 조회(torch.embedding)는 weight.index_select(0, indices)를 반환한다. 0인 항을 곱하는 계산은 하지 않는다.",
      mentions: ["C++ 조회", "index_select"],
    },
    {
      label: "세 행",
      title: "ID [2, 3, 3]이면 세 줄이 나온다",
      subtitle: "같은 ID는 출력에도 두 번",
      diagram: {
        nodes: [
          { id: "select", label: "index_select", role: "0번 축에서 고름", x: C[0], y: R[0], tone: "muted" },
          { id: "native", label: "C++ 조회", role: "torch.embedding", x: C[1], y: R[0], tone: "muted" },
          { id: "ids", label: "ID 세 개", role: "[2, 3, 3]", x: C[0], y: R[1], tone: "base" },
          { id: "rows", label: "고른 세 줄", role: "[1,2,0] [0,1,1] ×2", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "ids", to: "select", dir: "none" }, { from: "select", to: "rows", dir: "none" }],
        pulses: [{ from: "ids", to: "rows", kind: "payload" }],
        highlight: ["ids", "rows"],
      },
      takeaway: "같은 ID를 두 번 요청하면 **두 번** 나온다",
      narration: "ID 세 개 [2, 3, 3]을 넣으면 고른 세 줄 W[2], W[3], W[3]이 이 순서로 나온다. 원문에 값을 대입해 추적한 결과다.",
      mentions: ["ID 세 개", "고른 세 줄"],
    },
    {
      label: "기울기 주의",
      title: "행 조회가 곧 희소 기울기는 아니다",
      subtitle: "sparse와 max_norm",
      diagram: {
        nodes: [
          { id: "ids", label: "ID 세 개", role: "[2, 3, 3]", x: C[0], y: R[0], tone: "muted" },
          { id: "rows", label: "고른 세 줄", role: "[1,2,0] [0,1,1] ×2", x: C[1], y: R[0], tone: "muted" },
          { id: "sparse", label: "sparse 옵션", role: "기본값은 False", x: C[0], y: R[1], tone: "warn" },
          { id: "maxnorm", label: "max_norm", role: "None이어야 같음", x: C[1], y: R[1], tone: "warn" },
        ],
        highlight: ["sparse", "maxnorm"],
      },
      takeaway: "기본값 **sparse=False**는 밀집 기울기 경로를 택한다",
      narration: "sparse 옵션의 sparse=True는 따로 골라야 하고, max_norm을 지정하면 조회 전에 표의 행이 줄어들 수 있다. 고정 표와 비교하려면 max_norm=None이어야 한다.",
      mentions: ["sparse 옵션", "max_norm"],
    },
  ],
};
