/**
 * AI 추론 인프라 큰 그림 지도의 데이터 형식입니다.
 *
 * 이 폴더의 카드 파일이 지도의 유일한 원장입니다. 카드 한 장(질문, 층별 답, 그림)은
 * 파일 하나의 객체 하나에 모여 있어서, 카드를 고칠 때는 그 객체만 고칩니다.
 *
 * 이 파일과 카드 파일은 React와 `@/` 별칭을 import하지 않습니다. 브라우저 페이지와
 * node 스크립트(scripts/audit-inference-map.mjs, scripts/find-ref.mjs)가 같은 파일을
 * 그대로 읽기 때문입니다.
 */

/** 지도의 큰 칸. 요청 한 건이 지나는 순서의 여덟 칸과 옆 갈래 두 칸입니다. */
export type MapLayerId =
  | "request"
  | "server"
  | "scheduler"
  | "model"
  | "memory"
  | "gpu-link"
  | "network"
  | "cluster"
  | "datacenter"
  | "metrics"
  | "pipeline";

/**
 * 카드 안의 층. 기본 답만 필수이고 나머지는 있는 것만 탭으로 보입니다.
 * - basic: 기본 답(2~4문장)
 * - easy: 더 쉽게(비유나 작은 숫자 예)
 * - deep: 더 깊게(내부 동작, 실제 모델·장비 숫자)
 * - zoom: 그림 확대(부품 안으로 들어가는 그림, 그림 필수)
 */
export type CardTierId = "basic" | "easy" | "deep" | "zoom";

/** 화면 탭과 참조 코드에 쓰는 층 이름. 참조 코드에 들어가므로 바꾸지 않습니다. */
export const TIER_LABEL: Readonly<Record<CardTierId, string>> = {
  basic: "기본",
  easy: "쉽게",
  deep: "깊게",
  zoom: "그림",
};

export const TIER_ORDER: readonly CardTierId[] = ["basic", "easy", "deep", "zoom"];

/** 그림 상자 색 역할: base 보통, accent 이번 질문의 주인공, store 저장되는 것, muted 배경, warn 함정. */
export type FigureTone = "base" | "accent" | "store" | "muted" | "warn";

export interface FigureBox {
  label: string;
  /** 상자 아래 한 줄 설명 */
  note?: string;
  tone?: FigureTone;
}

/**
 * 작은 그림. 모바일 폭에서도 글자가 12px 아래로 줄지 않도록 SVG 좌표가 아니라
 * HTML 상자로 그립니다.
 * - flow: 위에서 아래로 이어지는 단계. links[i]는 steps[i]와 steps[i+1] 사이 화살표 옆 글씨입니다.
 * - compare: 나란히 비교하는 두세 열
 * - nest: 큰 칸 하나를 확대한 내부. path는 위쪽 경로 표시입니다.
 */
export type MapFigure =
  | {
      kind: "flow";
      caption: string;
      steps: readonly FigureBox[];
      links?: readonly string[];
    }
  | {
      kind: "compare";
      caption: string;
      columns: readonly { title: string; tone?: FigureTone; items: readonly string[] }[];
    }
  | {
      kind: "nest";
      caption: string;
      path: readonly string[];
      title: string;
      parts: readonly FigureBox[];
    };

export interface MapLink {
  label: string;
  /** 공개 주소. 블로그 글은 `/cs/<카테고리>/<글>` 형식이고 감사가 실제 글인지 확인합니다. */
  href: string;
}

export interface CardTier {
  text: string;
  figure?: MapFigure;
  /** 블로그 글에 없는 사실을 쓸 때 붙이는 공식 출처 */
  source?: MapLink;
}

/**
 * 카드 종류. 칸의 첫 카드는 실무 카드입니다.
 * - 실무: 실제로 보는 것(설정값, 옵션, 명령 출력, 지표, 증상)과 판단을 묻습니다.
 * - 원리: 실무 카드의 "왜 그런가"를 답합니다.
 */
export type CardKind = "실무" | "원리";

export interface MapCard {
  /**
   * 안정 id. 참조 코드 `M-<id>`가 여기서 나오므로 한 번 정하면 바꾸지 않습니다.
   * 바꾸거나 지우면 ids.snapshot.json과 비교하는 감사가 실패합니다.
   */
  id: string;
  /** 이 카드가 놓이는 칸. 카드는 정확히 한 칸에만 놓입니다. */
  layer: MapLayerId;
  /** 칸이 작은 부분으로 나뉜 경우(클러스터·측정) 이 카드가 속한 부분 id. 칸의 parts에 있어야 합니다. */
  part?: string;
  /** 실무 또는 원리. 화면에 작게 표시합니다. */
  kind: CardKind;
  /** 짧은 개념 키(화면 제목). 지도 전체에서 유일합니다. */
  concept: string;
  /** 면접 질문 하나 */
  question: string;
  /** 같은 뜻의 다른 질문 표현. 새 질문이 들어오면 먼저 여기서 찾습니다. */
  aliases: readonly string[];
  /** 이게 막히면 먼저 볼 카드 id */
  prereq: readonly string[];
  /** 더 깊게 읽을 블로그 글 */
  deeper: readonly MapLink[];
  /**
   * 이 카드가 짧게 요약만 하는 지식 그래프 개념 id(src/content/knowledge-graph.ts).
   * 적으면 그 개념의 정본 글 링크가 deeper에 있어야 하고, 층 글은 짧게 유지해야 합니다.
   */
  owners?: readonly string[];
  /** 같은 질문을 쇼츠형 장면으로 보여 주는 글 위치. spec은 *.shorts.ts의 spec id입니다. */
  shorts?: { spec: string; href: string };
  tiers: {
    basic: CardTier;
    easy?: CardTier;
    deep?: CardTier;
    zoom?: CardTier & { figure: MapFigure };
  };
}

/** 지도 맨 위 "처음이면 이 순서로"의 실무 단계 하나와, 그 단계에서 여는 칸 */
export interface PracticeStep {
  label: string;
  /** 이 단계에서 하는 일 한 줄 */
  note: string;
  layers: readonly MapLayerId[];
}

/** 카드가 많은 칸 안의 작은 부분. 화면에서 부분마다 제목을 두고 카드를 묶습니다. */
export interface MapPart {
  id: string;
  title: string;
  /** 이 부분이 답하는 질문 한 줄 */
  note: string;
}

export interface MapLayer {
  id: MapLayerId;
  /** 지도 칸 제목 */
  title: string;
  /** 경로 표시와 버튼에 쓰는 짧은 이름 */
  short: string;
  /** 이 칸이 요청 한 건에서 맡는 일 한 줄 */
  summary: string;
  /** 실무에서 이 칸을 만나는 장면 한 줄. 예: "OOM이 나거나 동시 요청 수를 못 올릴 때" */
  scene: string;
  /** 옆 갈래(데이터센터, 측정, 응용 파이프라인)이면 true */
  side?: boolean;
  /**
   * 카드가 많은 칸을 나누는 작은 부분(3~6개). 있으면 이 칸의 모든 카드가 part를 가져야 하고,
   * 부분마다 카드는 1~6장, 부분의 첫 카드는 실무입니다. 없으면 칸 전체가 3~6장입니다.
   */
  parts?: readonly MapPart[];
  /**
   * 다른 칸에 놓인 카드 가운데 이 칸에서도 함께 보면 좋은 카드 id.
   * 카드를 복제하지 않고 "→ 이 카드 참고" 링크로만 보입니다.
   */
  alsoSee?: readonly string[];
}
