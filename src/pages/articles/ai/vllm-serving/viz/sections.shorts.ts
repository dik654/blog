import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리의 작은 흐름 그림. 절 하나에 묶음 하나이고, 숫자는 그 절 본문의 값(대부분 설명용 가정)이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
type Edge = NonNullable<ShortDiagram["edges"]>[number];
const E = (from: string, to: string, extra: Partial<Edge> = {}): Edge => ({ from, to, ...extra });
/** 상자와 선으로 한 장면 그림을 만든다. 점은 마지막 선을 따라 움직인다. */
function D(nodes: ShortNode[], edges: Edge[], highlight: string[]): ShortDiagram {
  const last = edges.at(-1);
  return { nodes, edges, highlight, pulses: last ? [{ from: last.from, to: last.to, kind: "request" }] : [] };
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "vserve-overview",
  tag: "빈 자리",
  question: "짧은 답이 끝난 자리는?",
  scenes: (() => {
    const a = N("a", "긴 답", "계속 생성", C[0], R[0], "accent");
    const b = (role: string, tone: ShortNode["tone"] = "base") => N("b", "짧은 답", role, C[0], R[1], tone);
    const g = (role: string) => N("g", "한 묶음", role, C[1], R[0]);
    return [
      {
        label: "함께 시작",
        title: "두 사람의 요청을 함께 시작한다",
        subtitle: "답 길이가 다르다",
        diagram: D([a, b("곧 끝남"), g("자리 2개")], [E("a", "g"), E("b", "g")], ["g"]),
        takeaway: "**긴 답**과 **짧은 답**이 **한 묶음**에서 돈다",
        narration: "긴 답과 짧은 답을 한 묶음으로 시작한다. 두 답은 끝나는 때가 다르다.",
        mentions: ["긴 답", "짧은 답", "한 묶음"],
      },
      {
        label: "빈 자리",
        title: "묶음이 끝나기를 기다리면 자리가 빈다",
        subtitle: "새 요청을 못 받는다",
        diagram: D([a, b("끝남", "muted"), g("둘 다 기다림"), N("w", "새 요청", "밖에서 대기", C[1], R[1], "warn")], [E("a", "g"), E("w", "g", { dashed: true })], ["w"]),
        takeaway: "**짧은 답**이 끝나도 **새 요청**은 들어오지 못한다",
        narration: "두 답이 모두 끝날 때까지 새 요청을 받지 않으면, 짧은 답이 끝난 자리는 긴 답이 끝날 때까지 비어 있다.",
        mentions: ["긴 답", "짧은 답", "새 요청"],
      },
      {
        label: "채우기",
        title: "먼저 시작한 답은 잇고 빈 자리를 채운다",
        subtitle: "계산마다 다시 묶는다",
        diagram: D([a, b("끝남", "muted"), g("다시 묶음"), N("w", "새 요청", "빈 자리로", C[1], R[1], "accent")], [E("a", "g"), E("w", "g")], ["g", "w"]),
        takeaway: "**긴 답**은 이어 가고 **새 요청**이 빈 자리에 든다",
        narration: "온라인 서비스는 빈 시간을 줄이면서 긴 답도 계속 이어야 한다. 그래서 새 요청을 빈 자리에 넣어 다시 묶는다.",
        mentions: ["긴 답", "새 요청"],
      },
    ];
  })(),
};

export const BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "vs-blackbox",
  tag: "네 동작",
  question: "안에서 무엇이 이어지나?",
  scenes: (() => {
    const keep = N("keep", "요청 기록", "보관하는 자리", C[0], R[0], "store");
    const pick = N("pick", "고르는 곳", "이번 계산 양", C[1], R[0]);
    const run = N("run", "계산하는 곳", "실제 실행", C[1], R[1]);
    const out = N("out", "출력 조각", "차례로 나감", C[0], R[1]);
    return [
      {
        label: "받기",
        title: "입력 문장과 요청 식별자를 받아 둔다",
        subtitle: "첫째 동작",
        diagram: D([{ ...keep, tone: "accent" }, { ...pick, tone: "muted" }, { ...run, tone: "muted" }, { ...out, tone: "muted" }], [], ["keep"]),
        takeaway: "먼저 **요청 기록**을 만들어 보관한다",
        narration: "문장이 들어오면 식별자를 붙여 요청 기록으로 남긴다.",
        mentions: ["요청 기록"],
      },
      {
        label: "고르기",
        title: "이번에 처리할 요청과 양을 고른다",
        subtitle: "둘째 동작",
        diagram: D([keep, { ...pick, tone: "accent" }, { ...run, tone: "muted" }, { ...out, tone: "muted" }], [E("keep", "pick")], ["pick"]),
        takeaway: "**고르는 곳**이 이번 계산에 넣을 양을 정한다",
        narration: "고르는 곳은 요청 기록을 보고 이번 계산에 넣을 요청과 양을 정한다. 매번 새 요청을 모두 실행할 수는 없다.",
        mentions: ["고르는 곳", "요청 기록"],
      },
      {
        label: "계산",
        title: "계산하고 요청별 기록을 갱신한다",
        subtitle: "셋째 동작",
        diagram: D([keep, pick, { ...run, tone: "accent" }, { ...out, tone: "muted" }], [E("keep", "pick"), E("pick", "run")], ["run"]),
        takeaway: "**계산하는 곳**의 결과로 진행 상태를 고친다",
        narration: "계산하는 곳이 실제 실행을 맡는다. 결과가 돌아오면 남은 요청의 진행 상태를 갱신한다.",
        mentions: ["계산하는 곳"],
      },
      {
        label: "돌려주기",
        title: "출력을 보내고 끝난 요청을 뺀다",
        subtitle: "넷째 동작",
        diagram: D([keep, pick, run, { ...out, tone: "accent" }], [E("keep", "pick"), E("pick", "run"), E("run", "out")], ["out"]),
        takeaway: "**출력 조각**을 보내고 완료한 요청을 뺀다",
        narration: "생성한 출력 조각은 차례로 바깥에 나가고, 끝난 요청은 빠진다. 남은 요청은 다시 고르는 곳으로 돌아간다.",
        mentions: ["출력 조각", "고르는 곳"],
      },
    ];
  })(),
};

export const SMALL_CASE_SHORT: ShortExplainerSpec = {
  id: "vs-smallcase",
  tag: "작은 사례",
  question: "4조각으로 어떻게 읽나?",
  scenes: (() => {
    const a = (role: string, tone: ShortNode["tone"] = "base") => N("a", "요청 A", role, C[0], R[0], tone);
    const b = (role: string, tone: ShortNode["tone"] = "base") => N("b", "요청 B", role, C[0], R[1], tone);
    const lim = (role: string) => N("lim", "한 번의 계산", role, C[1], R[0]);
    return [
      {
        label: "세 요청",
        title: "A와 B가 기다리고 C는 나중에 온다",
        subtitle: "4조각, 요청 2개까지",
        diagram: D([a("입력6·출력3"), b("입력2·출력2"), lim("4조각·2개"), N("c", "요청 C", "입력3·출력1", C[0], R[2], "muted")], [], ["lim"]),
        takeaway: "**한 번의 계산**은 4조각·요청 2개까지다",
        narration: "요청 A, 요청 B, 요청 C는 길이가 서로 다르다. 한 번의 계산은 4조각, 요청 2개까지이고 요청 C는 셋째 계산 뒤에 온다. (가정)",
        mentions: ["요청 A", "요청 B", "요청 C", "한 번의 계산"],
      },
      {
        label: "첫 계산",
        title: "처음에는 A의 입력 4조각만 읽는다",
        subtitle: "예산 4칸이 A로 찬다",
        diagram: D([a("4/6 읽음", "accent"), b("대기"), lim("A 4조각")], [E("a", "lim")], ["lim"]),
        takeaway: "**요청 A**의 4조각이 **한 번의 계산**을 다 쓴다",
        narration: "첫째 계산에는 요청 A의 입력 4조각만 들어간다. 한 번의 계산에 남는 칸이 없어 요청 B는 기다린다.",
        mentions: ["요청 A", "요청 B", "한 번의 계산"],
      },
      {
        label: "둘째 계산",
        title: "A의 남은 2조각과 B의 2조각을 함께 읽는다",
        subtitle: "입력을 다 읽는다",
        diagram: D([a("남은 2조각", "accent"), b("2조각", "accent"), lim("2 + 2 = 4"), N("out", "첫 출력", "각각 1조각", C[1], R[1], "accent")], [E("a", "lim"), E("b", "lim"), E("lim", "out")], ["out"]),
        takeaway: "4조각을 읽어도 **첫 출력**은 요청마다 1조각이다",
        narration: "둘째 계산에서 2 + 2 조각을 읽으면 두 요청이 입력을 마치고 첫 출력을 고른다. 입력 4조각을 처리했다고 출력 4조각이 생기지는 않는다.",
        mentions: ["첫 출력"],
      },
    ];
  })(),
};

export const INSIDE_SHORT: ShortExplainerSpec = {
  id: "vs-inside",
  tag: "요청별 기록",
  question: "요청마다 무엇이 남나?",
  scenes: (() => {
    const a = (role: string, tone: ShortNode["tone"] = "base") => N("a", "요청 A", role, C[0], R[0], tone);
    const ka = (role: string) => N("ka", "A의 기록", role, C[1], R[0], "store");
    const b = (role: string) => N("b", "요청 B", role, C[0], R[1]);
    const kb = N("kb", "B의 기록", "따로 진행", C[1], R[1], "store");
    return [
      {
        label: "읽은 위치",
        title: "A는 4조각을 읽고 2조각이 남았다",
        subtitle: "중간 결과를 저장한다",
        diagram: D([a("남은 2", "accent"), ka("위치 4"), { ...b("아직 대기"), tone: "muted" }, { ...kb, role: "아직 없음", tone: "muted" }], [E("a", "ka")], ["ka"]),
        takeaway: "**A의 기록**이 있어 처음부터 다시 읽지 않는다",
        narration: "요청 A의 읽은 위치는 4이고 입력 2조각이 남았다. 처리한 부분의 중간 결과는 A의 기록에 저장한다.",
        mentions: ["요청 A", "A의 기록"],
      },
      {
        label: "따로",
        title: "B는 자기 입력과 진행 기록을 따로 가진다",
        subtitle: "식별자로 맞춘다",
        diagram: D([a("남은 2"), ka("위치 4"), b("입력 2조각"), kb], [E("a", "ka"), E("b", "kb")], ["b", "kb"]),
        takeaway: "**B의 기록**은 A의 것과 섞이지 않는다",
        narration: "요청 B는 B의 기록을 따로 가진다. 실제 결과가 돌아오면 요청 식별자로 맞춰 그 요청의 출력과 위치를 고친다.",
        mentions: ["요청 B", "B의 기록"],
      },
      {
        label: "끝난 뒤",
        title: "요청이 끝나도 기록이 곧바로 다 지워지진 않는다",
        subtitle: "일부는 재사용한다",
        diagram: D([a("진행 중"), ka("위치 갱신"), b("완료"), { ...kb, role: "일부 남김" }, N("seat", "빈 작업 자리", "새 요청 몫", C[0], R[2], "accent")], [E("a", "ka"), E("b", "kb"), E("b", "seat")], ["seat"]),
        takeaway: "**빈 작업 자리**는 생겨도 기록은 남을 수 있다",
        narration: "요청 B가 끝나면 빈 작업 자리를 새 요청에 넘길 수 있다. 다만 B의 기록 일부는 이후 입력에서 재사용하려고 남길 수 있다.",
        mentions: ["요청 B", "B의 기록", "빈 작업 자리"],
      },
    ];
  })(),
};

export const WHY_SHORT: ShortExplainerSpec = {
  id: "vs-why",
  tag: "두 조건",
  question: "요청 수만 세면 안 되나?",
  scenes: (() => {
    const amount = (role: string, tone: ShortNode["tone"] = "base") => N("amt", "계산 양", role, C[0], R[0], tone);
    const count = (role: string) => N("cnt", "요청 수", role, C[1], R[0]);
    const space = (role: string, tone: ShortNode["tone"] = "store") => N("kv", "저장 공간", role, C[0], R[1], tone);
    return [
      {
        label: "요청 수",
        title: "요청 2개여도 계산 양은 크게 다를 수 있다",
        subtitle: "긴 입력 하나가 문제",
        diagram: D([amount("2 + 2 = 4", "accent"), count("2개"), space("따로 제한", "muted")], [E("cnt", "amt", { dashed: true })], ["amt"]),
        takeaway: "**요청 수**만으로는 **계산 양**을 못 막는다",
        narration: "둘째 계산의 계산 양은 2 + 2 = 4조각이다. 요청 수가 같은 2개여도 긴 입력을 한꺼번에 넣으면 훨씬 커진다.",
        mentions: ["요청 수", "계산 양"],
      },
      {
        label: "공간",
        title: "계산에 여유가 있어도 둘 곳이 없으면 멈춘다",
        subtitle: "서로 대신하지 못한다",
        diagram: D([amount("여유 있음"), count("2개"), space("가득 참", "warn"), N("wait", "대기·재계산", "비우거나 기다림", C[1], R[1], "warn")], [E("cnt", "amt", { dashed: true }), E("kv", "wait")], ["kv", "wait"]),
        takeaway: "**저장 공간**이 없으면 **대기·재계산**이 생긴다",
        narration: "각 요청의 중간 결과를 둘 저장 공간이 없으면 진행할 수 없다. 기록을 비우고 나중에 다시 계산하거나 일부를 기다리게 하는 대기·재계산이 생긴다.",
        mentions: ["저장 공간", "대기·재계산"],
      },
      {
        label: "나눠 읽기",
        title: "긴 입력을 나누면 답을 쓰던 요청도 돈다",
        subtitle: "너무 잘게는 손해",
        diagram: D([amount("나눠 넣음", "accent"), count("2개"), space("남아야 함"), N("dec", "답 쓰는 요청", "중간에 진행", C[1], R[1], "accent"), N("cost", "준비 비용", "잘게 나누면↑", C[0], R[2], "warn")], [E("cnt", "amt", { dashed: true }), E("cnt", "dec")], ["dec", "cost"]),
        takeaway: "**답 쓰는 요청**은 끼어들지만 **준비 비용**이 는다",
        narration: "긴 입력을 나눠 읽으면 답 쓰는 요청이 중간에 진행할 기회를 얻는다. 너무 잘게 나누면 실행 준비 비용이 커질 수 있다.",
        mentions: ["답 쓰는 요청", "준비 비용"],
      },
    ];
  })(),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "vs-loop",
  tag: "이름 붙이기",
  question: "누가 무엇을 맡나?",
  scenes: (() => {
    const front = N("front", "Frontend", "입력 검증·전송", C[0], R[0]);
    const core = N("core", "Engine core", "상태와 계획", C[1], R[0]);
    const exec = N("exec", "Executor", "작업자 조정", C[1], R[1]);
    const work = N("work", "Worker", "모델 계산", C[0], R[1]);
    return [
      {
        label: "입구",
        title: "입구와 실행 중심이 요청을 이어받는다",
        subtitle: "token으로 바꿔 넘긴다",
        diagram: D([{ ...front, tone: "accent" }, { ...core, tone: "accent" }, { ...exec, tone: "muted" }, { ...work, tone: "muted" }], [E("front", "core")], ["front", "core"]),
        takeaway: "**Frontend**가 받고 **Engine core**가 상태를 쥔다",
        narration: "Frontend는 입력을 검증하고 token으로 바꾸며 출력을 전송한다. Engine core는 요청 상태와 계획을 맡는다.",
        mentions: ["Frontend", "Engine core"],
      },
      {
        label: "실행",
        title: "조정하는 쪽과 계산하는 쪽이 나뉜다",
        subtitle: "실패 위치도 다르다",
        diagram: D([front, core, { ...exec, tone: "accent" }, { ...work, tone: "accent" }], [E("front", "core"), E("core", "exec"), E("exec", "work")], ["exec", "work"]),
        takeaway: "**Executor**가 조정하고 **Worker**가 계산한다",
        narration: "Executor는 작업자 실행을 조정하고 Worker가 실제 모델 계산을 한다. 주소 하나로 불러도 내부에서 실패하는 위치는 다르다.",
        mentions: ["Executor", "Worker"],
      },
      {
        label: "반복",
        title: "계산이 끝날 때마다 요청을 다시 고른다",
        subtitle: "continuous batching",
        diagram: D([front, core, exec, work, N("loop", "다음 묶음", "prefill·decode", C[0], R[2], "accent")], [E("front", "core"), E("core", "exec"), E("exec", "work"), E("work", "loop")], ["loop"]),
        takeaway: "**다음 묶음**은 계산이 끝날 때마다 새로 고른다",
        narration: "Worker의 계산이 한 번 끝나면 prefill과 decode 작업을 다시 골라 다음 묶음을 만든다. 이것이 continuous batching이다.",
        mentions: ["Worker", "다음 묶음"],
      },
    ];
  })(),
};

export const DEPLOY_SHORT: ShortExplainerSpec = {
  id: "vs-deploy",
  tag: "배치와 처리량",
  question: "GPU를 늘리면 끝일까?",
  scenes: (() => {
    const r1 = N("r1", "복제본 1", "GPU 4개", C[0], R[0]);
    const r2 = N("r2", "복제본 2", "GPU 4개", C[1], R[0]);
    const total = N("sum", "전체 GPU", "2×4×1 = 8", C[0], R[1], "accent");
    return [
      {
        label: "GPU 배치",
        title: "한 모델을 GPU 4개로 나누고 2벌을 둔다",
        subtitle: "층 묶음은 1개 (가정)",
        diagram: D([{ ...r1, tone: "accent" }, { ...r2, tone: "accent" }, total], [E("r1", "sum")], ["r1", "r2", "sum"]),
        takeaway: "**전체 GPU**는 2×4×1 = 8개다",
        narration: "복제본 1과 복제본 2가 각각 GPU 4개를 쓰고 층 묶음이 1개면 전체 GPU는 8개다. (가정)",
        mentions: ["복제본 1", "복제본 2", "전체 GPU"],
      },
      {
        label: "소유",
        title: "복제본마다 대기열과 KV 공간이 따로다",
        subtitle: "보낸 곳이 상태를 가진다",
        diagram: D([r1, r2, total, N("q", "대기열·KV", "복제본마다", C[1], R[1], "store")], [E("r1", "sum"), E("r2", "q")], ["q"]),
        takeaway: "**대기열·KV**는 복제본마다 따로 생긴다",
        narration: "A·B·C를 다른 복제본으로 보내면 대기열·KV 상태도 달라진다. GPU 수만 말해서는 배치를 설명하지 못한다.",
        mentions: ["대기열·KV"],
      },
      {
        label: "지킨 양",
        title: "1초에 6 token 가운데 4 token만 센다",
        subtitle: "B가 지연 조건을 어겼다",
        diagram: D([N("r1", "총 처리량", "6 token/s", C[0], R[0]), N("r2", "요청 B", "조건 위반", C[1], R[0], "warn"), N("sum", "조건 지킨 양", "A·C 4 token/s", C[0], R[1], "accent")], [E("r2", "r1", { dashed: true }), E("r1", "sum")], ["sum"]),
        takeaway: "**조건 지킨 양**은 4 token/s, 총량 6과 다르다",
        narration: "A·B·C가 3·2·1 token을 냈고 요청 B만 조건을 어기면, 총 처리량 6 token/s 가운데 조건 지킨 양은 4 token/s다. (가정)",
        mentions: ["요청 B", "총 처리량", "조건 지킨 양"],
      },
    ];
  })(),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "vserve-limits",
  tag: "확인할 것",
  question: "무엇이 지연을 깨뜨리나?",
  scenes: (() => {
    const budget = (role: string) => N("bud", "token budget", role, C[0], R[0], "accent");
    const itl = N("itl", "ITL", "나빠질 수 있음", C[1], R[0], "warn");
    const kv = N("kv", "KV 부족", "빼고 재계산", C[0], R[1], "warn");
    const fix = N("fix", "같은 부하 비교", "TTFT·ITL 분포", C[1], R[1], "accent");
    return [
      {
        label: "예산",
        title: "예산을 늘리면 처리량과 ITL이 엇갈린다",
        subtitle: "긴 prefill이 끼어든다",
        diagram: D([budget("크게 잡음"), itl, { ...kv, tone: "muted" }, { ...fix, tone: "muted" }], [E("bud", "itl")], ["itl"]),
        takeaway: "**token budget**을 늘리면 **ITL**이 나빠질 수 있다",
        narration: "token budget을 늘리면 긴 prefill이 더 들어와 전체 처리량은 높아져도 이미 답을 받는 요청의 ITL은 나빠질 수 있다.",
        mentions: ["token budget", "ITL"],
      },
      {
        label: "KV",
        title: "KV가 모자라면 요청을 빼고 다시 계산한다",
        subtitle: "처리량이 떨어질 수 있다",
        diagram: D([budget("크게 잡음"), itl, kv, { ...fix, tone: "muted" }], [E("bud", "itl"), E("bud", "kv")], ["kv"]),
        takeaway: "**KV 부족**은 재계산을 부를 수 있다",
        narration: "KV 부족이면 진행하던 요청을 빼는 preemption과 재계산 때문에 처리량이 떨어질 수 있다. 작은 조각도 준비와 반복 비용을 늘릴 수 있다.",
        mentions: ["KV 부족"],
      },
      {
        label: "기준",
        title: "조정 전에 기준을 정하고 분포를 비교한다",
        subtitle: "p95와 요청별 임계값",
        diagram: D([budget("바꿔 봄"), itl, kv, fix], [E("bud", "itl"), E("bud", "kv"), E("itl", "fix")], ["fix"]),
        takeaway: "**같은 부하 비교**로 TTFT와 ITL 분포를 본다",
        narration: "입력·출력 길이와 도착 간격을 고정한 같은 부하 비교에서 TTFT와 ITL 분포를 확인한다. 지연 기준은 조정 전에 정한다.",
        mentions: ["같은 부하 비교"],
      },
    ];
  })(),
};
