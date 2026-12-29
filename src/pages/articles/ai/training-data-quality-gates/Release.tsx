import ShortExplainer from "@/components/viz/ShortExplainer";
import { DQ_CARD_SHORT, DQ_CHECK_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import FunnelBars from "./viz/FunnelBars";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES = [
  { label: "Presidio · Anonymizer", href: "https://presidio.dataprivacystack.org/anonymizer/", note: "2026-12-25 확인. 연산자 replace·redact·mask·hash·encrypt, replace의 기본값이 유형 이름" },
  { label: "datasketch · MinHash LSH", href: "https://ekzhu.com/datasketch/lsh.html", note: "2026-12-25 확인. MinHash(num_perm), MinHashLSH(threshold), insert·query 사용 예. 출력은 문서에 없음" },
  { label: "arXiv · Deduplicating Training Data Makes Language Models Better", href: "https://arxiv.org/abs/2107.06499", note: "2026-12-25 초록 확인. 표준 자료 검증셋의 4퍼센트 넘게가 겹침, 중복 제거로 외운 글의 출력이 열 배 줄어듦" },
] as const;

/** 본문 대응: 7(funnel) → 8(data-card) → 9(sources) → review. 숫자는 ../training-data-quality-gates.tsx 머리 주석의 공유 숫자. */
export default function Release() {
  return (
    <>
      <section id="funnel" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 점검은 어떤 차례로 지날까</h2>
        <FunnelBars />
        <div className={PROSE}>
          <p className="leading-7">
            다섯 점검을 하나의 순서로 놓으면 2,400쌍이 어디서 얼마나 줄어드는지 보인다. 아래 숫자는 설명용 가정이고 줄어드는 건수는 자료마다 다르니, 이 순서가 자기 자료에 맞는지는 같은 표를 직접 채워 봐야 안다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">차례</th>
                <th className="py-2 pr-3">점검</th>
                <th className="py-2">이 자리인 이유</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">형식·빈값, 정확 중복</td>
                <td className="py-2">코드만으로 되고 비용이 거의 없어 뒤의 사람 일을 줄인다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2</td>
                <td className="py-2 pr-3">근접 중복</td>
                <td className="py-2">닮은 쌍을 검수자가 두 번 읽지 않게 한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">개인정보 치환과 잔존 검사</td>
                <td className="py-2">사람이 쌍을 읽기 전에 가려야 읽는 사람에게 노출되지 않는다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4</td>
                <td className="py-2 pr-3">라벨 판정</td>
                <td className="py-2">두 사람의 일치도가 목표에 오른 뒤에만 본 검수를 한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">5</td>
                <td className="py-2 pr-3">출처 단위 분할</td>
                <td className="py-2">불리기보다 먼저 나눠 두어야 평가 문장이 학습에 새지 않는다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">6</td>
                <td className="py-2 pr-3">두 쪽 사이 겹침 제거, 분포 표</td>
                <td className="py-2">나눈 뒤에 남은 같은 글을 학습 쪽에서 지우고, 분포 차이를 보고 마감한다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 계산도 손으로 확인해 보자. 2,400 − 60 − 90 − 210 − 40 − 150 = 1,850이고, 이것을 문서 단위로 80·10·10퍼센트로 나누면 1,480, 185, 185가 되며, 두 쪽 사이에서 겹친 23쌍을 학습 쪽에서 지우면 1,457이 남는다.
          </p>
          <p className="leading-7">
            모았다는 2,400과 쓸 수 있는 1,457은 이렇게 다른 숫자다. 몇 건이면 효과가 보이는지는 <Link to="/cs/ai/finetuning-data-sourcing">자료 모으기 ①</Link>이 다루는데, 점검이 건수를 40퍼센트 가까이 줄일 수 있다는 점은 그때 목표 건수를 잡으면서 미리 넣어 둬야 한다.
          </p>
        </div>
      </section>

      <section id="data-card" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 판 번호와 설명 카드</h2>
        <ShortExplainer spec={DQ_CARD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 결과를 다시 만들려면 어떤 파일로 학습했는지가 한 장에 적혀 있어야 한다. 그래서 자료 파일을 고칠 때마다 새 판 번호와 내용 해시를 남기고, 학습 실행 기록에는 자료 판, 분할 해시, 템플릿 판을 함께 적어 둔다(아래 서식은 표준이 아니라 직접 정해 본 예다).
          </p>
        </div>
        <pre className={PRE}>{`name: notice-qa
version: 3
created: 2026-12-25
rows: {train: 1457, val: 185, test: 185}
sha256: {test: "(평가 파일의 해시)"}
sources: [{name: "공개 행정 안내문 120개", license: "(출처마다 확인해 적는다)", collected_at: "(수집일)", rows: 2400}]
synthetic_ratio: 0.6
generator: {model: "(만든 모델 이름)", prompt_version: "q-v2"}
pii: {method: "정규식 v1 + 표본 검사", sample_size: 500, residual_rate: "(센 값)"}
dedup: {method: "sha256 + 5-gram 자카드", threshold: 0.8, removed: 300}
split: {rule: "문서 단위 80/10/10", seed: 7}
length_tokens: {p50: 310, p95: 720, max: 1450, tokenizer: "(학습할 모델의 것)"}
known_gaps: ["근거 없는 질문이 1퍼센트뿐", "답의 41퍼센트가 같은 말로 시작"]`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            사람이 읽는 설명 카드에는 위 표에 더해 무엇을 위해 만든 자료인지, 쓰면 안 되는 용도, 알려진 쏠림을 적는다. 마지막 칸이 비어 있으면 쏠림을 점검하지 않았다는 뜻으로 읽힌다.
          </p>
          <p className="leading-7">
            실행 기록 쪽의 일은 <Link to="/cs/ai/lora-training-and-release">LoRA 학습·배포</Link>와 실험 기록 글이 맡고, 이 카드는 그 기록이 가리킬 자료 쪽의 한 장이다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={DQ_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구와 연구에 대한 문장은 아래를 2026-12-25에 직접 열어 확인한 것이다. 문답 2,400쌍, 줄어드는 건수, 94와 71, 분포 표의 비율은 설명을 위한 가정이라 측정값이 아니고, 정규식 출력과 해시 비교와 자카드·카파 계산은 가상 입력으로 직접 계산한 값이다.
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
            못 확인한 것도 남았다. 카파의 해석 구간은 관행이라 출처를 열지 못했고, Presidio의 한국어 인식기 지원과 한국어 개체명 모델의 현재 판은 조사하지 않았다. 개인정보·가명처리·학습 목적 복제에 관한 법령과 안내서 원문도 열지 못했으며, 여기 적은 내용은 법률 조언이 아니다.
          </p>
          <p className="leading-7">
            중복 제거 연구는 초록만 열었고 자료별 중복 비율 표는 이번에 다시 열지 않아 쓰지 않았다. 자카드 문턱 0.8과 0.5도 그 연구나 문서의 권고가 아니라 설명용 값이므로, 자기 자료에서 쌍을 눈으로 읽어 정해야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="한국어 글의 정규화와 형태소 판단, 토큰 길이 계산, 합성 자료의 거르기는 다른 글의 몫이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한국어 전처리는 <Link to="/cs/ai/korean-text-preprocessing">한국어 글을 학습 자료로 다듬기</Link>, 토큰 길이 계산은 <Link to="/cs/ai/tokenizer-adaptation-practice">남의 토크나이저를 쓸 때</Link>에서 다루고, 합성 자료를 만들고 거르는 법은 <Link to="/cs/ai/synthetic-training-data-recipes">자료 모으기 ②</Link>에 있다. 평가셋을 만드는 법은 <Link to="/cs/ai/evaluation-datasets-and-pipelines">평가 데이터셋과 파이프라인</Link>이 먼저 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            두 검수자가 100건 중 80건에서 일치했고 합격 비율이 각각 70퍼센트, 60퍼센트라면 카파는 얼마일까? (답: (0.80 − 0.54) ÷ 0.46 ≈ 0.57, 2절)
          </p>
          <p className="leading-7">
            낱말이 10개인 두 문장에서 가운데 낱말 하나만 달라 3-gram 조각을 쓰면 자카드는 얼마일까? (답: 조각이 8개씩이고 같은 것이 5개라 5 ÷ 11 ≈ 0.45, 4절)
          </p>
          <p className="leading-7">
            불리기를 분할보다 먼저 하면 무엇이 새게 될까? (답: 평가에 쓸 쌍을 바꿔 쓴 것이 학습에 들어가 점수가 부풀려진다, 3절)
          </p>
          <p className="leading-7">
            개인정보를 지우지 않고 유형 표지로 바꾸는 이유는 무엇일까? (답: 지우면 문장이 깨진 채 학습되고, 표지는 구조와 같은 사람이라는 관계를 남긴다, 5절)
          </p>
          <p className="leading-7">
            학습의 최대 길이를 학습 파일의 95퍼센트 값에 맞추면 운영에서 무엇이 생길까? (답: 더 긴 입력이 잘리고 응답의 끝 표지가 사라질 수 있다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
