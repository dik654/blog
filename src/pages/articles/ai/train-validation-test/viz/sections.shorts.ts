import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortPulse, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: 2~6절, 8절, 10절의 절 머리 그림. 1,200명을 800/200/200으로 나눈 가정 사례(A·B 오답 수 80·120·40·30·44)를 그대로 쓴다.
 * 7절·9절의 머리 그림은 CandidateSelectionViz·MeanLeakViz가 맡는다. 분홍 원은 묻거나 되돌리는 요청, 하늘색 네모는 오가는 값이다.
 * 이전 장면의 상자는 흐리게(muted) 남겨 두고 이번 장면에서 더한 상자만 accent로 강조한다.
 */

type Def = Omit<ShortNode, "id" | "tone">;
const make = (defs: Record<string, Def>) => (id: string, tone?: ShortTone): ShortNode => ({ id, ...defs[id], tone });
const WIDE = { w: 284 } as const;

const n_order = make({
  pool: { label: "사진 1,200명", role: "정답이 확인됨", x: C[0], y: R[0], ...WIDE },
  train: { label: "train 800명", role: "정답을 읽음", x: C[0], y: R[1] },
  num: { label: "계산 숫자", role: "여기서 고쳐짐", x: C[1], y: R[1] },
  val: { label: "validation", role: "200명의 성적", x: C[0], y: R[2] },
  pick: { label: "고른 후보", role: "A 또는 B", x: C[1], y: R[2] },
  test: { label: "test 200명", role: "마지막에 열기", x: C[0], y: R[3] },
  report: { label: "보고할 점수", role: "선택 뒤의 결과", x: C[1], y: R[3] },
});
const e1_o: ShortEdge = { from: "train", to: "num" };
const e2_o: ShortEdge = { from: "val", to: "pick" };
const e3_o: ShortEdge = { from: "test", to: "report" };

const n_case = make({
  a: { label: "후보 A", role: "train 80번 틀림", x: C[0], y: R[0] },
  b: { label: "후보 B", role: "train 120번 틀림", x: C[1], y: R[0] },
  sa: { label: "A 10%", role: "80/800", x: C[0], y: R[1] },
  sb: { label: "B 15%", role: "120/800", x: C[1], y: R[1] },
  va: { label: "A 20%", role: "40/200", x: C[0], y: R[2] },
  vb: { label: "B 15%", role: "30/200", x: C[1], y: R[2] },
  pick: { label: "고른 후보 B", role: "오답률 최소", x: C[1], y: R[3] },
  rule: { label: "미리 정한 기준", role: "둘째 묶음 오답률", x: C[0], y: R[3] },
});

const n_parts = make({
  train: { label: "train 800명", role: "반복해서 읽음", x: C[0], y: R[0] },
  num: { label: "계산 숫자", role: "계속 바뀜", x: C[1], y: R[0] },
  val: { label: "validation", role: "후보 답을 비교", x: C[0], y: R[1] },
  pick: { label: "후보 선택", role: "A 또는 B", x: C[1], y: R[1] },
  test: { label: "test 200명", role: "B를 한 번 평가", x: C[0], y: R[2] },
  report: { label: "보고할 수치", role: "평가 결과", x: C[1], y: R[2] },
  pid: { label: "사람 식별자", role: "한 사람은 한 묶음", x: C[0], y: R[3] },
  copy: { label: "복사한 사진", role: "여러 묶음에 들어감", x: C[1], y: R[3] },
});
const eTrain: ShortEdge = { from: "train", to: "num" };
const eVal: ShortEdge = { from: "val", to: "pick" };
const eTest: ShortEdge = { from: "test", to: "report" };
const pay_p = (from: string, to: string): ShortPulse => ({ from, to, kind: "payload" });

const n_holdout = make({
  val: { label: "validation", role: "B를 고르는 데 씀", x: C[0], y: R[0] },
  score: { label: "B의 15%", role: "고른 뒤의 최솟값", x: C[1], y: R[0] },
  luck: { label: "우연한 차이", role: "실제 성능은 같음", x: C[1], y: R[1] },
  tries: { label: "100번 확인", role: "같은 자료로 반복", x: C[0], y: R[1] },
  test: { label: "test 200명", role: "선택에 안 씀", x: C[0], y: R[2] },
  final: { label: "최종 점수", role: "B만 평가", x: C[1], y: R[2] },
});
const vs_h: ShortEdge = { from: "val", to: "score" };
const ls_h: ShortEdge = { from: "luck", to: "score", label: "끼어듦" };
const tl_h: ShortEdge = { from: "tries", to: "luck" };

const n_names = make({
  train: { label: "train set", role: "첫 800명", x: C[0], y: R[0] },
  param: { label: "parameter", role: "배워서 정함", x: C[1], y: R[0] },
  val: { label: "validation set", role: "다음 200명", x: C[0], y: R[1] },
  choice: { label: "고를 것", role: "속도·구조·시점", x: C[1], y: R[1] },
  test: { label: "test set", role: "마지막 200명", x: C[0], y: R[2] },
  final: { label: "최종 평가", role: "선택이 끝난 뒤", x: C[1], y: R[2] },
  role: { label: "맡은 결정", role: "이름을 정하는 것", x: C[0], y: R[3] },
  ratio: { label: "800:200:200", role: "이름과 무관함", x: C[1], y: R[3] },
});
const e_n = (from: string, to: string): ShortEdge => ({ from, to });
const p_n = (from: string, to: string): ShortPulse => ({ from, to, kind: "payload" });

const n_source = make({
  doc: { label: "공식 문서", role: "선택에 쓰지 않음", x: C[0], y: R[0] },
  test: { label: "test의 22%", role: "B의 최종 오답률", x: C[1], y: R[0] },
  edit: { label: "판정 기준 수정", role: "22%를 본 뒤", x: C[1], y: R[1] },
  rule: { label: "예측 규칙", role: "test 정보에 반응", x: C[1], y: R[2] },
  old: { label: "원래 B의 22%", role: "선택이 끝난 평가", x: C[0], y: R[3] },
  next: { label: "새 규칙의 점수", role: "test를 보며 고침", x: C[1], y: R[3] },
});
const p_s = (from: string, to: string, kind: ShortPulse["kind"]): ShortPulse => ({ from, to, kind });
const doc_s: ShortEdge = { from: "doc", to: "test", dir: "forward" };
const te_s: ShortEdge = { from: "test", to: "edit", label: "보고", dashed: true };
const er_s: ShortEdge = { from: "edit", to: "rule", label: "달라짐" };

const n_gap = make({
  ta: { label: "A의 train", role: "오답률 10%", x: C[0], y: R[0] },
  va: { label: "A의 validation", role: "오답률 20%", x: C[1], y: R[0] },
  vb: { label: "B의 두 점수", role: "차이 0", x: C[0], y: R[1] },
  tb: { label: "B의 test", role: "오답률 22%", x: C[1], y: R[1] },
  gap: { label: "큰 차이 G", role: "경고일 뿐", x: C[0], y: R[2] },
  check: { label: "조사할 것", role: "원인 후보들", x: C[1], y: R[2] },
  target: { label: "예측할 대상", role: "새 행·사람·미래", x: C[0], y: R[3] },
  unit: { label: "나누는 단위", role: "행·집단·시점", x: C[1], y: R[3] },
});
const p_g = (from: string, to: string, kind: ShortPulse["kind"] = "payload"): ShortPulse => ({ from, to, kind });

export const TVT_ORDER_SHORT: ShortExplainerSpec = {
  id: "tvt-order",
  tag: "배우기·고르기·보고하기",
  question: "세 묶음은 어떤 순서로 무엇을 바꿀까?",
  scenes: [
    {
      label: "배우기",
      title: "첫 묶음의 정답이 계산 숫자를 고친다",
      subtitle: "800명의 사진과 정답을 읽는다",
      diagram: {
        nodes: [n_order("pool", "muted"), n_order("train", "accent"), n_order("num", "accent")],
        edges: [{ from: "pool", to: "train" }, e1_o],
        pulses: [{ from: "train", to: "num", kind: "payload" }],
        highlight: ["train", "num"],
      },
      takeaway: "정답이 **계산 숫자**를 고치는 묶음은 첫 800명뿐이다",
      narration: "사진 1,200명 가운데 첫 묶음 train 800명의 정답이 계산에 쓰는 계산 숫자를 고친다.",
      mentions: ["사진 1,200명", "train 800명", "계산 숫자"],
    },
    {
      label: "고르기",
      title: "둘째 묶음의 성적이 후보를 정한다",
      subtitle: "계산 숫자는 더 바뀌지 않는다",
      diagram: {
        nodes: [n_order("pool", "muted"), n_order("train", "muted"), n_order("num", "muted"), n_order("val", "accent"), n_order("pick", "accent")],
        edges: [e1_o, e2_o],
        pulses: [{ from: "val", to: "pick", kind: "payload" }],
        highlight: ["val", "pick"],
      },
      takeaway: "둘째 묶음의 성적은 **고른 후보**만 바꾼다",
      narration: "둘째 묶음 validation 200명의 성적은 두 후보 가운데 어느 쪽이 고른 후보가 될지만 정한다.",
      mentions: ["validation", "고른 후보"],
    },
    {
      label: "보고하기",
      title: "셋째 묶음은 선택이 끝난 뒤에 쓴다",
      subtitle: "결과를 보고하는 데만 쓴다",
      diagram: {
        nodes: [n_order("train", "muted"), n_order("num", "muted"), n_order("val", "muted"), n_order("pick", "muted"), n_order("test", "accent"), n_order("report", "accent")],
        edges: [e1_o, e2_o, e3_o, { from: "pick", to: "report" }],
        pulses: [{ from: "test", to: "report", kind: "payload" }],
        highlight: ["test", "report"],
      },
      takeaway: "마지막 200명은 **보고할 점수**를 만드는 데만 쓴다",
      narration: "셋째 묶음 test 200명은 선택이 끝난 뒤 고정된 후보의 결과인 보고할 점수를 만드는 데만 쓴다.",
      mentions: ["test 200명", "보고할 점수"],
    },
    {
      label: "되돌림",
      title: "마지막 성적을 보고 다시 고르면 선택에 참여한 것이다",
      subtitle: "화살표는 한 방향이어야 한다",
      diagram: {
        nodes: [n_order("val", "muted"), n_order("pick", "warn"), n_order("test", "muted"), n_order("report", "muted")],
        edges: [e2_o, e3_o, { from: "report", to: "pick", label: "다시", dashed: true, labelSide: "flip" }],
        pulses: [{ from: "report", to: "pick", kind: "request" }],
        highlight: ["pick"],
      },
      takeaway: "보고할 점수를 보고 **다시** 고르면 그 묶음도 선택에 쓴 자료다",
      narration: "보고할 점수를 보고 고른 후보를 다시 고르면 그 묶음도 이미 선택에 참여한 셈이므로, 마지막 결과가 앞의 선택으로 돌아오지 않는지 확인해야 한다.",
      mentions: ["고른 후보", "보고할 점수", "다시"],
      textOnly: ["선택에 쓴 자료"], // 독립 평가를 잃은 묶음을 부르는 말이라 상자로 그리지 않는다.
    },
  ],
};

export const TVT_CASE_SHORT: ShortExplainerSpec = {
  id: "tvt-case",
  tag: "후보 A와 B",
  question: "연습 성적이 좋은 후보를 그대로 고르면 될까?",
  scenes: [
    {
      label: "train",
      title: "처음 800명에서는 A가 덜 틀린다",
      subtitle: "A 80번, B 120번 틀렸다(가정)",
      diagram: {
        nodes: [n_case("a"), n_case("b"), n_case("sa", "accent"), n_case("sb", "accent")],
        edges: [{ from: "a", to: "sa" }, { from: "b", to: "sb" }],
        pulses: [{ from: "a", to: "sa", kind: "payload" }, { from: "b", to: "sb", kind: "payload" }],
        highlight: ["sa", "sb"],
      },
      takeaway: "train 오답률은 **A 10%, B 15%**로 A가 앞선다",
      narration: "처음 800명에서 후보 A는 80번, 후보 B는 120번 틀려서 오답률이 A 10%, B 15%이고 A가 앞선다.",
      mentions: ["후보 A", "후보 B", "A 10%", "B 15%"],
    },
    {
      label: "validation",
      title: "둘째 200명에서는 순서가 뒤집힌다",
      subtitle: "A 40번, B 30번 틀렸다(가정)",
      diagram: {
        nodes: [n_case("sa", "muted"), n_case("sb", "muted"), n_case("va", "accent"), n_case("vb", "accent"), n_case("a", "muted"), n_case("b", "muted")],
        edges: [{ from: "sa", to: "va" }, { from: "sb", to: "vb" }],
        pulses: [{ from: "sa", to: "va", kind: "payload" }, { from: "sb", to: "vb", kind: "payload" }],
        highlight: ["va", "vb"],
      },
      takeaway: "둘째 묶음에서는 **A 20%, B 15%**로 B가 앞선다",
      narration: "둘째 200명에서 후보 A는 40번, 후보 B는 30번 틀려 오답률이 A 20%, B 15%로 바뀐다.",
      mentions: ["A 20%", "B 15%"],
    },
    {
      label: "기준 유지",
      title: "미리 정한 기준대로 B를 고른다",
      subtitle: "train 성적을 이유로 A로 바꾸면 기준을 바꾼 셈이다",
      diagram: {
        nodes: [n_case("sa", "muted"), n_case("va", "muted"), n_case("vb", "muted"), n_case("rule", "accent"), n_case("pick", "accent")],
        edges: [{ from: "vb", to: "pick", label: "선택" }, { from: "rule", to: "pick" }],
        pulses: [{ from: "rule", to: "pick", kind: "request" }],
        highlight: ["rule", "pick"],
      },
      takeaway: "**미리 정한 기준**이 둘째 묶음의 오답률이면 B를 고른다",
      narration: "둘째 묶음의 오답률로 고르겠다고 미리 정한 기준이 있으면 고른 후보 B가 되고, B가 첫 묶음에서 덜 정확하다는 이유로 A를 고르면 처음 정한 선택 기준을 바꾼 셈이다.",
      mentions: ["미리 정한 기준", "고른 후보 B"],
    },
    {
      label: "잠금",
      title: "마지막 200명의 정답은 아직 열지 않는다",
      subtitle: "결정이 끝날 때까지 잠가 둔다",
      diagram: {
        nodes: [n_case("va", "muted"), n_case("vb", "muted"), n_case("pick"), { id: "lock", label: "마지막 200명", role: "아직 열지 않음", x: C[0], y: R[3], tone: "accent" }],
        edges: [{ from: "vb", to: "pick" }, { from: "pick", to: "lock", dir: "none", dashed: true }],
        highlight: ["lock"],
      },
      takeaway: "지금 아는 것은 **고른 후보 B**가 선택용 자료에서 나았다는 사실뿐이다",
      narration: "마지막 200명의 정답은 이 결정이 끝날 때까지 열지 않으므로, 현재 아는 것은 선택용 자료에서 고른 후보 B가 더 나았다는 사실뿐이다.",
      mentions: ["마지막 200명", "고른 후보 B"],
      textOnly: ["선택용 자료"], // 앞 장면의 둘째 묶음(validation)을 가리키는 말이다.
    },
  ],
};

export const TVT_PARTS_SHORT: ShortExplainerSpec = {
  id: "tvt-parts",
  tag: "묶음별 정보 경로",
  question: "묶음마다 어떤 정보가 어디로 나갈 수 있을까?",
  scenes: [
    {
      label: "train",
      title: "첫 묶음은 반복해서 읽는다",
      subtitle: "사진과 정답으로 숫자를 바꾼다",
      diagram: { nodes: [n_parts("train", "accent"), n_parts("num", "accent"), n_parts("val", "muted"), n_parts("pick", "muted")], edges: [eTrain], pulses: [pay_p("train", "num")], highlight: ["train", "num"] },
      takeaway: "첫 묶음의 정보는 **계산 숫자**로 나간다",
      narration: "train 800명에서는 사진과 정답을 반복해서 읽으며 계산 숫자를 바꾼다.",
      mentions: ["train 800명", "계산 숫자"],
    },
    {
      label: "validation",
      title: "둘째 묶음은 학습된 후보를 비교한다",
      subtitle: "나가는 정보는 선택 하나다",
      diagram: { nodes: [n_parts("train", "muted"), n_parts("num", "muted"), n_parts("val", "accent"), n_parts("pick", "accent")], edges: [eTrain, eVal], pulses: [pay_p("val", "pick")], highlight: ["val", "pick"] },
      takeaway: "둘째 묶음의 정보는 **후보 선택**으로 나간다",
      narration: "validation에서는 이미 학습된 후보들의 답을 비교해 A 또는 B를 고르는 후보 선택을 한다.",
      mentions: ["validation", "후보 선택"],
    },
    {
      label: "test",
      title: "셋째 묶음은 선택한 B를 한 번 평가한다",
      subtitle: "나가는 정보는 보고할 수치다",
      diagram: { nodes: [n_parts("val", "muted"), n_parts("pick", "muted"), n_parts("test", "accent"), n_parts("report", "accent")], edges: [eVal, eTest], pulses: [pay_p("test", "report")], highlight: ["test", "report"] },
      takeaway: "셋째 묶음의 정보는 **보고할 수치**로 나간다",
      narration: "test 200명은 선택한 B의 답을 한 번 평가해 보고할 수치를 만든다.",
      mentions: ["test 200명", "보고할 수치"],
    },
    {
      label: "사람 묶기",
      title: "같은 사람은 한 묶음에만 들어간다",
      subtitle: "복사본이 섞이면 새 사람이 아니다",
      diagram: {
        nodes: [n_parts("pick", "muted"), n_parts("report", "muted"), n_parts("test", "muted"), n_parts("pid", "accent"), n_parts("copy", "warn")],
        edges: [eTest, { from: "pid", to: "copy", dir: "none", dashed: true }],
        pulses: [{ from: "pid", to: "copy", kind: "request" }],
        highlight: ["pid", "copy"],
      },
      takeaway: "복사한 사진이 섞이면 **새 사람**을 평가한 것이 아니다",
      narration: "한 사람의 사진을 복사하거나 잘라 만든 복사한 사진이 여러 묶음에 들어가면 새 사진을 평가해도 새 사람을 평가한 것이 아닐 수 있으므로 사람 식별자까지 함께 묶는다.",
      mentions: ["사람 식별자", "복사한 사진"],
      textOnly: ["새 사람"], // 평가가 닿아야 할 대상을 부르는 말이다.
    },
  ],
};

export const TVT_HOLDOUT_SHORT: ShortExplainerSpec = {
  id: "tvt-holdout",
  tag: "마지막 묶음을 남기는 이유",
  question: "선택에 쓴 점수를 왜 최종 성적으로 쓰지 못할까?",
  scenes: [
    {
      label: "선택에 씀",
      title: "비교한 순간 200명의 결과는 선택에 쓰였다",
      subtitle: "15%는 고른 뒤 보고한 최솟값이다",
      diagram: { nodes: [n_holdout("val", "accent"), n_holdout("score", "accent"), n_holdout("luck", "muted"), n_holdout("tries", "muted")], edges: [vs_h], pulses: [{ from: "val", to: "score", kind: "payload" }], highlight: ["val", "score"] },
      takeaway: "둘째 묶음의 **B의 15%**에는 선택한 흔적이 남는다",
      narration: "A와 B를 validation에서 비교한 순간 그 200명의 결과가 B를 고르는 데 쓰였으므로, B의 15%는 후보를 고른 뒤 보고한 최솟값이다.",
      mentions: ["validation", "B의 15%"],
      textOnly: ["선택한 흔적"], // 15%에 남아 있는 성질을 부르는 말이다.
    },
    {
      label: "우연",
      title: "실제 성능이 같아도 점수는 갈릴 수 있다",
      subtitle: "유한한 사진에서는 우연이 끼기 마련이다",
      diagram: { nodes: [n_holdout("val", "muted"), n_holdout("score"), n_holdout("luck", "warn"), n_holdout("tries", "muted")], edges: [vs_h, ls_h], pulses: [{ from: "luck", to: "score", kind: "request" }], highlight: ["luck"] },
      takeaway: "새 사람 성능이 같아도 **우연한 차이**로 한쪽이 앞설 수 있다",
      narration: "두 후보의 실제 새 사람 성능이 같더라도 유한한 사진에서는 우연한 차이 때문에 B의 15%처럼 한 후보의 점수가 더 좋게 나올 수 있다.",
      mentions: ["B의 15%", "우연한 차이"],
    },
    {
      label: "100번",
      title: "후보를 100번 바꾸면 우연을 찾을 기회도 늘어난다",
      subtitle: "같은 자료를 계속 확인하는 경우다(가정)",
      diagram: { nodes: [n_holdout("score", "muted"), n_holdout("luck", "warn"), n_holdout("tries", "accent")], edges: [ls_h, tl_h], pulses: [{ from: "tries", to: "luck", kind: "request" }, { from: "tries", to: "luck", kind: "request", delay: 0.5 }], highlight: ["tries"] },
      takeaway: "100번 확인할수록 **우연한 차이**에 맞는 설정을 찾기 쉬워진다",
      narration: "후보를 100번 바꿔 가며 같은 자료로 100번 확인하면 그 우연한 차이에 맞는 설정을 찾을 기회도 그만큼 늘어난다(가정).",
      mentions: ["100번 확인", "우연한 차이"],
    },
    {
      label: "남긴 묶음",
      title: "끝까지 선택에 쓰지 않은 200명으로 B를 평가한다",
      subtitle: "큰 묶음도 이미 선택에 썼으면 소용없다",
      diagram: { nodes: [n_holdout("luck", "muted"), n_holdout("tries", "muted"), n_holdout("test", "accent"), n_holdout("final", "accent")], edges: [tl_h, { from: "test", to: "final" }], pulses: [{ from: "test", to: "final", kind: "payload" }], highlight: ["test", "final"] },
      takeaway: "선택에 안 쓴 **test 200명**만 독립 성적이 된다",
      narration: "선택용 점수를 최종 점수로 쓰지 않고 끝까지 선택에 참여하지 않은 test 200명으로 B를 평가하며, 마지막 묶음이 크더라도 이미 선택에 썼다면 이 역할은 돌아오지 않는다.",
      mentions: ["test 200명", "최종 점수"],
    },
  ],
};

export const TVT_NAMES_SHORT: ShortExplainerSpec = {
  id: "tvt-names",
  tag: "세 자료의 이름",
  question: "train, validation, test는 무엇으로 정해지는 이름일까?",
  scenes: [
    {
      label: "train set",
      title: "parameter를 배우는 첫 800명이 train set이다",
      subtitle: "이름은 맡은 일에서 나온다",
      diagram: { nodes: [n_names("train", "accent"), n_names("param", "accent"), n_names("val", "muted"), n_names("choice", "muted")], edges: [e_n("train", "param")], pulses: [p_n("train", "param")], highlight: ["train", "param"] },
      takeaway: "**parameter**를 배우는 자료가 train set이다",
      narration: "parameter를 배우는 첫 800명이 train set이다.",
      mentions: ["train set", "parameter"],
    },
    {
      label: "validation",
      title: "후보를 고르는 다음 200명이 validation set이다",
      subtitle: "무엇을 쓸지 고르는 것도 정상적인 선택이다",
      diagram: { nodes: [n_names("train", "muted"), n_names("param", "muted"), n_names("val", "accent"), n_names("choice", "accent")], edges: [e_n("train", "param"), e_n("val", "choice")], pulses: [p_n("val", "choice")], highlight: ["val", "choice"] },
      takeaway: "**고를 것**을 정하는 자료가 validation set이다",
      narration: "후보를 고르는 다음 200명이 validation set이며, 이 자료로 학습 속도나 계산 구조, 저장 시점 중 무엇을 쓸지 고를 것을 정하는 것도 정상적인 선택이다.",
      mentions: ["validation set", "고를 것"],
    },
    {
      label: "test set",
      title: "선택이 끝난 뒤 최종 평가에 쓰는 마지막 200명이 test set이다",
      subtitle: "선택 종료 뒤에야 연다",
      diagram: { nodes: [n_names("val", "muted"), n_names("choice", "muted"), n_names("test", "accent"), n_names("final", "accent")], edges: [e_n("val", "choice"), e_n("test", "final")], pulses: [p_n("test", "final")], highlight: ["test", "final"] },
      takeaway: "선택이 끝난 뒤의 **최종 평가**가 test set의 일이다",
      narration: "선택이 끝난 뒤 최종 평가에 쓰는 마지막 200명이 test set이다.",
      mentions: ["test set", "최종 평가"],
    },
    {
      label: "이름의 기준",
      title: "비율이 아니라 어떤 결정에 정보를 주는지가 이름을 정한다",
      subtitle: "이 이름으로 A와 B를 다시 따라간다",
      diagram: { nodes: [n_names("test", "muted"), n_names("final", "muted"), n_names("role", "accent"), n_names("ratio", "muted")], edges: [e_n("test", "final"), { from: "role", to: "ratio", dir: "none", dashed: true }], highlight: ["role"] },
      takeaway: "이름은 **맡은 결정**에서 나오고 800:200:200에서 나오지 않는다",
      narration: "이름을 정하는 것은 800:200:200 같은 비율이 아니라 그 자료가 어떤 결정에 정보를 주느냐이므로, 맡은 결정에 따라 처음의 A와 B를 이 이름으로 부르며 최종 보고까지 이어 간다.",
      mentions: ["맡은 결정", "800:200:200"],
    },
  ],
};

export const TVT_SOURCE_SHORT: ShortExplainerSpec = {
  id: "tvt-source",
  tag: "공식 문서 문구 적용",
  question: "공식 문서의 한 문장은 이 사례의 무엇을 막을까?",
  scenes: [
    {
      label: "문구",
      title: "test 자료로 모델에 관한 선택을 하지 말라는 문장이다",
      subtitle: "scikit-learn 12.2절 Data leakage",
      diagram: { nodes: [n_source("doc", "accent"), n_source("test", "accent"), n_source("edit", "muted"), n_source("rule", "muted")], edges: [doc_s], pulses: [p_s("doc", "test", "request")], highlight: ["doc", "test"] },
      takeaway: "공식 문서는 test의 22%를 **선택에 쓰지 못하게** 못 박는다",
      narration: "scikit-learn 공식 문서 12.2절은 최종 평가 자료를 모델 선택에 쓰면 안 된다고 하며, 이 사례에서는 test의 22%가 그 제한을 받는 값이다.",
      mentions: ["공식 문서", "test의 22%"],
    },
    {
      label: "기준 수정",
      title: "22%를 본 뒤 판정 기준을 바꾸는 행동이 해당한다",
      subtitle: "문구가 제한하는 선택이다",
      diagram: { nodes: [n_source("doc", "muted"), n_source("test"), n_source("edit", "warn"), n_source("rule", "muted")], edges: [doc_s, te_s], pulses: [p_s("test", "edit", "request")], highlight: ["edit"] },
      takeaway: "22%를 본 뒤 **판정 기준 수정**은 선택에 쓴 것이다",
      narration: "test의 22%를 본 뒤 B의 판정 기준 수정에 나서는 행동이 이 문구가 제한하는 선택에 해당한다.",
      mentions: ["test의 22%", "판정 기준 수정"],
    },
    {
      label: "규칙의 반응",
      title: "숫자를 직접 고치지 않아도 규칙이 반응했다",
      subtitle: "예측을 만드는 규칙이 test 정보를 받았다",
      diagram: { nodes: [n_source("doc", "muted"), n_source("test", "muted"), n_source("edit", "muted"), n_source("rule", "accent")], edges: [te_s, er_s], pulses: [p_s("edit", "rule", "payload")], highlight: ["rule"] },
      takeaway: "숫자를 안 고쳤어도 **예측 규칙**이 test에 반응했다",
      narration: "계산 숫자를 직접 고치지 않았더라도 판정 기준 수정으로 예측 결과를 만드는 예측 규칙이 test 정보에 반응했으므로 문구가 제한하는 선택이다.",
      mentions: ["판정 기준 수정", "예측 규칙"],
      textOnly: ["계산 숫자"], // 앞 절의 상자 이름이라 여기서는 "직접 고치지 않았다"는 부정으로만 부른다.
    },
    {
      label: "따로 둠",
      title: "두 점수를 같은 독립 평가로 합치지 않는다",
      subtitle: "원래 B의 22%와 새 규칙의 점수",
      diagram: { nodes: [n_source("edit", "muted"), n_source("rule", "muted"), n_source("old", "accent"), n_source("next", "warn")], edges: [er_s, { from: "rule", to: "next" }, { from: "old", to: "next", dir: "none", dashed: true }], highlight: ["old", "next"] },
      takeaway: "원래 B의 22%와 새 규칙의 점수를 **합치지 않는다**",
      narration: "원래 B의 22%와 test를 보며 고친 새 규칙의 점수는 같은 독립 평가로 합치지 않는다.",
      mentions: ["원래 B의 22%", "새 규칙의 점수"],
    },
  ],
};

export const TVT_GAP_SHORT: ShortExplainerSpec = {
  id: "tvt-gap",
  tag: "점수 차이 읽기",
  question: "train과 validation의 점수 차이는 무엇을 말해 줄까?",
  scenes: [
    {
      label: "A의 차이",
      title: "A는 train 10%에서 validation 20%로 벌어진다",
      subtitle: "차이는 10%포인트다",
      diagram: { nodes: [n_gap("ta", "accent"), n_gap("va", "accent"), n_gap("vb", "muted"), n_gap("tb", "muted")], edges: [{ from: "ta", to: "va" }], pulses: [p_g("ta", "va")], highlight: ["ta", "va"] },
      takeaway: "A의 두 점수는 **10%포인트** 벌어진다",
      narration: "A의 train 오답률 10%와 A의 validation 오답률 20%의 차이는 10%포인트다.",
      mentions: ["A의 train", "A의 validation"],
    },
    {
      label: "B의 차이",
      title: "B는 두 점수가 같은데도 test에서 22%였다",
      subtitle: "차이가 0이어도 미래는 보장되지 않는다",
      diagram: { nodes: [n_gap("ta", "muted"), n_gap("va", "muted"), n_gap("vb", "accent"), n_gap("tb", "warn")], edges: [{ from: "vb", to: "tb" }], pulses: [p_g("vb", "tb", "request")], highlight: ["vb", "tb"] },
      takeaway: "차이가 작아도 **미래 성능**은 보장되지 않는다",
      narration: "B의 두 점수는 차이가 0이지만 B의 test에서는 22%였으므로, validation 점수 차이가 작다는 조건만으로 미래 성능까지 보장되지는 않는다.",
      mentions: ["B의 두 점수", "B의 test"],
      textOnly: ["미래 성능"], // 아직 열리지 않은 대상이라 그리지 않고 글로만 부른다.
    },
    {
      label: "원인 조사",
      title: "큰 차이는 경고일 뿐 원인을 알려 주지 않는다",
      subtitle: "overfitting 하나로 확정하지 않는다",
      diagram: { nodes: [n_gap("vb", "muted"), n_gap("tb", "muted"), n_gap("gap", "warn"), n_gap("check", "accent")], edges: [{ from: "gap", to: "check" }], pulses: [p_g("gap", "check", "request")], highlight: ["gap", "check"] },
      takeaway: "**큰 차이 G**는 진단의 출발점이고 원인의 증명이 아니다",
      narration: "큰 차이 G는 조사할 것을 알리는 출발점이므로, 원인을 overfitting 하나로 확정하지 않고 분포 차이와 사람·시점 중복, 전처리 일관성을 각각 확인한다.",
      mentions: ["큰 차이 G", "조사할 것"],
      textOnly: ["진단의 출발점"], // 큰 차이 G 상자의 역할을 풀어 쓴 말이다.
    },
    {
      label: "나누는 단위",
      title: "무엇을 예측하느냐가 나누는 단위를 정한다",
      subtitle: "같은 800/200/200도 다른 질문이 된다",
      diagram: { nodes: [n_gap("gap", "muted"), n_gap("check", "muted"), n_gap("target", "accent"), n_gap("unit", "accent")], edges: [{ from: "gap", to: "check" }, { from: "target", to: "unit" }], pulses: [p_g("target", "unit", "request")], highlight: ["target", "unit"] },
      takeaway: "**나누는 단위**는 예측할 대상에서 정해진다",
      narration: "독립인 새 행을 예측하려면 무작위 분리가 후보이고, 새 사람이나 새 병원이면 집단 전체를 묶으며, 미래이면 예측할 대상에 맞춰 나누는 단위를 시점으로 잡고 예측 시점 뒤 정보를 과거 학습에 섞지 않는다.",
      mentions: ["예측할 대상", "나누는 단위"],
    },
  ],
};
