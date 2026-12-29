import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EN_JUDGE_SHORT, EN_WINS_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const SOURCES = [
  { href: "https://huggingface.co/datasets/klue/klue", label: "KLUE 자료 카드(허깅페이스)", note: "2026-12-25 확인. 라이선스 CC BY-SA 4.0, ynat 학습 45,678건·검증 9,107건, 열 이름과 범주 이름. 건수와 범주별 분포는 공개 parquet 파일을 직접 세어 확인" },
  { href: "https://arxiv.org/abs/2105.09680", label: "KLUE 논문", note: "2026-12-25 확인(arXiv HTML). 세 사람 라벨, 일치 60.5%·다수 34.8%, 알파 0.713, 날짜 기준 분할" },
  { href: "https://arxiv.org/abs/2406.08660", label: "작은 인코더 대 예시 없는 생성 모델 비교(분류)", note: "2026-12-25 확인(arXiv HTML). 5.5절 건수 50~1,000, 200~500건 구간, 시험셋 200건, 영어·독일어" },
  { href: "https://arxiv.org/abs/2209.11055", label: "SetFit 논문", note: "2026-12-25 확인(arXiv HTML). 범주당 8건 19.3점, 64건 5.6점 차이(영어 묶음, MPNet)" },
  { href: "https://raw.githubusercontent.com/huggingface/setfit/main/README.md", label: "SetFit README와 PyPI", note: "2026-12-25 확인. 1.2.0(2026-09-04), Apache-2.0, 예제 코드" },
  { href: "https://raw.githubusercontent.com/huggingface/transformers/main/docs/source/en/tasks/sequence_classification.md", label: "transformers 문장 분류 문서와 TrainingArguments 소스", note: "2026-12-25 확인(main 가지). Trainer 예, eval_strategy, load_best_model_at_end, warmup_steps의 소수 의미" },
  { href: "https://huggingface.co/api/models/FacebookAI/xlm-roberta-base", label: "모델 정보(허깅페이스 API)", note: "2026-12-25 확인. xlm-roberta-base MIT·278,885,778개, klue/bert-base CC BY-SA 4.0·111,243,522개, klue/roberta-base는 라이선스 표기 없음" },
];

/** 본문 대응: judge → wins → sources → prediction-questions. */
export default function Judge() {
  return (
    <>
      <section id="judge" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 점수가 나온 뒤에 틀린 것 쉰 건을 읽는다</h2>
        <ShortExplainer spec={EN_JUDGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            숫자 표는 점수가 낮다는 것만 알려 주고 왜 낮은지는 틀린 제목을 읽어야 보인다. 시험용이 아닌 개발용 묶음에서 가장 좋은 체크포인트가 틀린 제목 50건을 뽑아 모델 오류, 라벨 오류, 애매함 셋으로 나눠 센다.
          </p>
        </div>
        <pre className={PRE}>{`# (예상 형태) 오류 읽기용 한 줄
정답=정치  예측=스포츠  확신=0.52  "北축구 선수 伊 구단과 정식 계약 ..."   → 애매함(사건은 스포츠, 라벨은 정치)
정답=사회  예측=생활문화  확신=0.61  "..."                                   → 모델 오류`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 세 칸의 비율이 다음 행동을 정한다. 라벨 오류와 애매함이 절반을 넘으면 모델이나 건수를 만지기 전에 라벨링 지침을 고치는 쪽이 이득이고, 모델 오류가 대부분이면 건수 곡선이 아직 오르는 중인지 확인해 라벨을 더 만들거나 더 큰 인코더를 시험한다. 앞서 본 알파 0.713을 떠올리면 애매함이 한 줌이 아닐 것은 처음부터 예상할 수 있다.
          </p>
          <p className="leading-7">
            운영에서는 확신이 낮은 건을 자동으로 처리하지 않고 사람에게 넘기는 문턱을 둘 수 있다. 하루 2만 건 중 소프트맥스 최댓값이 문턱 아래인 비율이 15%로 나왔다면 사람 몫이 3,000건이고, 그 15%를 걸러 낸 나머지의 정확도를 개발용 묶음에서 따로 재서 문턱을 정한다(15%는 설명용 (가정)이다). 문턱 값은 모델 파일과 같이 저장해야 서빙에서 똑같이 적용된다.
          </p>
          <p className="leading-7">
            내보낼 것은 인코더와 분류 머리가 든 폴더, labels.json, 최대 길이 64, 확신 문턱, 학습에 쓴 자료의 건수와 시드 목록이다. 병합이나 양자화는 이 크기에선 필요 없고, 내보내기와 서빙의 일반 절차는 별도 글에서 다룰 주제다.
          </p>
        </div>
      </section>

      <section id="wins" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 작은 모델이 이기는 때와 지는 때</h2>
        <ShortExplainer spec={EN_WINS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            건당 비용부터 계산해 본다. 지시문 600토큰에 제목을 얹은 호출 대신 제목 평균 13.4토큰만 처리하니 입력 토큰은 600 ÷ 13.4 ≈ 45분의 1이고, 하루 2만 건이면 12,000,000토큰이 268,000토큰으로 줄어든다. 단 이것은 입력 토큰의 비교일 뿐이라 단가와 서버 값을 넣어야 돈이 되고, 큰 모델에 예시와 검색을 붙이면 점수 차가 줄 수 있어 그 비교는 직접 재야 한다.
          </p>
        </div>
        <div className="my-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left"><th className="py-2 pr-3">조건</th><th className="py-2">작은 전용 모델에 유리한 이유</th></tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">출력이 닫힌 범주</td><td>글을 쓰는 능력이 필요 없다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">라벨 수백 건을 만들 수 있다</td><td>건수 곡선이 오르는 구간에 닿는다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">호출이 많다</td><td>학습과 운영의 고정비가 건당 절감으로 회수된다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지연·오프라인·반출 제약</td><td>품질보다 조건이 결정한다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">범주가 자주 바뀐다(불리)</td><td>바뀔 때마다 라벨과 재학습이 든다</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">라벨을 붙일 사람이 없다(불리)</td><td>곡선을 그릴 출발점이 없다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            결국 라벨 수백 건을 만들 수 있는지, 범주가 한동안 고정되는지, 호출이 하루 몇 건인지 세 가지가 판단을 가른다. 여기서는 그 판단을 재는 방법까지만 적었고, 이 과제에서 실제로 누가 이기는지는 돌려 봐야 아는 일이다. 지표와 합격 절차는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격시키기</Link>로 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열었다. 학습 결과표와 학습 시간은 작성 환경에 GPU가 없어 만들지 않았고, 시간과 메모리는 식과 (가정)으로 적었다. 제목 토큰 수, 범주 비율, 중복 비율은 공개 파일로 직접 센 값이다.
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
        <ProgressiveDetail title="확인하지 못한 것" preview="SetFit과 sentence-transformers 6.x의 호환, 한국어 SetFit 점수, KLUE 분할 이름">
          <div className={PROSE}>
            <p className="leading-7">
              SetFit 1.2.0이 sentence-transformers 6.x에서 도는지는 시험하지 못했다. 허깅페이스 검증 분할의 범주별 건수가 논문 표 3의 시험 열과 같게 나왔는데 공개 배포가 분할 이름을 어떻게 붙였는지는 확인하지 못했고, 검증에 2016~2019년 날짜가 섞인 이유도 모른다. klue/roberta-base의 라이선스는 모델 카드에 표기가 없었다.
            </p>
            <p className="leading-7">
              근접 중복 측정은 글자 3개 묶음의 자카드를 후보 30개로 추린 근사이고, 표본은 학습 5,000건이다. 법·약관은 이 글에서 다루지 않았으며, 자료 라이선스는 카드 표기만 읽었다(법률 조언이 아니다).
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            검증에서 사회가 40.6%일 때 무엇이든 사회라고 답하면 정확도와 매크로 F1은 얼마일까? (답: 0.406과 약 0.083, 2절)
          </p>
          <p className="leading-7">
            범주당 64건, 실효 배치 16에서 스텝을 200 넘게 맞추려면 에폭은 몇이 알맞을까? (답: 에폭당 28스텝이라 8에폭, 5절)
          </p>
          <p className="leading-7">
            범주당 8건 일곱 범주에서 다른 범주끼리의 짝은 몇 개까지 만들 수 있을까? (답: 1,344개, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
