import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RD_CHECKED_SHORT, RD_PREDICT_SHORT, RD_TERMS_SHORT, RD_WINS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "TRL SFT Trainer 문서(sft_trainer.md)", href: "https://huggingface.co/docs/trl/main/en/sft_trainer", note: "문서 원본을 내려받아 읽음. prompt-completion 자료 모양, 기본값으로 completion에만 손실" },
  { label: "TRL GKD Trainer 문서(gkd_trainer.md)", href: "https://huggingface.co/docs/trl/main/en/gkd_trainer", note: "원본을 읽음. trl.experimental 아래에 있음, lmbda·seq_kd·beta 설명" },
  { label: "TRL Distillation Trainer 문서(distillation_trainer.md)", href: "https://huggingface.co/docs/trl/main/en/distillation_trainer", note: "앞쪽만 읽음. 학생의 생성에 대해 교사의 다음 토큰 분포를 맞춤" },
  { label: "TRL 배포 정보(PyPI)", href: "https://pypi.org/project/trl/", note: "2026-12-25 기준 최신 1.20.0, 2026-12-09 배포" },
  { label: "Distilling Step-by-Step (arXiv 2305.02301)", href: "https://arxiv.org/abs/2305.02301", note: "초록만 읽음. 근거를 추가 감독으로 쓰는 다중 과제, 7억 7천만 T5가 5,400억 모델의 몇 개 예시 호출을 한 벤치마크에서 넘음" },
  { label: "Fine-Tuned 'Small' LLMs (Still) Significantly Outperform Zero-Shot Generative AI Models in Text Classification (arXiv 2406.08660)", href: "https://arxiv.org/abs/2406.08660", note: "초록만 읽음. 분류 과제에서 미세조정한 작은 BERT 계열이 제로샷 생성 모델을 모든 경우에서 앞섬" },
  { label: "CreativeML Open RAIL++-M License (stable-diffusion-xl-base-1.0의 LICENSE.md)", href: "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/blob/main/LICENSE.md", note: "원문을 내려받아 Derivatives of the Model 정의를 읽음" },
];

/** 본문 대응: 4(terms) → 5(wins) → 6(sources-check) → review. 숫자는 ../response-distillation-practice.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Decision() {
  return (
    <>
      <section id="terms" data-article-main data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 교사 답으로 학습해도 되나: 읽을 곳과 남길 기록</h2>
        <ShortExplainer spec={RD_TERMS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            법률 조언이 아니라 읽을 자리를 짚는 절이다. 교사의 답에 붙는 조건은 API로 부를 때는 그 서비스의 약관이고, 공개 가중치 모델을 내려받아 돌릴 때는 그 모델의 라이선스다. 만든 학생을 남에게 제공하느냐에 따라 같은 문장도 다르게 읽히니 그 계획도 같이 적어 둔다.
          </p>
          <p className="leading-7">
            약관 문장의 원문 대조는 앞선 두 글에서 이미 마쳤다. 세 서비스 약관의 경쟁 모델 금지 문장이 겨냥하는 대상이 서로 다르다는 점은 <Link to="/cs/ai/synthetic-training-data-recipes#output-terms">합성 자료 글의 약관 절</Link>에, 다섯 공개 모델 라이선스가 출력으로 학습한 모델을 어떻게 다루는지는 <Link to="/cs/ai/model-and-data-licensing#model-output">이용 조건 글</Link>에 있어 여기서 다시 옮기지 않는다.
          </p>
          <p className="leading-7">
            여기서 새로 확인한 것은 SDXL의 CreativeML Open RAIL++-M 라이선스(2023-07-26) 하나인데, 파생 모델의 정의에 증류가 직접 들어 있다. 가중치나 활성값, 출력의 패턴을 다른 모델에 옮겨 비슷하게 동작하게 만든 모델이 파생이고, 예로는 중간 표현을 쓰는 증류 방법과 그 모델이 만든 합성 자료로 다른 모델을 학습하는 방법이 나온다(2026-12-25 원문 확인).
          </p>
          <p className="leading-7">
            이미지 모델의 라이선스이긴 해도, 교사가 이런 문장을 가진 모델이면 학생이 파생이 되어 사용 제한이 따라올 수 있다는 보기다. 실제 운영 입력을 외부 교사에게 보낼 때도 확인할 것이 있다. 입력에 사람의 정보가 섞여 있다면 바깥으로 보내도 되는지, 교사 서비스가 받은 입력을 어떻게 다루는지를 약관에서 본다. 열어 본 개인정보 안내와 열리지 않은 부분은 <Link to="/cs/ai/model-and-data-licensing#privacy">이용 조건 글의 7절</Link>에 있다.
          </p>
          <p className="leading-7">
            읽은 결과는 학습 파일과 같은 id를 가진 장부에 한 줄씩 남긴다. 나중에 교사 모델의 판을 바꾸거나 특정 교사의 답만 빼야 할 때 이 장부로 찾는다. 아래는 가상 예이고, 교사 호출의 이력을 남기는 생각은 <Link to="/cs/ai/sequence-distillation#provenance">시퀀스 증류 글</Link>의 생성 이력 장부와 같다.
          </p>
        </div>
        <pre className={PRE}>{`{"id":"n-0412","teacher":{"name":"(교사 모델 이름과 판)","route":"api","terms_checked":"2026-12-25","clause":"(읽은 조항 번호)"},
 "prompt_version":"extract-v4","runs":2,"agree":true,"human_fixed":false,"format_ok":true,
 "student_plan":"서비스 안에서만 사용"}
(실제 파일에서는 이 전체가 한 줄이다. 읽기 쉽게 줄을 나눴다)`}</pre>
      </section>

      <section id="wins" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 작은 모델이 이기는 조건: 품질보다 호출량과 제약이 정한다</h2>
        <ShortExplainer spec={RD_WINS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            작은 전용 모델이 큰 범용 모델과 겨룰 수 있는지를 보여 주는 연구가 둘 있다. 하나는 감정, 찬반, 정당 입장 같은 분류 과제에서 미세조정한 작은 BERT 계열 모델이 예시 없이 프롬프트만 준 큰 생성 모델(GPT-3.5, GPT-4, Claude Opus)을 모든 경우에서 앞섰다는 보고다(2024년 모델 기준, 초록을 2026-12-25에 읽음). 다른 하나는 5절에서 본 2023년 연구로, 근거를 함께 가르치면 훨씬 작은 모델이 큰 모델의 몇 개 예시 호출을 넘는다고 한다.
          </p>
          <p className="leading-7">
            두 연구 모두 초록에는 큰 모델에 예시나 검색을 붙였을 때의 비교가 없다. 내 과제에서 이기는지는 같은 평가셋으로 큰 모델에 예시를 붙인 버전과 학생을 나란히 재야 안다. 설령 이긴다 해도 품질만으로 정할 일은 아니라서, 어떤 조건에서 이기기 쉬운지를 표로 정리했다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">조건</th>
                <th className="py-2">왜 학생에게 유리한가</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">과제가 좁고 고정</td><td className="py-2">작은 용량을 한 가지에 다 쓴다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">출력이 닫혀 있음(범주, 추출, 정해진 양식)</td><td className="py-2">열린 생성 능력이 필요 없다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">사람 정답을 수백~수천 건 만들 수 있음</td><td className="py-2">평가와 어려운 예 검수가 가능하다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">호출량이 많음</td><td className="py-2">고정비가 건당 절감으로 회수된다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지연, 오프라인, 데이터 반출 제약</td><td className="py-2">품질이 아니라 조건이 정한다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            호출량이 정말 승부를 정하는지는 값으로 확인해 보자. 교사 한 건의 값은 3절의 단가로 계산하고, 학생을 서빙하는 서버가 월 300달러라고 가정하면 호출량이 얼마를 넘어야 학생이 싼지가 나온다.
          </p>
        </div>
        <CalculationWalkthrough
          title="손익분기 호출량 손계산 (가정)"
          question="월 몇 건부터 학생을 직접 서빙하는 것이 교사를 부르는 것보다 쌀까?"
          scope="교사 한 건은 입력 920토큰·출력 90토큰, 단가는 백만 토큰당 2달러와 8달러, 학생 서버는 월 300달러라고 가정했다. 학생 서버가 이 호출량을 감당한다고 둔다."
          steps={[
            { label: "교사 한 건의 입력 값", expression: "920 × $2 ÷ 1,000,000", result: "$0.00184", reason: "백만 토큰당 2달러 단가." },
            { label: "교사 한 건의 출력 값", expression: "90 × $8 ÷ 1,000,000", result: "$0.00072", reason: "출력 단가는 입력의 4배다." },
            { label: "교사 한 건의 값", expression: "$0.00184 + $0.00072", result: "$0.00256", reason: "입력과 출력을 더한다." },
            { label: "손익분기 호출량", expression: "$300 ÷ $0.00256", result: "약 117,188건", reason: "나눗셈 결과는 117,187.5다. 월 117,187건까지는 교사 호출이, 117,188건부터는 학생 서버가 더 저렴하다." },
            { label: "월 400,000건일 때 교사 값", expression: "400,000 × $0.00256", result: "$1,024", reason: "학생 서버는 같은 호출량에도 300달러다." },
            { label: "월 20,000건일 때 교사 값", expression: "20,000 × $0.00256", result: "$51.2", reason: "서버 300달러보다 싸니 교사를 그대로 부르는 편이 낫다." },
          ]}
          conclusion="이 가정에서 학생 서버가 더 저렴해지는 첫 호출량은 월 117,188건이다. 400,000건이면 월 724달러가 남지만 20,000건이면 교사를 직접 부르는 쪽이 싸다. 일회성 비용(교사 호출 약 29달러와 사람 시간 약 9시간)이 이 월 절감으로 몇 달 안에 회수되는지는 따로 계산한다."
          caveats={["사람 시간 9시간은 정답을 단 400건, 표본 150건, 평가 300건을 건당 40초로 가정한 값이며, 학생의 재학습과 평가 비용은 넣지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            지는 조건도 분명하다. 입력 분포가 자주 바뀌면 그때마다 다시 학습해야 하고, 과제가 열려 있으면 작은 모델이 따라가지 못한다. 사람 정답을 만들 사람이 없으면 학생이 나아졌는지조차 알 수 없다. 이럴 때는 큰 모델에 예시를 붙이거나 검색을 더하는 쪽이 먼저이며, 어느 수단을 고를지의 지도는 <Link to="/cs/ai/model-adaptation-project-map">프로젝트 한 바퀴 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={RD_CHECKED_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열어 읽었다. 입력 5,700건, 일치율 85%, 정답 252건과 279건, 호출 단가와 서버 값은 설명하려고 만든 가정이지 교사를 부르거나 학습을 돌려 얻은 값이 아니다. 코드 조각 중 근거 문장 대조만 가상의 기사로 실행해 결과를 확인했고, 나머지 출력은 예상 형태다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있다. 두 논문은 초록만 읽어 벤치마크 이름, 모델 구성, 표의 숫자를 보지 못했고, 교사 불일치로 어려운 예를 찾는 방식은 근거가 될 문서를 찾지 못해 설계 판단으로 표시했다. 서비스 약관 원문은 다시 열지 않고 앞선 두 글의 대조를 가리켰는데, 약관은 바뀔 수 있으니 쓰기 전에 다시 열어야 한다. 여기 적은 내용은 법률 조언이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <ShortExplainer spec={RD_PREDICT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            입력 5,700건을 교사에게 두 번씩 물으면 호출은 몇 번이고 값은 얼마일까? (답: 11,400번, 약 $29.2, 3절)
          </p>
          <p className="leading-7">
            일치율이 85%, 형식 통과율이 98%이고 사람이 400건에 정답을 달면 학습 파일은 몇 건일까? (답: 4,845, 4,748, 5,148건, 4절)
          </p>
          <p className="leading-7">
            일치분 표본 150건 중 135건이 맞으면 정확도와 95% 구간은 얼마이고 무엇을 뜻할까? (답: 90.0%, ±4.8%p, 일치분에 약 475건의 일관된 오답이 있을 수 있음, 4절)
          </p>
          <p className="leading-7">
            교사 오답 36건 중 학생이 30건을 따라 틀리고 3건을 맞히면 교사 답 기준 점수와 사람 정답 기준 점수의 차이는 얼마일까? (답: 9%p, 6절)
          </p>
          <p className="leading-7">
            월 호출량이 20,000건일 때와 400,000건일 때 교사 직접 호출과 학생 서버 중 어느 쪽이 쌀까? (답: 20,000건은 $51.2로 교사 직접, 400,000건은 $1,024 대 $300으로 학생 서버, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
