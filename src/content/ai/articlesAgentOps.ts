import type { Article } from "../types";

export const agentOpsArticles: Article[] = [
  {
    slug: "agent-devlog-patterns",
    title: "개발 기록 라우팅: Evidence에서 정본 문서까지",
    subcategory: "ai-agents-ops",
    sections: [
      { id: "overview", title: "Evidence와 Claim" },
      { id: "question-owner", title: "질문별 정본" },
      { id: "promotion", title: "조건부 승격" },
      { id: "agent-review", title: "Agent 초안 검토" },
    ],
    component: () => import("@/pages/articles/ai/agent-devlog-patterns"),
  },
  {
    slug: "agent-changelog-evidence",
    title: "Changelog: 검증된 변화를 공개하는 법",
    subcategory: "ai-agents-ops",
    sections: [
  {
    "id": "overview",
    "title": "1. 무엇이 달라졌는지 사용자가 확인할 수 있어야 한다"
  },
  {
    "id": "black-box",
    "title": "2. 변화의 영향, 검사, 공개 상태를 잇는다"
  },
  {
    "id": "small-case",
    "title": "3. 빈 결과가 기존 기록 12개를 지웠다"
  },
  {
    "id": "inside-entry",
    "title": "4. 결과 문장 뒤에 검사와 공개 위치를 둔다"
  },
  {
    "id": "why-entry",
    "title": "5. 필요한 것은 수정 횟수가 아니라 달라진 동작"
  },
  {
    "id": "entry-terms",
    "title": "6. 변경 항목과 공개 상태에 이름을 붙인다"
  },
  {
    "id": "publication",
    "title": "7. 검사 4개가 끝나도 아직 Unreleased일 수 있다"
  },
  {
    "id": "entry-source",
    "title": "8. 공식 예시의 Unreleased와 Fixed에 같은 변화를 넣으면"
  },
  {
    "id": "links",
    "title": "9. 상세 자료를 옮겨도 같은 검사로 돌아가야 한다"
  },
  {
    "id": "entry-limits",
    "title": "10. 통과한 네 조건 밖의 안정성은 따로 본다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 검사와 공개 상태를 구분할 수 있을까"
  }
],
    component: () => import("@/pages/articles/ai/agent-changelog-evidence"),
  },
  {
    slug: "architecture-decision-records",
    title: "ADR: 선택의 이유와 대가를 보존하기",
    subcategory: "ai-agents-ops",
    sections: [
  {
    "id": "overview",
    "title": "1. 파일을 왜 나눴는지 다음 담당자도 알 수 있어야 한다"
  },
  {
    "id": "black-box",
    "title": "2. 조건을 비교한 뒤 선택과 후속 비용을 남긴다"
  },
  {
    "id": "small-case",
    "title": "3. 200개 설정 중 1개만 복구하고 싶다"
  },
  {
    "id": "inside-decision",
    "title": "4. 한 프로필의 복구와 여러 프로필의 갱신은 다른 문제"
  },
  {
    "id": "why-record",
    "title": "5. 결론만 남기면 조건이 바뀐 사실을 놓친다"
  },
  {
    "id": "decision-terms",
    "title": "6. 선택을 보존하는 기록에 이름을 붙인다"
  },
  {
    "id": "drivers",
    "title": "7. 세 대안을 같은 기준에 놓고 쓰는 ADR-005"
  },
  {
    "id": "source-template",
    "title": "8. 원문의 다섯 필드에 실제 선택을 대응해 보면"
  },
  {
    "id": "supersession",
    "title": "9. 동시 쓰기가 늘면 ADR-006으로 다시 판단한다"
  },
  {
    "id": "decision-limits",
    "title": "10. 문서를 채택해도 복구가 되는지는 따로 확인한다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 조건이 바뀌면 기록의 어느 부분을 볼까"
  }
],
    component: () => import("@/pages/articles/ai/architecture-decision-records"),
  },
  {
    slug: "engineering-lessons-ledger",
    title: "Engineering Lessons: 사건을 실행 가능한 규칙으로",
    subcategory: "ai-agents-ops",
    sections: [
  {
    "id": "overview",
    "title": "1. 손실 한 번에서 다음 작업의 규칙으로"
  },
  {
    "id": "black-box",
    "title": "2. 사건의 근거를 좁은 규칙과 검사로"
  },
  {
    "id": "small-case",
    "title": "3. 기록 12개가 0개가 되는 두 상황"
  },
  {
    "id": "inside-rule",
    "title": "4. 실행 경로와 의도, 확인된 결과를 함께"
  },
  {
    "id": "why-exceptions",
    "title": "5. 빈 결과를 모두 막으면 정상 삭제도 실패한다"
  },
  {
    "id": "lesson-terms",
    "title": "6. 사건 기록과 지금의 행동 규칙에 이름 붙이기"
  },
  {
    "id": "scope-test",
    "title": "7. 같은 4가지 검사에서 갈리는 보존·교체·삭제"
  },
  {
    "id": "postmortem",
    "title": "8. 원문의 사건 항목을 사례와 후속 조치로"
  },
  {
    "id": "provisional",
    "title": "9. 사건이 하나면 범위를 좁힌 잠정 규칙부터"
  },
  {
    "id": "lesson-limits",
    "title": "10. 검사 개수와 사건 수가 말해 주지 않는 것"
  },
  {
    "id": "prediction-questions",
    "title": "11. 같은 결과 숫자에서 다른 행동을 고를 수 있을까"
  }
],
    component: () => import("@/pages/articles/ai/engineering-lessons-ledger"),
  },
  {
    slug: "cross-review-error-classes",
    title: "검증이 잡아낸 것은 지식이 아니라 비교의 모양이었다",
    subcategory: "ai-agents-ops",
    sections: [
      {
        id: "overview",
        title: "틀린 자리가 한 종류에 몰려 있었다",
      },
      {
        id: "unit-mismatch",
        title: "유형 1. 두 숫자를 다른 자로 재고 나란히 놓는다",
      },
      {
        id: "guarantee",
        title: "유형 2. 보장이 아닌 것을 보장으로 적는다",
      },
      {
        id: "overgeneralization",
        title: "유형 3. 한 사례를 보편 규칙으로 올린다",
      },
      {
        id: "repeated-fix",
        title: "유형을 다 알아도 고치는 과정에서 새로 생긴다",
      },
      {
        id: "boundary",
        title: "검증자를 비교한 것이 아니며 수치는 설명용이다",
      },
    ],
    component: () => import("@/pages/articles/ai/cross-review-error-classes"),
  },
];
