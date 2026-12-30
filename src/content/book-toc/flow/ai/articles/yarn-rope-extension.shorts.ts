// 장면 1 overview, 장면 2 rope-foundation, 장면 3 long-context-scope, 장면 4 extension-attempts, 장면 5 yarn-method, 장면 6 implementation, 장면 7 paper-reading-notes
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/yarn-rope-extension(1권 3부 10장 10.1절). 장 층(chapter:block-parts)의 "위치 확장" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(7개, 렌더 순서 그대로): 위 주석의 목록과 같다. long-context-scope는 글 파일에서 <div id>였던 것을 <section id>로 바꿔 절로 센다.
 * paper-reading-notes는 근거 지도 절이라 장면 하나로 둔다.
 * 무대 틀: 주인공 "토큰 벡터"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 위치 m에 놓인 벡터이다.
 * 첫 장면은 장 층의 해당 장면 상태("위치 확장" 칸이 켜짐)와 이어진다.
 * 숫자는 모두 글에 있는 값이다: 원래 길이 L=4096과 목표 L′=32768(배율 s=8), d=128·base 10000, i=63 차원의 27.1°와 216.8°, i=0 약 652바퀴,
 * PI 이후 27.1°와 이웃 차 57.3°→약 7.2°, 회전 수 r의 경계 β 1과 32, m(s)=0.1 ln s+1≈1.21(logit 약 1.46배),
 * 배포 예시의 원래 길이 32768·factor 4·131072. 128K 입력도 글에 있다.
 * 질문 하나: 학습 길이보다 긴 입력에서 위치를 어떻게 읽힐까?
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "블록의 부품"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 토큰 벡터(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 벡터", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-yarn-rope",
  tag: "RoPE에서 YaRN까지",
  question: "긴 입력의 위치는 어떻게 읽을까?",
  scenes: [
    scene(
      "개요",
      "최대 길이를 키워도 위치가 읽힌다는 보장은 없다",
      "1절 · 받아들이는 것과 읽는 것",
      "위치 m",
      [["최대 길이", "입력만 받아들임"], ["위치 해석", "낯선 각도 문제"], ["task 성능", "근거를 찾아 씀"]],
      "받아들이는 것과 **읽는 것**은 다른 문제다",
      "토큰 벡터는 위치 m에 놓인 숫자 묶음이다. 최대 길이만 키우면 더 많은 토큰이 들어오지만, 학습에서 본 적 없는 위치의 각도를 모델이 제대로 읽는다는 보장은 없다. 128K 입력을 받아도 가운데 근거를 놓칠 수 있어서 위치 해석과 task 성능은 따로 확인한다.",
      ["토큰 벡터", "최대 길이", "위치 해석", "task 성능"],
    ),
    scene(
      "회전",
      "두 벡터의 내적에서 회전각은 상대 위치 n−m에 따라 정해진다",
      "2절 · query와 key의 회전",
      "위치 m",
      [["회전 mθ", "좌표 쌍을 돌림"], ["거리 n−m", "내적에 남음"], ["주파수 띠", "차원마다 속도"]],
      "**내적**에는 두 벡터의 값과 상대 위치에 따른 회전이 함께 반영된다",
      "토큰 벡터의 좌표 쌍은 위치 m과 주파수 θ가 정한 각 mθ만큼 회전한다. 위치 m의 query와 위치 n의 key를 내적하면 절대 위치는 사라지고 거리 n−m의 회전만 남는다. 차원 쌍마다 θ가 달라서 빠르게 도는 쌍과 느리게 도는 쌍이 한 head 안에 함께 있다.",
      ["토큰 벡터", "회전 mθ", "거리 n−m", "주파수 띠"],
    ),
    scene(
      "범위 밖",
      "i=63 차원은 27.1°만 보고 216.8°에 닿는다",
      "3절 · 학습에서 본 각도와 못 본 각도",
      "i=63 차원",
      [["L=4096", "학습에서 본 길이"], ["L′=32768", "배율 s=8"], ["216.8°", "27.1°만 봄", "warn"]],
      "가장 느린 차원이 **낯선 각도**로 밀려난다",
      "L=4096까지 학습한 checkpoint를 L′=32768로 늘리면 배율 s=8이다. d=128, base 10000에서 가장 느린 차원 i=63은 학습 동안 27.1°만 돌았는데, 조정 없이 32768에 가면 216.8°로 한 번도 본 적 없는 각도가 된다. 가장 빠른 차원 i=0은 약 652바퀴를 돌아 이미 모든 각도를 봤다.",
      ["토큰 벡터", "L=4096", "L′=32768", "216.8°"],
    ),
    scene(
      "PI와 NTK",
      "PI는 위치를 8로 나눠 216.8°를 27.1°로 되돌린다",
      "4절 · 압축의 이득과 비용",
      "길이 32768",
      [["PI", "m을 m/s로"], ["27.1°", "i=63이 돌아옴"], ["이웃 차 7.2°", "57.3°에서 좁아짐", "warn"], ["NTK-aware", "base를 키움"]],
      "한 번에 줄이면 **가까운 거리**의 해상도도 줄어든다",
      "Position Interpolation(PI)은 위치 m을 m/s로 바꾼다. 길이 32768의 마지막 위치 32767을 8로 나누면 4096보다 작다. 느린 차원은 27.1°로 돌아오지만 가장 빠른 차원에서 이웃한 두 토큰의 각도 차도 57.3°에서 약 7.2°로 좁아진다. NTK-aware scaling은 위치 대신 base를 키워 고주파는 덜 바꾸고 저주파를 더 늦춘다.",
      ["토큰 벡터", "PI", "27.1°", "이웃 차 7.2°", "NTK-aware"],
    ),
    scene(
      "YaRN",
      "대역별로 회전 속도를 다르게 조정하고 logit도 보정한다",
      "5절 · 대역별 조정과 attention 크기",
      "길이 32768",
      [["회전 수 r", "L÷파장"], ["비율 γ", "β 1과 32로 이음"], ["대역별 섞음", "큰 r은 유지"], ["logit 보정", "q·k 각 1.21배"]],
      "차원마다 **본 회전 수**로 조정 강도를 정한다",
      "YaRN은 각 차원이 학습 길이 L 안에서 돈 회전 수 r을 센다. r이 32 이상이면 원래 주파수를 두고 1 이하이면 위치를 s로 나눈 것처럼 줄이며, 사이는 비율 γ로 섞는다. s=8이면 query와 key에 각각 0.1 ln 8+1≈1.21을 곱해 logit이 약 1.46배가 된다.",
      ["토큰 벡터", "회전 수 r", "비율 γ", "대역별 섞음", "logit 보정"],
    ),
    scene(
      "배포",
      "원래 길이 32768에 factor 4면 131072까지 설정하고 따로 검증한다",
      "6절 · 설정과 채택 조건",
      "위치 m",
      [["원래 길이", "32768"], ["factor 4", "131072까지"], ["중복 적용", "설정을 두 번 넣음", "warn"], ["채택 조건", "짧은 입력도 확인"]],
      "서버가 떴다는 것은 **통과 조건**이 아니다",
      "배포에서는 원래 길이 32768과 factor 4로 131072까지 늘리는 설정을 읽는다. model config에 YaRN이 이미 있는데 명령행 override를 다시 넣으면 중복 적용이 된다. 짧은 입력의 품질, 여러 위치의 retrieval, 메모리와 지연을 함께 확인해야 채택한다.",
      ["토큰 벡터", "원래 길이", "factor 4", "중복 적용", "채택 조건"],
    ),
    scene(
      "근거",
      "세 논문과 문서가 각자 답한 질문을 구분해 읽는다",
      "7절 · 근거 지도",
      "위치 m",
      [["RoFormer", "회전으로 상대 위치"], ["PI 논문", "위치를 선형 압축"], ["YaRN 논문", "대역별 + 크기 보정"], ["Transformers", "설정 항목 문서"]],
      "논문의 실험 범위를 **모든 모델의 보증**으로 읽지 않는다",
      "RoFormer는 회전으로 상대 위치를 넣는 방법을, PI 논문은 위치를 선형으로 압축해 적응시키는 방법을, YaRN 논문은 대역별 조정과 attention 크기 보정을 다룬다. Transformers 문서는 설정 항목을 설명할 뿐 특정 checkpoint의 품질을 보증하지 않는다.",
      ["토큰 벡터", "RoFormer", "PI 논문", "YaRN 논문", "Transformers"],
    ),
  ],
};
