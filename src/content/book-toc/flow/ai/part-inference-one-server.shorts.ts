import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(2권 1부 서버 한 대에서 띄우고 잰다) 흐름. 권 층 1부 장면(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)이고 경로가 "2권 추론 › 서버 한 대"다.
 * 본문 대응: 책 목차 원장 1부의 네 장(1장 run-measure-size → 2장 inside-one-step → 3장 kv-memory → 4장 kernel-runtime)과 장 요약.
 * 장 칸 가운데 좌표(장 그림의 zoom 원점): 1장 (222,25), 2장 (222,99), 3장 (66,99), 4장 (66,173). 옮기지 않는다.
 * 무대 틀: 요청 하나는 위 층과 같은 자리(C0·R0)이고, 장 상자는 같은 굽는 길(C1·R0, C1·R1, C0·R1, C0·R2)에 같은 모양·색으로 놓는다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const K1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "띄우고 재기", role: "동시 요청 수 측정", x: C[1], y: R[0], tone });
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
      subtitle: "먼저 지연과 메모리를 잰다",
      diagram: { nodes: [REQ("서버에 도착"), K1(), K2(), K3(), K4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**를 처리할 때 지연과 메모리 사용량을 잰다",
      narration: "서버를 띄우고 나면 요청 하나가 도착한다. 1부는 먼저 이 요청의 지연과 메모리를 재 보고, 그 숫자가 왜 그렇게 나오는지 한 스텝, KV 자리, 제출·커널 순서로 들어간다.",
      mentions: ["요청 하나", "한 스텝", "KV 자리", "제출·커널"],
    },
    {
      label: "1장",
      title: "서버가 동시에 몇 건까지 처리할 수 있을까?",
      subtitle: "1장 · 한 서버의 지연과 메모리를 다루는 글 여섯 편",
      diagram: {
        nodes: [REQ("지연과 메모리를 잼"), K1("accent"), K2(), K3(), K4()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**띄우고 재기**에서 동시 요청 수를 늘려 지연을 확인한다",
      narration: "서버를 띄우고 요청 하나를 처리할 때 지연과 메모리 사용량을 잰다. 띄우고 재기에서는 메모리에 들어갈 양을 계산한 뒤 동시 요청 수를 늘리며 응답 시간도 확인한다. 이후에는 실행 시간을 나눠 각 최적화가 어느 구간을 줄였는지 확인한다.",
      mentions: ["띄우고 재기", "요청 하나"],
    },
    {
      label: "2장",
      title: "여러 요청이 한 번의 계산에 함께 묶인다",
      subtitle: "2장 · 예산과 배정, 입력 읽기와 생성을 다루는 본편 세 편",
      diagram: {
        nodes: [REQ("긴 새 입력"), K1(), K2("accent"), K3(), K4()],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2"],
      },
      takeaway: "**한 스텝**마다 누가 얼마를 계산할지 다시 고른다",
      narration: "긴 입력을 가진 요청 하나가 도착한다. 한 스텝에서 처리할 수 있는 양이 6이고 진행 중인 두 요청이 한 자리씩 쓴다면 새 입력은 4자리씩 읽는다. 이 예에서는 20자리를 모두 읽는 다섯 번째 계산에서 첫 출력이 나온다.",
      mentions: ["한 스텝", "요청 하나"],
    },
    {
      label: "3장",
      title: "기록 35개가 16칸 블록 3개에 나뉘어 놓인다",
      subtitle: "3장 · KV 기록의 배치와 공유를 다루는 본편 네 편",
      diagram: {
        nodes: [REQ("기록 35개가 쌓임"), K1(), K2(), K3("accent", "16칸 블록 3개"), K4()],
        edges: [{ from: "c2", to: "c3" }],
        pulses: [{ from: "c2", to: "c3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c3"],
      },
      takeaway: "**KV 자리**는 칸이 모자랄 때 블록을 하나 더 붙인다",
      narration: "이번 예에서 요청 하나의 기록 35개는 16칸짜리 블록 세 개에 16개, 16개, 3개씩 들어간다. 38개로 늘어도 총 48칸 안에 들어가고 49개가 되면 블록이 하나 더 필요하다. KV 자리가 모자랄 때의 수용 기준과 앞부분 공유, GPU 밖의 기록을 가져올지 다시 계산할지도 살핀다.",
      mentions: ["KV 자리", "요청 하나"],
    },
    {
      label: "4장",
      title: "CPU가 낸 일이 준비해 둔 GPU에 닿는다",
      subtitle: "4장 · 준비, 제출, GPU 계산을 다루는 본편 세 편",
      diagram: {
        nodes: [REQ("계산을 기다림"), K1(), K2(), K3(), K4("accent", "CPU 제출→GPU")],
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
