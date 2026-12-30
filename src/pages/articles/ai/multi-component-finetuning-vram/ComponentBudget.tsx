import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import BudgetViz from "./viz/BudgetViz";
import { BUDGET_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const ROWS = [
  { part: "denoiser (학습 대상 호스트)", params: "2.6B", bf16: "5.2 GB", note: "어댑터를 품고 있어 반드시 상주" },
  { part: "text encoder", params: "4.7B", bf16: "9.4 GB", note: "매 스텝 캡션 인코딩에 사용" },
  { part: "autoencoder", params: "84M", bf16: "0.17 GB", note: "매 스텝 이미지 인코딩에 사용" },
  { part: "어댑터", params: "10M", bf16: "0.02 GB", note: "학습 대상. gradient·optimizer state도 여기만" },
];

export default function ComponentBudget() {
  return (
    <section id="component-budget" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">부품마다 따로 세고 항목마다 따로 곱한다</h2>
      <ShortExplainer spec={BUDGET_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          예산은 부품 목록을 적고 각 부품의 파라미터 수에 dtype 바이트를 곱하는 것부터 센다. 여기까지가 가중치
          항이고, 그다음에 학습 대상에만 gradient와 optimizer state를 더하며, 마지막으로 activation을 배치와
          해상도에서 계산한다.
        </p>

        <p className="leading-7">
          자주 놓치는 지점은 text encoder이다. 이미지 생성 모델에서는 denoiser만 크다고 생각하기 쉽지만, 큰 문장
          인코더를 쓰는 구성에서는 이쪽이 denoiser보다 클 수 있다. 아래는 그런 구성을 가정한 예시 계산이다.
        </p>
      </div>

      <div className="not-prose my-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border border-border text-sm">
          <thead>
            <tr className="bg-muted/50">
              {["부품", "파라미터", "BF16 가중치", "역할"].map((h) => (
                <th key={h} className="border border-border px-3 py-2 text-left font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.part}>
                <td className="border border-border px-3 py-2 font-medium">{r.part}</td>
                <td className="border border-border px-3 py-2">{r.params}</td>
                <td className="border border-border px-3 py-2">{r.bf16}</td>
                <td className="border border-border px-3 py-2 text-muted-foreground">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-sm leading-6 text-muted-foreground">
          파라미터 수는 설명을 위해 고른 예시 구성이며 특정 제품의 값이 아니다. 실제 모델의 수치는 공개
          config와 가중치 색인에서 확인해야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="부품이 여러 개일 때 학습 메모리를 어떻게 세는가"
        idea="가중치는 모든 부품에서, gradient와 optimizer state는 학습 대상에서만, activation은 실행 조건에서 계산해 더한다."
        formula={String.raw`M = \sum_{k} b\,N_k + (2b + K)\,N_{\text{tr}} + A(B, R, T)`}
        annotatedFormula={String.raw`M = \underbrace{\sum_{k} b\,N_k}_{\text{모든 부품 가중치}} + \underbrace{(2b + K)\,N_{\text{tr}}}_{\text{학습 대상에만}} + \underbrace{A(B, R, T)}_{\text{activation}}`} mobileFormula={String.raw`\begin{gathered}M = \underbrace{\sum_{k} b\,N_k}_{\substack{\text{모든 부품}\\[2pt]\text{가중치}}}\\[8pt]+ \underbrace{(2b + K)\,N_{\text{tr}}}_{\substack{\text{학습}\\[2pt]\text{대상에만}}}\\[8pt]+ \underbrace{A(B, R, T)}_{\text{activation}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`\sum_{k} b\,N_k`,
            annotation: [
              "부품 k의 파라미터 수에 dtype 바이트를 곱해 전부 더한다",
              "동결 여부와 무관하게 모든 부품이 여기 들어간다",
            ],
          },
          {
            expression: String.raw`(2b + K)\,N_{\text{tr}}`,
            annotation: "학습 대상 파라미터에만 gradient(b)와 master weight(b), optimizer state(K)가 붙는다",
          },
          {
            expression: String.raw`A(B, R, T)`,
            annotation: "배치 B, 해상도 R, 프레임 수 T가 커지면 함께 커지는 항이다. 가로세로를 같은 비율로 늘리면 픽셀 수는 그 비율의 제곱이 된다",
          },
        ]}
        terms={[
          { symbol: String.raw`N_k`, name: "부품 k의 파라미터 수", description: "denoiser·text encoder·autoencoder 등 각각의 값이다." },
          { symbol: String.raw`N_{\text{tr}}`, name: "학습 대상 파라미터 수", description: "LoRA면 어댑터 크기이고 전체 미세조정이면 호스트 전체이다." },
          { symbol: "b", name: "dtype 바이트", description: "BF16이면 2이다. 부품마다 다른 dtype을 쓸 수도 있다." },
          { symbol: "K", name: "optimizer state 바이트", description: "옵티마이저가 파라미터당 유지하는 상태의 크기이다." },
          { symbol: "B, R, T", name: "배치·해상도·프레임", description: "activation 크기를 정하는 실행 조건이다." },
        ]}
        assumptions={[
          "부품이 모두 같은 장치에 상주한다고 가정한다. offload를 쓰면 첫 항이 줄지만 전송 시간이 추가된다.",
          "이 예에서는 기울기와 학습용 가중치 사본을 각각 b바이트로 두고, 추가 상태를 파라미터당 K바이트로 센다. 구현에 따라 사본 유무와 정밀도가 다르다.",
          "activation 항은 구조에 따라 달라지므로 여기서는 함수로만 두고 실제 값은 측정으로 구한다.",
        ]}
        interpretation="LoRA는 학습할 매개변수를 줄여 두 번째 항을 직접 줄인다. 그래도 순전파용 가중치와 역전파에 쓸 중간값이 필요하다."
      />

      <BudgetViz />

      <h3 id="worked-budget" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        예시 구성으로 합을 내 보자
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          위 표의 구성에서 가중치 항부터 센다. 2.6B와 4.7B, 84M, 10M을 더하면 약 7.4B이고 BF16이면 약 14.8 GB이다.
          이 가운데 text encoder 하나가 9.4 GB로 전체의 60%를 넘는다.
        </p>

        <p className="leading-7">
          두 번째 항은 어댑터에만 붙는다. 이 예에서는 매개변수마다 기울기 2바이트, BF16 사본(master weight) 2바이트,
          Adam 계열 상태 8바이트를 따로 둔다고 가정한다. 매개변수 1,000만 개에 12바이트씩 곱하면 0.12 GB로 전체 가중치의 1%가 채 안 된다.
        </p>

        <p className="leading-7">
          세 번째 항은 모델 구조와 실행 조건에 따라 달라진다. 한 번에 처리하는 이미지가 많거나 해상도가 높으면
          중간값도 늘어난다. 영상에서는 프레임 수도 바꿔 가며 실제 사용량을 잰다.
        </p>

        <p className="leading-7">
          24 GB 장치에서 가중치 약 14.8 GB와 학습 대상 항 0.12 GB를 빼면 약 9.1 GB가 남는다.
          이 9 GB 남짓한 공간에 활성값과 커널 작업 공간 등이 함께 들어가야 한다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          단일 모델에서 가중치·gradient·optimizer state가 파라미터당 몇 바이트인지의 표준 계산은{" "}
          <Link to="/cs/ai/training-memory-budget#tiny-ledger">학습 메모리 예산</Link>에 있다. 이 절은 그 계산을
          부품 수만큼 반복하고 학습 대상에만 두 번째 항을 붙인다는 점만 더했다.
        </p>
      </div>
    </section>
  );
}
