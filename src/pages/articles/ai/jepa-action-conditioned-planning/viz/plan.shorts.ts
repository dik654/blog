import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(목표 사진) → planning(후보 800개, 굴리기, 거리, 첫 행동만) → results(16초 대 4분) → limits(카메라).
 * 숫자(표본 800, 반복 10, 상위 10, 길이 1, 16초, 4분)는 ../../jepa-action-conditioned-planning.tsx 머리 주석과 같다.
 */
export const JEPA_AC_PLAN_SHORT: ShortExplainerSpec = {
  id: "jepa-ac-plan",
  tag: "행동 조건 예측기 · 계획",
  question: "목표 사진 한 장으로 어떻게 행동을 고르나?",
  scenes: [
    {
      label: "목표",
      title: "목표는 사진 한 장이다",
      subtitle: "같은 인코더로 표현을 뽑아 둔다",
      diagram: {
        nodes: [
          { id: "goal", label: "목표 사진", role: "사람이 고름", x: C[0], y: R[0], tone: "base" },
          { id: "zg", label: "목표 표현", role: "인코더 통과", x: C[1], y: R[0], tone: "store" },
          { id: "cur", label: "지금 사진", role: "로봇 카메라", x: C[0], y: R[1], w: 284, tone: "muted" },
        ],
        edges: [{ from: "goal", to: "zg" }],
        pulses: [{ from: "goal", to: "zg", kind: "payload" }],
        marks: [{ x: 144, y: 138, text: "목표는 문장이 아니라 사진", anchor: "middle" }],
        highlight: ["goal", "zg"],
      },
      takeaway: "계획이 맞출 **목표**는 문장이 아니라 표현 하나다",
      narration: "컵을 집은 모습을 찍은 목표 사진을 학습 때와 같은 인코더에 넣어 목표 표현을 뽑아 둔다. 로봇 카메라가 찍는 지금 사진과 견줄 기준점이다.",
      mentions: ["목표 사진", "목표 표현", "지금 사진"],
      textOnly: ["인코더"],
    },
    {
      label: "후보",
      title: "행동 후보를 800개 뽑는다",
      subtitle: "평균 0, 분산 1의 가우시안에서",
      diagram: {
        nodes: [
          { id: "zg", label: "목표 표현", role: "기준점", x: C[1], y: R[0], tone: "muted" },
          { id: "now", label: "지금 표현", role: "현재 프레임", x: C[0], y: R[0], tone: "base" },
          { id: "cand", label: "후보 행동 800", role: "손끝 이동량", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "now", to: "cand" }],
        pulses: [{ from: "now", to: "cand", kind: "request" }],
        marks: [{ x: 144, y: 138, text: "한 번에 최대 13cm 안쪽", anchor: "middle" }],
        highlight: ["cand"],
      },
      takeaway: "후보는 한 스텝짜리 **손끝 이동량**이다",
      narration: "지금 표현에서 출발해, 손끝을 어느 쪽으로 얼마나 옮길지 후보 행동 800개를 가우시안에서 뽑는다. 한 번에 약 13cm를 넘지 않게 자른다.",
      mentions: ["지금 표현", "후보 행동 800", "손끝 이동량"],
    },
    {
      label: "굴리기",
      title: "후보마다 예측기로 미래 표현을 만든다",
      subtitle: "화면은 그리지 않는다",
      diagram: {
        nodes: [
          { id: "cand", label: "후보 행동 800", role: "손끝 이동량", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "pred", label: "예측기", role: "후보마다 한 번", x: C[0], y: R[1], tone: "accent" },
          { id: "imag", label: "상상한 표현", role: "후보마다 하나", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "cand", to: "pred" }, { from: "pred", to: "imag" }],
        pulses: [{ from: "cand", to: "pred", kind: "request" }, { from: "pred", to: "imag", kind: "payload", delay: 0.6 }],
        highlight: ["pred", "imag"],
      },
      takeaway: "굴려서 얻는 것은 **그림**이 아니라 숫자 묶음이다",
      narration: "후보 행동 800개를 예측기에 넣으면 후보마다 상상한 표현 하나가 나온다. 계획 길이가 1이라 각 후보는 예측기를 한 번만 부른다.",
      mentions: ["후보 행동 800", "예측기", "상상한 표현"],
    },
    {
      label: "거리",
      title: "목표 표현과 가까운 후보만 남긴다",
      subtitle: "L1 거리가 작은 열 개",
      diagram: {
        nodes: [
          { id: "imag", label: "상상한 표현", role: "후보마다 하나", x: C[0], y: R[0], tone: "muted" },
          { id: "zg", label: "목표 표현", role: "기준점", x: C[1], y: R[0], tone: "store" },
          { id: "top", label: "상위 10개", role: "거리가 작은 순", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "imag", to: "top" }, { from: "zg", to: "top" }],
        pulses: [{ from: "imag", to: "top", kind: "payload" }, { from: "zg", to: "top", kind: "payload", delay: 0.4 }],
        marks: [{ x: 144, y: 138, text: "평균·분산을 고쳐 10번 반복", anchor: "middle" }],
        highlight: ["top"],
      },
      takeaway: "남은 열 개의 **평균과 분산**으로 다음 후보를 뽑는다",
      narration: "상상한 표현을 목표 표현과 L1 거리로 견주고 거리가 작은 상위 10개만 남긴다. 그 평균과 분산으로 분포를 좁혀 같은 일을 10번 되풀이한다.",
      mentions: ["상상한 표현", "목표 표현", "상위 10개"],
    },
    {
      label: "첫 행동",
      title: "고른 것 가운데 첫 행동만 실행한다",
      subtitle: "실행하고 다시 찍는다",
      diagram: {
        nodes: [
          { id: "top", label: "상위 10개", role: "거리가 작은 순", x: C[0], y: R[0], tone: "muted" },
          { id: "act", label: "행동 하나", role: "로봇이 실행", x: C[1], y: R[0], tone: "accent" },
          { id: "obs", label: "새 관측", role: "찍고 다시 계획", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "top", to: "act" }, { from: "act", to: "obs" }],
        pulses: [{ from: "act", to: "obs", kind: "payload" }],
        marks: [{ x: 144, y: 190, text: "예측이 아니라 실제 사진에서 시작", anchor: "middle" }],
        highlight: ["act", "obs"],
      },
      takeaway: "틀린 예측은 **새 관측**이 바로 덮어쓴다",
      narration: "10번 좁힌 상위 10개의 평균에서 행동 하나만 로봇이 실행하고, 다시 찍은 새 관측에서 처음부터 계획한다. 예측이 틀려도 다음 스텝에는 실제 사진이 들어온다.",
      mentions: ["상위 10개", "행동 하나", "새 관측"],
    },
    {
      label: "시간",
      title: "행동마다 계획에 16초 대 4분",
      subtitle: "같은 GPU 한 장, 같은 CEM",
      diagram: {
        nodes: [
          { id: "fast", label: "표현 공간", role: "표본 800개, 16초", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "slow", label: "영상 생성", role: "표본 80개, 4분", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [],
        marks: [{ x: 144, y: 138, text: "18번이면 약 5분 대 72분 (계산)", anchor: "middle" }],
        highlight: ["fast", "slow"],
      },
      takeaway: "표본이 10배인데도 표현 공간 쪽이 **15배** 빠르다(저자 보고)",
      narration: "같은 GPU 한 장에서 표현 공간 계획은 표본 800개로 행동마다 16초, 영상 생성 모델은 표본 80개로 4분이 걸렸다. 저자 평가이고 두 모델의 구조가 달라 순수한 방식 비교는 아니다.",
      mentions: ["표현 공간", "영상 생성", "16초", "4분"],
    },
    {
      label: "카메라",
      title: "카메라를 옮기면 행동 축이 어긋난다",
      subtitle: "저자가 적은 첫째 한계",
      diagram: {
        nodes: [
          { id: "cam", label: "카메라 위치", role: "35도에서 85도", x: C[0], y: R[0], w: 284, tone: "base" },
          { id: "axis", label: "좌표축 추정", role: "회전 오차 생김", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "cam", to: "axis" }],
        pulses: [{ from: "cam", to: "axis", kind: "request" }],
        marks: [{ x: 144, y: 190, text: "같은 행동이 목표에서 비껴간다", anchor: "middle" }],
        highlight: ["axis"],
      },
      takeaway: "행동 **좌표축**을 화면에서 짐작하므로 카메라가 바뀌면 틀린다",
      narration: "이 모델은 카메라 보정 없이 화면만 보고 행동의 좌표축을 짐작한다. 카메라 위치를 바꾸면 좌표축 추정에 회전 오차가 생겨서, 같은 행동이 목표에서 비껴간다.",
      mentions: ["카메라 위치", "좌표축", "비껴간다"],
    },
  ],
};
