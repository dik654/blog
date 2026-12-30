import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개. 본문 절 6개 가운데 다음 네 절은 h2 바로 아래에 절 전체를 보이는 기존 장면형 Viz가 있어 새로 만들지 않았다.
 * overview(EmbodimentGapViz), system-boundary(SystemBoundaryViz를 h2 아래로 올림), pixel-to-3d(PixelRayViz를 올림), closed-loop-release(ControlTickViz).
 * 새로 만든 절은 action-interface(2절)와 embodiment-alignment(3절)다. 장면은 절마다 3개이고 같은 길에 상자를 하나씩 더한다.
 * 값은 모두 본문에 있는 것이다: 세 grounding(언어·공간·행동), RT-2의 256 bin·8개 차원, ACT·Diffusion Policy·π0,
 * Open X-Embodiment 22 robot·527 skill·160,266 task, Octo 80만·OpenVLA 97만 trajectory, 20·100·500 demonstrations.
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

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[], alternatives = false): Omit<ShortExplainerSpec, "id"> {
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
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      // 토큰과 다른 행동 표현은 같은 행동 값에서 갈라진다.
      const fork = alternatives && use === 5;
      if (fork) nodes[4] = { ...nodes[4], x: SLOTS[5].x };
      const edges = nodes.slice(1).map((n, i) => ({ from: fork && i === 3 ? "n2" : nodes[i].id, to: n.id }));
      const diagram: ShortDiagram = {
        nodes,
        edges,
        pulses: [{ ...edges[edges.length - 1], kind: "payload" }],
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
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const ACTION_INTERFACE_HEAD_SHORT: ShortExplainerSpec = { id: "vla-gap-head-action", ...head("행동 인터페이스", "로봇이 받아 쓸 행동은 어떤 모양일까?", [
  ["컵이라는 말", "언어 지시"],
  ["컵의 좌표", "3D 위치와 자세"],
  ["행동 값", "로봇이 쓸 형식"],
  ["256칸 토큰", "차원 8개"],
  ["다른 표현", "묶음·분포"],
], [
  [3, "세 연결", "‘컵’이라는 말은 좌표를 거쳐 행동 값이 되어야 한다", "2절 · 세 연결", "**컵의 좌표**를 지나야 행동 값이 나온다", "컵이라는 말을 실제 물체에 잇는 것이 언어, 그 물체를 3D 위치와 자세에 잇는 것이 공간, 그 좌표를 행동 값에 잇는 것이 행동이다. 세 연결은 순서대로 쌓이지만 자동으로 이어지지 않는다."],
  [4, "토큰", "RT-2는 한 차원을 256칸으로 나눠 토큰으로 냈다", "2절 · 256칸 토큰", "행동 하나는 **256칸 토큰** 8개다", "RT-2는 각 차원을 256개 bin으로 이산화하고, 6-DoF 자세 변화·그리퍼·episode 종료의 차원 8개를 언어 토큰 번호로 재사용했다. 문법이 맞는 토큰이 충돌과 접촉까지 맞다는 뜻은 아니다."],
  [5, "다른 표현", "묶음과 분포로 내는 길도 있고 세대 교체가 아니다", "2절 · 묶음과 분포", "**다른 표현**은 비용과 데이터를 함께 따진다", "ACT는 여러 미래 행동을 묶음으로 예측했고 Diffusion Policy와 π0는 확산과 flow matching으로 연속 궤적의 분포를 다룬다. 이 순서는 세대 교체가 아니어서 표본 추출 비용, 제어 주기, 시연 수가 함께 맞아야 한다."],
], true) };

export const EMBODIMENT_ALIGNMENT_HEAD_SHORT: ShortExplainerSpec = { id: "vla-gap-head-align", ...head("사전학습과 적응", "여러 로봇으로 사전학습하면 새 로봇에서 무엇이 남을까?", [
  ["여러 로봇", "22개 로봇 데이터"],
  ["공통 시작점", "80만·97만"],
  ["새 로봇", "센서·몸이 다름"],
  ["맞춤 항목", "행동 정규화 등"],
  ["적응 비교", "20·100·500개"],
], [
  [3, "시작점", "여러 로봇의 데이터가 새 로봇의 시작점을 바꾼다", "3절 · 공통 시작점", "**공통 시작점**은 적응을 0으로 만들지 않는다", "Open X-Embodiment는 여러 기관의 데이터를 22개 로봇, 527개 skill, 160,266개 task 규모로 표준화했다. Octo는 80만, OpenVLA는 97만 trajectory로 사전학습했고, 이 시작점은 새 로봇에서 적응이 필요 없다는 뜻이 아니다."],
  [4, "맞춤", "새 로봇에서는 관측과 행동의 규약을 다시 맞춘다", "3절 · 맞춤 항목", "새 로봇은 **맞춤 항목**을 다시 고정한다", "새 로봇의 카메라 수와 위치, 행동 공간의 좌표·단위·범위·주기, 시연의 다양성이 맞춤 항목이다. 같은 RGB 해상도가 같은 관측 분포는 아니고, 출력 차원이 같아도 같은 기구는 아니다."],
  [5, "비교", "얼린 상태와 일부·전체 조정을 같은 작업에서 비교한다", "3절 · 적응 비교", "**적응 비교**로 사전학습의 이득을 가른다", "같은 작업에서 얼린 정책, 행동 헤드만 조정, 전체 조정을 20·100·500개 시연의 성공 곡선으로 비교한다. 조정을 마친 최종 점수만으로는 사전학습 이득을 분리할 수 없다."],
]) };
