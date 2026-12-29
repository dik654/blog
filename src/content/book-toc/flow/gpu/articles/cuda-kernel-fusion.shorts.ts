// 장면 1 overview, 장면 2 small-fusion, 장면 3 megakernel, 장면 4 flash-attention, 장면 5 kernel-stack, 장면 6 release-gate
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["2권 GPU 실행", "데이터 이동", "중간값"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp26-main", tag: "중간값", question: "커널 세 개를 합치면 왜 128MiB를 덜 주고받을까?",
  scenes: [
    {
      label: "입출력", title: "세 커널의 요청량은 192MiB다", subtitle: "커널 세 개는 몇 바이트를 옮길까?",
      diagram: { ...draw([["입력 배열", "32MiB"], ["한 커널", "32 + 32MiB"], ["세 커널", "192MiB"], ["합친 커널", "64MiB"]]), zoom },
      takeaway: "합친 커널은 64MiB만 요청한다",
      narration: "한 커널이 32MiB를 읽고 같은 양을 쓴다. 합친 커널은 처음 읽고 끝에 쓴다. 중간값을 레지스터로 넘기면 요청량이 128MiB 준다.",
      mentions: ["32MiB", "한 커널", "합친 커널", "64MiB"],
    },
    {
      label: "경계", title: "젤루를 거쳐 값을 넘긴다", subtitle: "어느 값을 저장하지 않아도 될까?",
      diagram: { ...draw([["입력 배열", "32MiB"], ["크기 조절", "첫 중간값"], ["젤루", "둘째 중간값"], ["범위 제한", "마지막에 저장"]]), zoom },
      takeaway: "범위 제한까지 마치고 한 번 쓴다",
      narration: "크기 조절을 마친 원소를 바로 다음 계산에 쓴다. 젤루를 거쳐 범위 제한까지 레지스터에서 마친 뒤 결과를 한 번 쓴다.",
      mentions: ["크기 조절", "젤루", "범위 제한"],
    },
    {
      label: "자원", title: "72개씩 쓰면 한 블록에 18,432개다", subtitle: "한 블록에 레지스터가 몇 개 들까?",
      diagram: { ...draw([["입력 배열", "256스레드"], ["32개씩", "블록당 8192개"], ["72개씩", "블록당 18432개"], ["상한", "8 → 3블록"]]), zoom },
      takeaway: "상한이 8블록에서 3블록으로 준다",
      narration: "256스레드가 32개씩 쓰면 한 블록에 8,192개가 든다. 레지스터 65,536개만 따지면 72개씩 쓸 때 상한은 3블록이다.",
      mentions: ["256스레드", "32개씩", "72개씩", "상한"],
    },
    {
      label: "타일", title: "다음 타일에서 부분 출력을 고친다", subtitle: "점수 행렬 전체를 써야 할까?",
      diagram: { ...draw([["입력 배열", "Q 한 줄"], ["첫 타일", "K와 V 일부"], ["다음 타일", "기준 갱신"], ["출력 O", "한 줄 저장"]]), zoom },
      takeaway: "출력 O만 HBM에 남긴다",
      narration: "첫 타일의 점수로 최댓값과 지수의 합을 구한다. 다음 타일까지 반영하며 부분 출력을 고친다. 한 줄을 마치면 출력 O만 쓴다.",
      mentions: ["첫 타일", "다음 타일", "출력 O"],
    },
    {
      label: "구현", title: "CuTe로 타일의 배치를 정한다", subtitle: "어디까지 직접 정할까?",
      diagram: { ...draw([["입력 배열", "같은 계산"], ["CUDA", "스레드와 주소"], ["CuTe", "타일과 배치"], ["Triton", "값의 블록"]]), zoom },
      takeaway: "Triton으로 값의 블록을 다룬다",
      narration: "CUDA C++로 각 스레드가 읽을 주소와 값을 정한다. Triton에서는 값의 블록을 지정한다. 컴파일러가 스레드 배치를 정한 결과를 확인한다.",
      mentions: ["CUDA", "Triton", "값의 블록"],
    },
    {
      label: "검증", title: "전송량은 장치에서 확인한다", subtitle: "실제로 더 빨라졌을까?",
      diagram: { ...draw([["입력 배열", "같은 입력"], ["정답", "허용 오차"], ["전송량", "실제 DRAM"], ["응답 시간", "중앙값과 p95"]]), zoom },
      takeaway: "응답 시간으로 채택 여부를 정한다",
      narration: "먼저 세 구현의 출력을 정답과 대조한다. 실제 전송량과 전체 응답 시간을 반복해 잰다. 지원하지 않는 입력은 기존 경로로 돌린다.",
      mentions: ["정답", "전송량", "응답 시간"],
    },
  ],
};
