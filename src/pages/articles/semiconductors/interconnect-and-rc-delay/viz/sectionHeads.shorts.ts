import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 6개: 1(overview)·3(case)·6(names)·7(wire)·8(delay)·11(materials)절.
 * 나머지 절은 기존 그림이 h2 바로 아래에 있다. 값은 모두 본문에 있는 가정 수치다.
 * 상자는 왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 순서로 하나씩 늘어난다.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i >= before ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-overview", ...head("선의 전하", "입력은 왜 곧바로 안 바뀔까?", [
  ["출력 전압", "먼저 바뀜"],
  ["연결선", "전하가 지나감"],
  ["선의 저장", "주변에 전하"],
  ["받는 입력", "뒤늦게 바뀜"],
  ["시간 척도", "선까지 계산"],
], [
  [3, "출력과 선", "출력이 바뀌면 전하가 연결선으로 옮겨 가야 한다", "1절 · 소자 사이의 선", "**연결선**을 지나야 전하가 도착한다", "한 소자의 출력 전압이 바뀌어도 그 값이 다른 소자에 곧바로 나타나지 않는다. 그 사이의 연결선으로 전하가 옮겨 가야 한다."],
  [4, "저장", "선도 전하를 저장해 받는 입력은 늦게 바뀐다", "1절 · 채워야 할 몫", "**선의 저장** 때문에 **받는 입력**이 늦어진다", "선은 주변과의 사이에도 전하를 저장한다. 이 선의 저장까지 채운 뒤에야 받는 입력의 전압이 올라간다."],
  [5, "시간 척도", "소자만 보던 계산에 선의 효과를 더한다", "1절 · 이 글이 구하는 것", "**시간 척도**에 선의 몫을 더한다", "어느 저항을 지나 어느 용량을 채우는지 그리고 나면 시간 척도를 계산할 수 있다. 선을 두 배로 늘리거나 재료를 바꿨을 때 어느 항이 달라지는지도 따라간다."],
]) };

export const CASE_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-case", ...head("가정 수치", "선을 놓으면 몇 ps가 될까?", [
  ["500 Ω 출력", "보내는 쪽"],
  ["20 fF 입력", "받는 쪽"],
  ["10 ps", "선을 뺀 값"],
  ["200 Ω 선", "100 fF"],
  ["50+50 fF", "시작과 끝"],
  ["74 ps", "선을 넣은 값"],
], [
  [3, "선 없이", "선을 빼면 500 Ω과 20 fF의 곱은 10 ps다", "3절 · 가정 수치", "선이 없을 때 시간 척도는 **10 ps**다", "보내는 쪽은 500 Ω 출력이고 받는 쪽은 20 fF 입력이다(가정). 선을 빼고 둘을 곱하면 10 ps다."],
  [5, "선 추가", "200 Ω 선의 100 fF는 시작과 끝에 절반씩 둔다", "3절 · 선 하나를 더함", "선의 용량은 **50+50 fF**로 나눈다", "200 Ω 선을 사이에 넣고 선의 용량 100 fF를 시작 쪽과 끝 쪽에 50+50 fF로 나눠 근사한다."],
  [6, "합계", "같은 시간 척도로 재면 74 ps다", "3절 · 84 ps가 아닌 이유", "저항 합에 용량 전체를 곱한 **84 ps**는 답이 아니다", "이렇게 두 경로를 재면 74 ps가 된다. 저항 두 개를 더해 용량 전체에 한 번 곱하면 84 ps가 나오지만 시작 쪽 용량은 선 저항을 거치지 않는다."],
]) };

export const NAMES_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-names", ...head("이름", "이 근사와 값의 이름은?", [
  ["분포 RC", "선에 퍼진 값"],
  ["π 모형", "양쪽에 절반"],
  ["저항 × 용량", "뒤쪽을 곱함"],
  ["Elmore 값", "첫 모멘트"],
  ["도착 시각", "다른 값", "warn"],
], [
  [3, "모형", "선에 퍼진 분포 RC를 π 모형으로 줄인다", "6절 · 근사 회로", "**π 모형**은 용량을 양쪽에 절반씩 놓는다", "저항과 용량이 선 전체에 퍼진 것이 분포 RC다. 선 저항 양쪽에 용량을 절반씩 놓은 근사 회로를 π 모형이라고 부른다."],
  [4, "Elmore", "저항마다 뒤쪽 용량을 곱하면 첫 모멘트가 된다", "6절 · 값의 이름", "곱해서 더한 값이 **Elmore 값**이다", "선형 RC망에서 저항 × 용량을, 곧 저항마다 그 뒤 용량을 곱해 더한 첫 모멘트를 Elmore 값이라고 쓴다."],
  [5, "한계", "Elmore 값은 문턱에 도착한 시각이 아니다", "6절 · 다른 값", "**도착 시각**과는 다른 척도다", "Elmore 값은 정규화한 임펄스 응답을 시간으로 가중 적분한 척도라서, 어느 한 전압 문턱에 닿는 도착 시각과는 다르다."],
]) };

export const WIRE_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-wire", ...head("배선의 R과 C", "길이와 위치는 어떻게 셀까?", [
  ["200 Ω·100 fF", "기준 배선"],
  ["길이 두 배", "400 Ω·200 fF"],
  ["π 근사", "50+50 fF"],
  ["출력 저항", "100+20 fF"],
  ["배선 저항", "50+20 fF"],
], [
  [3, "길이", "길이가 두 배면 저항과 용량이 함께 두 배다", "7절 · 같은 단면 가정", "**길이 두 배**면 R과 C가 각각 두 배다", "재료와 단면이 같다고 두면 200 Ω·100 fF 배선은 길이 두 배에서 400 Ω·200 fF가 된다. 실제 칩에서는 길이만으로 값을 알 수 없다."],
  [4, "π", "배선 용량 100 fF는 시작과 끝에 절반씩 둔다", "7절 · 중간 경로를 남김", "**π 근사**는 50+50 fF로 나눈다", "배선 용량을 한 점에 모으면 선 중간의 충전 경로가 사라지므로, π 근사는 절반씩 양 끝에 둔다."],
  [5, "경로", "출력 저항은 전체를, 배선 저항은 끝 쪽만 충전한다", "7절 · 저항별 용량", "저항마다 **채우는 용량**이 다르다", "출력 저항은 배선 용량 전부와 입력을 합한 100+20 fF를 충전하고, 배선 저항은 끝 쪽 절반과 입력을 합한 50+20 fF를 충전한다."],
]) };

export const DELAY_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-delay", ...head("두 항의 합", "60과 14는 어디서 왔을까?", [
  ["500 Ω×120 fF", "출력 쪽"],
  ["60 ps", "첫 항"],
  ["200 Ω×70 fF", "선 쪽"],
  ["14 ps", "둘째 항"],
  ["74 ps", "두 항의 합"],
], [
  [3, "출력 쪽", "출력 저항이 보는 용량은 120 fF라서 60 ps다", "8절 · 첫 항", "출력 쪽 항은 **60 ps**다", "출력 저항과 배선·입력 용량을 곱한 500 Ω×120 fF는 60 ps다."],
  [4, "선 쪽", "배선 저항이 보는 끝 쪽 70 fF는 14 ps다", "8절 · 둘째 항", "선 쪽 항은 **14 ps**다", "배선 저항은 끝 쪽 배선 절반과 입력만 보므로 200 Ω×70 fF, 곧 14 ps다."],
  [5, "합", "74 ps는 배선 없는 10 ps보다 64 ps 늘었다", "8절 · 늘어난 몫", "늘어난 64 ps 중 **50 ps**는 출력 쪽이다", "두 항의 합 74 ps는 선이 없을 때보다 64 ps 길다. 그중 50 ps는 출력 저항이 새 배선 용량을 채우는 몫이고 14 ps는 배선 저항 몫이다."],
]) };

export const MATERIALS_HEAD_SHORT: ShortExplainerSpec = { id: "el-rc-s-materials", ...head("금속과 절연막", "재료는 어느 항을 바꿀까?", [
  ["74 ps", "가상 기준"],
  ["저항 140 Ω", "69.8 ps"],
  ["용량 50 fF", "44 ps"],
  ["둘 다", "41.3 ps"],
  ["Intel 2002", "30%·50%", "warn"],
], [
  [3, "금속", "금속만 바꿔 저항이 140 Ω이 되면 69.8 ps다", "11절 · 저항 쪽", "금속은 **저항** 자리를 바꾼다", "가상 기준 74 ps에서 저항 140 Ω만 바꾸면 69.8 ps가 된다."],
  [4, "절연막", "용량만 50 fF면 44 ps, 둘 다면 41.3 ps다", "11절 · 용량 쪽", "절연막은 **용량** 자리를 바꾼다", "용량 50 fF만 바꾸면 44 ps이고, 둘 다 바꾸면 41.3 ps다. 효과를 식에서 갈라 보려고 잡은 임의의 수치다."],
  [5, "원문 대조", "원문의 30%와 50%는 서로 다른 측정량이다", "11절 · 바꿔 읽지 않기", "30%와 50%를 **R·C 가정**으로 바꿔 읽지 않는다", "Intel 2002 원문의 30%는 시트 저항 감소이고 50%는 특정 비교의 RC 감소다. 위의 가상 감소율과는 다른 값이다."],
]) };
