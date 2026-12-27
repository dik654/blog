// 글 머리 큰 그림: embedded/timers-and-sampling
// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 timer,
// 장면 8 adc, 장면 9 rate, 장면 10 alias, 장면 11 source-clock, 장면 12 source-sample, 장면 13 source-model, 장면 14 limits
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";

/** 따라가는 것은 1초에 30번·70번 반복하는 두 신호와 10 ms마다 남는 2.65·1.341·0.841 V다. */
const box = (id: string, label: string, role: string, col: 0 | 1 | 2, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({
  id,
  label,
  role,
  x: col === 1 ? 158 : 2,
  y: [2, 76, 150, 224][row],
  w: col === 2 ? 284 : 128,
  tone,
});

const input = box("s30", "바깥 입력", "계속 바뀜", 0, 0, "accent");
const s30 = box("s30", "30번 신호", "1초에 30번", 0, 0, "accent");
const s70 = box("s70", "70번 신호", "1초에 70번", 1, 0, "warn");
const reader = box("rd", "읽는 장치", "10 ms마다", 2, 1);
const record = box("rec", "남은 기록", "시각과 숫자", 2, 2, "store");
const values = box("rec", "남은 기록", "2.65·1.341·0.841 V", 2, 2, "store");
const goal = box("goal", "목표 시각", "10000 µs", 0, 3);
const real = box("real", "실제 읽기", "10400 µs", 1, 3, "warn");

const goalTop = box("goal", "목표 10000", "µs", 0, 0);
const realTop = box("real", "시작 10400", "µs", 1, 0, "warn");
const keep = box("nxa", "다음 20000", "이전 목표 기준", 0, 1, "accent");
const drift = box("nxb", "다음 20400", "깨어난 기준", 1, 1, "warn");

const timer = box("tm", "타이머", "눈금과 알람", 0, 2, "accent");
const adcBox = box("adc", "ADC", "전압 → 숫자", 1, 2, "accent");

const tick = box("tk", "1 µs 눈금", "64비트", 0, 0);
const timerTop = box("tm", "타이머", "눈금과 알람", 0, 1, "accent");
const alarm = box("alm", "알람 목표", "10000 µs마다", 1, 1, "store");

const adcMid = box("adc", "ADC", "전압 → 숫자", 0, 2, "accent");
const convert = box("cnv", "변환 96주기", "약 2 µs", 1, 2, "store");

const rate = box("rat", "100 Hz", "초당 100개", 0, 1);
const half = box("hlf", "50 Hz", "절반 경계", 1, 1, "warn");

const f70 = box("f70", "70 Hz", "코사인", 1, 0, "warn");
const f30 = box("f30", "30 Hz", "같은 값", 0, 0, "accent");

const nxtKeep = box("src-a", "20000", "delta 음수", 0, 2, "accent");
const nxtNow = box("src-b", "20420", "delta 양수", 1, 2, "warn");
const source = box("src-t", "time.c", "이전 목표 10000", 2, 1);

const startBit = box("st", "START_ONCE", "READY = 0", 2, 0, "accent");
const waitBit = box("wt", "96주기", "약 2 µs", 2, 1);
const result = box("res", "RESULT", "READY = 1", 2, 2, "store");

const cond30 = box("c30", "100 > 60", "30 Hz 성립", 0, 1, "accent");
const cond70 = box("c70", "100 < 140", "70 Hz 불성립", 1, 1, "warn");
const same = box("rec", "같은 전압 기록", "2.65·1.341·0.841 V", 2, 2, "store");

const check = box("chk", "실제 시각", "지터 확인", 0, 3, "warn");
const front = box("frt", "아날로그 필터", "ADC 앞", 1, 3, "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-timers",
  tag: "10 ms 읽기",
  question: "기록만 보고 원래를 알까?",
  scenes: [
    {
      label: "기록",
      title: "시간표대로 읽어도 다 알 수는 없다",
      subtitle: "10 ms마다 읽기",
      diagram: { nodes: [input, reader], edges: [{ from: "s30", to: "rd" }] },
      takeaway: "**바깥 입력**을 **읽는 장치**가 띄엄띄엄 본다",
      narration: "읽는 장치는 바깥 입력을 10 ms마다 본다. 언제 읽었는지와 그사이의 빠르기를 알아야 한다.",
      mentions: ["바깥 입력", "읽는 장치"],
    },
    {
      label: "목록",
      title: "전압이 시각과 숫자의 목록이 된다",
      subtitle: "남는 것은 목록뿐",
      diagram: { nodes: [input, reader, record], edges: [{ from: "s30", to: "rd" }, { from: "rd", to: "rec" }], highlight: ["rec"] },
      takeaway: "장치 밖에는 **남은 기록**만 있다",
      narration: "남은 기록은 시각과 숫자의 목록이다. 너무 빠른 신호는 느린 신호와 같은 목록을 만들 수 있다.",
      mentions: ["남은 기록"],
    },
    {
      label: "두 신호",
      title: "두 신호가 같은 세 값을 남긴다",
      subtitle: "1.65 V 중심, 1 V 폭",
      diagram: {
        nodes: [s30, s70, reader, values],
        edges: [{ from: "s30", to: "rd" }, { from: "s70", to: "rd" }, { from: "rd", to: "rec" }],
        highlight: ["s70", "rec"],
      },
      takeaway: "**30번 신호**와 **70번 신호**가 같은 점을 지난다",
      narration: "30번 신호와 70번 신호는 0·10·20 ms에서 모두 약 2.65·1.341·0.841 V를 남긴다.",
      mentions: ["30번 신호", "70번 신호", "2.65·1.341·0.841 V"],
    },
    {
      label: "실제",
      title: "목표와 실제 읽기는 따로 남긴다",
      subtitle: "400 µs 늦음은 가정",
      diagram: {
        nodes: [s30, s70, reader, values, goal, real],
        edges: [{ from: "s30", to: "rd" }, { from: "s70", to: "rd" }, { from: "rd", to: "rec" }, { from: "goal", to: "real" }],
        highlight: ["goal", "real"],
      },
      takeaway: "**목표 시각**과 **실제 읽기**는 다를 수 있다",
      narration: "목표 시각이 10000 µs여도 실제 읽기는 10400 µs일 수 있으므로 둘 다 남긴다.",
      mentions: ["목표 시각", "실제 읽기"],
    },
    {
      label: "밀림",
      title: "늦은 시각에 붙이면 시간표가 밀린다",
      subtitle: "다음 목표의 기준",
      diagram: {
        nodes: [goalTop, realTop, keep, drift],
        edges: [{ from: "goal", to: "nxa" }, { from: "real", to: "nxb" }],
        highlight: ["nxa", "nxb"],
      },
      takeaway: "**다음 20000**은 눈금, **다음 20400**은 밀림",
      narration: "이전 목표에서 재면 다음 20000 µs이고, 늦게 깬 시각에서 재면 다음 20400 µs가 된다.",
      mentions: ["다음 20000", "다음 20400"],
    },
    {
      label: "이름",
      title: "시각을 알리고 값을 바꾸는 장치",
      subtitle: "타이머와 ADC",
      diagram: {
        nodes: [goalTop, realTop, timer, adcBox],
        edges: [{ from: "goal", to: "tm" }, { from: "tm", to: "adc" }],
        highlight: ["tm", "adc"],
      },
      takeaway: "**타이머**가 알리고 **ADC**가 숫자로 바꾼다",
      narration: "눈금을 세는 장치가 타이머고, 연속 전압을 숫자로 바꾸는 장치가 ADC다.",
      mentions: ["타이머", "ADC"],
    },
    {
      label: "눈금",
      title: "10 ms는 1 µs 눈금 10000칸이다",
      subtitle: "RP2040 시스템 타이머",
      diagram: { nodes: [tick, timerTop, alarm], edges: [{ from: "tk", to: "tm" }, { from: "tm", to: "alm" }], highlight: ["tk", "alm"] },
      takeaway: "**알람 목표**는 10000 µs마다 놓인다",
      narration: "1 µs 눈금을 올리는 타이머가 알람 목표를 0, 10000, 20000 µs에 둔다.",
      mentions: ["1 µs 눈금", "타이머", "알람 목표"],
      // 20000은 알람 목표의 시각 나열일 뿐이고 상자로는 뒤의 원문 장면에서 그린다.
      textOnly: ["20000"],
    },
    {
      label: "변환",
      title: "알람 뒤에 값을 잡는 시간이 든다",
      subtitle: "ADC 클록 48 MHz",
      diagram: {
        nodes: [tick, timerTop, alarm, adcMid, convert],
        edges: [{ from: "tk", to: "tm" }, { from: "tm", to: "alm" }, { from: "adc", to: "cnv" }],
        highlight: ["adc", "cnv"],
      },
      takeaway: "**변환 96주기**는 약 2 µs, 대기는 따로다",
      narration: "ADC의 변환 96주기는 약 2 µs다. 알람 처리 대기와 결과 저장은 여기 없다.",
      mentions: ["ADC", "변환 96주기"],
    },
    {
      label: "빈도",
      title: "10 ms 간격의 절반 경계는 50 Hz다",
      subtitle: "1 ÷ 0.01 s = 100 Hz",
      diagram: { nodes: [adcMid, rate, half], edges: [{ from: "rat", to: "hlf" }], highlight: ["rat", "hlf"] },
      takeaway: "**100 Hz**로 저장하면 경계는 **50 Hz**",
      narration: "ADC가 빨라도 10 ms마다 하나만 남기면 100 Hz고 절반 경계는 50 Hz다.",
      mentions: ["100 Hz", "50 Hz"],
    },
    {
      label: "겹침",
      title: "70 Hz는 30 Hz와 같은 값을 남긴다",
      subtitle: "70 = 100 − 30",
      diagram: { nodes: [f30, f70, rate, half], edges: [{ from: "rat", to: "hlf" }, { from: "f30", to: "rat" }, { from: "f70", to: "hlf" }], highlight: ["f30", "f70"] },
      takeaway: "**70 Hz**는 샘플에서 **30 Hz**로 보인다",
      narration: "경계 위 70 Hz는 30 Hz와 같은 샘플을 남기므로 ADC 앞에서 줄여야 한다.",
      mentions: ["70 Hz", "30 Hz"],
      // ADC는 필터를 둘 자리를 말하는 것이고 이 장면의 그림 대상은 두 성분이라 그리지 않는다.
      textOnly: ["ADC"],
    },
    {
      label: "원문",
      title: "지연의 부호가 다음 기준을 고른다",
      subtitle: "Pico SDK time.c",
      diagram: {
        nodes: [source, nxtKeep, nxtNow],
        edges: [{ from: "src-t", to: "src-a" }, { from: "src-t", to: "src-b" }],
        zoom: { path: ["time.c", "다음 목표"] },
      },
      takeaway: "음수면 **20000**, 양수면 **20420**",
      narration: "time.c에서 delta가 음수면 이전 목표 기준 20000, 양수면 끝난 시각 10420 기준 20420이다.",
      mentions: ["time.c", "20000", "20420"],
    },
    {
      label: "읽기",
      title: "adc_read는 시작하고 기다린다",
      subtitle: "한 번 변환",
      diagram: {
        nodes: [startBit, waitBit, result],
        edges: [{ from: "st", to: "wt" }, { from: "wt", to: "res" }],
        zoom: { path: ["adc_read"] },
      },
      takeaway: "**START_ONCE** 뒤 96주기면 **RESULT**",
      narration: "adc_read는 START_ONCE를 세우고 READY를 기다린 뒤 RESULT를 돌려준다.",
      mentions: ["adc_read", "START_ONCE", "RESULT"],
    },
    {
      label: "복원",
      title: "복원 조건에 세 숫자를 넣는다",
      subtitle: "MIT Sampling 1–2쪽",
      diagram: { nodes: [cond30, cond70, same], edges: [{ from: "c30", to: "rec" }, { from: "c70", to: "rec" }] },
      takeaway: "**100 < 140**이라 70 Hz는 조건 밖이다",
      narration: "30 Hz는 100 > 60이고 70 Hz는 100 < 140인데, 같은 전압 기록을 남긴다.",
      mentions: ["100 > 60", "100 < 140", "같은 전압 기록"],
    },
    {
      label: "확인",
      title: "주기, 시각, 대역을 함께 본다",
      subtitle: "기록 앞뒤의 조건",
      diagram: {
        nodes: [cond30, cond70, same, check, front],
        edges: [{ from: "c30", to: "rec" }, { from: "c70", to: "rec" }, { from: "rec", to: "chk" }, { from: "rec", to: "frt" }],
        highlight: ["chk", "frt"],
      },
      takeaway: "**실제 시각**과 **아날로그 필터**를 확인한다",
      narration: "놓친 값은 돌아오지 않는다. 실제 시각의 지터를 보고 ADC 앞 아날로그 필터로 대역을 막는다.",
      mentions: ["실제 시각", "아날로그 필터"],
    },
  ],
};
