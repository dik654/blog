import Opening from "./base-model-selection/Opening";
import License from "./base-model-selection/License";
import Fit from "./base-model-selection/Fit";
import Card from "./base-model-selection/Card";

/**
 * 기반 모델 고르기: 이용 조건, 크기, 한국어, 모델 카드 (4권 새 장 "고칠지 말지, 무엇 위에서")
 *
 * 쇼츠형 설명 두 묶음: viz/funnel.shorts.ts(spec id base-model-funnel), viz/license.shorts.ts(model-license-actions).
 * 근거(모두 2026-12-25에 열어 확인): Hugging Face 모델 저장소 정보 API, EXAONE 4.5·Kanana 2·Llama 4 LICENSE 원문, Hub 모델 카드 문서,
 *   Transformers 채팅 템플릿 문서, Gemma 4 12B 지시판 모델 카드. 토큰 수는 tokenizers 0.23.3으로 직접 계산(특수 토큰 제외).
 * 모델 이름은 날짜가 붙은 예일 뿐 추천이 아니다. 후보 여섯(가~바)과 탈락 이유는 가상이다.
 * 공유 숫자:
 *   - 후보 6 → 이용 조건 4 → 장비 3 → 한국어 2 → 템플릿 점검 → 평가셋 100문항 → 기준선 1개(가정).
 *   - 매개변수 총합(저장소 정보): Gemma 4 12B 지시판 11,959,730,224, EXAONE 4.5 33B 34,350,097,664, Qwen4 35B-A3B 56,823,261,843.
 *   - 24GB 카드, 활성값·옵티마이저·여유 8GB(가정) → 가중치 몫 16GB. 11.96×2=23.9, 11.96×0.5=6.0, 34.35×0.5=17.2, 56.82×0.5=28.4.
 *   - 토큰 수(한국어 A 41자 / 영어 B 128자): GPT-2 90/27, Qwen3-8B 29/26, Gemma 4 26/26, BGE-M3 25/29, EXAONE 3.5 24/26, KLUE-RoBERTa 23/51. 90÷29≈3.1.
 *   - 100문항 54점의 표준오차 √(0.54×0.46÷100)≈0.05(5점), 3점 차는 오차 안.
 */
export default function BaseModelSelectionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <License />
      <Fit />
      <Card />
    </div>
  );
}
