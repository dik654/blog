// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-engine, 장면 5 why-engine, 장면 6 engine-loop,
// 장면 7 request-trace, 장면 8 scheduler-source, 장면 9 latency-accounting, 장면 10 serving-architecture, 장면 11 serving-limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vllm-serving(2권 1부 1장 1.2). 장 층(chapter:run-measure-size)의 "vLLM 입문" 칸(C1·R1)을 확대한 그림이다.
 * 무대 틀: 요청 하나(분홍 점, 사례의 A)는 C0·R0, 고르는 곳과 계산하는 곳은 오른쪽 위, 맨 아래 줄은 요청별 기록이다.
 * 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "띄우고 재기", "vLLM 입문"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const REQ = (role: string) => N("req", "요청 하나", role, C[0], R[0], "accent");
const PICK = (role: string, label = "고르는 곳", tone: ShortNode["tone"] = "base") => N("pick", label, role, C[1], R[0], tone);
const RUN = (role: string, label = "계산하는 곳", tone: ShortNode["tone"] = "base") => N("run", label, role, C[1], R[1], tone);
const B = (role: string, tone: ShortNode["tone"] = "base") => N("b", "요청 B", role, C[0], R[1], tone);
const Cq = (role: string, tone: ShortNode["tone"] = "base") => N("c", "요청 C", role, C[0], R[2], tone);
const LIM = (role: string, tone: ShortNode["tone"] = "muted") => N("lim", "계산 한도", role, C[1], R[2], tone);
const KA = (role: string, tone: ShortNode["tone"] = "store") => N("ka", "A의 기록", role, C[0], R[3], tone);
const KB = (role: string, tone: ShortNode["tone"] = "store") => N("kb", "B의 기록", role, C[1], R[3], tone);
const FLOW = [{ from: "req", to: "pick" }, { from: "pick", to: "run" }] as const;
const GO = [{ from: "req", to: "pick", kind: "request" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-vllm-serving",
  tag: "1.2 vLLM",
  question: "요청을 어떻게 다시 묶나?",
  scenes: [
    {
      label: "두 요청",
      title: "짧은 답이 먼저 끝나면 그 자리가 빈다",
      subtitle: "1절 · 왜 다시 묶는가",
      diagram: {
        nodes: [REQ("긴 답"), B("짧은 답"), N("eng", "vLLM 입문", "자리를 다시 씀", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "eng" }, { from: "b", to: "eng" }],
        pulses: [{ from: "req", to: "eng", kind: "request" }],
        zoom: ZOOM,
        highlight: ["eng"],
      },
      takeaway: "짧은 답의 자리를 **vLLM 입문**의 흐름이 다시 쓴다",
      narration: "요청 A는 답이 길고 요청 B는 짧다. 둘이 모두 끝날 때까지 새 요청을 받지 않으면 B가 끝난 자리는 오래 빈다. 이 글은 그 자리를 다음 계산에서 바로 채우는 흐름을 따라간다.",
      mentions: ["요청 B"],
    },
    {
      label: "네 동작",
      title: "받은 요청을 고르고, 계산하고, 결과를 돌려준다",
      subtitle: "2절 · 바깥에서 본 흐름",
      diagram: {
        nodes: [REQ("문장을 보냄"), B("기다림"), PICK("이번 계산 양", "고르는 곳", "accent"), RUN("모델 실행", "계산하는 곳", "accent")],
        edges: [...FLOW, { from: "run", to: "req", dir: "forward" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["pick", "run"],
      },
      takeaway: "**고르는 곳**이 양을 정하고 **계산하는 곳**이 돌린다",
      narration: "요청 하나가 문장을 보내면 고르는 곳이 이번 계산에 넣을 양을 정하고, 계산하는 곳이 모델을 실행한다. 생성한 조각은 요청에게 돌아가고 끝나지 않은 요청은 다음 계산을 기다린다.",
      mentions: ["요청 하나", "고르는 곳", "계산하는 곳"],
    },
    {
      label: "작은 사례",
      title: "한 번에 4조각, 요청 2개까지만 계산한다",
      subtitle: "3절 · 세 요청의 크기",
      diagram: {
        nodes: [REQ("입력6·출력3"), B("입력2·출력2"), PICK("A부터 읽음"), RUN("모델 실행"), Cq("입력3·출력1", "accent"), LIM("4조각·2개", "accent")],
        edges: [...FLOW, { from: "lim", to: "run", dashed: true, dir: "none" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["c", "lim"],
      },
      takeaway: "**계산 한도**는 4조각·요청 2개, **요청 C**는 늦게 온다",
      narration: "요청 하나를 A라 부르면 입력 6조각에 원하는 출력은 3조각이다. B는 2조각과 2조각, 요청 C는 3조각과 1조각이며 세 번째 계산 뒤에 도착한다. 계산 한도는 4조각·2개다. 모두 설명용 가정이다.",
      mentions: ["요청 하나", "요청 C", "계산 한도"],
    },
    {
      label: "기록",
      title: "요청마다 읽은 위치와 남긴 기록이 다르다",
      subtitle: "4절 · 첫 계산 뒤의 상태",
      diagram: {
        nodes: [REQ("4조각 읽음"), B("아직 대기"), PICK("남은 양 계산"), RUN("모델 실행"), Cq("미도착", "muted"), LIM("4조각·2개"), KA("위치4·남음2", "accent"), KB("대기 중·위치0")],
        edges: [...FLOW, { from: "req", to: "b", dashed: true, dir: "none" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["ka", "kb"],
      },
      takeaway: "**A의 기록**과 **B의 기록**은 서로 섞이지 않는다",
      narration: "요청 하나가 입력 4조각을 읽으면 읽은 위치는 4이고 2조각이 남는다. 중간 결과를 A의 기록에 저장해 다음 계산에서 이어 쓴다. B는 아직 대기 중이어서 B의 기록에는 읽은 입력이 없다.",
      mentions: ["요청 하나", "A의 기록", "B의 기록"],
    },
    {
      label: "두 한도",
      title: "계산할 양과 저장할 공간은 따로 모자란다",
      subtitle: "5절 · 둘째 계산",
      diagram: {
        nodes: [REQ("남은 2조각"), B("입력 2조각"), PICK("2 + 2 = 4", "고르는 곳", "accent"), RUN("모델 실행"), Cq("미도착", "muted"), LIM("4조각 다 씀", "accent"), KA("공간 필요"), KB("공간 필요")],
        edges: [...FLOW, { from: "b", to: "pick" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["lim", "ka", "kb"],
      },
      takeaway: "**계산 한도**가 남아도 기록 둘 곳이 없으면 못 돈다",
      narration: "둘째 계산에는 요청 하나의 남은 2조각과 B의 2조각이 들어가 계산 한도 4조각을 채운다. 요청 수만 제한해서는 계산 양을 막지 못하고, 계산에 여유가 있어도 A의 기록을 둘 공간이 없으면 진행할 수 없다.",
      mentions: ["요청 하나", "계산 한도", "A의 기록"],
    },
    {
      label: "이름",
      title: "역할에 Scheduler와 Worker라는 이름을 붙인다",
      subtitle: "6절 · vLLM이 부르는 이름",
      diagram: {
        nodes: [REQ("token을 받음"), B("진행 중"), PICK("매번 다시", "Scheduler", "accent"), RUN("prefill·decode", "Worker", "accent"), Cq("미도착", "muted"), LIM("token budget"), KA("KV cache"), KB("KV cache")],
        edges: [{ from: "req", to: "pick" }, { from: "pick", to: "run", dir: "both", label: "매번" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["pick", "run"],
      },
      takeaway: "**Scheduler**가 매번 다시 고르고 **Worker**가 계산한다",
      narration: "요청 하나가 읽고 쓰는 조각을 token이라 부른다. 입력을 처리하는 단계는 prefill, 출력을 이어 가는 단계는 decode다. Scheduler가 token budget 안에서 고르고 Worker가 계산하며, 남는 기록은 KV cache다.",
      mentions: ["요청 하나", "Scheduler", "Worker", "token budget", "KV cache"],
    },
    {
      label: "교체",
      title: "B가 끝난 자리에 요청 C가 들어온다",
      subtitle: "7절 · 넷째 계산",
      diagram: {
        nodes: [REQ("A decode 1"), { ...B("셋째에 완료", "muted"), y: R[2] }, PICK("1 + 3 = 4", "Scheduler", "accent"), RUN("넷째 계산", "Worker"), { ...Cq("prefill 3", "accent"), y: R[1] }, LIM("4조각·2개"), KA("이어 씀"), KB("다 씀", "muted")],
        edges: [...FLOW, { from: "c", to: "pick" }],
        pulses: [{ from: "c", to: "pick", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c", "pick"],
      },
      takeaway: "**요청 C**는 A와 함께 넷째 계산에서 끝난다",
      narration: "셋째 계산에서 B가 둘째 출력을 얻어 끝난다. 넷째 계산은 요청 하나의 decode 1 token과 요청 C의 prefill 3 token을 묶어 4를 채운다. A는 셋째 출력, C는 첫 조각을 얻고 둘 다 끝난다. 설명용 가정이다.",
      mentions: ["요청 하나", "요청 C"],
    },
    {
      label: "원문",
      title: "남은 양을 자르고 KV를 확보해야 예산이 준다",
      subtitle: "8절 · scheduler.py의 둘째 계산",
      diagram: {
        nodes: [REQ("읽은 4/6"), B("같이 고름"), PICK("6−4 = 2", "Scheduler", "accent"), RUN("2를 배정", "Worker"), Cq("미도착", "muted"), LIM("min(2,4)=2", "accent"), KA("블록 확보", "accent"), KB("따로 확보")],
        edges: [...FLOW, { from: "lim", to: "run", dashed: true, dir: "none" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["pick", "lim", "ka"],
      },
      takeaway: "남은 2를 고르고 블록을 잡으면 **계산 한도**가 2가 된다",
      narration: "둘째 계산을 원문으로 보면 요청 하나의 남은 양은 6 − 4 = 2이고, 남은 예산 4와 비교한 작은 값 2를 고른다. KV 블록 확보까지 통과하면 계산 한도에서 2를 빼 B에게 남긴다. 설명용 가정이다.",
      mentions: ["요청 하나", "계산 한도"],
    },
    {
      label: "지연",
      title: "첫 출력 45ms와 마지막 65ms를 나눠 센다",
      subtitle: "9절 · A의 시각",
      diagram: {
        nodes: [REQ("10+30+5ms"), PICK("대기 10ms", "Scheduler"), RUN("입력 30ms", "Worker"), N("first", "첫 출력", "45ms", C[0], R[1], "accent"), N("last", "마지막 출력", "65ms", C[0], R[2], "accent")],
        edges: [...FLOW, { from: "run", to: "first" }, { from: "first", to: "last", label: "8·12ms" }],
        pulses: [{ from: "first", to: "last", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["first", "last"],
      },
      takeaway: "**첫 출력** 45ms 뒤 간격 8·12ms로 65ms에 끝난다",
      narration: "요청 하나의 대기 10ms, 입력 처리 30ms, 접수·전달 5ms를 겹치지 않게 더하면 첫 출력은 45ms다. 뒤 간격이 8ms와 12ms라 마지막 출력은 65ms이고, 평균 간격 10ms만 보면 그 차이가 숨는다. 설명용 가정이다.",
      mentions: ["요청 하나", "첫 출력", "마지막 출력", "8·12ms"],
    },
    {
      label: "배치",
      title: "GPU 8개로 늘리기와 지킨 처리량은 따로 센다",
      subtitle: "10절 · 배치와 처리량",
      diagram: {
        nodes: [REQ("같은 주소"), PICK("복제본마다", "Scheduler"), RUN("각 GPU 4개", "복제본 2개", "accent"), N("gpu", "전체 GPU", "2×4×1 = 8", C[0], R[1], "accent"), N("good", "조건 지킨 양", "6 중 4", C[0], R[2], "accent")],
        edges: [...FLOW, { from: "run", to: "gpu" }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["gpu", "good"],
      },
      takeaway: "**전체 GPU** 8개와 **조건 지킨 양**은 다른 계산이다",
      narration: "요청 하나는 같은 주소로 들어오지만 복제본 2개 가운데 하나로 간다. 각각 GPU 4개라 전체 GPU는 8개다. 따로, 1초에 6 token을 냈어도 B가 지연 조건을 어기면 조건 지킨 양은 4 token/s다. 설명용 가정이다.",
      mentions: ["요청 하나", "복제본 2개", "전체 GPU", "조건 지킨 양"],
    },
    {
      label: "한계",
      title: "들어가는 배치라도 지연이 좋다는 뜻은 아니다",
      subtitle: "11절 · 확인할 것",
      diagram: {
        nodes: [REQ("같은 부하"), PICK("기준 먼저", "Scheduler"), RUN("분포 비교", "Worker"), N("long", "긴 prefill", "ITL 악화 가능", C[0], R[1], "warn"), N("lack", "KV 부족", "빼고 재계산", C[0], R[2], "warn"), LIM("늘려도 지연 가능")],
        edges: [...FLOW, { from: "long", to: "run", dashed: true }],
        pulses: GO,
        zoom: ZOOM,
        highlight: ["long", "lack"],
      },
      takeaway: "**긴 prefill**과 **KV 부족**은 지연을 망칠 수 있다",
      narration: "계산 한도를 늘리면 긴 prefill이 더 들어와 이미 답을 받던 요청 하나의 ITL이 나빠질 수 있다. KV 부족이면 요청을 빼고 다시 계산하느라 처리량이 떨어질 수 있다. 그래서 같은 부하에서 분포를 잰다.",
      mentions: ["요청 하나", "계산 한도", "긴 prefill", "KV 부족"],
    },
  ],
};
