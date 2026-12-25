import Opening from "./model-adaptation-project-map/Opening";
import Fork from "./model-adaptation-project-map/Fork";
import Lap from "./model-adaptation-project-map/Lap";

/**
 * 공개 모델을 내 일에 맞추는 프로젝트 한 바퀴 (4권 새 장 "고칠지 말지, 무엇 위에서"의 첫 글)
 *
 * 쇼츠형 설명(ShortExplainer) 두 묶음: viz/map.shorts.ts(spec id adaptation-shortfall-map), viz/lap.shorts.ts(adaptation-lap-files).
 * 근거(2026-12-25에 초록을 열어 확인): arXiv 2312.05934(미세조정 대 검색), arXiv 2406.08660(미세조정한 작은 모델 대 예시 없는 큰 모델, 분류).
 * 가상 과제: 가상의 시립 도서관 이용 규정 29개 조문에 근거해 답하고 조문 번호를 붙이는 도우미. 실제 기관·자료 없음.
 * 공유 숫자(모두 설명용 가정, 실행·실측 아님):
 *   - 평가셋 100문항, 프롬프트만 쓴 기준선 54문항 정답 → 틀린 답 46건 = 지식 20 + 형식 17 + 능력 9.
 *   - 가정: 검색이 지식 20건 중 15건을 고침 → 69, LoRA가 형식 17건 중 14건을 고침 → 83. 능력 9건과 남은 지식 5건은 그대로.
 *   - 작업일 20일 중 평가셋 3·기준선 1·자료 수집 6·거르기와 분할 3·합격 판정 2 = 15일(75%), 나머지 5일은 형식 1·학습 1·내보내기 1·재작업 2.
 *   - 열두 걸음의 파일: eval.jsonl, baseline.json, errors.csv, plan.md, model.txt, raw/, train·dev·test.jsonl, chat.jsonl, adapter/, report.md, merged/, logs/.
 */
export default function ModelAdaptationProjectMapArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Fork />
      <Lap />
    </div>
  );
}
