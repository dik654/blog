import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import WorkDaysViz from "./viz/WorkDaysViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADAPTATION_LAP_SHORT } from "./viz/lap.shorts";
import { MAP_GUIDE_SHORT, MAP_CHECK_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "arXiv 2312.05934, 미세조정 대 검색의 지식 주입 비교",
    href: "https://arxiv.org/abs/2312.05934",
    note: "2026-12-25에 초록을 열어 확인. 비지도 미세조정보다 검색이 기존 지식과 새 지식 모두에서 일관되게 앞섬. 본문 수치는 읽지 않음",
  },
  {
    label: "arXiv 2406.08660, 미세조정한 작은 모델 대 예시 없는 큰 모델(분류)",
    href: "https://arxiv.org/abs/2406.08660",
    note: "2026-12-25에 초록을 열어 확인. 라벨로 미세조정한 BERT류가 예시 없는 대형 모델보다 시험한 모든 경우에서 높음. 학습 건수별 점수는 읽지 못함",
  },
];

/** 본문 대응: 5(lap) → 6(time) → 7(map) → 8(sources) → review. 숫자는 ../model-adaptation-project-map.tsx 머리 주석. */
export default function Lap() {
  return (
    <>
      <section id="lap" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 열두 걸음, 걸음마다 남는 파일 하나</h2>
        <ShortExplainer spec={ADAPTATION_LAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            걸음의 순서가 중요한 까닭은 앞 걸음의 파일이 뒤 걸음의 입력이 되기 때문이다. 평가셋이 없으면 기준선을 못 재고, 기준선이 없으면 어떤 수단이 맞는지 정할 수 없으며, 수단이 없으면 자료의 모양도 정해지지 않는다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">걸음</th>
                <th className="py-2 pr-3">하는 일</th>
                <th className="py-2 pr-3">남는 파일</th>
                <th className="py-2">이어지는 글</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">1</td><td className="py-2 pr-3">평가셋 만들기</td><td className="py-2 pr-3">eval.jsonl</td><td className="py-2"><Link to="/cs/ai/finetune-evaluation-and-acceptance">합격시키기</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">프롬프트만으로 기준선 재기</td><td className="py-2 pr-3">baseline.json</td><td className="py-2">같은 글</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">틀린 답을 결핍별로 나누기</td><td className="py-2 pr-3">errors.csv</td><td className="py-2">이 글 2절</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4</td><td className="py-2 pr-3">수단 고르기</td><td className="py-2 pr-3">plan.md</td><td className="py-2"><Link to="/cs/ai/domain-finetuning">적응 지도</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">5</td><td className="py-2 pr-3">기반 모델 고르기</td><td className="py-2 pr-3">model.txt</td><td className="py-2"><Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">6</td><td className="py-2 pr-3">자료 모으기</td><td className="py-2 pr-3">raw/</td><td className="py-2"><Link to="/cs/ai/finetuning-data-sourcing">자료 ①</Link>, <Link to="/cs/ai/synthetic-training-data-recipes">②</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">7</td><td className="py-2 pr-3">거르고 훈련·검증·시험으로 나누기</td><td className="py-2 pr-3">train·dev·test.jsonl</td><td className="py-2"><Link to="/cs/ai/training-data-quality-gates">자료 ③</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">8</td><td className="py-2 pr-3">모델의 템플릿대로 형식 맞추기</td><td className="py-2 pr-3">chat.jsonl</td><td className="py-2"><Link to="/cs/ai/chat-format-and-loss-masking">자료 ④</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">9</td><td className="py-2 pr-3">학습 돌리기</td><td className="py-2 pr-3">adapter/</td><td className="py-2"><Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">10</td><td className="py-2 pr-3">같은 평가셋으로 다시 재기</td><td className="py-2 pr-3">report.md</td><td className="py-2">합격시키기</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">11</td><td className="py-2 pr-3">병합·변환해 내보내기</td><td className="py-2 pr-3">merged/</td><td className="py-2"><Link to="/cs/ai/adapter-export-and-serving">내보내기</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">12</td><td className="py-2 pr-3">서빙하며 틀린 답 모으기</td><td className="py-2 pr-3">logs/</td><td className="py-2">다음 바퀴의 평가셋 후보</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            열두 번째 걸음은 첫 걸음으로 되돌아간다. 서빙하다 모은 틀린 답이 다음 바퀴의 평가셋 후보가 되므로, 한 바퀴를 끝낸 도구로 한 바퀴를 더 돌 수 있다. 표의 파일 이름은 이 글이 편의로 정한 것일 뿐 도구가 요구하는 이름은 아니다.
          </p>
        </div>
      </section>

      <section id="time" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 달력은 학습이 아니라 평가셋과 자료가 잡아먹는다</h2>
        <WorkDaysViz />
        <div className={PROSE}>
          <p className="leading-7">
            처음 해 보는 사람은 학습 실행이 가장 큰 일이라고 짐작하지만 달력으로 보면 반대다. 학습은 장비가 도는 동안 기다리는 시간이고 평가셋과 자료는 사람이 읽고 만드는 시간이라, 프로젝트 기간은 사람 손이 드는 쪽에 쏠린다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 20일 프로젝트에서 시간이 어디로 가나"
          question="열두 걸음 중 자료와 평가를 만드는 쪽이 전체의 얼마를 차지하나요?"
          scope="설명용 가정이다. 작업일 20일 중 걸음별 일수는 프로젝트마다 크게 다르며, 여기서는 가상 사례에 맞춰 구성한 값이다."
          steps={[
            { label: "평가셋과 기준선", expression: "3 + 1", result: "4일", reason: "문항 100개를 쓰고 정답과 근거를 단 뒤 프롬프트만으로 풀려 보는 일이다." },
            { label: "자료 모으기와 거르기", expression: "6 + 3", result: "9일", reason: "수집 6일, 중복·누출·개인정보 제거와 분할 3일이다." },
            { label: "합격 판정", expression: "2", result: "2일", reason: "시험 몫으로 다시 재고 틀린 답을 읽어 보는 일이다." },
            { label: "자료와 평가의 합", expression: "4 + 9 + 2", result: "15일", reason: "사람이 읽고 판단하는 일을 모두 합친 값이다." },
            { label: "전체 중 비율", expression: "15 ÷ 20", result: "75%", reason: "나머지 5일에는 형식 1, 학습 1, 내보내기 1, 되돌아가는 재작업 2가 들어간다." },
          ]}
          conclusion="가상 값에서는 자료와 평가가 프로젝트의 75%다. 그래서 이 장의 글은 학습 설정보다 자료와 평가에 먼저 깊이를 둔다."
          caveats={["일수 분배는 가정이며 측정한 값이 아니다. 자료가 이미 정돈되어 있으면 비율은 크게 달라진다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            학습 시간과 메모리는 이와 달리 식으로 견적할 수 있다. 어느 장비에서 몇 시간이 걸리는지는 이 서버에서 재지 않았고, 견적하는 방법은 <Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>와 <Link to="/cs/ai/training-memory-budget">학습 메모리 예산</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="map" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이 장의 글 지도</h2>
        <ShortExplainer spec={MAP_GUIDE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            읽는 순서는 프로젝트가 진행되는 순서와 같다. 이 글 다음에 기반 모델을 고르고 자료 네 편으로 파일을 만든 뒤, 학습을 돌리고 합격 여부를 판정해 내보낸다. 목표가 다르면 아래 글 가운데 하나로 갈라지면 된다.
          </p>
          <ul className="space-y-2 pl-5 leading-7">
            <li className="list-disc">라벨을 붙여 글을 분류하면 되는 일: <Link to="/cs/ai/encoder-classifier-finetuning">분류는 작은 인코더로</Link></li>
            <li className="list-disc">문서 검색의 순위가 엉뚱한 일: <Link to="/cs/ai/embedding-finetuning-walkthrough">검색 임베딩 맞추기</Link></li>
            <li className="list-disc">근거를 인용해 답하는 생성 모델: <Link to="/cs/ai/grounded-qa-lora-walkthrough">근거 인용 QA를 LoRA로</Link></li>
            <li className="list-disc">모델과 자료와 출력의 이용 조건: <Link to="/cs/ai/model-and-data-licensing">이용 조건 읽기</Link></li>
          </ul>
          <p className="leading-7">
            이미 쓴 원리 글은 그대로 이어진다. 적응 후보를 가르는 진단은 <Link to="/cs/ai/domain-finetuning">도메인 적응 지도</Link>에, 변화량만 학습하는 원리는 <Link to="/cs/ai/lora-finetuning">LoRA·QLoRA</Link>에, 학습 뒤 병합과 배포는 <Link to="/cs/ai/lora-training-and-release">LoRA 학습과 배포</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 열어서 확인한 것, 못 한 것</h2>
        <ShortExplainer spec={MAP_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3절의 두 문장은 2026-12-25에 아래 두 논문의 초록을 직접 열어 확인했다. 도서관 규정, 평가 100문항, 점수 54·69·83, 고쳐지는 건수 15와 14, 작업일 배분은 모두 설명하려고 구성한 가정이며 실행해서 얻은 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 학습 환경이 없어 글의 어떤 절차도 실행하지 못했다. 논문 두 편은 초록만 읽었으므로 모델 크기와 과제가 다르면 결과가 달라질 수 있고, 학습 건수에 따라 점수가 어떻게 오르는지는 확인하지 못해 쓰지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="모델 이름과 점수 순위, 특정 도구의 사용법, 이용 조건의 법적 해석은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              어느 모델이 좋은지와 도구의 옵션 이름은 빨리 낡으므로 각 글에서 확인 날짜와 함께 다룬다. 모델과 자료의 이용 조건은 원문을 읽는 방법만 다루며 법률 조언이 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            틀린 답이 46건이고 지식 20, 형식 17이라면 능력 결핍은 몇 건일까? (답: 46 − 20 − 17 = 9건, 2절)
          </p>
          <p className="leading-7">
            검색이 지식 20건 중 15건을 고치면 기준선 54는 얼마가 될까? (답: 54 + 15 = 69, 2절)
          </p>
          <p className="leading-7">
            문서가 매주 바뀌는 프로젝트에서 지식 결핍을 학습으로 고치면 무슨 일이 생길까? (답: 문서가 바뀔 때마다 다시 학습해야 하므로 검색이 맞다, 3절)
          </p>
          <p className="leading-7">
            작업일 20일 중 자료와 평가가 15일이면 비율은 얼마일까? (답: 75%, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
