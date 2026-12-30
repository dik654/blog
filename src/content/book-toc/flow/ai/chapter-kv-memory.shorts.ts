import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 1부 3장 KV 기록이 놓이는 자리) 흐름. 부 층 3장 장면(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로가 "2권 추론 › 서버 한 대 › KV 자리"다.
 * 장면 i ↔ 본문 절: 3.1 vllm-paged-attention, 3.2 serving-memory-admission-and-preemption,
 * 3.3 prefix-caching-radix-attention, 3.4 kv-cache-tiering-offload-vs-recompute (맨 앞 장면은 도입, target null). 더 읽기 글은 주 흐름에 넣지 않는다.
 * 숫자는 모두 해당 절 글에 있는 값이다. 절마다 사례가 달라서 요청 하나의 역할 숫자도 그 글의 것을 쓴다(3.2절에서는 요청 C가 요청 하나다).
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이고, 칸 네 개는 굽는 한 길(C1·R0 → C1·R1 → C0·R1 → C0·R2)에 처음부터 놓는다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "KV 자리"], origin: { x: 66, y: 99 } } as const;

const SLOTS = [
  { id: "req", label: "요청 하나", x: C[0], y: R[0] },
  { id: "block", label: "블록 나눔", x: C[1], y: R[0] },
  { id: "admit", label: "받고 내보내기", x: C[1], y: R[1] },
  { id: "prefix", label: "앞부분 공유", x: C[0], y: R[1] },
  { id: "tier", label: "GPU 밖으로", x: C[0], y: R[2] },
] as const;

const ROLES = ["기록을 16칸씩", "자리를 셈", "같은 기록 재사용", "옮길까 다시 할까"];

/** index번째 칸을 켠다(0이면 도입). roles는 켜진 칸의 role과 요청 하나의 role을 바꾼다. */
function scene(index: number, reqRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: reqRole, tone: "accent" };
    if (index >= 3 && slot.id === "block") return { ...slot, role: "묶음 크기 확인", tone: "muted" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  // 16칸 블록 예의 경계를 앞부분 공유 예에 적용하면 여섯 자리를 그대로 쓸 수 없다.
  const path = SLOTS.slice(0, index + 1).filter((slot) => index < 3 || slot.id !== "block");
  const edges = path.slice(1).map((slot, i) => ({ from: path[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const KV_MEMORY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-kv-memory",
  tag: "3장 KV 자리",
  question: "KV 기록은 어디에 놓일까?",
  scenes: ([
    {
      label: "쌓임",
      title: "답을 이어 쓰는 동안 KV 기록이 계속 쌓인다",
      subtitle: "장의 흐름: 자리를 나눠 준다",
      diagram: scene(0, "기록이 늘어남"),
      takeaway: "**요청 하나**의 기록은 답이 끝날 때까지 자리가 필요하다",
      narration: "한 스텝을 지날 때마다 요청 하나의 KV 기록이 늘어나는데, 답이 얼마나 길어질지는 처음에 알 수 없다. 그래서 이 장은 자리를 블록 나눔으로 조금씩 붙이고, 모자라면 받고 내보내기를 정하며, 같은 기록은 앞부분 공유로 아끼고, 밀려난 기록은 GPU 밖으로 내리는 순서로 따라간다.",
      mentions: ["요청 하나", "블록 나눔", "받고 내보내기", "앞부분 공유", "GPU 밖으로"],
    },
    {
      label: "블록",
      title: "기록 35개는 16칸짜리 블록 3개에 놓인다",
      subtitle: "3.1절 · vLLM PagedAttention",
      diagram: scene(1, "기록 35개", "순서표 [7,2,9]"),
      takeaway: "**블록 나눔**은 38개까지 그대로이고 49개에서 하나를 더 붙인다",
      narration: "요청 하나의 기록 35개는 16칸짜리 블록에 16, 16, 3개로 나뉘고, 블록 번호를 순서표 [7,2,9]에 적어 둔다. 번호가 이어져 있지 않아도 표를 따라 읽으면 되며, 38개까지는 마지막 빈칸에 들어가지만 49개가 되면 블록 하나가 더 붙는다. 숫자는 설명용 가정이다.",
      mentions: ["블록 나눔", "요청 하나", "순서표"],
    },
    {
      label: "수용",
      title: "40칸 중 14칸이 비어 9칸 요청을 받는다",
      subtitle: "3.2절 · KV 수용과 선점",
      diagram: scene(2, "9칸을 원함", "빈 14칸에서 5칸"),
      takeaway: "**받고 내보내기**는 받은 뒤에 남을 빈칸까지 본다",
      narration: "저장 칸 40개 가운데 14개가 빈 때 9칸을 원하는 요청 하나가 오면, 받고 5칸이 남아 하한 3칸을 지키므로 받는다. 그러나 진행 중인 요청들이 함께 자라 빈칸이 2개일 때 3칸이 필요해지면, 가장 늦게 온 이 요청이 10칸을 돌려주고 멈춘다. 돌아올 때는 11칸이 필요하다. 숫자는 설명용 가정이다.",
      mentions: ["받고 내보내기", "요청 하나"],
    },
    {
      label: "공유",
      title: "한 자리씩 공유할 수 있으면 공통 여섯 자리는 한 벌만 둔다",
      subtitle: "3.3절 · 프리픽스 캐시",
      diagram: scene(3, "앞 6자리 같음", "16자리 대신 10"),
      takeaway: "**앞부분 공유**는 같은 처음 구간만 다시 계산하지 않는다",
      narration: "이번에는 같은 범위 안에서 한 자리씩 공유할 수 있다고 가정한다. 여덟 자리 입력 두 개가 앞 여섯 자리까지 같으면, 공통 여섯 자리 한 벌과 서로 다른 끝 두 벌을 더해 10자리만 보관한다. 새 요청 하나는 남아 있는 기록을 찾아 잠근 뒤 달라진 두 자리부터 계산한다. 네 자리 묶음으로 찾는 방식이라면 재사용은 앞 네 자리에서 끝난다.",
      mentions: ["앞부분 공유", "요청 하나"],
    },
    {
      label: "밖으로",
      title: "밀려난 1 GiB는 43 ms에 가져오거나 328 ms에 다시 만든다",
      subtitle: "3.4절 · KV 캐시 계층과 재계산",
      diagram: scene(4, "8,192토큰 앞부분", "43 ms 대 328 ms"),
      takeaway: "**GPU 밖으로** 내린 기록은 대역폭 3.3 GB/s가 판정을 가른다",
      narration: "자리가 차서 밀려난 8,192토큰 앞부분은 1 GiB다. CPU 메모리에서 25 GB/s로 가져오면 약 43 ms, GPU에서 다시 계산하면 약 328 ms이므로 옮기는 쪽이 빠르다. 망이 1 GB/s라면 옮기는 데 약 1,074 ms가 걸려 판정이 뒤집힌다. 요청 하나가 어느 길로 갈지는 GPU 밖으로 내린 사본의 위치에 달려 있다. 숫자는 설명용 가정이다.",
      mentions: ["GPU 밖으로", "요청 하나"],
    },
  ] satisfies ShortScene[]).map(withBranches("kv-memory")),
};
