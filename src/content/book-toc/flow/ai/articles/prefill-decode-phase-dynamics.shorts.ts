// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-step, 장면 5 why-two-resources, 장면 6 phase-terms, 장면 7 request-trace, 장면 8 mixed-model,
// 장면 9 arithmetic-intensity, 장면 10 bound-not-measurement, 장면 11 paper-roofline, 장면 12 source-progress, 장면 13 source-priority, 장면 14 source-admission,
// 장면 15 paper-sarathi, 장면 16 large-case, 장면 17 chunk-attention, 장면 18 chunk-size, 장면 19 long-context, 장면 20 prefix-rereads, 장면 21 paper-distserve,
// 장면 22 prefill-optimization, 장면 23 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장 흐름(2권 1부 한 스텝 안)의 "읽기·생성" 칸(C0·R1) 확대다. 주인공 "요청 하나"는 같은 자리(C0·R0)와 색을 쓴다.
const zoom = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "읽기·생성"], origin: { x: 66, y: 99 } } as const;

type Cell = readonly [id: string, label: string, role: string, tone?: ShortTone];
/** 요청 하나(C0·R0) 아래로 L1~L3, 진행 중 요청(C1·R0) 아래로 R1~R3 */
interface Frame {
  req: string;
  other: string;
  L1?: Cell; R1?: Cell; L2?: Cell; R2?: Cell; L3?: Cell; R3?: Cell;
  /** 위에서 아래로 잇는 선. "req>L1" 꼴 */
  links?: readonly string[];
  hi: readonly string[];
}

function frame({ req, other, links = [], hi, ...slots }: Frame): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "req", label: "요청 하나", role: req, tone: "accent", x: C[0], y: R[0] },
    { id: "other", label: "진행 중 요청", role: other, tone: "muted", x: C[1], y: R[0] },
  ];
  const ids: Record<string, string> = { req: "req", other: "other" };
  for (const key of ["L1", "R1", "L2", "R2", "L3", "R3"] as const) {
    const cell = slots[key];
    if (!cell) continue;
    const [id, label, role, tone] = cell;
    ids[key] = id;
    nodes.push({ id, label, role, tone, x: C[key[0] === "L" ? 0 : 1], y: R[Number(key[1])] });
  }
  const edges = links.map((link) => {
    const [from, to] = link.split(">");
    return { from: ids[from], to: ids[to] };
  });
  const lead = edges[0];
  return { nodes, edges, pulses: lead ? [{ ...lead, kind: "request" }] : [], highlight: hi, zoom };
}

const first = (role: string, tone: ShortTone = "base"): Cell => ["first", "첫 답", role, tone];
const run = (role: string): Cell => ["run", "한 번의 실행", role];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-prefill-dec",
  tag: "2장 읽기·생성",
  question: "긴 입력은 몇 칸씩 넣을까?",
  scenes: [
    {
      label: "긴 입력",
      title: "20위치짜리 새 입력이 끼어든다",
      subtitle: "1절 · 누가 기다리게 되나",
      diagram: frame({ req: "입력 20위치", other: "답 이어 쓰기", L3: first("언제 나올까?"), hi: ["req", "other", "first"] }),
      takeaway: "**요청 하나**를 다 읽으면 **진행 중 요청**이 그동안 멈춘다",
      narration: "답을 이어 쓰는 진행 중 요청 사이로 요청 하나가 입력 20위치를 들고 온다. 입력을 한꺼번에 읽으면 기존 답이 멈추고, 계속 미루면 새 사용자의 첫 답이 나오지 않는다.",
      mentions: ["요청 하나", "진행 중 요청", "첫 답"],
    },
    {
      label: "네 동작",
      title: "몫을 고르고, 돌리고, 기록한다",
      subtitle: "2절 · 양과 시간은 따로 적는다",
      diagram: frame({ req: "입력 20위치", other: "답 이어 쓰기", L1: run("몫을 정해 계산"), R1: ["books", "두 장부", "양과 시간", "store"], L3: first("언제 나올까?"), links: ["req>L1"], hi: ["run", "books"] }),
      takeaway: "**한 번의 실행**마다 넣은 일과 걸린 시간을 **두 장부**에 적는다",
      narration: "한 번의 실행에 요청마다 몇 위치를 넣을지 고르고 함께 계산한다. 여섯 위치를 골랐다고 그 계산이 약속한 시간 안에 끝난다는 뜻은 아니어서 두 장부를 따로 둔다.",
      mentions: ["한 번의 실행", "두 장부"],
    },
    {
      label: "한도 6",
      title: "1+1+4=6, 16위치가 남는다",
      subtitle: "3절 · 모든 수는 가정",
      diagram: frame({ req: "입력 20위치", other: "1위치씩", L1: run("1+1+4=6"), R1: ["left", "남은 입력", "16위치", "warn"], L3: first("아직"), links: ["req>L1", "other>L1", "L1>R1"], hi: ["run", "left"] }),
      takeaway: "**요청 하나**는 4위치만 들어가고 **남은 입력**은 16위치다",
      narration: "한도 6에서 진행 중 요청 둘이 1위치씩 먼저 쓴다. 남은 4칸이 요청 하나의 몫이라 남은 입력은 16위치다. 한 번의 실행에 22위치를 다 넣을 수는 없다.",
      mentions: ["요청 하나", "진행 중 요청", "남은 입력", "한 번의 실행"],
    },
    {
      label: "두 장부",
      title: "계산 횟수와 옮길 데이터를 따로 센다",
      subtitle: "4절 · C 4위치일 때",
      diagram: frame({ req: "4위치 투입", other: "1위치씩", L1: run("1+1+4=6"), L2: ["calc", "계산 장부", "6억 번"], R2: ["move", "전송 장부", "148 MB"], L3: first("아직"), links: ["L1>L2", "L1>R2", "req>L1", "other>L1"], hi: ["calc", "move"] }),
      takeaway: "같은 실행이 **계산 장부**와 **전송 장부**를 함께 늘린다",
      narration: "요청 하나가 4위치를 넣으면 계산 장부는 6억 번, 전송 장부는 148 MB가 된다. 전송에는 함께 쓰는 가중치 100 MB와 요청별 과거 기록이 들어 있다.",
      mentions: ["요청 하나", "계산 장부", "전송 장부"],
    },
    {
      label: "두 하한",
      title: "계산 0.6 ms, 전송 1.48 ms",
      subtitle: "5절 · 큰 쪽보다 빨리 못 끝낸다",
      diagram: frame({ req: "4위치 투입", other: "1위치씩", L1: run("1+1+4=6"), L2: ["calc", "계산 장부", "0.6 ms"], R2: ["move", "전송 장부", "1.48 ms"], L3: first("아직"), R3: ["bound", "실행 하한", "1.48 ms", "accent"], links: ["R2>R3", "L2>R3", "req>L1", "other>L1", "L1>L2", "L1>R2"], hi: ["bound"] }),
      takeaway: "**실행 하한**은 두 시간 중 큰 **1.48 ms**다",
      narration: "초당 1조 번 계산하고 100 GB를 옮긴다면 계산 장부는 0.6 ms, 전송 장부는 1.48 ms가 필요하다. 둘을 잘 겹쳐도 실행 하한보다 빨리 끝낼 수 없다.",
      mentions: ["계산 장부", "전송 장부", "실행 하한"],
    },
    {
      label: "이름",
      title: "읽기는 prefill, 이어 쓰기는 decode",
      subtitle: "6절 · 섞으면 mixed batch",
      diagram: frame({ req: "prefill 4위치", other: "decode 1위치", L1: run("mixed batch"), R1: ["layers", "모든 층", "둘 다 통과"], L3: first("아직"), links: ["req>L1"], hi: ["req", "other", "layers"] }),
      takeaway: "decode도 **모든 층**을 지나고 줄어드는 것은 위치 수다",
      narration: "요청 하나처럼 입력 여러 위치를 읽는 일이 prefill, 진행 중 요청처럼 한 위치를 이어 쓰는 일이 decode다. 함께 담은 한 번의 실행이 mixed batch이며 둘 다 모든 층을 지난다.",
      mentions: ["요청 하나", "진행 중 요청", "한 번의 실행", "mixed batch", "모든 층"],
    },
    {
      label: "다섯 번",
      title: "요청 C에서 지금까지 읽은 위치 수는 4→8→12→16→20이다",
      subtitle: "7절 · 첫 답은 다섯 번째 뒤",
      diagram: frame({ req: "4위치씩 5번", other: "A·B 각 1개", L1: run("같은 한도 6"), R1: ["left", "남은 입력", "16→0위치"], L3: first("5번째 뒤", "store"), links: ["req>L1"], hi: ["first", "left"] }),
      takeaway: "**첫 답**은 입력을 끝까지 읽은 다섯 번째에야 고른다",
      narration: "한 번에 쓰는 여섯 자리 중 진행 중 요청 A와 B가 한 자리씩 쓴다. 남은 네 자리는 이번에 들어온 요청 하나인 C에 배정한다. 다섯 번에 걸쳐 C의 남은 입력은 16→12→8→4→0으로 줄고, 다섯 번째에 첫 답을 고른다.",
      mentions: ["남은 입력", "진행 중 요청", "요청 하나", "첫 답"],
    },
    {
      label: "조각 크기",
      title: "c=4와 c=16에서 앞서는 항이 바뀐다",
      subtitle: "8절 · 전체 한도도 6에서 18로 늘린다",
      diagram: frame({ req: "조각 16위치", other: "1위치씩", L1: run("1+1+16=18"), L2: ["calc", "계산 장부", "1.8 ms"], R2: ["move", "전송 장부", "1.72 ms"], L3: first("아직"), R3: ["bound", "실행 하한", "1.8 ms", "accent"], links: ["L2>R3", "R2>R3", "req>L1", "other>L1", "L1>L2", "L1>R2"], hi: ["calc", "move", "bound"] }),
      takeaway: "조각 16위치면 **계산 장부** 쪽이 **실행 하한**을 정한다",
      narration: "전체 한도도 18로 늘린다. 한 번의 실행에서 진행 중인 두 요청에 한 위치씩, 방금 들어온 요청 하나에 16위치를 배정한다. 계산 장부는 1.8 ms, 전송 장부는 1.72 ms라서 이번에는 실행 하한을 계산이 정한다.",
      mentions: ["요청 하나", "계산 장부", "전송 장부", "실행 하한"],
    },
    {
      label: "byte당",
      title: "byte마다 필요한 연산 수를 잰다",
      subtitle: "9절 · ridge 10과 비교",
      diagram: frame({ req: "조각 4 → 16", other: "1위치씩", L1: run("같은 장치"), L2: ["intensity", "byte당 연산", "4.054→10.465"], R2: ["ridge", "ridge point", "10", "store"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["intensity", "ridge"] }),
      takeaway: "**byte당 연산**이 **ridge point** 10을 넘으면 계산이 앞선다",
      narration: "작업의 FLOP을 byte로 나눈 byte당 연산은 요청 하나의 조각이 4위치일 때 약 4.054, 16위치일 때 약 10.465다. 두 속도의 비인 ridge point 10을 사이에 두고 병목이 갈린다.",
      mentions: ["byte당 연산", "요청 하나", "ridge point"],
    },
    {
      label: "통과?",
      title: "하한 1.8 ms가 2 ms를 보장하지 않는다",
      subtitle: "10절 · 관측 2.3 ms도 가능하다",
      diagram: frame({ req: "조각 16위치", other: "1위치씩", L1: run("1+1+16=18"), L2: ["target", "목표", "2 ms"], R2: ["seen", "관측 (가정)", "2.3 ms", "warn"], L3: first("아직"), R3: ["bound", "실행 하한", "1.8 ms"], links: ["L1>L2", "req>L1"], hi: ["target", "seen"] }),
      takeaway: "**실행 하한**이 **목표** 아래여도 **관측**은 넘을 수 있다",
      narration: "목표가 2 ms이면 실행 하한 1.8 ms만으로는 조각 16위치를 버릴 수 없다. 관측이 2.3 ms라면 목표는 실패하고 하한과도 어긋나지 않는다.",
      mentions: ["목표", "실행 하한", "관측"],
    },
    {
      label: "Roofline",
      title: "원 논문의 roof는 속도의 상한이다",
      subtitle: "11절 · cache 뒤의 byte를 센다",
      diagram: frame({ req: "조각 4위치", other: "1위치씩", L1: run("6억 번"), L2: ["roof", "속도 상한", "405.4 GFLOP/s"], R2: ["dram", "DRAM byte", "cache 뒤 전송"], L3: first("아직"), R3: ["bound", "실행 하한", "1.48 ms"], links: ["L1>L2", "req>L1"], hi: ["roof", "dram"] }),
      takeaway: "**속도 상한**으로 일을 나누면 **실행 하한**이 다시 나온다",
      narration: "요청 하나의 4위치와 진행 중인 두 요청의 2위치를 함께 계산한다. 6억 번을 속도 상한 약 405.4 GFLOP/s로 나누면 실행 하한은 1.48 ms다. 원 보고서는 cache를 거친 뒤 DRAM byte를 센다.",
      mentions: ["요청 하나", "속도 상한", "실행 하한", "DRAM byte"],
    },
    {
      label: "남은 일",
      title: "scheduler는 남은 위치 수를 본다",
      subtitle: "12절 · vLLM 고정 코드",
      diagram: frame({ req: "완료 0 / 20", other: "100 / 101", L1: ["run", "scheduler", "남은 만큼 자름"], L2: ["diff", "남은 차이", "20−0=20"], R2: ["budget", "남은 잔액", "6→5→4", "store"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["run", "diff", "budget"] }),
      takeaway: "**남은 차이** 20을 **남은 잔액** 4에 맞춰 자른다",
      narration: "scheduler는 읽기인지 생성인지 따지지 않고 완료 위치와 필요한 위치를 비교한다. 진행 중 요청 둘이 잔액을 6에서 4로 줄이고, 요청 하나의 남은 차이 20은 남은 잔액 4만큼만 들어간다.",
      mentions: ["scheduler", "진행 중 요청", "요청 하나", "남은 차이", "남은 잔액"],
    },
    {
      label: "순서",
      title: "목록 앞의 P가 6을 쓸 수도 있다",
      subtitle: "13절 · 늘 decode 먼저는 아니다",
      diagram: frame({ req: "뒤 순서", other: "A·B가 뒤에", L1: ["run", "scheduler", "목록 순서대로"], L2: ["ahead", "앞선 P", "6 모두 사용", "warn"], R2: ["budget", "남은 잔액", "0", "warn"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["ahead", "budget"] }),
      takeaway: "**앞선 P**가 다 쓰면 **진행 중 요청**도 이번에 못 들어간다",
      narration: "입력을 읽는 중인 앞선 P가 목록에서 먼저 6위치를 가져가면 남은 잔액은 0이다. 진행 중 요청인 A·B는 이번 실행에서 빠진다. 가정한 반례다.",
      mentions: ["앞선 P", "남은 잔액", "진행 중 요청"],
    },
    {
      label: "대기 C",
      title: "조각 뒤에 저장 조건도 통과해야 한다",
      subtitle: "14절 · 대기 중인 새 요청",
      diagram: frame({ req: "대기 중 20", other: "먼저 1씩", L1: ["run", "scheduler", "chunking 켬"], L2: ["slice", "조각 배정", "min(20,4)=4"], R2: ["space", "저장 공간", "있어야 통과", "store"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["slice", "space"] }),
      takeaway: "**조각 배정** 4가 나와도 **저장 공간**이 없으면 못 받는다",
      narration: "대기하던 요청 하나는 남은 20과 잔액 4 중 작은 값으로 조각 배정을 받는다. 그 뒤 저장 공간과 요청 자리 같은 조건을 통과해야 실행에 들어간다.",
      mentions: ["요청 하나", "조각 배정", "저장 공간"],
    },
    {
      label: "Sarathi",
      title: "decode를 먼저 담는 절차",
      subtitle: "15절 · Algorithm 3",
      diagram: frame({ req: "새 입력 4칸", other: "먼저 담음", L1: ["run", "Sarathi", "예산 안에서"], L2: ["firstDec", "decode 먼저", "6~8행"], R2: ["newReq", "새 요청", "13~20행"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["firstDec", "newReq"] }),
      takeaway: "**decode 먼저** 담고 남은 예산에 **새 요청**을 넣는다",
      narration: "Sarathi의 Algorithm 3은 진행 중 요청을 decode 먼저로 담고 다음에 진행 중인 입력 조각, 마지막에 새 요청을 받는다. 요청 하나의 4칸은 A·B 뒤에 들어간다.",
      mentions: ["Sarathi", "decode 먼저", "새 요청", "진행 중 요청", "요청 하나"],
    },
    {
      label: "큰 사례",
      title: "토큰 하나의 KV가 524,288바이트",
      subtitle: "16절 · dense 7B급 가정",
      diagram: frame({ req: "64×1,024토큰", other: "별도 가정", L1: run("가중치 14 GB"), L2: ["kv", "토큰당 KV", "524,288 byte"], R2: ["move", "전송 하한", "14.4357 ms", "accent"], L3: first("따로 잰다"), links: ["L1>L2", "req>L1"], hi: ["kv", "move"] }),
      takeaway: "**토큰당 KV**를 더해 가면 **전송 하한**이 14.4357 ms다",
      narration: "이번은 작은 A·B·C와 다른 큰 가정이다. 토큰당 KV 524,288바이트로 64개 요청의 기록과 가중치 14 GB를 더해 3.35 TB/s로 나누면 전송 하한은 14.4357 ms다.",
      mentions: ["토큰당 KV", "전송 하한"],
    },
    {
      label: "앞 문맥",
      title: "같은 4위치라도 뒤 조각이 더 무겁다",
      subtitle: "17절 · 유효한 참고 쌍",
      diagram: frame({ req: "4위치씩", other: "1위치씩", L1: run("attention"), L2: ["pairOne", "첫 조각", "10쌍"], R2: ["pairTwo", "둘째 조각", "26쌍", "warn"], L3: first("아직"), links: ["L1>L2", "req>L1"], hi: ["pairOne", "pairTwo"] }),
      takeaway: "**둘째 조각**은 앞 기록까지 봐서 **첫 조각**보다 쌍이 많다",
      narration: "요청 하나의 첫 조각은 자기와 앞만 보아 10쌍이다. 둘째 조각은 첫 네 위치와의 16쌍이 더해져 26쌍이다. 위치 수가 같아도 계산은 다르다.",
      mentions: ["요청 하나", "첫 조각", "둘째 조각"],
    },
    {
      label: "후보 448",
      title: "남은 10.8 ms에서 448위치가 나온다",
      subtitle: "18절 · 별도 배포의 가정",
      diagram: frame({ req: "입력 4096위치", other: "14.2 ms (가정)", L1: run("목표 25 ms"), L2: ["room", "남는 시간", "10.8 ms"], R2: ["pick", "후보 조각", "448위치", "accent"], L3: first("다시 잰다"), links: ["L2>R2", "req>L1", "other>L1", "L1>L2"], hi: ["room", "pick"] }),
      takeaway: "**남는 시간**에서 고른 **후보 조각**은 다시 재야 한다",
      narration: "다른 배포 조건에서 25 ms 중 14.2 ms를 쓰면 남는 시간은 10.8 ms다. 16의 배수만 시험하기로 하면 후보 조각은 448위치이고 합산 예측 24.653 ms에는 빠진 비용이 있다.",
      mentions: ["남는 시간", "후보 조각"],
    },
    {
      label: "긴 문맥",
      title: "약 53406위치에서 attention이 따라붙는다",
      subtitle: "19절 · 두 연산 항의 교차",
      diagram: frame({ req: "64K · 128K", other: "별도 가정", L1: run("dense 모형"), L2: ["linear", "linear 항", "길이에 비례"], R2: ["attn", "attention 항", "쌍에 비례", "warn"], L3: first("따로 잰다"), links: ["L1>L2", "req>L1"], hi: ["linear", "attn"] }),
      takeaway: "**attention 항**은 앞 위치 쌍을 세어 **linear 항**보다 빨리 커진다",
      narration: "linear 항은 위치 수에 비례하고 attention 항은 앞 위치 쌍을 센다. 이 dense 가정에서 두 주도항은 약 53405.76위치에서 같아진다.",
      mentions: ["linear 항", "attention 항"],
    },
    {
      label: "재읽기",
      title: "20위치를 4씩 나누면 앞 기록을 총 40위치만큼 다시 읽는다",
      subtitle: "20절 · 저장과 읽기는 다른 양",
      diagram: frame({ req: "4위치씩", other: "1위치씩", L1: run("조각 5번"), L2: ["store", "저장 KV", "20위치", "store"], R2: ["reread", "누적 읽기", "40위치", "warn"], L3: first("5번째 뒤"), links: ["L1>L2", "req>L1"], hi: ["store", "reread"] }),
      takeaway: "**저장 KV**는 20위치이고 앞 기록만 센 **누적 읽기**는 40위치다",
      narration: "요청 하나의 조각마다 앞 기록을 한 번씩 읽으면 0+4+8+12+16으로 누적 읽기가 40위치다. 남는 저장 KV는 20위치다. 조각을 작게 하면 다시 읽는 양이 는다.",
      mentions: ["요청 하나", "저장 KV", "누적 읽기"],
    },
    {
      label: "분리",
      title: "읽기를 다른 GPU로 보내면 KV를 옮긴다",
      subtitle: "21절 · DistServe",
      diagram: frame({ req: "입력 읽기", other: "생성 담당", L1: ["pool", "다른 GPU", "입력 담당"], R1: ["kvSend", "KV 전달", "1.13 GB 예", "warn"], L3: first("전달 뒤"), links: ["req>L1"], hi: ["pool", "kvSend"] }),
      takeaway: "간섭을 덜어도 **KV 전달**과 두 대기열이 남는다",
      narration: "DistServe는 요청 하나의 입력 읽기를 다른 GPU에 맡긴다. 대신 생성 담당으로 KV 전달이 생긴다. 논문은 OPT-66B의 512토큰 KV 약 1.13 GB를 예로 든다.",
      mentions: ["요청 하나", "다른 GPU", "KV 전달"],
    },
    {
      label: "손볼 곳",
      title: "실행 경로, 배정 순서, 장치 배치",
      subtitle: "22절 · 바꾸는 대상이 다르다",
      diagram: frame({ req: "첫 답 시간", other: "이후 간격", L1: ["pool", "장치 배치", "장치를 나눌지"], R1: ["kvSend", "KV 전달", "대기열 함께"], L2: ["kernel", "실행 경로", "byte·속도"], R2: ["order", "배정과 순서", "조각 길이"], L3: first("다시 잰다"), links: ["req>L1"], hi: ["kernel", "order"] }),
      takeaway: "**실행 경로**, **배정과 순서**, **장치 배치**는 비용이 다르다",
      narration: "먼저 실행 경로가 실제로 옮긴 byte와 속도를 확인한다. 다음에 배정과 순서를 바꿔 보고, 끝으로 장치 배치를 정한다. 측정 없이 개선됐다고 말하지 않는다.",
      mentions: ["실행 경로", "배정과 순서", "장치 배치"],
    },
    {
      label: "범위",
      title: "숫자로 말할 수 있는 데까지",
      subtitle: "23절 · 두 지연을 함께 잰다",
      diagram: frame({ req: "첫 답 시간", other: "이후 간격", L1: run("가정한 모형"), L2: ["gap", "A·B 간격", "tail 지연"], R2: ["ttft", "C 첫 도착", "TTFT"], L3: first("재서 확인", "store"), links: ["L1>L2", "req>L1"], hi: ["gap", "ttft"] }),
      takeaway: "조각 크기는 **A·B 간격**과 **C 첫 도착**을 재서 정한다",
      narration: "하한과 예측은 후보를 거를 뿐이다. 요청 하나의 C 첫 도착과 진행 중 요청의 A·B 간격을 실제 부하에서 함께 재어야 조각 크기를 정할 수 있다.",
      mentions: ["요청 하나", "진행 중 요청", "A·B 간격", "C 첫 도착"],
    },
  ],
};
