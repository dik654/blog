import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { FTQC_DECODER_SHORT } from "./viz/decoder.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "arXiv 1111.4022, 격자 수술", href: "https://arxiv.org/abs/1111.4022", note: "초록. 평면 부호를 나누고 합쳐 횡단 연산 없이 이웃 연결 구조를 유지하며, 매직 상태 주입까지 범용 계산이 가능하다고 적음" },
  { label: "arXiv 2409.17595, 매직 상태 재배", href: "https://arxiv.org/abs/2409.17595", note: "초록. 물리 10⁻³에서 2×10⁻⁹, 5×10⁻⁴에서 4×10⁻¹¹, 패치 하나 안, 격자 수술 CNOT과 비슷한 게이트 수, 이전보다 큐비트×주기가 한 자릿수 적음" },
  { label: "arXiv 2505.15917, RSA-2048 추정서", href: "https://arxiv.org/html/2505.15917", note: "초록과 HTML 본문 앞 10만 자. 주기 1 µs, 반응 10 µs, 한 번 12.07시간, 반응 한계가 아닌 방식(그림 설명), 거듭제곱 곱이 상수 반응 깊이. 공장 개수·출력 간격은 뒷부분을 읽지 못함" },
  { label: "arXiv 2408.13687, 표면 부호 문턱 아래 실험", href: "https://arxiv.org/abs/2408.13687", note: "초록. 거리 5 실시간 디코더 평균 지연 63 µs, 주기 1.1 µs, 100만 주기까지 문턱 아래 유지" },
  { label: "arXiv quant-ph/0403025, 잡음 보조 큐비트의 범용 계산", href: "https://arxiv.org/abs/quant-ph/0403025", note: "초록만. 15대1 증류와 35p³은 초록에 없어 확인하지 못함" },
];

/** 본문 대응: 8(decoder) → 9(reaction) → 10(sources) → review(prediction-questions). 숫자는 ../fault-tolerant-gates-magic-states-decoders.tsx 머리 주석. */
export default function Decoder() {
  return (
    <>
      <section id="decoder" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 검사 결과를 해석하는 디코더가 칩의 속도를 따라가야 합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표면 부호는 주기마다 모든 검사 큐비트를 재서 수천 비트의 신드롬을 쏟아냅니다. 이것을 어디가 틀렸는지로 바꾸는 일은 큐비트가 아니라 고전 컴퓨터가 합니다. 입력은 값이 바뀐 검사들의 시공간 좌표이고, 출력은 어느 큐비트에 보정을 걸지입니다.
          </p>
          <p className="leading-7">
            알고리즘으로는 바뀐 검사를 최단 거리로 짝짓는 최소 가중 완전 매칭, qLDPC 같은 부호에 맞춘 신념 전파, 정확하지만 무거운 신경망이 이름이 나옵니다. 이 글은 각각의 속도를 비교하지 않고 하나만 봅니다. 해석이 검사 생성보다 느리면 어떻게 되는가입니다.
          </p>
        </div>
        <ShortExplainer spec={FTQC_DECODER_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 디코더가 10% 느리면"
          question="주기마다 신드롬이 1.0 µs에 하나씩 나오는데 디코더가 하나를 1.1 µs에 처리하면 무슨 일이 생기나요?"
          scope="설명용 장난감 모형입니다. 디코더 하나가 신드롬을 차례로 처리하고 병렬 처리는 없다고 가정합니다. 숫자는 이 글이 세운 가정입니다."
          steps={[
            {
              label: "밀리는 양",
              expression: "100만 주기 × (1 − 1.0/1.1)",
              result: "약 90,909주기분",
              reason: "처리가 생성보다 10% 늦으면 주기마다 약 9%씩 쌓여 100만 주기 뒤에는 약 9만 주기분이 대기열에 남습니다.",
            },
            {
              label: "기다림이 곱해짐",
              expression: "1.1의 100제곱",
              result: "약 13,780배",
              reason: "T를 소비하는 지점마다 앞의 모든 신드롬이 풀려야 하는데 지점이 100번 이어지면 기다림이 매번 1.1배로 곱해진다고 단순화한 값입니다.",
            },
          ]}
          conclusion="처리가 생성보다 조금만 느려도 대기열이 끝없이 쌓이고, 분기 지점이 이어지면 기다림이 거듭제곱으로 늘어납니다."
          caveats={["실제 디코더는 시간 창을 나눠 병렬로 처리하므로 장난감 모형보다 훨씬 오래 버팁니다. 핵심은 처리율이 생성률 이상이어야 한다는 조건입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            한 실험이 이 조건을 직접 확인했습니다. 표면 부호 거리 5에서 주기 1.1 µs일 때 실시간 디코더의 평균 지연은 63 µs였고 100만 주기까지 문턱 아래를 유지했습니다. 지연이 주기의 57배인데도 밀리지 않은 이유는 처리율이 생성률을 따라갔기 때문입니다.
          </p>
        </div>
      </section>

      <section id="reaction" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 분기 지점마다 디코더의 답을 기다리는 시간이 반응 시간입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            처리율이 충분해도 지연은 남습니다. 매직 상태를 소비한 결과가 0이면 보정이 없고 1이면 S를 걸어야 하는데, 이 결과가 올바른지는 앞선 신드롬이 모두 해석되어야 확정되기 때문입니다. 측정에서 보정 결정까지의 왕복 시간을 반응 시간이라 부릅니다.
          </p>
          <p className="leading-7">
            추정서들은 반응 시간을 10 µs로 가정합니다. 앞 절의 실험에서 지연 63 µs는 이 가정의 6배 넘는 값이지만, 거리 5이고 하나의 실험 장치라는 점, 추정서의 거리가 25라서 신드롬이 훨씬 많다는 점이 달라 같은 줄에 놓을 수 없습니다. 이 간격이 실험이 가정에 아직 못 닿은 곳이라는 점만 읽습니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 반응 시간이 지배하는지 확인"
          question="Toffoli 65억 개를 하나씩 반응 시간을 기다리며 하면 얼마나 걸리나요?"
          scope="2025년 추정서의 Toffoli 6.5×10⁹개, 반응 시간 10 µs, 한 번 12.07시간을 씁니다. 하나씩 직렬로 기다린다는 극단 가정입니다."
          steps={[
            {
              label: "직렬 하한",
              expression: "6.5×10⁹ × 10 µs",
              result: "65,000초 ≈ 18.1시간",
              reason: "각 Toffoli마다 반응 시간을 한 번씩 기다리면 이만큼 걸립니다.",
            },
            {
              label: "논문의 시간",
              expression: "12.07시간",
              result: "직렬 하한보다 짧음",
              reason: "추정서의 실행이 이 하한보다 짧으니 Toffoli들이 겹쳐 진행된다는 뜻입니다. 평균 6.7 µs마다 하나입니다.",
            },
          ]}
          conclusion="추정서의 시간은 반응 시간을 직렬로 기다리는 한계보다 짧아야 하므로 회로가 여러 분기를 겹쳐 쓴다는 가정 위에 있습니다."
          caveats={["논문은 그림 설명에서 반응 한계 방식이 아닌 방법과 거듭제곱의 곱이 상수 반응 깊이라는 점을 적었습니다. 겹치기의 정확한 구조는 이 글이 읽은 범위에 없습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 이 영역에서 인프라 독자가 가장 익숙한 질문이 나옵니다. 칩 옆의 고전 장치가 마이크로초 예산 안에 처리율과 지연 둘을 모두 맞춰야 합니다. 어느 쪽이 못 맞으면 큐비트 수가 아무리 많아도 계산이 느려지고, 이는 추정서가 벽시계 시간을 계산할 때 숨은 가정입니다. 이 가정을 어떻게 읽는지는 <Link to="/cs/quantum/reading-quantum-resource-estimates">자원 추정서 읽는 법</Link>에서 이어집니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">아래는 2026-12-24에 직접 열어 확인한 자료입니다. 수치는 2026-12 기준 저자 보고값입니다.</p>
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
            확인하지 못한 것은 15대1 증류의 계수 35와 정확한 출처, 한 부호의 횡단 게이트 한계 정리의 원문, 추정서의 공장 개수와 출력 간격, Toffoli를 만드는 매직 상태 구성, 격자 수술 CNOT의 정확한 측정 순서와 주기 수, 이온 장치의 GPU 실시간 디코딩과 2026-10 초전도 재배 실험입니다. 수술 25 µs 근사, 공장 25 µs 출력, 디코더 1.1 µs는 이 글이 세운 설명용 값입니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            오류 10⁻⁴인 매직 상태를 15대1 증류 한 번 하면 오류는 얼마일까요? (답: 35×(10⁻⁴)³ = 3.5×10⁻¹¹, 6절)
          </p>
          <p className="leading-7">
            Toffoli를 같은 6.5×10⁹개로 두고 시간을 24시간으로 늘리면 가정한 25 µs 공장이 몇 개 필요할까요? (답: 86,400초로 초당 약 7.5×10⁴개이므로 2개, 7절)
          </p>
          <p className="leading-7">
            디코더가 생성보다 10% 빠르면 대기열은 어떻게 될까요? (답: 쌓이지 않고 평균 지연만 남습니다, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
