import Opening from "./tokenizer-adaptation-practice/Opening";
import Read from "./tokenizer-adaptation-practice/Read";
import Add from "./tokenizer-adaptation-practice/Add";
import Build from "./tokenizer-adaptation-practice/Build";
import Close from "./tokenizer-adaptation-practice/Close";

/**
 * 남의 토크나이저를 쓸 때: 세어 보기, 더하기, 새로 만들기 (4권 "공개 모델을 내 도메인에 맞춘다")
 *
 * 쇼츠형 설명 한 묶음: viz/token.shorts.ts(spec id tokenizer-token-row).
 * 근거(모두 2026-12-25에 직접 열거나 실행): 각 저장소의 tokenizer.json을 tokenizers 0.23.3으로 계산(특수 토큰 제외), tokenizers 1.0.1은 별도 가상환경,
 *   Qwen3-8B의 config.json과 저장소 정보, transformers·PEFT 소스(실행하지 않음), PyPI 의존성, tokenizers 1.0 문서의 Trainers 페이지.
 * 공유 숫자:
 *   - 세 문장 138자: GPT-2 312토큰(2.26), Qwen3-8B 110(0.80), KLUE-RoBERTa 75(0.54). 600자 문서: 1,356 / 478 / 326토큰, 512칸에 226자(38%).
 *   - 낱말 근저당권설정등기 8자: GPT-2 23, Qwen3-8B 8, KLUE-RoBERTa 5. 용어 6개 평균 15.5 / 5.2 / 3.3.
 *   - Qwen3-8B: 표 151,936 × 4,096 = 622,329,856(두 표 1,244,659,712, 전체의 15.2%, bf16 2.49GB), 여유 줄 267, 토큰 500개 → 233줄 부족, 새 토큰이 쓰는 매개변수 4,096,000, 두 표에 233줄씩 추가 시 순증 1,908,736.
 *   - 가상 말뭉치 3,000문장: 글자 수준 204에서 멈춤, 바이트 수준 495에서 멈춤. 낯선 문장 3개의 미등록 토큰 23.
 */
export default function TokenizerAdaptationPracticeArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Read />
      <Add />
      <Build />
      <Close />
    </div>
  );
}
