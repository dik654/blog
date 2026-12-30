// 장면 1 overview, 장면 2 action-interface, 장면 3 embodiment-alignment, 장면 4 system-boundary, 장면 5 pixel-to-3d, 장면 6 closed-loop-release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vla-embodiment-gap(1권 6부 30장 30.1절). 장 층(chapter:robot-action)의 "실행 간극" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다. paper-* div는 절 안의 인용 상자라 장면에 넣지 않았다.
 * 위치 값(장 흐름 그림 등록용): position = { input: "‘컵을 집어’ 요청", label: "실행 간극", output: "다섯 실행 계약" }.
 * 무대 틀: 주인공 "컵 요청"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 ‘컵을 집어’ 한 문장이다.
 * 확대 원점은 장 그림의 "실행 간극" 칸 가운데 (222, 25)이고 경로는 장 그림과 같다.
 * 숫자는 모두 글에 있는 값이다: 다섯 계약(의미·3D 좌표·행동·제어·재관측), LAION-5B 58억 5천만 쌍 대 OpenVLA 97만·Octo 80만 trajectory(3~4자리 차이),
 * RT-2 62%(baseline MOO 35%, RT-1 32%), 256 bin·차원 8개, Open X-Embodiment 22 robot·527 skill·160,266 task, 20·100·500 demonstrations,
 * 성공률 곱 0.9³=72.9%·0.8³=51.2%(가정), 10Hz·100ms·추론 180ms(가정)·관측 나이 180~260ms, 컵 5cm 이동.
 * 질문 하나: 컵을 찾은 결과가 안전한 움직임이 되려면 무엇을 더 통과하나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "로봇과 행동 모델"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 두 시스템은 대안이며, 세 부품을 쓰는 경우의 두 가정만 나란히 비교한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "systems" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "컵 요청", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "systems") {
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s3" },
      { from: "s3", to: "s2" }, { from: "s3", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last || (layout === "systems" && to === "s2")).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: layout === "systems" ? ["s2", "s4"] : [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vla-gap",
  tag: "실행 간극",
  question: "알아본 컵을 안전하게 집으려면?",
  scenes: [
    scene(
      "개요",
      "컵을 알아보는 단계부터 집었는지 확인하기까지 다섯 조건을 본다",
      "1절 · 의미 인식 다음",
      "‘컵을 집어’",
      [["컵 찾기", "VLM이 이미지에서", "muted"], ["다섯 계약", "의미~재관측"], ["규모 격차", "3~4자리 차이"], ["성공률 62%", "RT-2 평가"]],
      "컵을 찾는 일은 **다섯 계약** 중 첫 단계다",
      "VLM의 컵 찾기에서 출발해 의미·3D 좌표·행동·제어·재관측의 다섯 계약을 살핀다. LAION-5B의 이미지·텍스트 58억 5천만 쌍과 OpenVLA의 시연 97만 건 사이에는 3~4자리의 규모 격차가 있다. RT-2의 성공률 62%는 낯선 물체·배경·환경을 쓴 평가에서 나온 값이다.",
      ["컵 찾기", "다섯 계약", "규모 격차", "성공률 62%"],
    ),
    scene(
      "행동 인터페이스",
      "행동은 표준 어휘가 없어서 로봇이 쓸 형식부터 맞춰야 한다",
      "2절 · 행동의 단위와 표현",
      "‘컵을 집어’",
      [["행동 단위", "차원·단위·주기"], ["세 연결", "언어·공간·행동"], ["256칸 토큰", "차원 8개"], ["표현 고르기", "토큰·묶음·분포"]],
      "행동은 **행동 단위**부터 맞춰야 한다",
      "손끝 6-DoF 자세, 관절 값, 그리퍼 상태는 행동 단위인 차원·단위·주기부터 다르다. ‘컵’이라는 말은 세 연결인 언어·공간·행동을 차례로 건너야 하고 앞이 틀리면 오차가 뒤로 전해진다. RT-2는 한 차원을 256칸으로 나눠 차원 8개를 256칸 토큰으로 냈고, 다른 길은 표현 고르기에서 비교한다.",
      ["행동 단위", "세 연결", "256칸 토큰", "표현 고르기"],
    ),
    scene(
      "정렬",
      "여러 로봇의 사전학습은 적응의 시작점을 바꿀 뿐 적응을 없애지 않는다",
      "3절 · 사전학습과 적응",
      "‘컵을 집어’",
      [["사전학습", "22개 로봇 데이터"], ["데이터 규모", "80만·97만"], ["남는 맞춤", "센서·몸·행동"], ["적응 비교", "20·100·500개"]],
      "사전학습 뒤에도 **남는 맞춤**이 있다",
      "Open X-Embodiment는 여러 기관의 사전학습 데이터를 22개 로봇, 527개 skill, 160,266개 task 규모로 표준화했다. 데이터 규모는 Octo가 80만, OpenVLA가 97만 trajectory다. 그래도 새 로봇의 센서·몸·행동 정규화는 남는 맞춤이라 20·100·500개 시연으로 적응 비교를 해서 이득을 가른다.",
      ["사전학습", "데이터 규모", "남는 맞춤", "적응 비교"],
    ),
    scene(
      "시스템 경계",
      "행동까지 한 모델이 맡을지, 기존 로봇 스택과 나눌지 정한다",
      "4절 · 통째 정책과 나눈 시스템",
      "‘컵을 집어’",
      [["통째 정책", "행동까지 한 모델"], ["90%씩이면", "72.9% (가정)", "accent"], ["나눈 시스템", "VLM과 기존 스택"], ["80%씩이면", "51.2% (가정)", "warn"]],
      "세 단계가 독립이면 **성공률을 곱해** 전체 성공률을 구한다",
      "통째 정책은 인식부터 행동까지 한 모델이 배우고, 나눈 시스템은 의미 판단과 계획·제어를 나눠 맡는다. 나눈 시스템의 세 단계가 서로 독립이라고 가정하자. 각 단계의 성공률이 90%씩이면 전체는 0.9³=72.9%다. 각 단계가 80%씩이면 0.8³=51.2%다.",
      ["통째 정책", "나눈 시스템", "90%씩이면", "80%씩이면"],
      "systems",
    ),
    scene(
      "픽셀에서 3D",
      "VLM이 고른 픽셀 하나를 깊이와 변환으로 3D 목표점에 올린다",
      "5절 · 픽셀, 깊이, 월드 좌표",
      "‘컵을 집어’",
      [["고른 픽셀", "(u, v)"], ["깊이 곱하기", "z로 점 하나"], ["월드 좌표", "T_wc로 옮김"], ["오차 전파", "깊이·보정", "warn"]],
      "픽셀이 맞아도 **오차 전파**로 목표점이 틀릴 수 있다",
      "VLM이 고른 픽셀 (u, v)에 K⁻¹을 쓰면 그 픽셀을 지나는 광선 방향이 나온다. 여기에 광축 방향 깊이 z를 곱하면 점 하나가 정해지고, T_wc가 플래너가 쓰는 월드 좌표로 옮긴다. 깊이 오차는 점을 광선 따라 밀고 보정 오차는 광선을 기울이는 오차 전파가 생긴다.",
      ["고른 픽셀", "깊이 곱하기", "월드 좌표", "오차 전파"],
    ),
    scene(
      "닫힌 고리",
      "배포는 정답 하나가 아니라 닫힌 고리의 궤적으로 판정한다",
      "6절 · 제어 주기와 복구 기록",
      "‘컵을 집어’",
      [["10Hz 제어", "100ms마다 한 번"], ["묵은 관측", "추론 180ms (가정)", "warn"], ["변화 하나씩", "컵 5cm 이동 등"], ["복구 기록", "미끄러진 뒤 재시도"]],
      "성공률 하나 대신 **복구 기록**까지 남긴다",
      "10Hz 제어에는 100ms마다 행동을 적용할 기회가 있다. 180ms씩 걸리는 추론을 쉬지 않고 이어 간다고 가정하면 첫 1초의 10번 중 5번만 새 행동을 쓴다. 그때도 180~260ms 전의 묵은 관측을 쓴다. 그래서 컵을 5cm 옮기는 식으로 변화 하나씩 바꿔 시험하고, 미끄러진 뒤 다시 잡는 복구 기록까지 남겨 판정한다.",
      ["10Hz 제어", "묵은 관측", "변화 하나씩", "복구 기록"],
    ),
  ],
};
