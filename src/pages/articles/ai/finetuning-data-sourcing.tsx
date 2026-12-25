import Opening from "./finetuning-data-sourcing/Opening";
import Sources from "./finetuning-data-sourcing/Sources";
import Amount from "./finetuning-data-sourcing/Amount";

/**
 * 학습 자료 모으기 ①: 어디서, 몇 건을 (4권, 공개 모델을 내 도메인에 맞춘다)
 *
 * 쇼츠형 설명은 viz/funnel.shorts.ts(spec id finetuning-data-funnel). 감사: node scripts/audit-short-explainer.mjs
 * 근거(모두 2026-12-25에 열어 확인): LIMA·QLoRA·SetFit·DPR 논문(ar5iv, 요약 도구), TRL 데이터셋 형식 문서(v1.20.0),
 *   Unsloth 데이터셋 안내서, RFC 9309, klue/klue 데이터셋 페이지.
 * 공유 숫자(모두 설명용 가정, 실측 아님): 가상 동네 도서관 안내 서비스의 기록 12만 건 → 해결 표시 4.1만(34.2%) →
 *   개인정보 잔존 채널 제외 3.3만(80.5%) → 근접 중복 제거 1.9만(57.6%) → 평가셋 200 먼저 떼기(18,800) → 의도 6종 층화 3,000 →
 *   사람 검수 합격 2,200(73.3%, 12만의 1.8%). 직접 쓰는 시드 12유형 × 5건 = 60건, 한 건 4분(240분), 공동 작성 20건 × 2명 × 4분(160분).
 *   학습 곡선 550/1,100/2,200건의 점수 52/61/64, 건당 이득 0.0164 대 0.0027(약 6배), 평가셋 200건 정답률 64%의 ±6.7%p.
 * 이 글은 법령 원문을 열지 못해 개인정보·저작권 기준을 쓰지 않았다(확인 질문만).
 */
export default function FinetuningDataSourcingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Sources />
      <Amount />
    </div>
  );
}
