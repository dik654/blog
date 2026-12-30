import RequestBudgetViz from "./viz/RequestBudgetViz";
import ExplainedFormula from "@/components/ui/explained-formula";
import MemoryViz from "./viz/MemoryViz";

export default function MemoryAxis() {
  return (
    <section id="memory-axis" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        한 장에 가중치와 여덟 요청의 기록이 모두 들어갈까?
      </h2>
      <MemoryViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          이 예에서 70B 모델의 BF16 가중치는 약 130.4 GiB다. 여기까지는 192 GB급 가속기 한 장에 들어갈 만하다. 그런데 32K 문맥의 요청 여덟 개에 필요한 키와 값의 기록(KV 캐시)도 같은 HBM에 담아야 한다. 메모리 할당기와 계산 커널이 임시로 쓸 공간도 필요하다.
        </p>
        <p className="leading-7">
          아래 계산은 라마(Llama) 계열 모델을 단순화해 80개 층, KV 헤드 8개, 헤드당 차원 128로 가정했다. 같은 70B 모델이라도 층 수나 헤드 수가 다르면 그 값부터 바꿔야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="70B 모델로 32K 문맥의 요청 8개를 처리하려면 최소 몇 바이트가 필요할까?"
        idea="가중치와 요청마다 늘어나는 KV 캐시를 더한다. 실행할 때 필요한 여유분은 이 최솟값에 들어 있지 않다."
        formula={String.raw`S_{\min}=P b_w+B L\left(2n_{\mathrm{layer}}n_{\mathrm{kv}}d_{\mathrm{head}}b_{\mathrm{kv}}\right)`}
        mobileFormula={String.raw`\begin{aligned}K&=2n_{\mathrm{layer}}n_{\mathrm{kv}}\\&\quad d_{\mathrm{head}}b_{\mathrm{kv}}\\S_{\min}&=P b_w+B L K\end{aligned}`}
        annotatedFormula={String.raw`\underbrace{S_{\min}}_{\text{최소 HBM}}=\overbrace{P b_w}^{\text{weight}}+\overbrace{B L\left(2n_{\mathrm{layer}}n_{\mathrm{kv}}d_{\mathrm{head}}b_{\mathrm{kv}}\right)}^{\text{모든 요청의 KV cache}}`}
        operations={[
          {
            expression: String.raw`\begin{gathered}70\times10^9\times2\div2^{30}\\[4pt]\approx130.4\ \mathrm{GiB}\end{gathered}`,
            annotation: "BF16 가중치 700억 개의 용량을 이진 단위로 환산한다.",
          },
          {
            expression: String.raw`\begin{gathered}2\times80\times8\times128\times2\\[4pt]=327{,}680\ \mathrm{byte/token}\end{gathered}`,
            annotation: "토큰 하나의 키와 값이 80개 층에 남기는 캐시 크기다.",
          },
          {
            expression: String.raw`\begin{gathered}8\times32{,}768\times327{,}680\\[4pt]{}\div2^{30}=80\ \mathrm{GiB}\end{gathered}`,
            annotation: "32K 문맥을 유지하는 여덟 요청에 필요한 KV 캐시를 합친다.",
          },
          {
            expression: String.raw`130.4+80=210.4\ \mathrm{GiB}`,
            annotation: "메모리 할당기와 커널, 단편화에 대비한 여유분을 더하기 전의 최소 용량이다.",
          },
        ]}
        terms={[
          { symbol: "P", name: "매개변수 수", description: "이 예에서는 70×10⁹개다." },
          { symbol: String.raw`b_w`, name: "가중치 하나의 크기", description: "BF16이므로 2바이트다." },
          { symbol: "B", name: "동시 요청 수", description: "동시에 캐시를 유지해야 하는 요청이 8개다." },
          { symbol: "L", name: "요청당 문맥 길이", description: "요청마다 토큰 32,768개를 유지한다." },
          { symbol: String.raw`n_{\mathrm{layer}}`, name: "층 수", description: "예시 모델은 80개 층으로 이뤄졌다." },
          { symbol: String.raw`n_{\mathrm{kv}}`, name: "KV 헤드 수", description: "그룹 질의 어텐션(GQA)에서 키와 값을 저장하는 헤드가 8개다." },
          { symbol: String.raw`d_{\mathrm{head}}`, name: "헤드 차원", description: "헤드 하나에 값이 128개 있다." },
          { symbol: String.raw`b_{\mathrm{kv}}`, name: "KV 값 하나의 크기", description: "캐시도 BF16으로 저장한다고 가정해 2바이트다." },
        ]}
        assumptions={[
          "모델 구조와 KV 캐시의 자료형을 고정한 계산이다. 압축이나 윈도 어텐션을 쓰거나 캐시를 다른 곳으로 옮기면 크기가 달라진다.",
          "210.4 GiB에는 실행 환경의 예약 공간과 활성값, 커널의 작업 공간과 통신 버퍼, 단편화에 대비한 여유분을 넣지 않았다.",
          "제품 문서의 GB와 계산에 쓴 GiB를 구분한다. 예를 들어 십진 단위 288 GB는 약 268.2 GiB다.",
        ]}
        interpretation="이 예에서는 용량이 192 GB나 144 GB, 128 GB인 가속기 한 장으로는 모델을 실행할 수 없다. 288 GB급도 남은 약 57.8 GiB가 실행에 충분한지 직접 확인해야 한다."
      />

      <RequestBudgetViz />

      <h3 id="bandwidth-floor" className="mt-10 mb-3 scroll-mt-24 break-keep text-xl font-semibold">
        가중치를 읽는 시간으로 토큰 생성 간격의 하한을 구한다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          자기회귀 방식은 한 번에 다음 토큰 하나를 만든다. 가중치를 한 번 읽어 요청 여러 개를 한 묶음(배치)으로 처리하면 요청마다 토큰이 최대 하나씩 나온다. 배치가 8이어도 요청 하나의 토큰 간격이 8분의 1이 되지는 않는다. 대신 한 번에 토큰을 최대 8개 얻으므로 전체 처리량은 커진다.
        </p>
      </div>

      <ExplainedFormula
        question="가중치가 140 GB이고 유효 HBM 대역폭이 8 TB/s라면 한 번에 얼마나 걸릴까?"
        idea="한 배치가 토큰을 한 칸씩 만들 때 가중치를 한 번 읽는다고 가정한다. 한 번에 걸리는 시간과 전체 토큰 처리량을 따로 계산한다."
        formula={String.raw`T_{\mathrm{step}}\ge\frac{S_w}{W_{\mathrm{eff}}},\qquad Q_{\mathrm{token}}\le\frac{B W_{\mathrm{eff}}}{S_w}`}
        mobileFormula={String.raw`\begin{aligned}T_{\mathrm{step}}&\ge S_w/W_{\mathrm{eff}}\\Q_{\mathrm{token}}&\le B W_{\mathrm{eff}}/S_w\end{aligned}`}
        annotatedFormula={String.raw`\begin{gathered}
\underbrace{T_{\mathrm{step}}}_{\text{요청별 토큰 간격의 하한}}\ge\frac{\overbrace{S_w}^{\text{읽을 가중치의 바이트 수}}}{\underbrace{W_{\mathrm{eff}}}_{\text{실제 유효 대역폭}}}\\
\underbrace{Q_{\mathrm{token}}}_{\text{배치의 초당 토큰 수 상한}}\le\frac{\overbrace{B}^{\text{단계당 최대 토큰 수}}W_{\mathrm{eff}}}{S_w}
\end{gathered}`}
        operations={[
          {
            expression: String.raw`\begin{gathered}140\ \mathrm{GB}\div8\ \mathrm{TB/s}\\[4pt]=0.0175\ \mathrm{s}\end{gathered}`,
            annotation: "가중치를 한 번 읽는 데만 최소 17.5 ms가 든다.",
          },
          {
            expression: String.raw`\begin{gathered}1\div0.0175\approx57.1\\[4pt]\mathrm{token/s\ per\ sequence}\end{gathered}`,
            annotation: "요청 하나에서 기대할 수 있는 최대 생성 속도다. 배치 크기 8로 다시 나누지 않는다.",
          },
          {
            expression: String.raw`8\div0.0175\approx457\ \mathrm{token/s}`,
            annotation: "배치 전체에서 한 번에 토큰을 최대 8개 얻는다고 본 처리량의 상한이다.",
          },
        ]}
        terms={[
          { symbol: String.raw`T_{\mathrm{step}}`, name: "한 번의 생성 시간", description: "배치에 속한 요청들이 다음 토큰 한 칸씩을 계산하는 시간이다." },
          { symbol: String.raw`S_w`, name: "가중치 크기", description: "여기서는 십진 단위로 140 GB다." },
          { symbol: String.raw`W_{\mathrm{eff}}`, name: "유효 HBM 대역폭", description: "해당 커널이 실제로 1초에 읽은 바이트 수다." },
          { symbol: "B", name: "배치 크기", description: "여기서는 요청 8개를 동시에 처리한다." },
          { symbol: String.raw`Q_{\mathrm{token}}`, name: "전체 토큰 처리량", description: "배치 전체에서 1초에 만드는 출력 토큰 수다." },
        ]}
        assumptions={[
          "한 배치가 가중치를 공유하고 메모리 읽기에 대부분의 시간이 드는 생성 구간을 가정한다.",
          "140 GB와 8 TB/s는 계산을 설명하려고 정한 십진 단위 예시다. 특정 제품을 측정한 결과와는 다르다.",
          "실제로는 KV 캐시 읽기와 계산, 통신, 스케줄러와 커널의 비효율이 더해져 지연은 커지고 처리량은 줄어든다.",
        ]}
        interpretation="17.5 ms와 초당 토큰 457개는 가정을 단순화해 얻은 시간의 하한과 처리량의 상한이다. 제품을 비교할 때는 배치와 문맥, 정밀도를 맞춰 p95 TPOT와 실제 초당 토큰 수를 다시 잰다."
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          210.4 GiB에 실행 여유분까지 한 장에 담을 수 없다면 어떻게 할까? 모델을 여러 장에 나눠야 한다. 다음 절에서는 모델의 각 층에서 어떤 연결을 통해 얼마나 자주 통신할지 살펴본다.
        </p>
      </div>
    </section>
  );
}
