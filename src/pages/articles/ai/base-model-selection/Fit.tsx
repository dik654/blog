import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import MemoryFitViz from "./viz/MemoryFitViz";
import KoreanTokenBarsViz from "./viz/KoreanTokenBarsViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/** 본문 대응: 5(fit) → 6(korean). 매개변수 수는 2026-12-25 모델 저장소 정보의 safetensors 총합, 토큰 수는 tokenizers 0.23.3으로 직접 계산한 값. */
export default function Fit() {
  return (
    <>
      <section id="fit" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 장비에 올라가는지는 곱셈 하나로 거른다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            가중치가 차지하는 메모리는 매개변수 개수에 숫자 하나당 바이트 수를 곱한 값이고, bf16은 2바이트, 8비트는 1바이트, 4비트는 0.5바이트입니다. 이 곱셈만으로도 아예 못 올리는 후보가 걸러지니 활성값과 옵티마이저 상태는 그다음에 따지면 됩니다. 매개변수 개수는 모델 이름의 숫자 대신 저장소 정보의 총합을 씁니다. 3절의 조회 코드가 마지막에 찍은 값이 그것이고, 이름의 35B와 저장된 총합이 다른 모델도 있거든요.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 24GB 카드에 4비트로 학습할 수 있는 후보"
          question="가중치만 계산했을 때 24GB 카드에서 4비트 LoRA 학습이 가능한 후보는 어느 것인가요?"
          scope="매개변수 수는 2026-12-25 모델 저장소 정보의 safetensors 총합입니다. 24GB 카드와 활성값·옵티마이저·여유 8GB는 가정이며, 4비트 0.5바이트는 양자화 상수를 뺀 값이라 실제는 조금 더 듭니다."
          steps={[
            { label: "가중치에 쓸 수 있는 몫", expression: "24 − 8", result: "16GB", reason: "활성값과 어댑터 상태와 여유에 8GB를 남긴다고 가정합니다." },
            { label: "Gemma 4 12B 지시판, bf16", expression: "11.96 × 2", result: "약 23.9GB", reason: "11,959,730,224개에 2바이트를 곱하면 16GB를 넘어 bf16 그대로는 못 올립니다." },
            { label: "같은 모델, 4비트", expression: "11.96 × 0.5", result: "약 6.0GB", reason: "16GB 안에 들어가므로 4비트 LoRA 후보로 남습니다." },
            { label: "EXAONE 4.5 33B, 4비트", expression: "34.35 × 0.5", result: "약 17.2GB", reason: "34,350,097,664개를 곱하면 16GB를 살짝 넘어 이 가정에서는 빠집니다." },
            { label: "Qwen4 35B-A3B, 4비트", expression: "56.82 × 0.5", result: "약 28.4GB", reason: "저장된 총합이 56,823,261,843개라 4비트로도 못 올리고, 전문가 구조여도 가중치는 전부 메모리에 있어야 합니다." },
          ]}
          conclusion="이 가정에서는 4비트 LoRA 학습이 가능한 후보가 12B급까지이고, 서빙은 따로 계산해야 합니다. 서빙에서는 어댑터를 합쳐 bf16으로 올릴지 4비트로 올릴지에 따라 달라집니다."
          caveats={["24GB와 여유 8GB는 설명용 가정입니다. 실제 학습 메모리는 문맥 길이와 배치 크기로 크게 달라지며 이 서버에서 재지 않았습니다."]}
        />
        <MemoryFitViz />
        <div className={PROSE}>
          <p className="leading-7">
            이 계산이 걸러 내는 것은 필요조건 하나뿐입니다. 가중치가 들어간다고 학습이 되는 것은 아니므로 활성값과 옵티마이저 상태까지 넣은 견적은 <Link to="/cs/ai/training-memory-budget">학습 메모리 예산</Link>에서, 서빙할 때의 가중치와 KV 캐시는 <Link to="/cs/ai/model-vram-budgeting">모델 VRAM 예산</Link>에서 이어 봅니다. 작은 모델이 늘 쉬운 것도 아니어서, 장비는 크기의 상한을 정하고 하한은 평가셋이 정합니다.
          </p>
        </div>
      </section>

      <section id="korean" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 한국어는 토큰을 세고, 스무 문항은 눈으로 읽는다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            카드에 한국어 지원이라고 적혀 있어도 토큰부터 셉니다. 토큰 수가 비용과 문맥 한도와 학습 최대 길이를 한꺼번에 정하기 때문입니다. 같은 한국어 문장 하나와 같은 뜻의 영어 문장을 여섯 토크나이저로 세어 봅니다.
          </p>
        </div>
        <pre className={PRE}>
{`from tokenizers import Tokenizer          # tokenizers 0.23.3에서 실행
t = Tokenizer.from_file("tokenizer.json")  # 모델 저장소의 tokenizer.json
n = len(t.encode(text, add_special_tokens=False).ids)

A = "수술 후 3일째부터 미열과 절개 부위 통증이 지속되어 항생제를 변경하였다."   # 41자
B = "Since the third day after surgery, a low-grade fever and pain around the incision have persisted, so the antibiotic was changed."   # 128자`}
        </pre>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">토크나이저</th>
                <th className="py-2 pr-3">어휘 수</th>
                <th className="py-2 pr-3">한국어 A</th>
                <th className="py-2 pr-3">영어 B</th>
                <th className="py-2">심근경색 · 근저당권설정등기 · 아세트아미노펜</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">GPT-2(영어 위주, 2019)</td><td className="py-2 pr-3">50,257</td><td className="py-2 pr-3">90</td><td className="py-2 pr-3">27</td><td className="py-2">12 · 23 · 21</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Qwen3-8B</td><td className="py-2 pr-3">151,669</td><td className="py-2 pr-3">29</td><td className="py-2 pr-3">26</td><td className="py-2">4 · 8 · 7</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Gemma 4 12B 지시판</td><td className="py-2 pr-3">262,144</td><td className="py-2 pr-3">26</td><td className="py-2 pr-3">26</td><td className="py-2">4 · 8 · 7</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">BGE-M3(다국어 임베딩)</td><td className="py-2 pr-3">250,002</td><td className="py-2 pr-3">25</td><td className="py-2 pr-3">29</td><td className="py-2">4 · 8 · 6</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">EXAONE 3.5 2.4B 지시판(한국어 강화)</td><td className="py-2 pr-3">102,400</td><td className="py-2 pr-3">24</td><td className="py-2 pr-3">26</td><td className="py-2">3 · 7 · 5</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">KLUE-RoBERTa base(한국어 인코더)</td><td className="py-2 pr-3">32,000</td><td className="py-2 pr-3">23</td><td className="py-2 pr-3">51</td><td className="py-2">3 · 5 · 6</td></tr>
            </tbody>
          </table>
        </div>
        <KoreanTokenBarsViz />
        <div className={PROSE}>
          <p className="leading-7">
            표는 2026-12-25에 각 저장소의 tokenizer.json을 내려받아 tokenizers 0.23.3으로 직접 센 값이고 특수 토큰은 뺐으며, 어휘 수는 라이브러리가 돌려 준 값입니다. 같은 파일과 같은 판이면 누구나 다시 얻을 수 있지만 저장소가 파일을 바꾸면 달라질 수 있습니다.
          </p>
          <p className="leading-7">
            영어 위주 어휘는 한글을 바이트 조각으로 쪼개서 한국어 A가 90토큰, 글자 하나에 2.2토큰입니다. 같은 문장이 Qwen3-8B에서 29토큰이니 약 3.1배(90÷29) 차이이고, 영어 B는 KLUE-RoBERTa를 뺀 다섯 줄에서 26~29토큰으로 비슷해 영어만 쓰면 차이가 드러나지 않습니다.
          </p>
          <p className="leading-7">
            다국어 어휘는 대체로 한글 한 글자를 한 토큰 안팎으로 나누고, 한국어를 많이 학습한 어휘는 자주 쓰는 낱말 몇 개를 한 토큰으로 묶어 두어서 "근저당권설정등기"가 8토큰 대신 7토큰, 아세트아미노펜이 5토큰으로 줄어듭니다. 반대로 한국어 전용 어휘는 영어에서 손해를 봐서 KLUE-RoBERTa의 영어 B가 51토큰입니다.
          </p>
          <p className="leading-7">
            토큰이 잘게 쪼개진다고 모델이 그 낱말을 모르는 것은 아닙니다. 토큰 수는 비용과 길이의 문제이고 품질은 따로 재야 하니, 표는 걸러 내는 용도로만 씁니다. 내 분야 용어 200개와 실제 문서 100건으로 같은 계산을 해서 문서당 토큰 수를 보고, 인코더라면 최대 길이에 문서가 들어가는 비율도 봅니다.
          </p>
          <p className="leading-7">
            계산 다음에는 눈으로 읽습니다. 후보마다 한국어 질문 20개를 던져 지시를 따르는지, 높임말이 끝까지 유지되는지, 한자나 영어나 다른 언어가 섞여 나오는지, 한국 고유의 사실을 아는지를 적어 둡니다. 한국어 벤치마크 점수는 모델이 그 문제를 학습했을 수 있어서 참고로만 두고, 언어가 새는 실패의 분류는 <Link to="/cs/ai/qwen-korean-consistency">한국어 일관성</Link>에 있습니다.
          </p>
          <p className="leading-7">
            토크나이저를 확장하거나 새로 학습하는 일은 여기서 다루지 않습니다. 남이 만든 토크나이저를 세어 보고 손댈지 정하는 법은 <Link to="/cs/ai/tokenizer-adaptation-practice">남의 토크나이저를 쓸 때</Link>에서, 원리는 <Link to="/cs/ai/tokenizer">토크나이저</Link>에 있습니다.
          </p>
        </div>
      </section>
    </>
  );
}
