import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 1부 4장 제출 방식과 커널) 흐름. 부 층 4장 장면(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로가 "2권 추론 › 서버 한 대 › 제출·커널"이다.
 * 장면 i ↔ 본문 절: 4.1 inference-runtime-anatomy, 4.2 launch-overhead-and-cpu-gpu-synchronization, 4.3 flash-attention-io-aware-kernel (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글의 설명용 가정 값이다. 세 글의 사례 숫자는 서로 다르다.
 * 무대 틀: GPU 계산은 위 층과 같은 자리(C0·R0), 세 글의 칸은 시계 방향 한 길(C1·R0 → C1·R1 → C0·R1), 글이 남긴 값은 아래 한 자리(C0·R2)에 둔다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "제출·커널"], origin: { x: 66, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, label = "GPU 계산"): ShortNode => N("req", label, role, C[0], R[0], "accent");
const PREP = (tone: ShortNode["tone"] = "muted"): ShortNode => N("prep", "실행 준비", "GPU 공간 확정", C[1], R[0], tone);
const SUBMIT = (tone: ShortNode["tone"] = "muted"): ShortNode => N("submit", "제출과 대기", "CPU·GPU 시간표", C[1], R[1], tone);
const KERNEL = (tone: ShortNode["tone"] = "muted"): ShortNode => N("kernel", "어텐션 커널", "GPU에서 계산", C[0], R[1], tone);
const OUT = (label: string, role: string): ShortNode => N("out", label, role, C[0], R[2], "store");
const E1 = { from: "req", to: "prep" };
const E2 = { from: "prep", to: "submit" };
const E3 = { from: "submit", to: "kernel" };

export const KERNEL_RUNTIME_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-kernel-run",
  tag: "4장 제출·커널",
  question: "요청의 계산은 어떻게 넘길까?",
  scenes: ([
    {
      label: "넘기기",
      title: "메모리를 마련한 뒤 GPU에 계산을 맡긴다",
      subtitle: "장의 흐름: 넘기고 푸는 법",
      diagram: {
        nodes: [REQ("실행 전 준비"), PREP(), SUBMIT(), KERNEL()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**GPU 계산**은 준비, 제출, 커널을 차례로 지난다",
      narration: "앞 장에서 KV 기록이 놓일 자리를 정했으니 이제 GPU 계산을 시작할 차례다. 이 장은 실행 준비, 제출과 대기, 어텐션 커널을 차례로 본다.",
      mentions: ["GPU 계산", "실행 준비", "제출과 대기", "어텐션 커널"],
    },
    {
      label: "준비",
      title: "첫 요청이 오기 전에 GPU 72 GB 예산에서 KV 몫 49 GB를 남긴다",
      subtitle: "4.1절 · Inference runtime",
      diagram: {
        nodes: [REQ("요청 도착 전", "런타임"), { ...PREP("accent"), role: "72−17.5−4.5−1" }, SUBMIT(), KERNEL(), OUT("남긴 KV 몫", "72 GB 중 49 GB")],
        edges: [E1],
        pulses: [{ from: "req", to: "prep", kind: "request" }],
        zoom: ZOOM,
        highlight: ["prep", "out"],
      },
      takeaway: "**실행 준비**가 끝나야 **요청 하나**를 받을 공간이 정해진다",
      narration: "런타임은 실행 준비를 위해 프로세스를 나누고 가중치를 올려 GPU 메모리의 쓰임을 정한다. 예산 72 GB에서 가중치 17.5 GB, 실행 중 최고치 4.5 GB, 그래프 1 GB를 뺀다. 이렇게 남긴 KV 몫은 49 GB다. 요청 하나가 들어오면 이 공간에서 필요한 만큼 배정한다. 숫자는 설명용 가정이다.",
      mentions: ["실행 준비", "런타임", "남긴 KV 몫"],
    },
    {
      label: "제출",
      title: "CPU가 답을 매번 확인하면 같은 세 회가 4 μs 늦게 끝난다",
      subtitle: "4.2절 · CPU 제출과 GPU 대기",
      diagram: {
        nodes: [REQ("같은 계산 세 회", "반복 작업"), PREP(), SUBMIT("accent"), KERNEL(), OUT("마지막 완료", "26 μs 대 30 μs")],
        edges: [E1, E2, { from: "submit", to: "out" }],
        pulses: [{ from: "prep", to: "submit", kind: "request" }, { from: "submit", to: "out", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["submit", "out"],
      },
      takeaway: "**제출과 대기**에서 기다리는 위치가 **마지막 완료**를 바꾼다",
      narration: "준비된 공간 위에서 CPU는 일을 넘기고 GPU는 계산한다. 반복 작업에서 같은 계산 세 회를 미리 넘기면 마지막 완료는 26 μs이고, 매회 답을 확인한 뒤 다음을 준비하면 30 μs다. 제출과 대기의 시간표가 다를 뿐 답은 같다. 시간은 설명용 가정이다.",
      mentions: ["제출과 대기", "마지막 완료"],
    },
    {
      label: "커널",
      title: "점수를 두 개씩 처리하고 버려도 답은 7.376113으로 같다",
      subtitle: "4.3절 · FlashAttention",
      diagram: {
        nodes: [REQ("네 위치 참고", "질의 하나"), PREP(), SUBMIT(), KERNEL("accent"), OUT("구한 답", "7.376113")],
        edges: [E1, E2, E3, { from: "kernel", to: "out" }],
        pulses: [{ from: "submit", to: "kernel", kind: "request" }, { from: "kernel", to: "out", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["kernel", "out"],
      },
      takeaway: "**어텐션 커널**은 점수를 다 저장하지 않고 **구한 답**을 지킨다",
      narration: "GPU에 넘어간 계산 가운데 어텐션 커널은 질의 하나에 매긴 점수 네 개를 두 개씩 처리하고 버린다. 남기는 것은 기준값과 두 합뿐이고 구한 답은 7.376113으로 같다. 큰 점수 배열을 메모리에 쓰고 다시 읽는 왕복이 줄어든다. 숫자는 설명용 가정이다.",
      mentions: ["어텐션 커널", "구한 답"],
    },
  ] satisfies ShortScene[]).map(withBranches("kernel-runtime")),
};
