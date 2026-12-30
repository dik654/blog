// 장면 1 overview, 2 black-box, 3 small-case, 4 clearing, 5 compaction,
// 장면 6 what-compaction-loses, 7 just-in-time, 8 curation, 9 big-window
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/context-engineering(3권 5장). 장 층(chapter:context-window)의 "차오른 창" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 대화 기록(속이 빈 분홍 원, C0·R0)이고 1·2장의 "테스트 고쳐 줘"가 40턴이 된 것이다.
 * 숫자는 모두 글의 설명용 가정이다(954, 300, 1,200, 60,954, 17,294, 3,954, 120, 2,520, 1,500, 667번째 턴).
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "차오른 창"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "대화 기록", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => [{ from, to, kind: "request" as const }];
const move = (from: string, to: string) => [{ from, to, kind: "payload" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-context-eng",
  tag: "5.1 차오른 창",
  question: "창에서 무엇부터 덜까?",
  scenes: [
    {
      label: "40턴",
      title: "40턴 뒤 41번째 요청의 입력이 6만 토큰을 넘는다",
      subtitle: "1절 · 길어진 작업",
      diagram: {
        nodes: [REQ("테스트 고쳐 줘"), N("in", "다음 입력", "60,954 토큰", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "in" }],
        pulses: ask("req", "in"),
        zoom: ZOOM,
        highlight: ["in"],
      },
      takeaway: "**다음 입력**이 60,954토큰까지 불었다",
      narration: "실패한 테스트를 고치는 데 40턴을 썼다. 대화 기록을 다시 실은 41번째 요청의 입력은 60,954토큰이다. 이 창에서 무엇부터 덜어 낼까?",
      mentions: ["대화 기록", "다음 입력"],
    },
    {
      label: "창",
      title: "창은 요청에 실린 전부이고 매번 통째로 간다",
      subtitle: "2절 · 고정과 누적",
      diagram: {
        nodes: [
          REQ("전부 다시 실음"),
          N("in", "다음 입력", "이것이 창", C[1], R[0]),
          N("fix", "고정 앞부분", "954 토큰", C[0], R[1], "store"),
          N("add", "턴마다 쌓임", "300 + 1,200", C[1], R[1], "warn"),
        ],
        edges: [{ from: "req", to: "in" }, { from: "fix", to: "req" }, { from: "add", to: "in" }],
        pulses: move("add", "in"),
        zoom: ZOOM,
        highlight: ["fix", "add"],
      },
      takeaway: "**고정 앞부분** 위에 턴마다 1,500토큰이 쌓인다",
      narration: "모델은 호출 사이에 기억이 없어서 고정 앞부분 954토큰과 대화 기록을 매번 보낸다. 턴마다 쌓임분은 모델이 낸 글 300과 도구가 돌려준 1,200이다.",
      mentions: ["대화 기록", "고정 앞부분", "턴마다 쌓임"],
    },
    {
      label: "장부",
      title: "창의 79%는 지난 도구 결과다",
      subtitle: "3절 · 40턴 장부",
      diagram: {
        nodes: [
          REQ("40턴을 마침"),
          N("in", "다음 입력", "60,954 토큰", C[1], R[1]),
          N("fix", "고정 앞부분", "954 토큰", C[0], R[1], "store"),
          N("out", "모델 출력", "12,000", C[0], R[2]),
          N("res", "도구 결과", "48,000", C[1], R[2], "warn"),
        ],
        edges: [{ from: "req", to: "in", dir: "none", dashed: true }, { from: "fix", to: "in" }, { from: "out", to: "in" }, { from: "res", to: "in" }],
        pulses: move("res", "in"),
        zoom: ZOOM,
        highlight: ["res", "out"],
      },
      takeaway: "**도구 결과** 48,000토큰이 덜어 낼 첫 대상이다",
      narration: "다음 입력 60,954토큰은 고정 앞부분 954, 모델 출력 12,000, 도구 결과 48,000의 합이다.",
      mentions: ["다음 입력", "고정 앞부분", "모델 출력", "도구 결과"],
    },
    {
      label: "지우기",
      title: "오래된 결과의 내용만 지우면 17,294가 된다",
      subtitle: "4절 · 최근 3개는 남긴다",
      diagram: {
        nodes: [
          REQ("호출 기록 유지"),
          N("in", "다음 입력", "17,294 토큰", C[1], R[1], "accent"),
          N("fix", "고정 앞부분", "954 토큰", C[0], R[1], "store"),
          N("out", "모델 출력", "그대로", C[0], R[2]),
          N("res", "도구 결과", "4,340토큰", C[1], R[2], "muted"),
        ],
        edges: [{ from: "req", to: "in", dir: "none", dashed: true }, { from: "fix", to: "in" }, { from: "out", to: "in" }, { from: "res", to: "in" }],
        pulses: ask("res", "in"),
        zoom: ZOOM,
        highlight: ["res", "in"],
      },
      takeaway: "**도구 결과** 37개를 비워 17,294토큰이 된다",
      narration: "최근 3개는 1,200토큰씩 두고 나머지 37개는 20토큰씩으로 줄인다(가정). 도구 결과는 4,340토큰, 다음 입력은 17,294토큰이다. 모델 출력은 그대로 둔다.",
      mentions: ["도구 결과", "다음 입력", "모델 출력"],
    },
    {
      label: "요약",
      title: "지우기로 모자라면 대화를 요약으로 바꾼다",
      subtitle: "5절 · 압축",
      diagram: {
        nodes: [
          REQ("새 창에서 계속"),
          N("in", "다음 입력", "3,954 토큰", C[1], R[0], "accent"),
          N("fix", "고정 앞부분", "954 토큰", C[0], R[1], "store"),
          N("sum", "요약본", "3,000 토큰", C[1], R[1], "store"),
        ],
        edges: [{ from: "sum", to: "in" }, { from: "fix", to: "req" }],
        pulses: move("sum", "in"),
        zoom: ZOOM,
        highlight: ["sum"],
      },
      takeaway: "**요약본**으로 바꾼 창은 3,954토큰에서 시작한다",
      narration: "대화를 3,000토큰 요약본(가정)으로 바꾸면 고정 앞부분을 더한 다음 입력은 3,954토큰이다. 요약을 쓰는 호출은 60,954토큰을 읽는다.",
      mentions: ["요약본", "고정 앞부분", "다음 입력"],
    },
    {
      label: "빠짐",
      title: "요약이 놓친 결정은 다음 창에서 보이지 않는다",
      subtitle: "6절 · 압축이 잃는 것",
      diagram: {
        nodes: [
          REQ("결정을 모름"),
          N("dec", "6턴째 결정", "반올림 그대로", C[0], R[1], "warn"),
          N("sum", "요약본", "결정이 빠짐", C[1], R[1]),
          N("memo", "메모 파일", "결정을 적음", C[0], R[2], "store"),
        ],
        edges: [{ from: "sum", to: "req" }, { from: "dec", to: "sum", dashed: true }, { from: "dec", to: "memo" }],
        pulses: move("dec", "memo"),
        zoom: ZOOM,
        highlight: ["dec", "memo"],
      },
      takeaway: "**6턴째 결정**은 **메모 파일**에도 남긴다",
      narration: "요약본이 6턴째 결정 한 줄을 빠뜨리면 대화 기록에서 그 결정을 찾을 수 없다. 결정을 메모 파일에 적어 두면 필요할 때 다시 읽는다.",
      mentions: ["요약본", "6턴째 결정", "대화 기록", "메모 파일"],
    },
    {
      label: "식별자",
      title: "처음부터 경로만 들고 필요할 때 읽는다",
      subtitle: "7절 · 덜 싣기",
      diagram: {
        nodes: [
          REQ("파일 12개 검색"),
          N("sum", "요약본", "3,954 토큰", C[0], R[1], "muted"),
          N("path", "경로 12개", "120 토큰", C[1], R[0], "store"),
          N("read", "둘만 읽음", "2,520 토큰", C[1], R[1], "accent"),
        ],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "read" }],
        pulses: ask("path", "read"),
        zoom: ZOOM,
        highlight: ["path", "read"],
      },
      takeaway: "전문 14,400 대신 **2,520토큰**만 싣는다",
      narration: "파일 12개를 전문으로 읽으면 14,400토큰이지만, 대화 기록에 경로 12개만 담으면 120토큰이고 둘만 읽으면 2,520토큰이다(가정).",
      mentions: ["대화 기록", "경로 12개", "2,520 토큰"],
    },
    {
      label: "고르기",
      title: "덜어 내는 수단 셋은 잃는 것이 다르다",
      subtitle: "8절 · 고르는 기준",
      diagram: {
        nodes: [
          REQ("40턴 사례"),
          N("clear", "결과 지우기", "17,294", C[1], R[0], "store"),
          N("sum", "요약본", "3,954", C[1], R[1], "store"),
          N("sub", "하위 창", "주 창엔 1,500", C[0], R[2], "store"),
        ],
        edges: [{ from: "req", to: "clear" }, { from: "req", to: "sum" }, { from: "req", to: "sub" }],
        pulses: ask("req", "clear"),
        zoom: ZOOM,
        highlight: ["clear", "sub"],
      },
      takeaway: "먼저 **결과 지우기**, 모자라면 요약으로 간다",
      narration: "대화 기록을 줄이는 길은 결과 지우기, 요약본, 하위 창에 맡기기다. 차례로 결과 내용, 요약에 없는 것, 탐색 과정을 잃는다.",
      mentions: ["대화 기록", "결과 지우기", "요약본", "하위 창"],
    },
    {
      label: "큰 창",
      title: "100만 토큰 창에서도 덜어 낼 이유는 남는다",
      subtitle: "9절 · 회상과 값",
      diagram: {
        nodes: [
          REQ("값은 매번 전부"),
          N("big", "1M 토큰 창", "사례는 6%", C[1], R[0]),
          N("recall", "회상 저하", "길수록 흐려짐", C[1], R[1], "warn"),
        ],
        edges: [{ from: "req", to: "big" }, { from: "big", to: "recall" }],
        pulses: ask("req", "big"),
        zoom: ZOOM,
        highlight: ["big", "recall"],
      },
      takeaway: "넘침이 아니라 **회상 저하**와 매번 내는 값 때문이다",
      narration: "1M 토큰 창은 667번째 턴에야 넘친다. 그래도 대화 기록이 길수록 회상 저하가 생기고, 값은 매번 창 전체에 붙는다.",
      mentions: ["1M 토큰 창", "대화 기록", "회상 저하"],
    },
  ],
};
