import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

/** 이 글의 절 머리 흐름 그림이다. 두 칸(2·158)과 네 줄(2·76·150·224) 격자를 쓴다. */
const box = (id: string, label: string, role: string, col: 0 | 1 | 2, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({
  id,
  label,
  role,
  x: col === 1 ? 158 : 2,
  y: [2, 76, 150, 224][row],
  w: col === 2 ? 284 : 128,
  tone,
});

// #overview — 무엇을 알아야 원래 움직임을 말할 수 있는가
const sig = box("sig", "바깥 신호", "계속 바뀜", 0, 0, "accent");
const list = box("list", "숫자 목록", "일정한 간격", 0, 2, "store");
const when = box("when", "읽은 시각", "실제로 언제", 1, 0);
const speed = box("speed", "바뀌는 빠르기", "읽는 사이", 1, 2, "warn");

export const OVERVIEW_HEAD: ShortExplainerSpec = {
  id: "el-ts-over",
  tag: "10 ms 읽기",
  question: "숫자만 보면 다 알까?",
  scenes: [
    {
      label: "목록",
      title: "바깥 신호를 읽어 숫자를 쌓는다",
      subtitle: "일정한 간격으로 저장",
      diagram: { nodes: [sig, list], edges: [{ from: "sig", to: "list" }] },
      takeaway: "바깥 신호가 **숫자 목록**으로 남는다",
      narration: "장치는 바깥 신호를 일정한 간격으로 읽어 숫자 목록을 만든다.",
      mentions: ["바깥 신호", "숫자 목록"],
    },
    {
      label: "시각",
      title: "실제로 언제 읽었을까",
      subtitle: "첫 번째로 알 것",
      diagram: { nodes: [sig, list, when], edges: [{ from: "sig", to: "list" }, { from: "sig", to: "when" }], highlight: ["when"] },
      takeaway: "먼저 **읽은 시각**을 알아야 한다",
      narration: "원래 움직임을 알려면 숫자를 읽은 시각이 실제로 언제였는지 알아야 한다.",
      mentions: ["읽은 시각"],
    },
    {
      label: "빠르기",
      title: "읽는 사이에 얼마나 바뀔까",
      subtitle: "두 번째로 알 것",
      diagram: {
        nodes: [sig, list, when, speed],
        edges: [{ from: "sig", to: "list" }, { from: "sig", to: "when" }, { from: "list", to: "speed" }],
        highlight: ["speed"],
      },
      takeaway: "읽는 사이의 **바뀌는 빠르기**도 알아야 한다",
      narration: "읽는 사이에 바뀌는 빠르기를 모르면 같은 숫자를 남긴 다른 움직임을 가려낼 수 없다.",
      mentions: ["바뀌는 빠르기"],
    },
  ],
};

// #names — 역할에 이름 붙이기
const tick = box("tick", "타이머", "눈금과 알람", 2, 0, "accent");
const adc = box("adc", "ADC", "전압 → 숫자", 2, 1, "accent");
const sampling = box("smp", "샘플링", "값 하나 얻기", 2, 2, "store");
const jitter = box("jit", "지터", "시각의 흔들림", 0, 3, "warn");
const alias = box("ali", "앨리어싱", "같은 기록", 1, 3, "warn");

export const NAMES_HEAD: ShortExplainerSpec = {
  id: "el-ts-names",
  tag: "이름 붙이기",
  question: "앞의 역할을 뭐라 부를까?",
  scenes: [
    {
      label: "장치",
      title: "시각을 알리는 것과 숫자로 바꾸는 것",
      subtitle: "타이머와 ADC",
      diagram: { nodes: [tick, adc] },
      takeaway: "**타이머**가 알리고 **ADC**가 숫자로 바꾼다",
      narration: "눈금을 세다가 알리는 것이 타이머고, 전압을 숫자로 바꾸는 것이 ADC다.",
      mentions: ["타이머", "ADC"],
    },
    {
      label: "읽기",
      title: "정한 시각에 값 하나를 얻는다",
      subtitle: "이 동작이 샘플링",
      diagram: { nodes: [tick, adc, sampling], edges: [{ from: "adc", to: "smp" }], highlight: ["smp"] },
      takeaway: "값 하나를 얻는 동작이 **샘플링**이다",
      narration: "정한 시각에 값 하나를 얻는 동작을 샘플링이라고 부른다. 10 ms마다면 초당 100번이다.",
      mentions: ["샘플링"],
    },
    {
      label: "탈",
      title: "흔들림과 겹침에도 이름이 있다",
      subtitle: "지터와 앨리어싱",
      diagram: {
        nodes: [tick, adc, sampling, jitter, alias],
        edges: [{ from: "adc", to: "smp" }, { from: "smp", to: "ali" }],
        highlight: ["jit", "ali"],
      },
      takeaway: "시각이 흔들리면 **지터**, 겹치면 **앨리어싱**",
      narration: "실제 읽기 시각의 흔들림이 지터다. 다른 신호가 같은 기록을 만드는 겹침이 앨리어싱이다.",
      mentions: ["지터", "앨리어싱"],
    },
  ],
};

// #timer — 1 µs 눈금 위의 알람 목표
const counter = box("cnt", "64비트 계수기", "1 µs마다 1칸", 2, 0, "accent");
const target = box("tgt", "알람 목표", "10000 µs마다", 2, 1, "store");
const late = box("late", "처리 시작", "10400 µs", 2, 2, "warn");
const next = box("nxt", "다음 목표", "20000 µs", 2, 3, "store");

export const TIMER_HEAD: ShortExplainerSpec = {
  id: "el-ts-timer",
  tag: "타이머",
  question: "10 ms는 몇 칸일까?",
  scenes: [
    {
      label: "눈금",
      title: "1 µs마다 한 칸씩 올라간다",
      subtitle: "10 ms = 10000 µs",
      diagram: { nodes: [counter, target], edges: [{ from: "cnt", to: "tgt" }] },
      takeaway: "**알람 목표**는 10000칸마다 놓인다",
      narration: "64비트 계수기는 1 µs마다 오른다. 알람 목표는 0, 10000, 20000, 30000 µs로 이어진다.",
      mentions: ["64비트 계수기", "알람 목표"],
    },
    {
      label: "늦음",
      title: "처리는 목표보다 늦게 시작할 수 있다",
      subtitle: "400 µs 늦음은 가정",
      diagram: { nodes: [counter, target, late], edges: [{ from: "cnt", to: "tgt" }, { from: "tgt", to: "late" }], highlight: ["late"] },
      takeaway: "**처리 시작**은 10400 µs일 수 있다",
      narration: "인터럽트 대기가 끼면 처리 시작이 10400 µs로 밀릴 수 있다.",
      mentions: ["처리 시작"],
    },
    {
      label: "다음",
      title: "다음 목표는 이전 목표에서 잰다",
      subtitle: "늦게 깬 시각이 아니다",
      diagram: {
        nodes: [counter, target, late, next],
        edges: [{ from: "cnt", to: "tgt" }, { from: "tgt", to: "late" }, { from: "late", to: "nxt" }],
        highlight: ["nxt"],
      },
      takeaway: "**다음 목표**는 20000 µs에 둔다",
      narration: "다음 목표를 20000 µs로 두면 눈금에 맞고, 처리한 시각에 더하면 20400 µs로 밀린다.",
      mentions: ["다음 목표"],
    },
  ],
};

// #adc — 알람에서 기록까지
const alarm = box("alm", "알람", "읽으라는 신호", 2, 0);
const ready = box("rdy", "준비 확인", "ADC가 비었나", 2, 1);
const conv = box("cnv", "변환 96주기", "약 2 µs", 2, 2, "accent");
const save = box("sav", "결과 저장", "시각과 함께", 2, 3, "store");

export const ADC_HEAD: ShortExplainerSpec = {
  id: "el-ts-adc",
  tag: "알람과 변환",
  question: "알람이 값을 읽을까?",
  scenes: [
    {
      label: "알람",
      title: "알람은 읽으라는 신호다",
      subtitle: "일을 예약한다",
      diagram: { nodes: [alarm, ready], edges: [{ from: "alm", to: "rdy" }] },
      takeaway: "**알람**이 울려도 값은 아직 없다",
      narration: "알람은 읽을 때가 됐다고 알릴 뿐이다. ADC 준비 확인을 거친 다음에야 입력을 잡는다.",
      mentions: ["알람", "준비 확인"],
    },
    {
      label: "변환",
      title: "준비를 확인하고 한 번 변환한다",
      subtitle: "ADC 클록 48 MHz",
      diagram: { nodes: [alarm, ready, conv], edges: [{ from: "alm", to: "rdy" }, { from: "rdy", to: "cnv" }], highlight: ["cnv"] },
      takeaway: "**변환 96주기**는 약 2 µs다",
      narration: "준비 확인을 마친 뒤의 변환 96주기는 약 2 µs이고, 처리 지연은 따로 든다.",
      mentions: ["준비 확인", "변환 96주기"],
    },
    {
      label: "저장",
      title: "결과를 읽어 시각과 함께 적는다",
      subtitle: "2 µs 밖의 일",
      diagram: {
        nodes: [alarm, ready, conv, save],
        edges: [{ from: "alm", to: "rdy" }, { from: "rdy", to: "cnv" }, { from: "cnv", to: "sav" }],
        highlight: ["sav"],
      },
      takeaway: "**결과 저장**까지의 시간은 2 µs에 없다",
      narration: "결과 저장과 알람 대기, 입력 회로가 안정되는 시간은 변환 2 µs에 들어 있지 않다.",
      mentions: ["결과 저장"],
    },
  ],
};

// #rate — 간격에서 주파수와 절반 경계
const step = box("stp", "저장 간격", "10 ms", 2, 0);
const rate = box("rat", "샘플링 주파수", "100 Hz", 2, 1, "accent");
const half = box("hlf", "절반 경계", "50 Hz", 2, 2, "warn");
const slow = box("slw", "30 Hz 성분", "50 Hz 아래", 2, 3, "store");

export const RATE_HEAD: ShortExplainerSpec = {
  id: "el-ts-rate",
  tag: "주파수와 경계",
  question: "10 ms면 몇 Hz까지일까?",
  scenes: [
    {
      label: "주파수",
      title: "간격을 뒤집으면 초당 횟수다",
      subtitle: "1 ÷ 0.01 s",
      diagram: { nodes: [step, rate], edges: [{ from: "stp", to: "rat" }] },
      takeaway: "10 ms 간격은 **샘플링 주파수** 100 Hz다",
      narration: "저장 간격 10 ms를 뒤집으면 샘플링 주파수는 100 Hz다.",
      mentions: ["저장 간격", "샘플링 주파수"],
    },
    {
      label: "경계",
      title: "주파수의 절반이 경계다",
      subtitle: "100 ÷ 2 = 50 Hz",
      diagram: { nodes: [step, rate, half], edges: [{ from: "stp", to: "rat" }, { from: "rat", to: "hlf" }], highlight: ["hlf"] },
      takeaway: "**절반 경계**는 50 Hz다",
      narration: "대역이 제한된 이상 신호를 복원하려면 가장 높은 주파수가 절반 경계 50 Hz보다 낮아야 한다.",
      mentions: ["절반 경계"],
    },
    {
      label: "30 Hz",
      title: "30 Hz 성분은 조건 안에 든다",
      subtitle: "실제로는 여유를 둔다",
      diagram: {
        nodes: [step, rate, half, slow],
        edges: [{ from: "stp", to: "rat" }, { from: "rat", to: "hlf" }, { from: "hlf", to: "slw" }],
        highlight: ["slw"],
      },
      takeaway: "**30 Hz 성분**은 50 Hz 아래다",
      narration: "가상의 30 Hz 성분은 조건 안이지만 필터 전이 구간과 지터를 생각해 여유를 둔다.",
      mentions: ["30 Hz 성분"],
    },
  ],
};

// #alias — 같은 샘플과 필터의 자리
const fast: ShortNode = { ...box("h70", "70 Hz", "코사인", 0, 0, "warn"), h: 90 };
const low: ShortNode = { ...box("l30", "30 Hz", "코사인", 1, 0, "accent"), h: 90 };
const same = box("sme", "같은 샘플", "n=0, 1, 2 …", 2, 2, "store");
const filter = box("flt", "아날로그 필터", "ADC 앞에서", 0, 3, "accent");

export const ALIAS_HEAD: ShortExplainerSpec = {
  id: "el-ts-alias",
  tag: "겹침",
  question: "70 Hz가 30 Hz로 보일까?",
  scenes: [
    {
      label: "두 입력",
      title: "빠른 코사인과 느린 코사인",
      subtitle: "둘 다 100 Hz로 읽는다",
      diagram: { nodes: [fast, low] },
      takeaway: "**70 Hz**와 **30 Hz**를 100 Hz로 읽는다",
      narration: "순수한 가상 코사인 70 Hz와 30 Hz를 0.01초마다 읽어 본다.",
      mentions: ["70 Hz", "30 Hz"],
    },
    {
      label: "겹침",
      title: "정수 n에서 값이 똑같다",
      subtitle: "70 = 100 − 30",
      diagram: { nodes: [fast, low, same], edges: [{ from: "h70", to: "sme" }, { from: "l30", to: "sme" }], highlight: ["sme"] },
      takeaway: "둘은 **같은 샘플**을 남긴다",
      narration: "두 코사인은 같은 샘플을 남겨서 숫자만 보고는 원래를 알 수 없다.",
      mentions: ["같은 샘플"],
    },
    {
      label: "필터",
      title: "겹치기 전에 70 Hz를 줄인다",
      subtitle: "뒤의 계산으로는 못 푼다",
      diagram: {
        nodes: [fast, low, same, filter],
        edges: [{ from: "h70", to: "sme" }, { from: "l30", to: "sme" }],
        highlight: ["flt"],
      },
      takeaway: "**아날로그 필터**는 ADC 앞에 둔다",
      narration: "아날로그 필터로 70 Hz를 ADC 전에 줄여야 하고 샘플 뒤의 디지털 필터로는 안 된다.",
      mentions: ["아날로그 필터", "70 Hz"],
    },
  ],
};

// #source-model — 복원 조건에 숫자 넣기
const rule: ShortNode = { ...box("rul", "복원 조건", "fs > 2 × f", 2, 0), h: 90 };
const ok = box("ok", "100 > 60", "30 Hz 성립", 0, 2, "accent");
const no = box("no", "100 < 140", "70 Hz 불성립", 1, 2, "warn");
const values = box("val", "2.65·1.341·0.841", "두 신호의 전압", 2, 3, "store");

export const MODEL_HEAD: ShortExplainerSpec = {
  id: "el-ts-model",
  tag: "복원 조건",
  question: "원문 조건에 넣으면?",
  scenes: [
    {
      label: "조건",
      title: "샘플링 주파수가 두 배를 넘어야 한다",
      subtitle: "MIT Sampling 1–2쪽",
      diagram: { nodes: [rule] },
      takeaway: "**복원 조건**은 입력 범위의 제한이다",
      narration: "복원 조건은 샘플링 주파수가 입력의 가장 높은 주파수의 두 배를 넘어야 한다는 것이다.",
      mentions: ["복원 조건"],
    },
    {
      label: "대입",
      title: "30 Hz는 되고 70 Hz는 안 된다",
      subtitle: "100과 2 × f 비교",
      diagram: { nodes: [rule, ok, no], edges: [{ from: "rul", to: "ok" }, { from: "rul", to: "no" }], highlight: ["ok", "no"] },
      takeaway: "**100 > 60**은 맞고 **100 < 140**은 조건 밖",
      narration: "30 Hz는 100 > 60이라 성립하고, 70 Hz는 100 < 140이라 성립하지 않는다.",
      mentions: ["100 > 60", "100 < 140"],
    },
    {
      label: "전압",
      title: "그런데 남는 전압은 똑같다",
      subtitle: "1.65 V를 더한 값",
      diagram: {
        nodes: [rule, ok, no, values],
        edges: [{ from: "rul", to: "ok" }, { from: "rul", to: "no" }, { from: "ok", to: "val" }, { from: "no", to: "val" }],
        highlight: ["val"],
      },
      takeaway: "두 신호 모두 **2.65·1.341·0.841** V다",
      narration: "두 신호 모두 2.65·1.341·0.841 V로 시작해서 디지털 계산만으로 고를 수 없다.",
      mentions: ["2.65·1.341·0.841"],
    },
  ],
};

// #limits — 함께 확인할 것
const period = box("prd", "목표 주기", "10 ms", 2, 0);
const actual = box("act", "실제 시각", "지터", 0, 1, "warn");
const band = box("bnd", "입력 대역", "높은 성분 제한", 1, 1, "accent");
const missed = box("mis", "놓친 목표", "값은 안 돌아옴", 0, 2, "warn");
const again = box("rsl", "샘플링 주파수", "다시 정하기", 1, 2);

export const LIMITS_HEAD: ShortExplainerSpec = {
  id: "el-ts-limits",
  tag: "경계",
  question: "무엇을 더 확인할까?",
  scenes: [
    {
      label: "시각",
      title: "목표와 실제 시각은 다를 수 있다",
      subtitle: "흔들림이 지터다",
      diagram: { nodes: [period, actual], edges: [{ from: "prd", to: "act" }] },
      takeaway: "**실제 시각**의 흔들림은 따로 분석한다",
      narration: "목표 주기가 10 ms여도 실제 시각은 ISR 대기와 ADC 준비 때문에 흔들린다.",
      mentions: ["목표 주기", "실제 시각"],
    },
    {
      label: "놓침",
      title: "놓친 값은 나중에 되찾지 못한다",
      subtitle: "건너뛸지 정한다",
      diagram: {
        nodes: [period, actual, missed],
        edges: [{ from: "prd", to: "act" }, { from: "act", to: "mis" }],
        highlight: ["mis"],
      },
      takeaway: "**놓친 목표**의 전압은 돌아오지 않는다",
      narration: "놓친 목표는 콜백을 나중에 불러도 그 사이의 실제 전압을 되찾지 못한다.",
      mentions: ["놓친 목표"],
    },
    {
      label: "대역",
      title: "입력 대역을 제한할 수 있는가",
      subtitle: "못 하면 주파수를 바꾼다",
      diagram: {
        nodes: [period, actual, missed, band, again],
        edges: [{ from: "prd", to: "act" }, { from: "act", to: "mis" }, { from: "prd", to: "bnd" }, { from: "bnd", to: "rsl" }],
        highlight: ["bnd", "rsl"],
      },
      takeaway: "**입력 대역**을 못 막으면 **샘플링 주파수**를 바꾼다",
      narration: "입력 대역의 높은 성분을 제한할 수 없다면 샘플링 주파수도 다시 정해야 한다.",
      mentions: ["입력 대역", "샘플링 주파수"],
    },
  ],
};
