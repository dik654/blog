export type KohakuProviderTrack = "concept" | "practice" | "reference";

export type KohakuProviderNodeId = "kohaku-provider" | "kohaku-provider-validation";

export interface KohakuProviderNode {
  id: KohakuProviderNodeId;
  shortTitle: string;
  track: KohakuProviderTrack;
  href: string;
  question: string;
  parentHref: string;
  parentLabel: string;
  closure: string;
  anchors?: readonly { href: string; label: string }[];
  paired?: { href: string; label: string };
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const KOHAKU_PROVIDER_NODES = [
  {
    id: "kohaku-provider",
    shortTitle: "조회 결과의 출처",
    track: "concept",
    href: "/cs/blockchain/kohaku-provider#overview",
    question: "두 화면에 블록 17이 보인다. 누가 답했는지는 어디에서 확인할까?",
    parentHref: "/cs/blockchain/helios#boundary",
    parentLabel: "Helios에서 조회한 값과 응답의 한계",
    closure: "블록 17의 로그는 같은 형식으로 돌아온다. 화면의 17로는 제공자와 실제 응답 경로를 알 수 없다. 조회와 서명도 서로 다른 역할이다.",
    paired: {
      href: "/cs/blockchain/kohaku-provider-validation#overview",
      label: "제공자를 바꾼 뒤 응답 비교",
    },
    curriculumPrevious: {
      href: "/cs/blockchain/helios-config#return-map",
      label: "Helios 설정 확인",
    },
    curriculumNext: {
      href: "/cs/blockchain/kohaku-provider-validation#overview",
      label: "제공자를 바꾼 뒤 응답 비교",
    },
  },
  {
    id: "kohaku-provider-validation",
    shortTitle: "제공자 변경 시험",
    track: "practice",
    href: "/cs/blockchain/kohaku-provider-validation#overview",
    question: "같은 로그에 같은 숫자가 보이면 제공자를 바꿔도 될까?",
    parentHref: "/cs/blockchain/kohaku-provider#return-map",
    parentLabel: "앞 글에서 확인한 로그의 출처",
    closure: "두 화면에서 값과 오류를 대조하고, 각 요청에 누가 답했는지 확인한다. 영수증을 기다리다 시간이 지나도 실행 결과는 아직 모른다. 이전 설정으로 복구할 수 있는지 확인하고, 측정 전에는 제안 단계로 둔다.",
    anchors: [
      { href: "/cs/blockchain/kohaku-provider#provider-interface", label: "조회와 서명의 구분" },
      { href: "/cs/blockchain/kohaku-provider#getlogs-route", label: "로그에 답한 두 곳" },
      { href: "/cs/blockchain/kohaku-provider#normalization", label: "숫자를 바꾼 뒤 남는 정보" },
      { href: "/cs/blockchain/kohaku-provider#failure-boundary", label: "준비 오류와 조회 오류" },
    ],
    curriculumPrevious: {
      href: "/cs/blockchain/kohaku-provider#return-map",
      label: "로그를 읽은 경로",
    },
    curriculumNext: {
      href: "/cs/blockchain/webcat-frontend-integrity#overview",
      label: "WEBCAT에서 화면 코드의 출처 확인",
    },
  },
] as const satisfies readonly KohakuProviderNode[];

export function getKohakuProviderNode(id: KohakuProviderNodeId): KohakuProviderNode {
  const node = KOHAKU_PROVIDER_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Kohaku Provider 학습 노드를 찾을 수 없습니다: ${id}`);
  return node;
}
