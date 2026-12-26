import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 1부 서버 한 대에서 띄우고 잰다) 흐름. 권 층 1부 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "2권 추론 › 서버 한 대"다.
 * 본문 대응: 책 목차 원장 1부의 네 장(32장 run-measure-size → 33장 inside-one-step → 34장 kv-memory → 35장 kernel-runtime)과 장 요약.
 * 장 칸 가운데 좌표(장 그림의 zoom 원점): 32장 (222,25), 33장 (222,99), 34장 (66,99), 35장 (66,173). 옮기지 않는다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)이고, 장 상자는 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)에 같은 모양·색으로 놓는다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "띄우고 재기", role: "몇 명 받나 정함", x: C[1], y: R[0], tone });
const K2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "한 스텝", role: "묶어서 계산", x: C[1], y: R[1], tone });
const K3 = (tone: ShortNode["tone"] = "muted", role = "블록으로 나눔"): ShortNode => ({ id: "c3", label: "KV 자리", role, x: C[0], y: R[1], tone });
const K4 = (tone: ShortNode["tone"] = "muted", role = "GPU에 넘김"): ShortNode => ({ id: "c4", label: "제출·커널", role, x: C[0], y: R[2], tone });

export const INFERENCE_ONE_SERVER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-one-server",
  tag: "1부 서버 한 대",
  question: "요청 하나는 어디를 지날까?",
  scenes: [
    {
      label: "도착",
      title: "서버 한 대에 요청 하나가 도착한다",
      subtitle: "먼저 재고, 안으로 들어간다",
      diagram: { nodes: [REQ("서버에 도착"), K1(), K2(), K3(), K4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**가 재고 나서 서버 안으로 들어간다",
      narration: "서버를 띄우고 나면 요청 하나가 도착한다. 1부는 먼저 이 요청의 지연과 메모리를 재 보고, 그 숫자가 왜 그렇게 나오는지 한 스텝, KV 자리, 제출·커널 순서로 들어간다.",
      mentions: ["요청 하나", "한 스텝", "KV 자리", "제출·커널"],
    },
    {
      label: "32장",
      title: "띄우고, 재고, 몇 명까지 받을지 판단한다",
      subtitle: "다음 층에서 확대: 32장의 절 여섯 개",
      diagram: {
        nodes: [REQ("지연과 메모리를 잼"), K1("accent"), K2(), K3(), K4()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**띄우고 재기**는 지연과 메모리로 받을 수 있는 수를 정한다",
      narration: "서버를 띄워 요청 하나의 지연과 메모리를 재고, 그 숫자로 몇 명까지 받을지 정한다. 32장의 절은 기록 하나를 계산하는 것에서 시작해 어떤 최적화가 무엇을 줄였는지 가리는 것까지 이어진다.",
      mentions: ["띄우고 재기", "요청 하나"],
    },
    {
      label: "33장",
      title: "여러 요청이 한 번의 계산에 함께 묶인다",
      subtitle: "다음 층에서 확대: 33장의 절 세 개",
      diagram: {
        nodes: [REQ("다른 요청과 묶임"), K1(), K2("accent"), K3(), K4()],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**한 스텝**마다 누가 얼마를 계산할지 다시 고른다",
      narration: "재 본 지연의 이유는 한 스텝 안에 있다. 요청 하나는 다른 요청과 한 번의 계산에 묶이고, 입력을 읽는 일과 답을 이어 쓰는 일이 그 안에서 갈린다.",
      mentions: ["한 스텝", "요청 하나"],
    },
    {
      label: "34장",
      title: "기록 35개가 16칸 블록 3개에 나뉘어 놓인다",
      subtitle: "다음 층에서 확대: 34장의 절 네 개",
      diagram: {
        nodes: [REQ("기록 35개가 쌓임"), K1(), K2(), K3("accent", "16칸 블록 3개"), K4()],
        edges: [{ from: "c2", to: "c3" }],
        pulses: [{ from: "c2", to: "c3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c3"],
      },
      takeaway: "**KV 자리**는 칸이 모자랄 때 블록을 하나 더 붙인다",
      narration: "한 스텝을 지날 때마다 요청 하나의 KV 기록이 늘어난다. 기록 35개는 16칸짜리 블록 3개에 들어가고, 38개까지는 그 안에 남지만 49개가 되면 블록이 하나 더 붙는다. 자리가 모자라면 새 요청을 기다리게 하거나 진행 중인 요청을 멈추며, 같은 앞부분을 가진 요청은 이미 만든 기록을 나눠 쓰고, GPU 밖으로 내린 기록은 옮겨 올지 다시 계산할지 가른다.",
      mentions: ["KV 자리", "요청 하나"],
    },
    {
      label: "35장",
      title: "CPU가 낸 일이 준비해 둔 GPU에 닿는다",
      subtitle: "다음 층에서 확대: 35장의 절 세 개",
      diagram: {
        nodes: [REQ("GPU에서 계산"), K1(), K2(), K3(), K4("accent", "CPU 제출→GPU")],
        edges: [{ from: "c3", to: "c4" }],
        pulses: [{ from: "c3", to: "c4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c4"],
      },
      takeaway: "**제출·커널**에서는 CPU가 준비하는 동안 GPU가 비지 않아야 한다",
      narration: "자리가 정해진 요청 하나의 계산은 첫 요청 전에 준비된 실행 공간 위에서 돌아간다. 매 스텝 CPU가 일을 제출하고 GPU가 계산하는데, CPU가 다음 일을 준비하는 동안 GPU가 비면 같은 계산도 늦어진다. 어텐션 커널은 점수 전체를 저장하지 않고 같은 답을 구해 메모리 왕복을 줄인다.",
      mentions: ["제출·커널", "요청 하나"],
    },
  ],
};
