import Opening from "./looped-depth-and-recursive-models/Opening";
import Ledger from "./looped-depth-and-recursive-models/Ledger";
import Limits from "./looped-depth-and-recursive-models/Limits";

/**
 * 같은 층을 다시 지나간다: 루프 구조와 재귀 추론 모델 (1권 효율 장 더 읽기, 선행: transformer-architecture)
 *
 * 장면 데이터: ./looped-depth-and-recursive-models/viz/loop.shorts.ts (spec looped-depth-ledger), hrm.shorts.ts (spec hrm-audit)
 * 근거(2026-12-25에 열어 확인): 한 대형 공개 모델의 config.json(층 78 = 26 + 28 + 24, 루프 2회, 전문가 256 중 8개)과 모델 카드 문구,
 *   ARC Prize 운영 측 분석 글(본문), arXiv 2510.04871 초록(작은 재귀 모델), arXiv 2510.25741 초록(루프 언어 모델),
 *   arXiv 2612.21644 초록(루프 트랜스포머 개관). 초록만 읽은 것은 본문에서 그렇게 적었다.
 * 공유 숫자: 앞 26 + 가운데 28 + 뒤 24 = 78층, 2바퀴면 26 + 28×2 + 24 = 106번 통과. 78 ÷ 106 = 0.736(26퍼센트 적음), 106 ÷ 78 = 1.359(36퍼센트 증가).
 *   1~4바퀴는 78, 106, 134, 162(전부 층 크기가 같다는 설명용 가정). 퍼즐 모델 41퍼센트(논문 보고)에서 32퍼센트(운영 측 비공개 세트), 2퍼센트(ARC-AGI-2).
 */
export default function LoopedDepthArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Ledger />
      <Limits />
    </div>
  );
}
