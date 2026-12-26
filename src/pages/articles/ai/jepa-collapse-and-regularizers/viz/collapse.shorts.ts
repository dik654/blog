import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(오차 0의 학습 곡선) → collapse-table(손으로 센 표, 점 구름) → ema-teacher → vicreg → sigreg → frozen-encoder.
 * 숫자(오차 0.04, 붕괴 49.5, 살아 있는 쪽 4.06, 교사 1.330)는 ../../jepa-collapse-and-regularizers.tsx 머리 주석의 설명용 가정과 같다.
 */

export const JEPA_COLLAPSE_SHORT: ShortExplainerSpec = {
  id: "jepa-collapse",
  tag: "JEPA · 붕괴",
  question: "예측 오차가 0이 됐는데 왜 그 모델은 쓸모가 없을까?",
  scenes: [
    {
      label: "오차 0",
      title: "오차가 0으로 떨어졌다",
      subtitle: "서로 다른 조각 넷을 넣었는데",
      diagram: {
        nodes: [
          { id: "in", label: "입력 넷", role: "서로 다른 조각", x: C[0], y: R[0], tone: "base" },
          { id: "enc", label: "인코더", role: "전부 0으로", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "in", to: "enc" }],
        pulses: [{ from: "in", to: "enc", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "넷 모두 표현 (0, 0)", anchor: "middle" }],
        highlight: ["enc"],
      },
      takeaway: "인코더가 **전부 0**으로 보내면 구별이 사라진다",
      narration: "서로 다른 입력 넷이 인코더를 지나면 모두 같은 0이 된다. 인코더가 전부 0으로 보내는 순간 넷을 구별할 방법이 사라진다.",
      mentions: ["입력 넷", "인코더", "전부 0으로"],
    },
    {
      label: "맞히기",
      title: "목표도 0이면 예측은 쉽다",
      subtitle: "예측기가 0을 내면 맞힌다",
      diagram: {
        nodes: [
          { id: "enc", label: "인코더", role: "전부 0으로", x: C[0], y: R[0], tone: "warn" },
          { id: "pred", label: "예측기", role: "0을 낸다", x: C[1], y: R[0], tone: "base" },
          { id: "err", label: "오차", role: "0.000", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "enc", to: "pred" }, { from: "pred", to: "err" }],
        pulses: [{ from: "pred", to: "err", kind: "payload" }],
        highlight: ["pred", "err"],
      },
      takeaway: "손실만 보면 이 해가 **가장 좋다**",
      narration: "목표 표현도 0이므로 예측기는 아무것도 배우지 않고 0을 낸다. 오차는 0.000이 되고 손실은 더 내려갈 곳이 없다.",
      mentions: ["예측기", "오차", "0.000", "0을 낸다"],
    },
    {
      label: "표",
      title: "손으로 세면 0 대 0.04다",
      subtitle: "네 조각, 두 차원의 작은 표",
      diagram: {
        nodes: [
          { id: "coll", label: "붕괴한 표현", role: "오차 0", x: C[0], y: R[0], tone: "warn" },
          { id: "real", label: "살아 있는 표현", role: "오차 0.04", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "coll", to: "real", dir: "none" }],
        marks: [
          { x: 144, y: 110, text: "오차가 작은 쪽이 틀린 쪽", anchor: "middle" },
          { x: 144, y: 140, text: "네 점이 한 점이면 퍼짐 0", anchor: "middle" },
        ],
        highlight: ["coll", "real"],
      },
      takeaway: "오차가 **작은 쪽**이 쓸모없는 해다",
      narration: "살아 있는 표현은 오차 0.04, 붕괴한 표현은 오차 0이다. 손실이 낮은 쪽을 고르면 붕괴를 고르게 되므로 막는 장치가 따로 필요하다.",
      mentions: ["붕괴한 표현", "살아 있는 표현", "오차 0", "오차 0.04"],
    },
    {
      label: "점 구름",
      title: "점 구름이 한 점으로 모인다",
      subtitle: "같은 네 조각을 표현 공간에 찍어 본다",
      diagram: {
        nodes: [],
        marks: [
          { x: 115, y: 88, text: "●", tone: "accent", anchor: "middle" },
          { x: 94, y: 67, text: "●", tone: "accent", anchor: "middle" },
          { x: 50, y: 153, text: "●", tone: "accent", anchor: "middle" },
          { x: 29, y: 132, text: "●", tone: "accent", anchor: "middle" },
          { x: 72, y: 200, text: "흩어진 점 넷", tone: "accent", anchor: "middle" },
          { x: 216, y: 110, text: "●", tone: "warn", anchor: "middle" },
          { x: 216, y: 200, text: "한 점 (0, 0)", tone: "warn", anchor: "middle" },
        ],
      },
      takeaway: "붕괴하면 점 구름이 **한 점**으로 모인다",
      narration: "왼쪽은 2절 표의 목표 표현 넷으로, 서로 다른 자리에 흩어진 점 넷이다. 오른쪽은 표현이 붕괴했을 때의 모습으로, 넷이 모두 한 점 (0, 0)에 겹쳐 하나로 보인다.",
      mentions: ["흩어진 점 넷", "한 점 (0, 0)"],
    },
    {
      label: "교사",
      title: "느린 교사와 막힌 기울기",
      subtitle: "표적을 학생이 직접 움직이지 못하게 한다",
      diagram: {
        nodes: [
          { id: "stu", label: "학생", role: "기울기 받음", x: C[0], y: R[0], tone: "accent" },
          { id: "tea", label: "교사", role: "EMA 복사본", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [{ from: "stu", to: "tea", dashed: true }],
        pulses: [{ from: "stu", to: "tea", kind: "payload", delay: 0.4 }],
        marks: [
          { x: 144, y: 104, text: "교사는 0.4%씩만 따라감", anchor: "middle" },
          { x: 144, y: 132, text: "교사로는 기울기가 안 간다", tone: "warn", anchor: "middle" },
        ],
        highlight: ["tea"],
      },
      takeaway: "교사는 **천천히** 따라오고 기울기는 학생에게만 간다",
      narration: "교사는 학생 가중치를 0.4%씩만 섞어 따라가는 EMA 복사본이다. 교사로는 기울기가 안 간다. 그래서 학생이 목표를 같이 끌어내리는 지름길이 막힌다.",
      mentions: ["학생", "교사", "EMA 복사본", "교사로는 기울기가 안 간다"],
    },
    {
      label: "규제",
      title: "분산과 공분산에 값을 매긴다",
      subtitle: "붕괴 49.5 대 살아 있는 쪽 4.06",
      diagram: {
        nodes: [
          { id: "var", label: "분산 항", role: "좁으면 벌", x: C[0], y: R[0], tone: "accent" },
          { id: "cov", label: "공분산 항", role: "닮으면 벌", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "var", to: "cov", dir: "none" }],
        marks: [
          { x: 144, y: 102, text: "붕괴 49.5", tone: "warn", anchor: "middle" },
          { x: 144, y: 130, text: "살아 있는 쪽 4.06", anchor: "middle" },
          { x: 144, y: 158, text: "(가정) VICReg 계수 25·25·1", anchor: "middle", tone: "muted" },
        ],
        highlight: ["var", "cov"],
      },
      takeaway: "붕괴한 쪽에 **큰 벌점**이 붙는다",
      narration: "배치 안에서 각 차원의 표준편차가 1보다 작으면 분산 항이 벌을 주고, 두 차원이 닮으면 공분산 항이 벌을 준다. 같은 표에서 붕괴 49.5, 살아 있는 쪽 4.06이 나온다.",
      mentions: ["분산 항", "공분산 항", "붕괴 49.5", "살아 있는 쪽 4.06"],
    },
    {
      label: "둥글게",
      title: "규제를 켜면 점 구름이 둥글게 퍼진다",
      subtitle: "분산 항과 공분산 항의 벌이 0인 배치",
      diagram: {
        nodes: [],
        marks: [
          { x: 191, y: 110, text: "●", tone: "accent", anchor: "middle" },
          { x: 144, y: 63, text: "●", tone: "accent", anchor: "middle" },
          { x: 97, y: 110, text: "●", tone: "accent", anchor: "middle" },
          { x: 144, y: 157, text: "●", tone: "accent", anchor: "middle" },
          { x: 144, y: 205, text: "둥글게 퍼진 점 넷", tone: "accent", anchor: "middle" },
          { x: 144, y: 232, text: "표준편차 1.06 · 공분산 0", anchor: "middle" },
        ],
      },
      takeaway: "규제를 켜면 점 구름이 **둥글게** 퍼진다",
      narration: "점 넷을 위·아래·왼쪽·오른쪽 ±1.3에 두면(가정) 둥글게 퍼진 점 넷이 된다. 표준편차 1.06은 기준 1을 넘고 공분산 0이라 두 규제의 벌이 사라진다.",
      mentions: ["둥글게 퍼진 점 넷", "표준편차 1.06", "공분산 0"],
    },
    {
      label: "슬라이스",
      title: "무작위 방향으로 잘라 보면 모양이 보인다",
      subtitle: "분포 전체를 가우시안과 견준다",
      diagram: {
        nodes: [
          { id: "slice", label: "무작위 방향", role: "표현을 투영", x: C[0], y: R[0], tone: "base" },
          { id: "gauss", label: "가우시안 검사", role: "분포를 견준다", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "slice", to: "gauss" }],
        pulses: [{ from: "slice", to: "gauss", kind: "payload" }],
        marks: [
          { x: 144, y: 104, text: "대각선 0.098", anchor: "middle" },
          { x: 144, y: 130, text: "가로축 0.0002", anchor: "middle" },
          { x: 144, y: 156, text: "붕괴 0.155", tone: "warn", anchor: "middle" },
        ],
        highlight: ["slice", "gauss"],
      },
      takeaway: "닮은 두 차원은 **대각선**에서 드러난다",
      narration: "무작위 방향으로 투영한 1차원 값을 가우시안 검사로 견준다. 가로축 0.0002는 거의 맞지만 대각선 0.098은 어긋나서 두 차원이 닮았다는 사실이 값으로 드러나고, 붕괴 0.155는 어디서나 어긋난다.",
      mentions: ["무작위 방향", "가우시안 검사", "대각선 0.098", "가로축 0.0002", "붕괴 0.155"],
    },
    {
      label: "고정",
      title: "인코더를 얼리면 붕괴할 자리가 없다",
      subtitle: "대신 표현이 과제에 안 맞아도 못 고친다",
      diagram: {
        nodes: [
          { id: "fro", label: "고정 인코더", role: "학습 안 함", x: C[0], y: R[0], tone: "store" },
          { id: "pred", label: "예측기", role: "이것만 학습", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "fro", to: "pred", label: "표현" }],
        pulses: [{ from: "fro", to: "pred", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "표현이 안 맞아도 고칠 수 없다", anchor: "middle", tone: "warn" }],
        highlight: ["fro"],
      },
      takeaway: "붕괴를 **피하는** 대신 표현 고치기를 포기한다",
      narration: "미리 학습한 고정 인코더 위에서 예측기만 배우면 인코더가 무너질 일이 없다. 다만 표현이 안 맞아도 고칠 수 없다.",
      mentions: ["고정 인코더", "예측기", "표현이 안 맞아도 고칠 수 없다"],
    },
  ],
};
