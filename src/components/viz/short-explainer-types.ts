/**
 * 쇼츠형 설명(ShortExplainer)의 데이터 형식입니다.
 *
 * 한 질문에 장면 3~9개로 답하고, 장면마다 앞 장면 그림에 요소 하나를 더합니다.
 * 이 파일은 React를 import하지 않습니다. 브라우저 컴포넌트와 node 감사 스크립트
 * (scripts/audit-short-explainer.mjs)가 같은 형식을 읽기 때문입니다.
 */

/**
 * 그림 좌표계. 모든 도형은 이 viewBox 안에 있어야 합니다.
 * 폭 288은 360px 휴대폰에서 그림이 그려지는 실제 폭(약 292px)에 맞춘 값입니다. 그래서 좌표 1 ≈ 화면 1px이고,
 * 상자 이름 15·나머지 글씨 14로 쓰면 가장 좁은 화면에서도 실제 15px·14px 이상입니다.
 * 세로 272는 두 칸 × 네 줄 격자(상자 8개)가 들어가는 높이입니다. 글 머리에서는 모든 장면에 공통인 위아래 여백만 줄입니다.
 */
export const SHORT_VIEW_WIDTH = 288;
export const SHORT_VIEW_HEIGHT = 272;

/** 상자 기본 크기. 두 칸(SHORT_COL)에 맞춘 폭이고, 높이는 role이 있으면 46, 없으면 34입니다. */
export const SHORT_NODE_W = 128;
export const SHORT_NODE_H = 46;
export const SHORT_NODE_H_PLAIN = 34;
/** 두 칸 격자의 왼쪽 x(칸 사이 28). 칸 사이에는 짧은 화살표만 들어갑니다. */
export const SHORT_COL = [2, 158] as const;
/** 네 줄 격자의 위쪽 y(줄 사이 28). 줄 사이 틈에 세로 화살표와 그 옆 라벨(한 줄)이 들어갑니다. */
export const SHORT_ROW = [2, 76, 150, 224] as const;
/** 글이 짧은 상자(토큰 1, A 행 같은)만 세 칸으로 둘 때의 왼쪽 x와 폭 */
export const SHORT_COL3 = [2, 104, 206] as const;
export const SHORT_COL3_W = 80;

/** 상자 색 역할: base 보통, accent 이번 장면의 주인공, store 저장되는 것, muted 배경 정보, warn 함정. */
export type ShortTone = "base" | "accent" | "store" | "muted" | "warn";

/** 둥근 상자 하나. label은 이름, role은 한 줄 역할입니다. x·y는 왼쪽 위 꼭짓점(viewBox 단위). */
export interface ShortNode {
  id: string;
  label: string;
  role?: string;
  x: number;
  y: number;
  /** 기본 SHORT_NODE_W(128) */
  w?: number;
  /** role이 있으면 기본 46, 없으면 34 */
  h?: number;
  tone?: ShortTone;
}

/**
 * 상자 사이 선. label은 선 옆 작은 글씨입니다(가로선은 위, 세로선은 오른쪽).
 * dir: forward(기본) from→to 화살표, both 양쪽 화살표, none 화살표 없음(관계만 표시할 때).
 * labelSide: "flip"이면 라벨을 반대편(가로선 아래, 세로선 왼쪽)에 둡니다.
 */
export interface ShortEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  dir?: "forward" | "both" | "none";
  labelSide?: "flip";
}

/**
 * 선 위를 움직이는 점의 종류.
 * - request: 작은 요청·제어(예: "읽어 달라"는 요청). 속이 빈 분홍 원.
 * - payload: 실제로 옮겨지는 값(예: K·V 숫자). 속이 찬 하늘색 네모.
 */
export type ShortPulseKind = "request" | "payload";

export interface ShortPulse {
  from: string;
  to: string;
  kind: ShortPulseKind;
  /** 점을 따라다니지 않고 선 가운데 옆(가로선 아래, 세로선 왼쪽)에 한 번 적는 라벨 */
  label?: string;
  /** "flip"이면 라벨을 반대편(가로선 위, 세로선 오른쪽)에 둡니다. */
  labelSide?: "flip";
  /** 같은 선에 점을 여러 개 띄울 때의 지연(초) */
  delay?: number;
}

/** 상자 밖의 자유 글씨(축 이름, ×32 같은 반복 표시 등). y는 글자 줄의 세로 가운데입니다. */
export interface ShortMark {
  x: number;
  y: number;
  text: string;
  tone?: ShortTone;
  anchor?: "start" | "middle" | "end";
}

/**
 * 확대 단계. 큰 그림의 상자 하나를 확대한 내부 그림일 때 씁니다.
 * path는 위쪽 경로 표시(예: ["모델", "2층", "어텐션"]),
 * origin은 확대해 들어가는 시작점(viewBox 단위, 생략하면 가운데)으로, 그 점에서 그림이 커지며 들어옵니다.
 */
export interface ShortZoom {
  path: readonly string[];
  origin?: { x: number; y: number };
  /** 출발 그림의 viewBox. 두 그림의 자동 맞춤 비율이 다를 때 같은 상대 위치에서 펼친다. */
  sourceView?: { x: number; y: number; w: number; h: number };
}

export interface ShortDiagram {
  nodes: readonly ShortNode[];
  edges?: readonly ShortEdge[];
  pulses?: readonly ShortPulse[];
  marks?: readonly ShortMark[];
  /** 이번 장면에서 새로 더한 요소(상자 id). 테두리를 강조합니다. */
  highlight?: readonly string[];
  zoom?: ShortZoom;
}

export interface ShortScene {
  /** 조작부 버튼에 들어갈 짧은 이름(번호 없이, 8자 안팎) */
  label: string;
  title: string;
  subtitle: string;
  diagram: ShortDiagram;
  /** 결론 한 줄. **두 별표**로 감싼 부분만 색으로 강조합니다. */
  takeaway: string;
  footnote?: string;
  /** 읽어 주기와 자동 넘김 시간의 기준이 되는 설명 문장 */
  narration: string;
  /**
   * takeaway·narration이 이름으로 부르는 대상. 하나하나가 이 장면 그림의
   * 상자 이름·역할, 선 라벨, 점 라벨, 자유 글씨, 확대 경로 중 하나에 들어 있어야 합니다.
   */
  mentions: readonly string[];
  /** 그림에 일부러 그리지 않고 글로만 부르는 말(감사의 자동 검사에서 뺍니다). 이유를 주석으로 남깁니다. */
  textOnly?: readonly string[];
}

export interface ShortExplainerSpec {
  /** 문서 안에서 유일한 이름. 감사 출력과 aria에 씁니다. */
  id: string;
  /** 작은 주제 태그 */
  tag: string;
  /** 이 묶음이 답하는 질문 하나 */
  question: string;
  scenes: readonly ShortScene[];
}
