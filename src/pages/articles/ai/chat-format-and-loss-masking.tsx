import Opening from "./chat-format-and-loss-masking/Opening";
import Template from "./chat-format-and-loss-masking/Template";
import Practice from "./chat-format-and-loss-masking/Practice";
import Close from "./chat-format-and-loss-masking/Close";

/**
 * 학습 자료 모으기 ④: 파일 한 줄, 채팅 템플릿, 손실이 걸리는 자리 (4권 "공개 모델을 내 도메인에 맞춘다" 자료 장)
 *
 * 쇼츠형 그림: viz/format.shorts.ts(spec id chat-format-loss, 감사: node scripts/audit-short-explainer.mjs).
 * 근거(2026-12-25에 열어 확인): transformers v5.27.0의 chat_templating·chat_templating_writing·chat_extras 문서, TRL v1.20.0의 SFT Trainer·Dataset formats 문서,
 *   지시에도 손실을 거는 방법의 초록(arXiv 2405.14394). 이 서버에는 transformers·TRL이 없어 라이브러리 출력은 얻지 못했고 문서의 형태만 인용했다.
 * 직접 실행한 것: transformers 문서의 첫 템플릿 예제와 ChatML 모양 템플릿을 jinja2 3.1.2로 렌더링(가상 대화), 장난감 분절로 47토큰·손실 9칸 계산.
 * 공유 숫자(모두 설명용 가정):
 *   - 장난감 분절 47토큰 = 시스템 12(머리 3 + 본문 7 + 끝 2) + 사용자 22(3 + 17 + 2) + 응답 머리 3 + 응답 본문 8 + 끝 표지 1 + 마지막 줄바꿈 1. 손실 칸 9 = 8 + 1.
 *   - 학습 예 하나 220토큰 = 40 + 120 + 60. 전체 손실의 질문 위치 160/220 = 73퍼센트, 응답만 60개.
 *   - 길이 p95 720, 최대 1,450(training-data-quality-gates와 같은 값), TRL max_length 기본 1,024 → 1,450 − 1,024 = 426토큰이 잘림.
 * 관련 글(같은 묶음의 다른 에이전트가 쓰는 글): finetuning-data-sourcing(①), synthetic-training-data-recipes(②), training-data-quality-gates(③), finetuning-run-guide.
 */
export default function ChatFormatAndLossMaskingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Template />
      <Practice />
      <Close />
    </div>
  );
}
