import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import StackTable from "@/components/articles/stack-table";
import { TVA_SCORES_SHORT } from "./viz/heads.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "DeepSeek-V3 모델 카드와 config.json", href: "https://huggingface.co/deepseek-ai/DeepSeek-V3", note: "2026-12-25 확인. 총 671B·활성 37B, 685B 중 MTP 14B 별도, 은닉 7,168·전문가 중간 2,048·라우팅 256 + 공유 1·토큰당 8·61층 중 밀집 3·어휘 129,280·MLA 설정 이름" },
  { label: "DeepSeek-V4.1-Flash 모델 카드와 config.json", href: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash", note: "2026-12-25 확인. 백본 552B, 활성 8B(prefill)·16B(decode), 20층 인과 인코더 + 20층 디코더, Engram 196B, 전역 KV 토큰당 890바이트, 기본 모델 점수표(V4-Flash·V4-Pro와 나란히). 설정의 Engram 표 크기·헤드 차원·전문가 fp4" },
  { label: "DeepSeek-V4-Pro 카드와 config", href: "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro", note: "2026-12-25 확인. 1.6T·활성 49B, V4-Flash 284B·13B, 라우팅 384 + 공유 1·토큰당 6" },
  { label: "Qwen3.8-Flash-Next 카드와 config", href: "https://huggingface.co/Qwen/Qwen3.8-Flash-Next", note: "2026-12-25 확인. 125B·활성 6B, n-gram 임베딩 51B와 MTP 4B 별도, n-gram 어휘 20,000,000, 전문가 512·토큰당 10. 카드의 오프로딩 문장은 공급자 주장이며 배치 위치는 적혀 있지 않음" },
  { label: "Qwen3-235B-A22B, Kimi-K2-Instruct, Gemma 4 26B A4B, MiniCPM5-15B-A2.5B 카드와 config", href: "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B", note: "2026-12-25 확인. 총·활성 파라미터, 은닉·전문가 중간 폭·전문가 수·층 수·어휘. MiniCPM5의 전문가 선반입 라우팅 학습 문장(지표 정의 못 찾음)은 공급자 주장" },
  { label: "Scaling Engram Inference with Tiered CXL Memory (arXiv 2611.37738)", href: "https://arxiv.org/abs/2611.37738", note: "2026-12-25 초록만 확인. Qwen3-4B·Llama-3.1-8B에서 표 하나당 디코드 처리량 0.24% 하락과 기존 구현 대비 3.15% 향상. 방법·평가 절은 못 읽음" },
];

/** 본문 대응: scores(7절) → sources(8절) → prediction-questions(9절). 숫자는 ../total-vs-active-parameters.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="scores" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 점수는 어느 숫자를 따라가고, 비용은 어디로 돌아올까</h2>
        <ShortExplainer spec={TVA_SCORES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            총량을 키우면 능력도 따라 커지는지는 공급자가 한 표에 나란히 놓은 숫자로 볼 수 있다. DeepSeek-V4.1-Flash 카드는 기본(Base) 모델 세 종을 같은 내부 평가로 비교하고, 점수 차이가 0.3 안이면 같은 수준으로 본다고 적는다.
          </p>
        </div>
        <StackTable
          columns={["항목", "V4-Flash 기본 (284B / 13B)", "V4.1-Flash 기본 (552B / 8B·16B)", "V4-Pro 기본 (1.6T / 49B)"]}
          rows={[
            ["SimpleQA-Verified", "30.1", "42.3", "55.2"],
            ["SuperGPQA", "46.5", "53.1", "53.9"],
            ["MMLU-Pro", "68.3", "74.1", "73.5"],
            ["HumanEval", "69.5", "79.4", "76.8"],
            ["GSM8K", "90.8", "93.0", "92.6"],
            ["MATH", "57.4", "61.1", "64.5"],
          ]}
          caption="카드의 표에서 옮긴 값이다(공급자의 내부 평가, 같은 설정). V4.1-Flash 기본 모델은 카드에 학습 토큰이 45T라고 적혀 있고, 다른 두 모델의 학습 토큰은 이번에 확인하지 않았다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            사실을 묻는 SimpleQA에서는 점수가 총량 순서(284B, 552B, 1.6T)대로 30.1, 42.3, 55.2로 오른다. 반면 코드와 수학 일부에서는 총량이 3배 가까운 Pro를 552B가 앞서거나 비슷하고(HumanEval 79.4 대 76.8, MMLU-Pro 74.1 대 73.5), MATH에서는 Pro가 앞선다.
          </p>
          <p className="leading-7">
            그래서 "저장된 파라미터가 사실 지식을 담는다"는 읽기가 가능하지만, 세 모델은 학습 데이터와 구조도 달라 총량 하나를 원인으로 지목할 수는 없다. 활성량이 같은 모델끼리 총량만 바꾼 실험이 아니라 공급자가 고른 비교표라는 한계도 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 총량이 서빙에서 비용으로 돌아오는 두 곳"
          question="활성 파라미터가 3%인 MoE에서 배치를 키우면 읽어야 하는 전문가는 얼마나 늘까?"
          scope="(가정) DeepSeek-V3처럼 라우팅 전문가 256개 중 토큰마다 8개를 고르고, 토큰끼리 독립이며 선택이 균등하다고 놓았다. 실제 라우팅은 쏠리므로 읽는 비율은 더 낮을 수 있다. 가중치는 파라미터당 1바이트로 놓았다."
          steps={[
            { label: "올려 둘 양", expression: "671GB ÷ 37GB", result: "약 18.1배", reason: "총 671B는 모두 메모리에 있어야 하는데 토큰이 곱하는 것은 37B다." },
            { label: "배치 1에서 읽는 전문가", expression: "8 ÷ 256", result: "3.1%", reason: "토큰 하나가 읽는 라우팅 전문가의 몫이다." },
            { label: "배치 8", expression: "1 − (1 − 8÷256)⁸", result: "약 22%", reason: "토큰 8개의 선택을 합친 전문가 집합이다." },
            { label: "배치 32", expression: "1 − (1 − 8÷256)³²", result: "약 64%", reason: "한 전문가가 32토큰 모두에게 뽑히지 않을 확률이 0.36이다." },
            { label: "배치 128", expression: "1 − (1 − 8÷256)¹²⁸", result: "약 98%", reason: "거의 모든 전문가의 가중치를 읽게 된다." },
          ]}
          conclusion="활성 비율이 작다는 이점은 배치가 작을 때 가장 크고, 배치가 늘면 읽는 양이 총량 쪽으로 다가가며 통신과 부하 불균형 비용이 더해진다."
          caveats={["균등·독립 선택은 계산을 위한 가정이고 실제 라우터는 특정 전문가로 쏠린다.", "전문가를 여러 장치에 나눠 두는 통신 비용은 계산에 넣지 않았다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            위 합집합 식은 <Link to="/cs/ai/serving-architecture-matrix">서빙 구조 글</Link>이 소유한 식을 같은 가정 숫자로 다시 쓴 것이다. 그래서 총량은 두 곳에서 서빙 비용으로 돌아온다. 올려 둘 메모리가 총량만큼 필요하고(<Link to="/cs/ai/model-vram-budgeting">VRAM 계산 글</Link>), 배치가 커지면 읽는 전문가가 늘며 전문가를 여러 장치에 나눠 두는 통신이 따라온다(<Link to="/cs/ai/expert-parallelism-moe-systems">전문가 병렬 글</Link>). 가속기 밖 표는 이 두 부담을 호스트 메모리로 옮기는 시도다.
          </p>
          <p className="leading-7">
            폰에서는 같은 계산이 더 날카롭다. 활성 2.5B인 15B 모델도 전문가가 메모리에 다 올라가 있지 않으면 저장 장치에서 가져와야 하고, 그 모습은 <Link to="/cs/ai/on-device-llm-constraints">온디바이스 제약 글</Link>의 3GB 사례에서 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 직접 열어 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었다. 은닉 크기 2,048, 전문가 64개 중 8개, 가중치 1바이트, 균등한 라우팅, 조회 한 번의 바이트 수, 입력 10만·출력 1,000토큰은 모두 설명용 가정이고 실제 모델의 값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
            <a href={s.href} target="_blank" rel="noreferrer" className="underline"> {s.label} </a> <span className="text-muted-foreground"> — {s.note}</span>
          </li>
          ))}
        </ul>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="Engram 표 크기를 키웠을 때의 손실과 능력의 관계, 입력·출력 활성량의 층별 분해, 출시 순서."
        >
          <div className={PROSE}>
            <p className="leading-7">
            DeepSeek-V4.1-Flash의 기술 보고서 PDF는 내려받았지만 본문을 읽지 못해, 표를 키울수록 손실이 내려가는지 그리고 하류 정확도가 어디서 멈추는지는 쓰지 않았다. 활성 8B와 16B가 어떤 층에서 갈리는지도 카드의 문장 이상은 확인하지 못했다.
          </p>
            <p className="leading-7">
            표 항목마다 헤드 차원 한 줄이라는 읽기와 n-gram 차수별 조회 수는 카드에 없는 가정이다. 4절 표의 모델 출시일과 대형 모델의 시기별 추세는 확인하지 못해 순서를 말하지 않았고, Gemma 4 카드의 공유 전문가 1개는 설정에서 확인되지 않았다.
          </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 숫자를 바꾸면 어떤 결과가 나올까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            전문가가 128개이고 토큰당 8개이며 전문가 하나가 6,291,456개일 때 한 층의 풀과 활성은? (답: 805,306,368과 50,331,648, 활성 비율 6.25%, 2절)
          </p>
          <p className="leading-7">
            DeepSeek-V3에서 전문가를 선택 8개에서 4개로 줄이면 활성량은? (답: (4 + 1) × 44,040,192 × 58 = 12.77B에 전문가 외 13.5B를 더해 약 26.3B, 3절)
          </p>
          <p className="leading-7">
            조회 한 번이 4,096바이트이고 전문가 하나가 17,694,720바이트라면 비는? (답: 4,320배, 5절)
          </p>
          <p className="leading-7">
            입력 20만 토큰에 출력 1,000토큰이면 8B/16B 구조의 활성 × 토큰 수의 합은 전부 16B일 때의 몇 %일까? (답: 8B × 200,000 + 16B × 1,000 = 1.616×10¹⁵ 대 3.216×10¹⁵, 약 50.2%, 6절)
          </p>
          <p className="leading-7">
            배치 64에서 라우팅 전문가 256개 중 8개를 균등하게 고르면 읽히는 전문가의 몫은? (답: 1 − 0.96875⁶⁴ ≈ 87%, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
