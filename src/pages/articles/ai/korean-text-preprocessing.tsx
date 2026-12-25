import Opening from "./korean-text-preprocessing/Opening";
import Clean from "./korean-text-preprocessing/Clean";
import Korean from "./korean-text-preprocessing/Korean";
import Close from "./korean-text-preprocessing/Close";

/**
 * 한국어 글을 학습 자료로 다듬기 (4권 "공개 모델을 내 도메인에 맞춘다" 자료 장)
 *
 * 쇼츠형 그림: viz/normalize.shorts.ts(spec id korean-normalize, 감사: node scripts/audit-short-explainer.mjs).
 * 직접 실행한 것(2026-12-25, 이 서버의 임시 가상환경): 파이썬 3.12.3 표준 라이브러리 unicodedata(유니코드 15.0.0)로 NFC·NFD·NFKC 비교,
 *   normalize_ko 함수와 한글 비율 언어 판별, 문체 비율, 금액 정규화, 3쪽 정리. tokenizers 0.23.3로 공개 tokenizer.json 두 개(GPT-2, Qwen2.5-0.5B)의 토큰 수.
 *   kiwipiepy 0.26.0 기본 모델의 형태소 분석과 사용자 사전. 실행 코드는 .ops-logs/ 밖 임시 폴더에서만 돌렸고 저장소에는 넣지 않았다.
 * 공유 숫자: "근저당권설정등기를 말소하였다"(15자) NFC 43바이트·NFD 112바이트, GPT-2 토큰 39 대 111, Qwen2.5 11 대 11. "한" 3바이트 대 9바이트.
 * 관련 글: text-unicode-encoding(정규화 정의), training-data-quality-gates(중복·개인정보), chat-format-and-loss-masking, adapter-export-and-serving.
 */
export default function KoreanTextPreprocessingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Clean />
      <Korean />
      <Close />
    </div>
  );
}
