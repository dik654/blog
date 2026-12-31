import Opening from "./training-data-quality-gates/Opening";
import Leakage from "./training-data-quality-gates/Leakage";
import Privacy from "./training-data-quality-gates/Privacy";
import Release from "./training-data-quality-gates/Release";

/**
 * 학습 자료 모으기 ③: 라벨, 중복, 누출, 개인정보, 분포 (4권 "공개 모델을 내 도메인에 맞춘다" 자료 장)
 *
 * 쇼츠형 그림 둘: viz/split.shorts.ts(분할과 누출, spec id data-quality-split), viz/pii.shorts.ts(개인정보 표시, data-quality-pii).
 * 감사: node scripts/audit-short-explainer.mjs. 막대 그림은 viz/FunnelBars.tsx(남는 건수 비교).
 * 근거(2026-12-25에 열어 확인): Presidio Anonymizer 문서, datasketch MinHash LSH 문서, 중복 제거 연구(arXiv 2107.06499)의 초록.
 * 정규식 치환, 정규화 해시, 자카드, 카파는 이 글의 가상 입력으로 직접 계산·실행한 값이다(실행 환경: Python 3, 표준 라이브러리만).
 * 공유 숫자(모두 설명용 가정, 실측 아님):
 *   - 공개 행정 안내문 120개 문서에서 문서당 20쌍, 문답 2,400쌍. 쌍마다 무작위 분할의 평가 94, 문서 단위 분할의 평가 71.
 *   - 카파: 일치 170/200 = 0.85, 합격 비율 0.7·0.6, 우연 일치 0.7×0.6 + 0.3×0.4 = 0.54, 카파 = 0.31/0.46 ≈ 0.67.
 *   - 자카드: 낱말 8개 문장, 5-gram 조각 4개씩 같은 1개 → 1/7 ≈ 0.14, 3-gram 6개씩 같은 3개 → 3/9 ≈ 0.33.
 *   - 줄어드는 건수: 2,400 −60(형식) −90(정확 중복) −210(근접 중복) −40(개인정보 잔존) −150(라벨) = 1,850.
 *     문서 단위 80/10/10 → 학습 1,480, 검증 185, 평가 185. 학습↔평가 겹침 −23 → 학습 1,457.
 *   - 분포: 길이 p50/p95/max 310/720/1,450 대 운영 280/990/2,300. 합성 비율 60퍼센트, "물론입니다" 시작 41퍼센트.
 * 관련 글(다른 에이전트가 쓰는 같은 묶음): finetuning-data-sourcing(①), synthetic-training-data-recipes(②), chat-format-and-loss-masking(④).
 */
export default function TrainingDataQualityGatesArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Leakage />
      <Privacy />
      <Release />
    </div>
  );
}
