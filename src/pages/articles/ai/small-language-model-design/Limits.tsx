import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DENSITY_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "공개 모델 설정 파일(config.json)과 모델 카드(README), Hugging Face",
    href: "https://huggingface.co/HuggingFaceTB/SmolLM3-3B",
    note: "SmolLM2 1.7B·SmolLM3 3B·Qwen3 0.6B/1.7B·Qwen3.5 0.8B·Phi-4-mini·Aion 2.3B·MiniCPM5 2B·LFM2 1.2B·OLMo 2 1B·Gemma 4 E2B의 층·은닉·어휘·KV 헤드·층 유형·tie_word_embeddings를 2026-12-25에 내려받아 확인. 카드의 파라미터 수·토큰 수·벤치마크 표",
  },
  {
    label: "Gemma 3 Technical Report (arXiv 2503.19786)",
    href: "https://arxiv.org/abs/2503.19786",
    note: "2026-12-25 HTML 본문에서 파라미터 표(임베딩/비임베딩), 5:1 지역·전역 구성과 비율·창 크기 절제 실험, 학습 토큰 수(2T·4T·12T·14T), 지식 증류 학습 문장을 확인",
  },
  {
    label: "MobileLLM (arXiv 2402.14905)",
    href: "https://arxiv.org/abs/2402.14905",
    note: "2026-12-25 HTML 본문에서 깊이 대 폭 실험, 입력·출력 임베딩 공유 표 1, 블록 공유와 iPhone 13 지연 표 7, 증류 결과 문장을 확인. 모두 125M·350M 규모의 저자 측정",
  },
  {
    label: "Phi-4-Mini Technical Report (arXiv 2503.01743)",
    href: "https://arxiv.org/abs/2503.01743",
    note: "2026-12-25 확인. 어휘 200,064, 입력·출력 임베딩 공유, 5T 토큰 학습 말뭉치",
  },
  {
    label: "Qwen3 Technical Report (arXiv 2505.09388)",
    href: "https://arxiv.org/abs/2505.09388",
    note: "2026-12-25 확인. 전체 계열 36T 토큰 말뭉치 문장과 강한 모델에서 약한 모델로의 증류 설명. 소형판 개별 학습 토큰 수는 찾지 못함",
  },
  {
    label: "SmolLM2: When Smol Goes Big (arXiv 2502.02737)",
    href: "https://arxiv.org/abs/2502.02737",
    note: "2026-12-25 확인. 약 11T 토큰(수집한 데이터셋을 약 두 번 도는 양), 구간별 혼합, 새 수학·코드 데이터셋",
  },
  {
    label: "Densing Law of LLMs (arXiv 2412.04315, v2)",
    href: "https://arxiv.org/abs/2412.04315",
    note: "2026-12-25 초록과 정의 절 확인. 능력 밀도의 정의와 약 3.3개월 두 배 적합(각주: 벤치마크와 기준 모델에 좌우). 방법·평가 전체를 재현하지는 않음",
  },
];

/** 본문 대응: density(8절) → sources(9절) → prediction-questions(10절). 숫자는 ../small-language-model-design.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="density" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 같은 점수에 필요한 크기는 정말 줄었나</h2>
        <ShortExplainer spec={DENSITY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            능력 밀도는 "작은 모델이 점점 똑똑해진다"는 말을 숫자로 바꾼 것이다. 기준 모델을 여러 크기로 학습해 크기와 점수의 곡선을 맞춰 두고, 어떤 모델의 점수를 내려면 기준 모델이 몇 파라미터여야 하는지(유효 파라미터)를 구해 실제 파라미터로 나눈다. 2024년 논문은 공개 모델의 최대 밀도가 약 3.3개월마다 두 배가 된다고 맞췄는데, 각주에서 이 값이 평가 벤치마크와 기준 모델에 좌우된다는 단서를 단다.
          </p>
          <p className="leading-7">
            이 기울기는 논문이 다룬 모델들에 맞춘 값이어서 그 뒤에 나온 모델에 그대로 이어 붙일 수 없고, 이 글에서도 다시 맞춰 보지 않았다. 그래서 최근 소형 모델의 개선을 보려면 공급자가 내놓은 비교표를 조건과 함께 읽는 수밖에 없다.
          </p>
          <p className="leading-7">
            Gemma 4 카드의 표가 그런 예다. 유효 2.3B인 E2B는 MMLU Pro 60.0%, GPQA Diamond 43.4%, AIME 2026 37.5%이고, 표에 나란히 놓인 이전 세대 Gemma 3 27B는 각각 67.6%, 42.4%, 20.8%이다. 지식을 묻는 MMLU Pro에서는 아직 뒤지고 GPQA와 AIME에서는 앞선다(모두 공급자가 고른 벤치마크).
          </p>
          <p className="leading-7">
            조심할 점이 둘 있는데, 먼저 표에서 "no think" 표기가 Gemma 3 27B 열에만 붙어 있어 생각 계산을 더 쓴 점수와 쓰지 않은 점수를 비교하는 것일 수 있고, E2B 열의 모드는 확인하지 못했다. 또 벤치마크 문항이 학습 자료에 섞였는지도 이 표만으로는 가를 수 없으니, 이 표를 같은 점수에 필요한 크기가 줄었다는 증거로는 쓰지 않았다.
          </p>
          <p className="leading-7">
            소형 모델의 약점은 카드에도 적혀 있다. Aion 2.3B 카드는 큰 모델에 비해 세부를 놓치거나 틀린 말을 하고 여러 번에 걸친 추론을 못 따라갈 수 있다고 밝히고, Qwen3.5 0.8B 카드는 생각 모드에서 다른 Qwen3.5 모델보다 생각이 끝나지 않고 반복하는 경우가 많다며 스트리밍으로 감시하라고 권한다.
          </p>
          <p className="leading-7">
            이 글의 숫자가 말해 주는 것은 파라미터를 어디에 쓰고 맥락 저장량을 어떻게 줄였는가이지 어느 모델이 더 좋은가가 아니다. 기기에서의 초당 토큰 수는 엔진, 양자화, 입력 길이가 카드마다 달라 견줄 수 없어서 싣지 않았고, 양자화 쪽 설계는 <Link to="/cs/ai/quantization">양자화 글</Link>, 모델을 골라 쓸 때의 확인 순서는 <Link to="/cs/ai/base-model-selection">기반 모델 고르기</Link>가 이어받는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 직접 열어 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            층 수·은닉·어휘·헤드 수는 설정 파일에서, 파라미터 수·토큰 수·벤치마크는 카드와 보고서에서 읽었고 2026-12-25에 열었다. 모델 크기와 점수는 모두 공급자의 보고이며, 식과 비율은 이 글에서 계산했고 (가정)이라 적은 값은 설명용이다.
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
            확인하지 못한 것도 있다. 설계 이유(층 수, 피드포워드 비율, MiniCPM5가 표를 묶지 않은 이유)는 열어 본 카드와 보고서에 없었고, Gemma 3 1B의 설정은 접근이 막혀 은닉 크기와 공유 여부를 알 수 없으며, Gemma 4와 Qwen3 소형판의 개별 학습 토큰 수도 찾지 못했다.
          </p>
          <p className="leading-7">
            층별 표를 기기 어디에 두는지, 설정의 KV 공유 층 20개와 두 배 폭 피드포워드 설정이 카드에서 어떻게 설명되는지도 확인하지 못했다. 소형 MoE의 저장 장치 선반입, 2비트 양자화 인지 학습 배포본, 루프 구조 소형 모델은 원문을 열지 않아 다루지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 일부러 다루지 않은 소형 모델 주변"
          preview="증류·병합 절차, 토크나이저 비교표, 기기별 속도 비교, 추측 디코딩용 초안기는 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              증류와 병합의 절차는 모델 적응 쪽 글이, 토크나이저 비교는 토크나이저 글이, 서빙에서의 추측 디코딩은 추론 최적화 글이 맡는다. 여기서는 구조와 예산을 읽는 법에만 머물렀다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 숫자를 바꿔 미리 맞혀 보기</h2>
        <div className={PROSE}>
          <p className="leading-7">
            Qwen3 0.6B의 은닉이 1,024이고 어휘가 151,936일 때 단어표는 몇 개이고 총량의 몇 퍼센트일까? (답: 155.6M, 총 0.596B의 26%, 2절)
          </p>
          <p className="leading-7">
            은닉 1,536에 28층으로 가면 같은 예산의 2,048 × 16층보다 몸통은 얼마나 달라지고 총량은 왜 더 크게 달라질까? (답: 몸통 1.6% 차이, 단어표가 은닉에 비례해 줄어 총량은 7.3% 차이, 3절)
          </p>
          <p className="leading-7">
            입력·출력 표를 묶으면 어휘 32,000, 은닉 512 모델에서 몇 개가 줄까? (답: 32,000 × 512 = 16.4M이고 MobileLLM 표 1은 약 16M으로 적었다, 4절)
          </p>
          <p className="leading-7">
            Gemma 4 E2B에서 층별 표가 토큰 하나에 읽히는 바이트 수는? (답: 35층 × 256개 × 2바이트 = 17,920바이트, 5절)
          </p>
          <p className="leading-7">
            Aion 2.3B에서 전역 층을 14개, 창 층을 14개로 바꾸면 32K 저장량은? (답: 전역 14층은 4,096바이트 × 14층 × 32,768토큰 ≈ 1.88GB, 창 14층은 4,096바이트 × 14층 × 2,048토큰 ≈ 0.12GB이니 합쳐 2.0GB, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
