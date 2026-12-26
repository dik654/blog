import Opening from "./llm-efficiency-map/Opening";
import Calc from "./llm-efficiency-map/Calc";
import Filter from "./llm-efficiency-map/Filter";

/**
 * 작게·빠르게·똑똑하게: 이득이 나오는 네 곳 (1권 효율 장의 첫 글, 지도 글)
 *
 * 절 머리 그림: ./llm-efficiency-map/viz/sectionHeads.shorts.ts와 places.shorts.ts(3절). 글 머리 큰 그림은 content/book-toc/flow/ai/articles/llm-efficiency-map.shorts.ts
 * 새 설명을 쓰지 않고 이미 쓴 글로 가리키는 길잡이다. 구조·압축·요청 시점 수단의 본문은 링크한 글이 소유한다.
 * 근거(2026-12-25에 열어 확인): ARC Prize 계층적 추론 모델 분석, arXiv 2611.02529·2601.11580·2506.09250·2603.23971·2605.27435(초록 또는 본문),
 *   Epoch AI 가격 하락 글, Epoch AI 코딩 벤치마크 검토. 열지 못한 주장은 6절에 싣지 않고 7절에 밝힘.
 * 공유 숫자(전부 (가정), Calc.tsx 4절): A 700억 밀집·16비트·출력 1,000토큰 → 140GB, 토큰당 140GB, 과제당 140,000GB.
 *   B 총 1,200억·활성 120억·4비트·출력 4,000토큰(생각 3,000) → 메모리 60GB, 토큰당 6GB, 과제당 24,000GB. 배율 5.8배, 손익분기 약 23,333토큰.
 *   성공률 A 0.9·B 0.7이면 155,556 대 34,286, 약 4.5배.
 */
export default function LlmEfficiencyMapArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Calc />
      <Filter />
    </div>
  );
}
