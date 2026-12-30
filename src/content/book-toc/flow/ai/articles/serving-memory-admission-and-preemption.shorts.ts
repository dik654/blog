// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-admission, 장면 5 why-headroom, 장면 6 memory-terms,
// 장면 7 watermark-admission, 장면 8 growth-pressure, 장면 9 resume-trace, 장면 10 footprint, 장면 11 source-v0-admission,
// 장면 12 pool-budget, 장면 13 source-v1-admission, 장면 14 preemption-modes, 장면 15 source-v1-preemption, 장면 16 source-v0-swap,
// 장면 17 recovery-cost, 장면 18 hybrid-fixed-state, 장면 19 paper-vllm, 장면 20 engine-settings, 장면 21 engine-pool-sizing,
// 장면 22 long-context-isolation, 장면 23 boundary
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/serving-memory-admission-and-preemption(2권 1부 3장 3.2절). 장 층(flow-kv-memory)의 "받고 내보내기" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 "요청 하나"는 글의 요청 C(입력 144토큰 = 9칸)이고 위 층과 같은 자리(C0·R0)와 분홍 원이다.
 * 무대 틀: 요청 하나(a) → 저장 칸(b) → 판정(c) → 절마다 달라지는 것(d, e, f). 상자 자리가 곧 id라서 장면이 넘어가도 같은 길이 이어진다.
 * 숫자는 모두 글에 있는 값이고 설명용 가정을 그대로 따른다.
 */
const ZOOM = { path: ["2권", "KV 자리", "받고 내보내기"], origin: { x: 66, y: 99 } } as const;
type Slot = "a" | "b" | "c" | "d" | "e" | "f";
const POS: Record<Slot, readonly [number, number]> = {
  a: [C[0], R[0]], b: [C[1], R[0]], c: [C[1], R[1]], d: [C[0], R[1]], e: [C[0], R[2]], f: [C[1], R[2]],
};
const N = (id: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: POS[id][0], y: POS[id][1], tone });
const REQ = (role: string) => N("a", "요청 하나", role, "accent");
const POOL = (role: string, tone: ShortNode["tone"] = "store") => N("b", "저장 칸", role, tone);
const JUDGE = (role: string, tone: ShortNode["tone"] = "base") => N("c", "받을지 판정", role, tone);
const norm = (value: string) => value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function scene(label: string, title: string, subtitle: string, nodes: readonly ShortNode[], edges: readonly string[], highlight: readonly Slot[], takeaway: string, narration: string, caption?: string): ShortScene {
  const list = edges.map((spec) => {
    const [from, to] = spec.replace("!", "").split(">");
    return { from, to, payload: spec.endsWith("!") };
  });
  const last = list[list.length - 1];
  const pulses = [list[0], ...(last !== list[0] ? [last] : [])].map((edge) => ({ from: edge.from, to: edge.to, kind: edge.payload ? ("payload" as const) : ("request" as const) }));
  const text = norm(`${takeaway} ${narration}`);
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges: list.map(({ from, to }) => ({ from, to })), pulses, zoom: ZOOM, highlight, ...(caption ? { marks: [{ x: 144, y: 116, text: caption }] } : {}) },
    takeaway,
    narration,
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-kv-admission",
  tag: "받고 내보내기",
  question: "자리가 모자라면 누굴 뺄까?",
  scenes: [
    scene("자리", "받았던 요청도 답이 길어지면 멈출 수 있다", "1절 · 쌓이는 계산 결과",
      [REQ("답을 이어 씀"), POOL("모자랄 수 있음", "warn")], ["a>b"], ["b"],
      "**요청 하나**는 받은 뒤에도 **저장 칸** 때문에 멈출 수 있다",
      "답을 이어 쓰는 동안 서버는 앞에서 계산한 결과를 저장 칸에 계속 쌓는다. 처음에는 들어갔어도 답이 길어지면 모자라서, 새 요청 하나를 기다리게 하거나 진행 중인 것을 멈춰야 한다.", "답이 길어질수록 쌓인다"),
    scene("네 단계", "세고, 견주고, 더 주고, 되살린다", "2절 · 밖에서 본 흐름",
      [REQ("필요 공간"), POOL("빈 칸"), JUDGE("견주고 배정", "accent")], ["a>b", "b>c"], ["c"],
      "**받을지 판정**은 들어올 때와 자랄 때 거듭 한다",
      "요청 하나가 요구하는 공간을 세어 저장 칸의 빈 곳과 견주는 것이 받을지 판정이다. 답이 자라면 더 배정하고, 모자라 멈춘 요청은 결과를 다시 마련한 뒤 진행 목록으로 돌아온다."),
    scene("사례", "빈 14칸에 9칸을 넣으면 5칸이 남는다", "3절 · 40칸짜리 사례",
      [REQ("9칸 요구"), POOL("빈 14 / 40"), JUDGE("14−9=5 ≥ 3", "accent"), N("d", "A·B 사용", "14칸·12칸")], ["a>b", "b>c", "c>d"], ["d"],
      "**5칸**이 남아 하한 3칸을 넘으므로 지금은 받는다",
      "저장 칸 40개 가운데 A·B 사용분을 빼면 14개가 비어 있다. 요청 하나가 9칸을 원하니 받을지 판정은 14−9=5이고 남길 하한 3보다 커서 통과한다. 숫자는 설명용 가정이다."),
    scene("두 기록", "칸 장부와 대기 목록을 함께 바꾼다", "4절 · 서로 다른 두 기록",
      [REQ("9칸 소유"), POOL("누가 몇 칸"), JUDGE("연결 뒤 성공", "accent"), N("d", "진행·대기", "요청 목록")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "실제 칸을 연결한 뒤에야 **수용 성공**으로 기록한다",
      "저장 칸 장부는 누구에게 몇 칸을 연결했는지 적고, 진행·대기 목록은 계속 계산할 요청과 아직 못 들어온 요청을 나눠 담는다. 요청 하나를 멈출 때도 두 기록을 함께 바꿔야 한다."),
    scene("여유", "3칸은 다음 성장을 위한 여유다", "5절 · 하한의 뜻",
      [REQ("9칸"), POOL("빈 5칸"), JUDGE("새 요청만 검사"), N("d", "여유 3칸", "남길 개수", "accent")], ["a>b", "b>c", "c>d"], ["d"],
      "**하한 3칸**은 주소 예약이 아니라 남길 개수의 조건이다",
      "새 요청 하나가 빈 저장 칸을 모두 차지하면 A와 B가 다음 위치를 못 쓸 수 있다. 그래서 받을지 판정 때만 하한 3칸을 본다. 진행 중 성장에는 적용하지 않으므로 나중에는 3칸보다 적어질 수 있다."),
    scene("이름", "보관한 결과와 판정에 이름이 붙는다", "6절 · 용어",
      [REQ("필요량 9칸"), POOL("KV cache 풀"), JUDGE("admission", "accent"), N("d", "watermark", "하한 3")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "**admission**은 새 요청의 공간을 확보할 수 있는지의 판정",
      "보관한 key와 value가 KV cache이고, 저장 칸 하나가 block, 모아 둔 곳이 pool이다. 요청 하나의 필요량을 재서 받는 판정이 admission이고 남길 하한이 watermark다."),
    scene("수용", "C를 받으면 빈 칸이 14에서 5로 준다", "7절 · 신규 수용",
      [REQ("입력 144 = 9칸"), POOL("빈 14 → 5"), JUDGE("14−9=5 ≥ 3", "accent"), N("d", "빈 11이면", "11−9=2 대기", "warn")], ["a>b", "b>c", "c>d"], ["d"],
      "**빈 11**이었다면 9칸은 들어가도 하한을 못 남겨 대기한다",
      "입력 144토큰은 16으로 나누면 정확히 9칸이다. 저장 칸 14개에서 5개가 남으니 요청 하나를 받는다. 같은 규칙에서 빈 11이면 2개만 남아 대기하는데, 이것은 물리적으로 못 들어가는 것과 다르다."),
    scene("압박", "16번 뒤 빈 2칸인데 3칸이 필요하다", "8절 · memory pressure",
      [REQ("10칸"), POOL("빈 2칸", "warn"), JUDGE("수요 3 > 2", "warn"), N("d", "A·B 성장", "15칸·13칸"), N("e", "C 멈춤", "10칸 반환", "accent")], ["a>b", "b>c", "c>d", "d>e"], ["c", "e"],
      "늦게 온 **요청 하나**를 빼면 빈 칸이 10개가 된다",
      "세 요청이 16번씩 더 진행하면 합이 38칸이라 저장 칸은 2개만 남는데 다음 위치에 하나씩 3개가 더 필요하다. A·B 성장분에 하나씩 주고 가장 늦게 온 요청 하나를 멈춰 10칸을 돌려받는다."),
    scene("재개", "10칸을 돌려줬지만 11칸이 필요하다", "9절 · 다시 들어오기",
      [REQ("161토큰"), POOL("빈 10칸"), JUDGE("10−11 < 3", "warn"), N("d", "필요 11칸", "161 ÷ 16 올림", "accent"), N("e", "A 끝남", "빈 26칸", "store")], ["a>b", "b>c", "c>d", "d>e"], ["d", "e"],
      "**A 끝남** 뒤에야 11칸을 받아 15칸을 남기고 돌아온다",
      "멈춘 요청 하나의 토큰 이력은 161개라 다시 계산하려면 11칸이다. 저장 칸 10개로는 받을지 판정을 못 넘긴다. A 끝남으로 16칸이 돌아오면 26칸이 비어 11칸을 주고도 15칸이 남는다."),
    scene("바이트", "한 칸의 2MiB는 모델 모양에서 나온다", "10절 · 개수를 byte로",
      [REQ("9칸 18MiB"), POOL("1칸 2MiB"), JUDGE("byte로 환산"), N("d", "토큰당", "128KiB", "accent")], ["a>b", "b>c", "c>d"], ["d"],
      "32층·8 head·128차원·2byte면 **토큰당** 128KiB",
      "key와 value를 32층, head 8개, 128차원, 숫자당 2byte로 곱한 토큰당 값이 128KiB다. 저장 칸 하나는 16토큰이라 2MiB이고, 요청 하나의 첫 9칸은 18MiB다. 모두 가정한 모델의 값이다."),
    scene("옛 코드", "v0.6.6은 NEVER·OK·LATER 셋으로 가른다", "11절 · 과거 코드의 판정",
      [REQ("필요 9칸"), POOL("전체 40·빈 14"), JUDGE("OK·LATER·NEVER", "accent"), N("d", "남길 기준", "비율 0.075")], ["a>b", "b>c", "c>d"], ["c"],
      "전체로도 못 남기면 **NEVER**, 지금만 못 남기면 LATER",
      "v0.6.6의 can_allocate는 전체 저장 칸에서 요청 하나를 빼도 하한 3을 못 남기면 NEVER, 빈 곳 기준으로 남기면 OK, 그 밖에는 LATER로 받을지 판정을 낸다. 3은 비율 0.075를 따로 지정한 값이다."),
    scene("예산", "54GiB는 27,648칸, 하한은 276칸", "12절 · 장비 예산",
      [REQ("63칸"), POOL("27,648칸"), JUDGE("300은 대기", "warn"), N("d", "KV 예산", "54GiB"), N("e", "빈 350이면", "287 ≥ 276", "store")], ["a>b", "b>c", "c>d", "d>e"], ["c", "e"],
      "입력 1000토큰은 빈 300에서 LATER, **빈 350**에서 OK",
      "가상 장비 80GiB에서 KV 예산 54GiB를 만들면 저장 칸이 27,648개이고 1% 하한은 276칸이다. 63칸을 원하는 요청 하나는 빈 300에서 237만 남아 받을지 판정이 LATER, 빈 350이면 287이 남아 OK다."),
    scene("새 코드", "전체 입력을 먼저 보고 조각만 배정한다", "13절 · v0.27.1, 하한 0 가정",
      [REQ("1000토큰 63칸"), POOL("빈 50 또는 70"), JUDGE("빈 50이면 부족", "warn"), N("d", "첫 조각", "16칸만 배정", "accent")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "**첫 조각**이 들어가도 전체 63칸이 안 들어가면 검사를 통과하지 못한다",
      "이번에는 하한이 0이다. 요청 하나의 전체 입력은 63칸이라 저장 칸이 50개만 비면 부족하다. 70개가 비어 받을지 판정을 통과하면 첫 조각 16칸만 배정한다. 최대 출력 길이까지 예약하지 않는다."),
    scene("두 길", "버리고 다시 계산하거나 CPU에 복사한다", "14절 · recompute와 swap",
      [REQ("멈춤 10칸"), POOL("10칸 비움"), JUDGE("어느 길?"), N("d", "다시 만들기", "161토큰", "accent"), N("e", "CPU 복사", "20MiB 보관", "store")], ["a>b", "b>c", "c>d", "d>e!"], ["d", "e"],
      "**다시 만들기**는 GPU를, **CPU 복사**는 host와 연결을 쓴다",
      "멈춘 요청 하나의 저장 칸 10개를 비우는 것은 같다. 다시 만들기는 결과를 버리고 이력 161토큰을 GPU가 처리하며, CPU 복사는 20MiB를 보관해 160위치를 다시 만들지 않는다. 다음 위치 한 칸은 어느 쪽이든 더 필요하다."),
    scene("상태 0", "계산한 위치를 0으로 돌리고 앞에 세운다", "15절 · _preempt_request",
      [REQ("이력 161 유지"), POOL("10칸 해제"), JUDGE("PREEMPTED", "accent"), N("d", "waiting 앞", "계산 위치 0", "accent")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "**PREEMPTED**가 되어도 토큰 이력은 지우지 않는다",
      "v0.27.1의 함수는 요청 하나의 저장 칸을 풀고 상태를 PREEMPTED로 바꾼 뒤 계산한 위치를 0으로 만들어 waiting 앞에 둔다. 누구를 뺄지는 이 함수 밖의 scheduler가 정한다."),
    scene("swap 실패", "CPU 공간이 없으면 오류로 끝난다", "16절 · v0.6.6 교환",
      [REQ("단일 생성"), POOL("GPU 40칸"), JUDGE("CPU 공간 검사"), N("d", "swap 공간", "GPU당 4GiB", "store"), N("e", "부족하면", "RuntimeError", "warn")], ["a>b", "b>c", "c>d", "d>e"], ["d", "e"],
      "자동으로 재계산으로 **바뀌지 않고** 예외가 난다",
      "v0.6.6은 모드를 안 정하면 단일 생성의 요청 하나에 RECOMPUTE를, 여러 경로 묶음에 SWAP을 고른다. 교환에서 CPU의 swap 공간이 부족하면 저장 칸을 다시 계산하는 길로 넘어가지 않고 RuntimeError를 낸다."),
    scene("두 비용", "다시 계산 6.44ms, 왕복 복사 1.678ms", "17절 · 같은 요청의 시간",
      [REQ("161토큰"), POOL("20MiB"), JUDGE("근사 비교"), N("d", "다시 만들기", "6.44 ms", "accent"), N("e", "왕복 복사", "1.678 ms", "store")], ["a>b", "b>c", "c>d", "d>e!"], ["d", "e"],
      "두 값은 **실측이 아니라** 가정에서 계산한 근사다",
      "요청 하나의 161토큰을 유효 400×10¹² FLOP/s로 다시 계산하면 6.44ms, 저장 칸 20MiB를 25GB/s로 왕복시키면 1.678ms다. 다시 만들기와 왕복 복사 모두 경합과 준비 비용을 뺐다."),
    scene("고정 상태", "길이와 상관없는 72MiB가 따로 있다", "18절 · 섞인 모델",
      [REQ("100토큰"), POOL("KV 7MiB"), JUDGE("합 79MiB", "accent"), N("d", "고정 상태", "72MiB", "warn")], ["a>b", "b>c", "c>d"], ["d"],
      "100토큰 요청도 **고정 상태** 72MiB를 먼저 낸다",
      "recurrent 층이 섞이면 요청 하나마다 길이와 무관한 고정 상태 72MiB가 필요하다. attention 쪽 저장 칸 7MiB를 더해 79MiB이고, 1500토큰이면 166MiB다. 특정 공개 모델의 값이 아니라 가정이다."),
    scene("논문", "논문은 요청의 block을 함께 내보낸다", "19절 · PagedAttention 4.5",
      [REQ("늦게 온 요청"), POOL("block 모두"), JUDGE("all or none", "accent"), N("d", "실험 조건", "OPT-13B")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "**all or none**은 그 정책과 실험 안의 결과다",
      "논문은 가장 늦게 온 요청 하나를 먼저 멈추고 그 저장 칸을 모두 함께 내보낸다. CPU로 내보낸 block이 GPU 전체를 넘지 않는다는 상한도 새 요청을 막는 그 정책에 딸린 결과이며, 실험 조건은 OPT-13B·ShareGPT다."),
    scene("SGLang", "요청이 자주 빠지면 보수성을 키운다", "20절 · 설정 두 개",
      [REQ("반복해 빠짐"), POOL("정적 비율"), JUDGE("보수성 조절", "accent"), N("d", "retract", "자주면 키움", "warn")], ["a>b", "b>c", "c>d"], ["c"],
      "**retract**가 잦으면 schedule-conservativeness를 키운다",
      "SGLang은 mem-fraction-static으로 가중치와 저장 칸 pool의 정적 비율을 정하고, 보수성 조절은 schedule-conservativeness가 맡는다. 요청 하나가 자주 retract되면 이 값을 키우라고 안내하지만 지연 개선을 보장하지는 않는다."),
    scene("분모", "토큰 상한을 메모리 크기로 바꿔 남은 공간의 90%와 비교한다", "21절 · TensorRT-LLM",
      [REQ("20MiB 보관"), POOL("남은 100MiB"), JUDGE("작은 쪽 80", "accent"), N("d", "90% 몫", "90MiB"), N("e", "max_tokens", "환산 80MiB", "store")], ["a>b", "b>c", "c>d", "d>e"], ["c", "e"],
      "0.9의 분모는 **남은 GPU 메모리**이지 전체 용량이 아니다",
      "남은 100MiB에서 90% 몫은 90MiB다. max_tokens로 정한 토큰 수를 용량으로 바꿔 보니 80MiB라고 하자. 두 값 중 작은 80MiB를 쓰면 2MiB짜리 저장 칸이 40개다. 요청 하나를 호스트에 보관할 공간은 host_cache_size로 따로 정한다."),
    scene("긴 요청", "128K 셋이 돌면 짧은 대화는 32개", "22절 · 하한과 공유는 제외",
      [REQ("128K 8,192칸"), POOL("남은 3,072"), JUDGE("짧은 것 32개", "warn"), N("d", "긴 것 하나", "짧은 것 206개", "store"), N("e", "먼저 뺄 것", "priority", "accent")], ["a>d", "a>b", "b>c"], ["c", "d"],
      "**긴 것 하나**로 제한하면 짧은 대화 자리가 206개로 돌아온다",
      "128K 요청 하나는 8,192칸을 쓴다. 94칸씩 쓰는 짧은 대화는 긴 요청이 없으면 294개, 긴 것 하나면 206개다. 셋이면 저장 칸 3,072개에 32개만 들어간다. 먼저 뺄 것은 priority로 정한다."),
    scene("경계", "9칸으로 들어가 10칸에서 멈추고 11칸으로 온다", "23절 · 수용은 보장이 아니다",
      [REQ("9 → 10 → 11"), POOL("같은 장부"), JUDGE("세 번 판정", "accent"), N("d", "공유 입력", "합과 다름", "muted")], ["a>b", "b>c", "c>d"], ["a", "c"],
      "신규 수용·성장·복원을 **같은 장부**에서 따로 본다",
      "요청 하나는 9칸을 받아 성공했지만 10칸에서 멈췄고 11칸이 있어야 돌아왔다. 세 번 판정을 구분하면 되고, 공유 입력과 prefix 재사용이 있으면 요청별 합과 저장 칸의 실제 사용량이 달라진다."),
  ],
};
