import Opening from "./ai-security-operations/Opening";
import Mechanism from "./ai-security-operations/Mechanism";
import Field from "./ai-security-operations/Field";
import Limits from "./ai-security-operations/Limits";

/**
 * AI가 보안 운영에 들어올 때: '모른다'를 정식 판정으로 두는 법
 *
 * 근거: docs/devops-operations-research-2026-12-11/07-ai-security-ops.md
 *       (발표 영상 V1~V6의 타임스탬프와 논문·공식 문서 원문은 그 노트의 출처 목록과 "확인 결과" 절)
 * 공유 숫자: 하루 알림 1,000건(가정) → 두 갈래면 담당자 10건·종결 990건,
 *           세 갈래면 즉시 확인 10건 + 보류 40건 = 담당자 50건(전수 대비 95% 감소)·자동 확인 950건.
 *           보류 40건 × 건당 5분(가정) = 하루 200분. 주변 활동 검색이 0건으로 돌아온 공격 알림 1건(가정)은
 *           두 갈래에서는 종결 990건 안, 세 갈래에서는 보류 40건 안에 들어간다.
 *           자동 확인 950건 × 30일 = 28,500건, 1천 건당 1건(발표) → 한 달 약 28건이 섞인다.
 *           10% 표본 재검(가정) 2,850건 → 섞인 것 약 2.85건 → AI 판정을 보여 주면 46% 놓침(약 1.5건 발견),
 *           가리면 17% 놓침(약 2.4건 발견) — 비율은 Microsoft 실험(arXiv 2511.13860)의 값을 빌린 것.
 */
export default function AiSecurityOperationsArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Mechanism />
      <Field />
      <Limits />
    </div>
  );
}
