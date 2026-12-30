import ShortExplainer from "@/components/viz/ShortExplainer";
import { SRC_COUNTS_SHORT, SRC_CHECK_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CurveGainViz from "./viz/CurveGainViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "LIMA (arXiv 2305.11206)", href: "https://arxiv.org/abs/2305.11206", note: "1,000건 구성(200·200·200·150·50·200), 15에폭, 650억 모델, 16배 증가에도 평탄, 거름 유무 0.5점, 대화 30개 추가로 45.2%에서 76.1%. ar5iv 판을 요약 도구로 읽음" },
  { label: "QLoRA (arXiv 2305.14314)", href: "https://arxiv.org/abs/2305.14314", note: "OASST1 9,209건, 챗봇 평가와 MMLU의 엇갈림, 응답에만 손실을 건 쪽이 MMLU 평균 38.6 대 37.5. ar5iv 판을 요약 도구로 읽음" },
  { label: "SetFit (arXiv 2209.11055)", href: "https://arxiv.org/abs/2209.11055", note: "범주당 8건에서 평균 19.3점, 64건에서 5.6점 차이, 비교 대상은 355M 모델의 일반 미세조정. 요약 도구로 읽음" },
  { label: "DPR (arXiv 2004.04906)", href: "https://arxiv.org/abs/2004.04906", note: "1,000건으로 학습한 검색기가 BM25를 넘음, 59k까지 계속 개선. 요약 도구로 읽음" },
  { label: "TRL Dataset formats (v1.20.0)", href: "https://huggingface.co/docs/trl/en/dataset_formats", note: "대화형·prompt-completion·선호 형식의 필드 이름, 2026-12-25 확인" },
  { label: "Unsloth Datasets Guide", href: "https://unsloth.ai/docs/get-started/fine-tuning-llms-guide/datasets-guide", note: "최소 100행, 1,000행 초과 권장, 합성 생성에는 예시 10건 이상. 요약 도구로 읽음" },
  { label: "RFC 9309 Robots Exclusion Protocol", href: "https://datatracker.ietf.org/doc/html/rfc9309", note: "/robots.txt 위치, 접근 허가가 아니라는 문장" },
  { label: "klue/klue 데이터셋 페이지 (Hugging Face)", href: "https://huggingface.co/datasets/klue/klue", note: "cc-by-sa-4.0 표기. 데이터 출처 설명은 페이지에서 확인하지 못함" },
];

/** 본문 대응: 4(counts) → 5(curve) → 7(sources-check) → review. 숫자는 ../finetuning-data-sourcing.tsx 머리 주석의 공유 숫자. */
export default function Amount() {
  return (
    <>
      <section id="counts" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 몇 건이면 되나: 보고된 값과 그 조건</h2>
        <ShortExplainer spec={SRC_COUNTS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            건수를 정하려 할 때 가장 먼저 부딪히는 질문은 몇 건이면 되느냐인데, 답은 과제가 기반 모델이 이미 아는 것에서 얼마나 먼지에 달려 있다. 모델이 이미 할 줄 아는 말투나 형식을 고르게 하는 일은 수백에서 천 건 안팎으로, 새로운 분류 경계를 가르치는 일은 범주마다 수십에서 수백 건 쪽으로 보고된다.
          </p>
          <p className="leading-7">
            아래 표의 값은 모두 그 실험의 조건 안에서만 말할 수 있다. 모델 크기, 과제, 평가 방법이 다르면 숫자도 달라지므로 표는 감을 잡는 데만 쓰고, 내 과제의 곡선은 다음 절처럼 직접 그린다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">과제</th>
                <th className="py-2 pr-3">건수</th>
                <th className="py-2 pr-3">관찰(저자 평가)</th>
                <th className="py-2">조건</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">지시 튜닝(말투·형식)</td>
                <td className="py-2 pr-3">1,000건</td>
                <td className="py-2 pr-3">사람이 고른 1,000건이 잘 통했고, 같은 출처에서 2,000건 기준으로 16배까지 늘려도 점수가 평탄했다. 여러 차례 대화 30개를 더하자 우수 판정 응답이 45.2%에서 76.1%로 올랐다</td>
                <td className="py-2">650억 모델, 전체 미세조정 15에폭, 영어, 모델 채점</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">지시 튜닝(질과 양)</td>
                <td className="py-2 pr-3">9,209건 대 45만 건</td>
                <td className="py-2 pr-3">9,209건짜리 대화 자료로 학습한 쪽이 45만 건으로 줄여 쓴 과제 모음 쪽보다 챗봇 평가에서 앞섰지만, 지식 문제 평가(MMLU)에서는 과제 모음 쪽이 약간 앞섰다</td>
                <td className="py-2">4비트 LoRA, 7B~65B, 평가가 무엇을 재느냐에 따라 순서가 뒤집힘</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">분류(극소량)</td>
                <td className="py-2 pr-3">범주당 8건</td>
                <td className="py-2 pr-3">문장 임베딩을 먼저 대조 학습한 방식이 일반 미세조정보다 평균 19.3점 높았고, 범주당 64건에서는 차이가 5.6점으로 줄었다</td>
                <td className="py-2">영어, 데이터셋 5개 평균, 비교 대상은 355M 모델</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">검색 임베딩</td>
                <td className="py-2 pr-3">질문-문단 1,000쌍</td>
                <td className="py-2 pr-3">1,000건으로 학습한 밀집 검색기가 어휘 검색(BM25)을 넘었고, 59k까지 늘리면 계속 올랐다</td>
                <td className="py-2">Natural Questions 개발 셋, 정확도는 그림으로만 제시</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">도구 문서의 하한</td>
                <td className="py-2 pr-3">100행 이상, 1,000행 초과 권장</td>
                <td className="py-2 pr-3">한 학습 도구의 안내서가 일반 권고로 적은 값</td>
                <td className="py-2">과제를 특정하지 않은 안내, 측정이 아님</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표를 가로질러 보면 같은 이야기가 반복된다. 건수를 늘리는 것보다 고르고 걸러 두는 일이 먼저 효과를 내며, 평가가 무엇을 재느냐에 따라 같은 자료의 순위가 뒤집히기도 한다. 큰 모델로 합성한 자료의 건수 보고(지시 175건에서 5만 건 남짓으로 불린 실험, 문서당 질문 8개를 만든 검색 실험)는 <Link to="/cs/ai/synthetic-training-data-recipes">다음 글</Link>에서 거름 방법과 함께 본다.
          </p>
          <p className="leading-7">
            학습 도구 쪽 문서도 하한을 적어 둔다. 한 도구의 데이터셋 안내서는 미세조정에 최소 100행이 필요하고 1,000행을 넘기면 더 낫다고 하는데(2026-12-25 확인), 특정 과제에서 잰 값이 아니라 처음 시도하는 사람에게 주는 일반 안내다.
          </p>
        </div>
      </section>

      <section id="curve" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 내 과제의 학습 곡선을 직접 그리기</h2>
        <CurveGainViz />
        <div className={PROSE}>
          <p className="leading-7">
            표의 값으로 건수를 정할 수 없다면 내 자료로 재면 된다. 학습 자료를 4분의 1, 2분의 1, 전체로 나눠 각각 학습하고 같은 평가셋으로 점수를 비교하면, 점수가 아직 오르는 중인지 평평해졌는지가 보인다.
          </p>
          <p className="leading-7">
            나눌 때는 작은 쪽이 큰 쪽의 부분 집합이 되게 해야 건수만 다르고 내용은 겹친다. 아래 코드는 줄을 섞어 앞에서부터 자르는 방법이며, 가짜 줄 2,200개로 실제 돌린 출력을 함께 실었다.
          </p>
        </div>
        <pre className={PRE}>{`python3 - <<'PY'
import random
rows = [l for l in open("train.jsonl", encoding="utf-8")]
random.Random(0).shuffle(rows)            # 시드를 고정해 다시 돌려도 같은 순서
for frac in (0.25, 0.5, 1.0):
    n = int(len(rows) * frac)
    open(f"train_{int(frac*100)}.jsonl", "w", encoding="utf-8").writelines(rows[:n])
    print(frac, n)
PY

(가짜 줄 2,200개로 돌린 출력)
0.25 550
0.5 1100
1.0 2200`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            학습 자체는 도구마다 설정이 달라 여기서는 건수별 파일을 만드는 데까지만 보였다. 학습을 돌리는 방법은 「<Link to="/cs/ai/finetuning-run-guide">학습을 돌린다</Link>」에서 이어진다.
          </p>
        </div>
        <CalculationWalkthrough
          title="학습 곡선 읽기 (가정)"
          question="550건, 1,100건, 2,200건으로 학습한 점수가 52, 61, 64라면 더 모으는 게 맞을까?"
          scope="점수는 설명용 가정(평가셋 200건의 정답률)이며, 학습은 실제로 돌리지 않았다."
          steps={[
            { label: "4분의 1, 2분의 1, 전체", expression: "2,200 × 0.25, 0.5, 1", result: "550 / 1,100 / 2,200건", reason: "깔때기로 얻은 2,200건을 부분 집합으로 나눈다." },
            { label: "앞 구간의 건당 이득", expression: "(61 − 52) ÷ 550", result: "0.0164점/건", reason: "550건을 더했더니 9점이 올랐다." },
            { label: "뒤 구간의 건당 이득", expression: "(64 − 61) ÷ 1,100", result: "0.0027점/건", reason: "1,100건을 더했는데 3점이 올랐다." },
            { label: "이득이 줄어든 배수", expression: "0.0164 ÷ 0.0027", result: "약 6배", reason: "곡선이 휘었다는 뜻이며, 같은 종류를 더 모아도 이득이 작아진다." },
            { label: "평가셋 200건의 흔들림", expression: "1.96 × √(0.64 × 0.36 ÷ 200)", result: "약 ±6.7%p", reason: "정답률 64%의 95% 구간이다(정규 근사)." },
          ]}
          conclusion="곡선은 휘었지만 마지막 3점은 평가셋의 흔들림 안에 있다. 같은 종류를 더 모으기 전에 평가셋을 키우거나 약한 유형을 채우는 쪽을 먼저 검토한다."
          caveats={["정규 근사는 표본이 작고 정답률이 극단에 가까울수록 거칠어진다. 같은 문제로 두 모델을 짝지어 비교하면 흔들림이 줄어드는데, 이는 평가 글의 몫이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 곡선의 끝부분은 점 추정만으로 단정하지 않는다. 평가셋을 늘리는 일과 짝지은 비교는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델을 합격시키기</Link>에서 다루며, 약한 유형은 유형별 점수를 따로 보면 찾을 수 있다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={SRC_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인했고, 논문은 요약 도구를 거쳐 읽었으므로 표의 숫자를 글자 단위로 대조하지는 못했다. 12만 건, 4.1만 건, 직접 쓰는 시드 60건, 점수 52·61·64는 설명하려고 만든 가정일 뿐 실제로 학습을 돌려 얻은 값이 아니다.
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
            반대로 확인하지 못한 것도 있어 적어 둔다. 개인정보 보호와 저작권 관련 법령, 가명정보 처리 지침, 국립국어원·AI 허브 같은 공개 자원의 이용 약관은 원문을 열지 못해 기준을 쓰지 않았고, 말뭉치 중복 비율(0.39~13.63%)은 앞서 조사해 둔 값이고 원문은 이번에 다시 열지 못했다. 분류 과제의 건수별 점수는 원문이 그림으로만 보여 싣지 않았다. 여기 적은 내용은 법률 조언이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            해결 표시가 있는 기록이 4.1만 건이라면 12만 건 중 몇 퍼센트가 남을까? (답: 41,000 ÷ 120,000 = 34.2%, 3절)
          </p>
          <p className="leading-7">
            평가셋 200건을 학습 자료를 다 고른 뒤에 떼면 무슨 일이 생길까? (답: 같은 질문이 학습과 평가 양쪽에 들어가 점수가 부풀 수 있다, 3절)
          </p>
          <p className="leading-7">
            유형 12가지에 5건씩 직접 쓰고 한 건에 4분이 걸리면 몇 시간일까? (답: 12 × 5 = 60건이고 60 × 4 = 240분이라 4시간, 5절)
          </p>
          <p className="leading-7">
            robots.txt가 어떤 경로를 막지 않았다면 그 글을 학습에 써도 될까? (답: 아니다. 규격은 이 규칙이 접근 허가가 아니라고 하므로 약관과 저작권을 따로 본다, 4절)
          </p>
          <p className="leading-7">
            550, 1,100, 2,200건의 점수가 52, 61, 64라면 건당 이득은 얼마나 줄었을까? (답: 0.0164에서 0.0027로 약 6배, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
