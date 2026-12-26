import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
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
function S(label: string, title: string, subtitle: string, diagram: ShortDiagram, takeaway: string, narration: string, mentions: readonly string[]): ShortScene {
  return { label, title, subtitle, diagram, takeaway, narration, mentions };
}

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "io-overview",
  tag: "세 질문",
  question: "빨라지면 다 빨라질까?",
  scenes: (() => {
    const part = N("part", "계산 하나", "2배 빠름", C[0], R[0], "accent");
    const wait = N("wait", "기다린 시간", "얼마나 줄었나", C[0], R[1]);
    const work = N("work", "처리한 일", "얼마나 늘었나", C[1], R[1]);
    const bill = N("bill", "청구액", "그대로일 수도", C[0], R[2], "warn");
    return [
      S("한 계산", "계산 하나가 두 배 빨라졌다", "답도 두 배 빨라질까", D([part, wait], [E("part", "wait")], ["part"]),
        "**계산 하나**와 **기다린 시간**은 다른 값이다", "계산 하나를 두 배 빠르게 해도 앞뒤 일이 남으면 사용자가 기다린 시간은 조금만 줄 수 있다.", ["계산 하나", "기다린 시간"]),
      S("처리량", "같은 기간에 처리하는 일도 따로 센다", "둘째 질문", D([part, wait, work], [E("part", "wait"), E("part", "work")], ["work"]),
        "**처리한 일**은 기다린 시간과 따로 잰다", "장치가 같은 기간에 처리한 일이 얼마나 늘었는지는 기다린 시간만 봐서는 알 수 없다.", ["처리한 일", "기다린 시간"]),
      S("청구", "빌린 장치와 시간이 같으면 돈은 그대로", "셋째 질문", D([part, wait, work, bill], [E("part", "wait"), E("part", "work"), E("wait", "bill")], ["bill"]),
        "**청구액**까지 세 숫자를 따로 본다", "요청을 더 많이 처리해도 빌린 장치 수와 시간이 같으면 이번 달 청구액은 그대로일 수 있다.", ["청구액"]),
    ];
  })(),
};

export const BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "io-blackbox",
  tag: "입구와 출구",
  question: "어디서 무엇을 보나?",
  scenes: (() => {
    const inp = N("inp", "입력과 조건", "답의 허용 범위", C[0], R[0], "accent");
    const run = N("run", "확인·계산", "값 변환·전송", C[0], R[1]);
    const out = N("out", "답과 시각", "출구에서 확인", C[1], R[1], "accent");
    const log = N("log", "사용 기록", "장치를 쓴 시간", C[0], R[2], "store");
    const bill = N("bill", "청구서", "낸 돈", C[1], R[2], "store");
    return [
      S("입구", "처리할 입력과 지킬 조건이 들어온다", "먼저 정할 것", D([inp, run], [E("inp", "run")], ["inp"]),
        "**입력과 조건**을 정해 두고 잰다", "입력과 답의 조건이 들어가면 안에서 확인·계산·변환·전송이 이어진다.", ["입력과 조건"]),
      S("출구", "답의 내용과 도착 시각을 본다", "나온 것", D([inp, run, out], [E("inp", "run"), E("run", "out")], ["out"]),
        "**답과 시각**을 함께 확인한다", "출구에서는 답의 내용이 조건에 맞는지와 언제 도착했는지를 함께 본다. 답을 대충 만들어 줄인 시간은 같은 개선이 아니다.", ["답과 시각"]),
      S("따로", "장치를 쓴 시간과 청구는 다른 기록", "비용의 경계", D([inp, run, out, log, bill], [E("inp", "run"), E("run", "out"), E("log", "bill")], ["log", "bill"]),
        "**사용 기록**과 **청구서**는 따로 펼친다", "장치를 얼마나 붙잡았는지는 사용 기록에서, 실제 낸 돈은 청구서에서 본다.", ["사용 기록", "청구서"]),
    ];
  })(),
};

export const CASE_SHORT: ShortExplainerSpec = {
  id: "io-case",
  tag: "100 ms",
  question: "40 ms만 바꾸면?",
  scenes: (() => {
    const a = N("a", "입력 확인", "15 ms", C[0], R[0], "muted");
    const b = (role: string, tone: ShortNode["tone"] = "base") => N("b", "관계 계산", role, C[1], R[0], tone);
    const c = N("c", "값 변환", "35 ms", C[0], R[1], "muted");
    const d = N("d", "결과 전송", "10 ms", C[1], R[1], "muted");
    const total = (role: string) => N("t", "걸린 시간", role, C[0], R[2], "accent");
    const extra = N("x", "새 준비", "+5 ms", C[1], R[2], "warn");
    const edges = [E("a", "b"), E("c", "d")];
    return [
      S("기준", "네 일이 차례로 이어져 100 ms", "설명용 가정", D([a, b("40 ms"), c, d, total("100 ms")], edges, ["t"]),
        "**걸린 시간**은 네 구간의 합인 **100 ms**", "입력 확인 15, 관계 계산 40, 값 변환 35, 결과 전송 10 ms가 겹치지 않고 이어져 100 ms다. 가정이다.", ["걸린 시간", "100 ms", "입력 확인", "관계 계산"]),
      S("두 배", "관계 계산만 두 배 빠르게", "40 → 20 ms", D([a, b("20 ms", "accent"), c, d, total("80 ms")], edges, ["b"]),
        "**관계 계산**은 2배, 전체는 **1.25배**", "관계 계산이 20 ms가 되면 전체는 80 ms다. 한 부분은 2배인데 요청은 100/80=1.25배, 곧 걸린 시간 80 ms다.", ["관계 계산", "80 ms"]),
      S("새 비용", "준비 5 ms가 생기면 85 ms", "빼먹으면 안 되는 비용", D([a, b("20 ms", "accent"), c, d, total("85 ms"), extra], edges, ["x", "t"]),
        "**새 준비**까지 더해야 **85 ms**다", "새 방식에 준비 5 ms가 따로 들면 결과는 80이 아닌 85 ms다. 빨라진 부분만 적으면 새 준비가 빠진다.", ["새 준비", "85 ms"]),
    ].map((scene, i) => (i === 1 ? { ...scene, takeaway: "**관계 계산**은 2배인데 전체는 **80 ms**다" } : scene));
  })(),
};

export const WHY_SHORT: ShortExplainerSpec = {
  id: "io-why",
  tag: "분류와 시간",
  question: "분류표로 충분할까?",
  scenes: (() => {
    const map = N("map", "분류표", "누구와 무엇", C[0], R[0], "accent");
    const team = N("team", "맡는 사람", "네 역할", C[0], R[1]);
    const time = N("time", "시간표", "얼마 줄었나", C[1], R[0], "accent");
    const one = N("one", "방법 하나", "두 구간 바꿈", C[1], R[1]);
    const two = N("two", "요청 묶기", "계산·기다림", C[1], R[2]);
    const gate = N("gate", "판정 기준", "오차·한계", C[0], R[2], "store");
    return [
      S("지도", "분류는 누구와 무엇을 고칠지 찾는다", "담당의 지도", D([map, team], [E("map", "team")], ["map"]),
        "**분류표**는 맡길 곳을 찾는 지도다", "계산 규칙, 장치 실행, 요청 차례, 장치 배치를 맡은 사람을 가르는 분류표는 무엇을 고칠지 찾는 데 쓴다.", ["분류표"]),
      S("어긋남", "같은 칸이어도 줄이는 시간은 다르다", "시간표가 따로", D([map, team, time, one], [E("map", "team"), E("time", "one")], ["time"]),
        "**방법 하나**가 두 구간을 바꾸기도 한다", "방법 하나가 관계 계산과 값 변환을 함께 바꿀 수 있어서, 어느 구간이 줄었는지는 시간표에 따로 적는다.", ["방법 하나", "시간표"]),
      S("기준", "받아들일 기준도 미리 정한다", "바꾸기 전에", D([map, team, time, one, two, gate], [E("map", "team"), E("time", "one"), E("one", "two", { dir: "none", dashed: true })], ["two", "gate"]),
        "**판정 기준**은 바꾸기 전에 정한다", "요청 묶기처럼 여러 값을 함께 바꾸는 일이 있어, 허용 오차·기다림 한계·목표 기간을 판정 기준으로 먼저 둔다.", ["판정 기준", "요청 묶기"]),
    ];
  })(),
};

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "io-names",
  tag: "이름",
  question: "무엇을 어떻게 부르나?",
  scenes: (() => {
    const e2e = N("e2e", "end-to-end", "100→80 ms", C[0], R[0], "accent");
    const span = N("span", "요청 하나", "보냄→받음", C[0], R[1]);
    const where = N("where", "바꾸는 자리", "모델~시스템", C[1], R[0]);
    const up = N("up", "가속 배수", "100/80=1.25", C[1], R[1], "accent");
    const roi = N("roi", "ROI", "순편익÷비용", C[1], R[2], "store");
    return [
      S("지연", "요청부터 답까지가 end-to-end 지연", "재는 값", D([e2e, span], [E("span", "e2e")], ["e2e"]),
        "**end-to-end** 지연은 입력과 경계를 고정해 잰다", "요청을 보내고 답을 받기까지 걸린 시간이 end-to-end 지연이다. 앞 사례의 100과 80 ms다.", ["end-to-end"]),
      S("자리", "바꾸는 자리에도 이름이 있다", "모델·커널·런타임·시스템", D([e2e, span, where], [E("span", "e2e"), E("where", "e2e")], ["where"]),
        "**바꾸는 자리**는 모델·커널·런타임·시스템", "바꾸는 자리는 모델, 커널, 런타임, 시스템으로 나눠 부른다.", ["바꾸는 자리"]),
      S("배수", "가속 배수와 ROI는 다른 값", "시간과 돈", D([e2e, span, where, up, roi], [E("span", "e2e"), E("where", "e2e"), E("where", "up", { dir: "none", dashed: true })], ["up", "roi"]),
        "**가속 배수**가 **ROI**를 정하지 않는다", "가속 배수는 변경 전 시간을 변경 후로 나눈 값이고, ROI는 순편익을 비용으로 나눈 값이다.", ["가속 배수", "ROI"]),
    ];
  })(),
};

export const LAYERS_SHORT: ShortExplainerSpec = {
  id: "io-layers",
  tag: "네 층",
  question: "어디를 고칠 수 있나?",
  scenes: (() => {
    const m = N("m", "모델", "정밀도·구조", C[0], R[0], "accent");
    const k = N("k", "커널", "연산 구현", C[0], R[1]);
    const r = N("r", "런타임", "묶음·재사용", C[1], R[0]);
    const s = N("s", "시스템", "복사본 배치", C[1], R[1]);
    const note = N("note", "시간 칸", "1:1 아님", C[1], R[2], "warn");
    return [
      S("모델·커널", "값의 표현과 연산 구현을 바꾼다", "앞의 두 층", D([m, k], [E("m", "k")], ["m", "k"]),
        "**모델**과 **커널**은 계산 자체를 바꾼다", "모델 층은 가중치 정밀도나 계산 구조를, 커널 층은 연산 구현을 바꾼다. 출력 품질과 수치 결과는 확인해야 한다.", ["모델", "커널"]),
      S("실행·배치", "차례와 저장, 그리고 어느 복사본인지", "뒤의 두 층", D([m, k, r, s], [E("m", "k"), E("r", "s")], ["r", "s"]),
        "**런타임**은 실행을, **시스템**은 배치를 바꾼다", "런타임은 제출·요청 묶음·재사용을 바꾸고 시스템은 요청과 데이터를 어느 복사본에 둘지 정한다.", ["런타임", "시스템"]),
      S("주의", "네 층이 네 시간 칸은 아니다", "한 기법이 여러 층", D([m, k, r, s, note], [E("m", "k"), E("r", "s"), E("s", "note", { dashed: true })], ["note"]),
        "네 층과 **시간 칸**은 하나씩 맞지 않는다", "네 층은 설명용 분류다. 한 기법이 여러 층에 걸칠 수 있어 바뀌는 시간 칸은 따로 적는다.", ["시간 칸"]),
    ];
  })(),
};

export const PAPER_SHORT: ShortExplainerSpec = {
  id: "io-paper",
  tag: "1967 논문",
  question: "남는 일은 무엇인가?",
  scenes: (() => {
    const p = N("p", "Amdahl 논문", "483–485쪽", C[0], R[0], "accent");
    const seq = N("seq", "순차 작업", "자료 관리", C[0], R[1]);
    const keep = N("keep", "남는 60 ms", "15+35+10", C[1], R[1], "accent");
    const own = N("own", "p·s 식", "여기서 유도", C[1], R[2], "store");
    return [
      S("원문", "자료 관리는 순차로 남는다고 적었다", "1967년", D([p, seq], [E("p", "seq")], ["seq"]),
        "**순차 작업**이 전체 향상을 제한한다", "Amdahl 논문은 자료 관리 같은 순차 작업이 남아 전체 향상을 제한한다고 논증한다.", ["Amdahl 논문", "순차 작업"]),
      S("대응", "우리 사례에서는 60 ms가 남는다", "확인·변환·전송", D([p, seq, keep], [E("p", "seq"), E("seq", "keep")], ["keep"]),
        "**남는 60 ms**보다 빨리는 못 받는다", "입력 확인 15, 값 변환 35, 전송 10 ms가 남는 60 ms다. 이 값이 그대로면 결과는 60 ms보다 빨라지지 않는다.", ["남는 60 ms"]),
      S("구분", "p·s 식은 원문 식을 옮긴 것이 아니다", "출처의 경계", D([p, seq, keep, own], [E("p", "seq"), E("seq", "keep"), E("keep", "own")], ["own"]),
        "**p·s 식**은 같은 논리로 여기서 유도했다", "p·s 식은 지면에 인쇄된 식이 아니라 같은 논리를 고정 시간 개선에 적용해 유도한 것이다.", ["p·s 식"]),
    ];
  })(),
};

export const PROFILE_SHORT: ShortExplainerSpec = {
  id: "io-profile",
  tag: "분모",
  question: "백분율의 분모는?",
  scenes: (() => {
    const k = N("k", "커널 둘", "40+35 = 75", C[0], R[0], "accent");
    const pk = (tone: ShortNode["tone"] = "accent") => N("pk", "커널 표 비율", "40/75=53%", C[0], R[1], tone);
    const all = N("all", "요청 전체", "100 ms", C[1], R[0]);
    const pa = N("pa", "요청 비율", "40/100=40%", C[1], R[1], "accent");
    const path = N("path", "의존 경로", "시간표로 확인", C[1], R[2], "store");
    return [
      S("표", "커널 합계표는 75 ms를 분모로 쓴다", "가정 사례", D([k, pk()], [E("k", "pk")], ["pk"]),
        "**커널 표 비율**은 약 **53%**", "커널이 둘뿐이면 합계 75 ms에서 관계 계산은 40/75, 약 53%의 커널 표 비율이다. 가정이다.", ["커널 표 비율", "53%"]),
      S("요청", "요청 전체에서는 40%", "분모가 다르다", D([k, pk("muted"), all, pa], [E("k", "pk"), E("all", "pa")], ["pa"]),
        "**요청 비율**은 **40%**라 p로 섞으면 안 된다", "요청 전체 100 ms에서 보면 40%가 요청 비율이다. 표의 비율을 그대로 Amdahl의 p로 쓰면 분모가 틀린다.", ["요청 비율", "40%"]),
      S("경로", "합계표만으로 줄일 시간을 못 정한다", "시작·끝·의존", D([k, pk("muted"), all, pa, path], [E("k", "pk"), E("all", "pa"), E("pa", "path")], ["path"]),
        "**의존 경로**를 시간표로 확인해야 한다", "동시에 실행한 일까지 가려 대상 요청이 기다린 의존 경로를 봐야 줄일 수 있는 시간이 나온다.", ["의존 경로"]),
    ];
  })(),
};

export const CONFIG_SHORT: ShortExplainerSpec = {
  id: "io-config",
  tag: "두 모드",
  question: "설정 하나가 뭘 끄나?",
  scenes: (() => {
    const flag = N("flag", "eager 설정", "True", C[0], R[0], "accent");
    const comp = N("comp", "컴파일 모드", "NONE", C[1], R[0]);
    const graph = N("graph", "그래프 모드", "NONE", C[1], R[1]);
    const cause = N("cause", "20 ms 차이", "원인 둘", C[0], R[1], "warn");
    const axis = N("axis", "한 축 비교", "그래프만 바꿈", C[0], R[2], "store");
    return [
      S("분기", "True 분기가 두 모드를 함께 끈다", "vLLM v0.27.1", D([flag, comp, graph], [E("flag", "comp"), E("flag", "graph")], ["comp", "graph"]),
        "**eager 설정**은 **컴파일 모드**와 **그래프 모드**를 끈다", "enforce_eager=True라는 eager 설정은 컴파일 모드와 그래프 모드를 모두 NONE으로 둔다.", ["eager 설정", "컴파일 모드", "그래프 모드"]),
      S("해석", "느려진 몫을 한쪽에 다 줄 수 없다", "원인이 섞임", D([flag, comp, graph, cause], [E("flag", "comp"), E("flag", "graph"), E("comp", "cause", { dashed: true })], ["cause"]),
        "**20 ms 차이** 전부가 그래프 효과는 아니다", "100 ms로 되돌아왔어도 20 ms 차이는 두 모드가 함께 바뀐 결과다. 그래프 하나의 효과라고 할 수 없다.", ["20 ms 차이"]),
      S("대조", "컴파일은 두고 그래프만 바꾼다", "지원되는 조건에서", D([flag, comp, graph, cause, axis], [E("flag", "comp"), E("flag", "graph"), E("comp", "cause", { dashed: true }), E("cause", "axis")], ["axis"]),
        "**한 축 비교**와 최종 설정을 확인한다", "지원되는 조건에서 컴파일을 유지하고 그래프만 바꾸는 한 축 비교를 한다. 실제로 고른 실행 경로도 본다.", ["한 축 비교"]),
    ];
  })(),
};

export const METRICS_SHORT: ShortExplainerSpec = {
  id: "io-metrics",
  tag: "지표 함수",
  question: "함수는 무엇을 세나?",
  scenes: (() => {
    const rec = (role: string) => N("rec", "성공 기록", role, C[0], R[0], "accent");
    const rate = (role: string) => N("rate", "처리량", role, C[0], R[1]);
    const good = N("good", "90 ms 통과", "0 → 20개", C[1], R[0], "accent");
    const none = N("none", "못 읽는 것", "뜻·GPU초·돈", C[1], R[1], "warn");
    return [
      S("집계", "성공 수를 관측 기간으로 나눈다", "0.1초 기록", D([rec("20개·100 ms"), rate("200 요청/s")], [E("rec", "rate")], ["rate"]),
        "**처리량**은 성공 20개 ÷ 0.1초 = **200 요청/s**", "성공 기록 20개를 관측 기간 0.1초로 나눠 처리량 200 요청/s를 낸다. 0.08초면 250이다. 가정이다.", ["성공 기록", "처리량", "200 요청/s"]),
      S("지연", "허용 90 ms를 지킨 수를 다시 센다", "80 ms 기록", D([rec("20개·80 ms"), rate("250 요청/s"), good], [E("rec", "rate"), E("rec", "good")], ["good"]),
        "**90 ms 통과** 수는 0개에서 20개가 된다", "지연 허용값 90 ms를 주면 100 ms 기록은 0개, 80 ms 기록은 20개가 90 ms 통과로 잡힌다.", ["90 ms 통과"]),
      S("한계", "답의 뜻과 비용은 여기서 안 나온다", "따로 평가", D([rec("20개·80 ms"), rate("250 요청/s"), good, none], [E("rec", "rate"), E("rec", "good"), E("rate", "none", { dashed: true })], ["none"]),
        "**못 읽는 것**은 따로 평가한다", "답 문자열이 틀려도 지표는 같았다. 답의 뜻, GPU초, 돈은 이 함수가 못 읽는 것이다.", ["못 읽는 것", "GPU초"]),
    ];
  })(),
};

export const COST_SHORT: ShortExplainerSpec = {
  id: "io-cost",
  tag: "비용 식",
  question: "비율과 수익률은 같나?",
  scenes: (() => {
    const b = N("b", "한 해 편익", "8,111달러", C[0], R[0], "accent");
    const c = N("c", "초기 비용", "40,000달러", C[0], R[1]);
    const bcr = N("bcr", "편익/비용", "0.2028", C[1], R[0], "accent");
    const roi = N("roi", "투자수익률", "−79.72%", C[1], R[1], "warn");
    return [
      S("두 값", "편익과 비용을 같은 기간에 둔다", "13절의 값", D([b, c], [], ["b", "c"]),
        "**한 해 편익**과 **초기 비용**을 넣는다", "13절의 별도 가정에서 한 해 편익은 약 8,111달러이고 초기 비용은 40,000달러다.", ["한 해 편익", "초기 비용"]),
      S("비율", "비용을 빼지 않은 비율", "B/C", D([b, c, bcr], [E("b", "bcr")], ["bcr"]),
        "**편익/비용**은 약 **0.2028**", "편익을 비용으로 나눈 편익/비용은 약 0.2028이다. 비용을 다 회수하면 1이 된다.", ["편익/비용", "0.2028"]),
      S("수익률", "비용을 뺀 순편익을 나눈다", "(B−C)/C", D([b, c, bcr, roi], [E("b", "bcr"), E("c", "roi")], ["roi"]),
        "**투자수익률**은 약 **−79.72%**", "순편익을 비용으로 나눈 투자수익률은 약 −79.72%다. 손익분기 기준은 0이다.", ["투자수익률", "−79.72%"]),
    ];
  })(),
};

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "io-limits",
  tag: "범위",
  question: "어디까지 통했나?",
  scenes: (() => {
    const ok = N("ok", "통과한 시험", "한 조건", C[0], R[0], "accent");
    const load = N("load", "다른 부하", "길이·도착률", C[0], R[1]);
    const keep = N("keep", "숨기지 않기", "오류·재시도", C[1], R[0], "store");
    const cand = N("cand", "늘어난 구간", "원인 후보", C[1], R[1], "warn");
    const test = N("test", "되돌림 대조", "가설 확인", C[1], R[2], "accent");
    return [
      S("조건", "한 묶음의 성공은 그 조건의 것", "부하를 골라 잰다", D([ok, load], [E("ok", "load", { dashed: true })], ["load"]),
        "**통과한 시험**은 **다른 부하**를 보장하지 않는다", "통과한 시험이 있어도 다른 부하는 따로 잰다. 입력 길이, 동시 요청, 도착률, 장치 조합에서 중요한 것을 고른다.", ["통과한 시험", "다른 부하"]),
      S("분모", "실패와 재시도를 빼지 않는다", "기록할 것", D([ok, load, keep], [E("ok", "load", { dashed: true }), E("ok", "keep")], ["keep"]),
        "오류·재시도는 분모에서 **숨기지 않기**", "시작 준비와 반복 실행을 나눠 재고, 오류·취소·재시도는 숨기지 않기로 정한다.", ["숨기지 않기", "재시도"]),
      S("원인", "늘어난 칸은 아직 후보다", "대조로 확인", D([ok, load, keep, cand, test], [E("ok", "load", { dashed: true }), E("ok", "keep"), E("cand", "test")], ["cand", "test"]),
        "**늘어난 구간**은 **되돌림 대조**로 확인한다", "시간표에서 늘어난 구간은 원인 후보일 뿐이다. 변경을 하나씩 되돌리는 되돌림 대조로 확인한다.", ["늘어난 구간", "되돌림 대조"]),
    ];
  })(),
};

export const DECISION_SHORT: ShortExplainerSpec = {
  id: "io-decision",
  tag: "다음 변경",
  question: "다음엔 무엇을 하나?",
  scenes: (() => {
    const goal = N("goal", "지킬 조건", "답·지연 목표", C[0], R[0], "accent");
    const plan = N("plan", "후보의 시간표", "새 일·겹침", C[0], R[1]);
    const check = N("check", "같은 조건 대조", "지연·품질·돈", C[1], R[1], "accent");
    const base = N("base", "마지막 승인", "기준 고정", C[1], R[2], "store");
    const drift = N("drift", "세 번 +5%", "15.76% 악화", C[0], R[2], "warn");
    return [
      S("먼저", "답의 조건과 지연 목표를 정한다", "그 다음 후보", D([goal, plan], [E("goal", "plan")], ["goal"]),
        "**지킬 조건**을 정하고 **후보의 시간표**를 쓴다", "지킬 조건인 답과 지연 목표를 정한 뒤, 후보의 시간표에 바뀌는 일과 새 일, 겹침을 적는다.", ["지킬 조건", "후보의 시간표"]),
      S("대조", "같은 조건에서 재고 돈을 잇는다", "범위를 남긴다", D([goal, plan, check], [E("goal", "plan"), E("plan", "check")], ["check"]),
        "**같은 조건 대조**로 지연·품질·비용을 본다", "같은 조건 대조로 지연과 처리량, 품질을 보고 비용은 실제 청구 규칙에 연결한다.", ["같은 조건 대조"]),
      S("누적", "직전하고만 견주면 작은 악화가 쌓인다", "고정 기준과 비교", D([goal, plan, check, base, drift], [E("goal", "plan"), E("plan", "check"), E("base", "drift")], ["base", "drift"]),
        "**마지막 승인** 기준으로 누적 악화를 막는다", "5%씩 세 번 +5%면 처음보다 15.76% 나빠진다. 직전 비교만으로는 못 막으니 마지막 승인 기준과도 견준다.", ["마지막 승인", "세 번 +5%", "15.76%"]),
    ];
  })(),
};

export const REVIEW_SHORT: ShortExplainerSpec = {
  id: "io-review",
  tag: "예측",
  question: "값을 바꾸면 어떻게?",
  scenes: (() => {
    const r = N("r", "요청 하나", "100 ms", C[0], R[0]);
    const a = N("a", "준비 5 ms", "언제 끝날까", C[0], R[1], "accent");
    const b = N("b", "요청 20개", "400 ms 써도?", C[1], R[0], "accent");
    const c = N("c", "평균 2.4", "통과시킬까", C[1], R[1], "accent");
    const see = N("see", "답하는 자리", "3·11·19절", C[1], R[2], "store");
    return [
      S("첫째", "새 비용이 붙으면 언제 끝날까", "100 ms 요청", D([r, a], [E("r", "a")], ["a"]),
        "**준비 5 ms**를 더해 끝 시각을 구한다", "관계 계산을 2배 빠르게 했는데 준비 5 ms가 생겼다면 100 ms 요청은 언제 끝날지 먼저 적어 보자.", ["준비 5 ms"]),
      S("둘째", "기다림의 합을 GPU 절감으로?", "단위를 본다", D([r, a, b], [E("r", "a")], ["b"]),
        "**요청 20개**의 합은 작업 시간이 아닐 수 있다", "요청 20개가 함께 빨라졌을 때 기다림 감소의 합 400 ms를 GPU 작업 절감으로 써도 될까?", ["요청 20개", "400 ms"]),
      S("셋째", "평균만 보고 통과시켜도 될까", "95% 구간 1.72–3.08", D([r, a, b, c, see], [E("r", "a"), E("b", "c"), E("c", "see")], ["c", "see"]),
        "**평균 2.4**만 보고 통과시키지 않는다", "허용 악화 3 ms에 평균 2.4, 구간 상한 3.08이다. 답하는 자리는 3·11·19절이다.", ["평균 2.4", "답하는 자리"]),
    ];
  })(),
};
