import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ServingContractViz from "./viz/ServingContractViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        빠른 추론 엔진을 안정적으로 운영하려면 무엇을 제어해야 할까?
      </h2>

      <ServingContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          GPU 한 장의 token/s를 높이는 일과 여러 사용자의 요청을 예측할 수 있는 지연으로 처리하는 일은 서로 다른 문제다. 뒤쪽은 prompt와 output 길이가 매번 다르고 stream이 오래 열려 있어서, 평균 처리량이 높아도 긴 요청 몇 개가 queue를 밀어내거나 새 replica가 준비되는 동안 SLO를 놓칠 수 있다.
        </p>
        <p className="leading-8">
          그래서 운영 설계는 서비스 계약부터 정하고 gateway, serving runtime, GPU fleet, 관측 제어면으로 내려간다.</p>
        <p className="leading-8">
          서비스 계약이란 “평균 100 tokens/s” 같은 숫자 하나가 아니라 workload별 TTFT·TPOT·완료율·비용, 그리고 허용할 context와 tool, data가 머물 region까지 정한 약속이다. 엔진 내부의 continuous batching과 KV cache 원리는{" "}
          <Link to="/cs/ai/vllm-serving">vLLM 서빙 구조</Link>에, scheduler 세부
          동작은 <Link to="/cs/ai/vllm-scheduler">vLLM scheduler</Link>에
          맡기고 여기서는 되풀이하지 않는다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>지연이라는 숫자 하나에 담긴 두 가지 기다림</h3>
        <p className="leading-8">
          Streaming 응답을 받는 사람은 먼저 첫 글자가 언제 보이는지를 느끼고, 그다음에는 출력이 끊기지 않는지를 느낀다. 앞의 기다림이 TTFT(Time to First Token), 뒤의 것이 TPOT(Time Per Output Token)다. 전체 완료 시간은 둘을 합쳐야 나오는데, TTFT가 나빠졌을 때 gateway 탓인지 runtime queue 탓인지도 가려야 하므로 요청 수명주기에 timestamp를 남긴다.
        </p>
      </div>

      <ExplainedFormula
        question="한 요청의 TTFT는 어느 계층에서 소비됐는가?"
        idea={
          <>
            요청이 들어온 때부터 첫 token이 client에 닿을 때까지를 계층별 구간으로 자른다. 각 항은 따로 정해진 상수가 아니라 같은 request trace에서 잰 시간 차이다.
          </>
        }
        formula={String.raw`\begin{aligned}
T_{\mathrm{TTFT}}={}&T_{\mathrm{ingress}}+T_{\mathrm{route}}\\
&+T_{\mathrm{queue}}+T_{\mathrm{prefill}}+T_{\mathrm{first\ emit}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}T_{\mathrm{TTFT}}={}&\underbrace{T_{\mathrm{ingress}}+T_{\mathrm{route}}}_{\text{gateway: 인증·backend 선택}}\\&+\underbrace{T_{\mathrm{queue}}+T_{\mathrm{prefill}}}_{\text{runtime: 대기·prompt 처리}}+\underbrace{T_{\mathrm{first\ emit}}}_{\text{첫 token 전송}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}T_{\mathrm{TTFT}}={}\\[8pt]\underbrace{T_{\mathrm{ingress}}+T_{\mathrm{route}}}_{\substack{\text{gateway:}\\[2pt]\text{인증·backend 선택}}}\\[9pt]+\underbrace{T_{\mathrm{queue}}+T_{\mathrm{prefill}}}_{\substack{\text{runtime:}\\[2pt]\text{대기·prompt 처리}}}\\[8pt]+\underbrace{T_{\mathrm{first\ emit}}}_{\text{첫 token 전송}}\end{gathered}`}
        operations={[
          { expression: String.raw`T_{\mathrm{ingress}}+T_{\mathrm{route}}`, annotation: ["인증·rate limit·parsing과", "backend 선택에 쓴 gateway 쪽 시간"] },
          { expression: String.raw`T_{\mathrm{queue}}+T_{\mathrm{prefill}}`, annotation: ["runtime에서 schedule을 기다린 시간과", "prompt를 처리해 첫 decode를 준비한 시간", "queue만 늘면 capacity 문제다"] },
          { expression: String.raw`T_{\mathrm{first\ emit}}`, annotation: ["첫 decode 결과가 streaming을 거쳐", "관측 지점에 닿기까지의 시간"] },
        ]}
        terms={[
          {
            symbol: "T_{\\mathrm{ingress}}",
            name: "입구 처리",
            description:
              "인증, rate limit, request parsing과 gateway까지의 전송 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{route}}",
            name: "routing",
            description:
              "후보 filtering, backend 선택과 연결 준비에 쓴 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{queue}}",
            name: "queue",
            description:
              "runtime에 도착한 요청이 처음 schedule될 때까지 기다린 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{prefill}}",
            name: "prefill",
            description:
              "prompt token을 처리해 첫 decode에 필요한 state를 만든 시간이다.",
          },
          {
            symbol: "T_{\\mathrm{first\\ emit}}",
            name: "첫 token 전달",
            description:
              "첫 decode 결과가 serialization과 streaming을 거쳐 관측 지점에 닿기까지의 시간이다.",
          },
        ]}
        assumptions={[
          "구간마다 시작·종료 clock이 일관되고 서로 겹치지 않게 instrumentation되어 있어야 한다.",
          "Client가 잰 TTFT와 server가 잰 TTFT는 network 구간 때문에 다를 수 있으므로 metric 이름에 관측 위치를 넣는다.",
        ]}
        interpretation="TTFT가 올랐다는 사실만으로 GPU가 느려졌다고 결론 내릴 수는 없다. queue만 늘었다면 admission·routing·capacity 문제이고, prefill이 늘었다면 prompt length mix나 runtime 변화부터 확인한다."
      />

      <ExplainedFormula
        question="첫 token 이후 전체 응답 완료 시간은 무엇이 결정하는가?"
        idea={
          <>
            첫 token 뒤로는 output token 사이의 간격이 차곡차곡 쌓인다. 평균 TPOT만 적으면 tail stall이 가려지므로 실제 trace에는 간격의 분포도 함께 남긴다.
          </>
        }
        formula={String.raw`T_{\mathrm{complete}}=T_{\mathrm{TTFT}}+\sum_{i=2}^{N_{\mathrm{out}}}\Delta t_i+T_{\mathrm{tail}}`}
        annotatedFormula={String.raw`T_{\mathrm{complete}}=\underbrace{T_{\mathrm{TTFT}}}_{\text{첫 글자까지}}+\underbrace{\sum_{i=2}^{N_{\mathrm{out}}}\Delta t_i}_{\text{token 간격 누적}}+\underbrace{T_{\mathrm{tail}}}_{\text{usage·종료 전달}}`} mobileFormula={String.raw`\begin{gathered}T_{\mathrm{complete}}=\underbrace{T_{\mathrm{TTFT}}}_{\text{첫 글자까지}}\\[9pt]+\underbrace{\sum_{i=2}^{N_{\mathrm{out}}}\Delta t_i}_{\substack{\text{token 간격}\\[2pt]\text{누적}}}\\[9pt]+\underbrace{T_{\mathrm{tail}}}_{\substack{\text{usage·종료}\\[2pt]\text{전달}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\sum_{i=2}^{N_{\mathrm{out}}}\Delta t_i`, annotation: ["둘째 token부터 마지막까지 간격을 더한다", "긴 답변일수록 이 TPOT 누적이 지배하고", "평균만 적으면 tail stall이 숨는다"] },
          { expression: String.raw`T_{\mathrm{tail}}`, annotation: ["마지막 token 뒤 finish reason,", "usage, connection close까지의 시간"] },
        ]}
        terms={[
          {
            symbol: "N_{\\mathrm{out}}",
            name: "output token 수",
            description:
              "요청이 실제로 생성한 token 수이며 max_tokens와 다를 수 있다.",
          },
          {
            symbol: "\\Delta t_i",
            name: "token 간격",
            description:
              "i−1번째와 i번째 token이 관측 지점을 지난 시각의 차이다.",
          },
          {
            symbol: "T_{\\mathrm{tail}}",
            name: "마무리 구간",
            description:
              "마지막 token 뒤 finish reason, usage, connection close가 전달되는 시간이다.",
          },
        ]}
        assumptions={[
          "Streaming completion 기준이며, non-streaming API에서는 client가 중간 token 간격을 직접 볼 수 없다.",
          "Tool 실행과 application 쪽 후처리는 별도 span으로 두거나 이 식의 범위를 밝혀 둔다.",
        ]}
        interpretation="짧은 답변은 TTFT가, 긴 답변은 누적 TPOT가 좌우하기 쉽다. workload별 output length 분포 없이 p95 latency 하나만 견주면 고칠 곳을 잘못 고를 수 있는 이유다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>위에서 아래로 좁혀 가는 운영 순서</h3>
        <ol className="leading-8">
          <li>Workload와 SLO를 고정해 어떤 요청을 지킬지 먼저 정한다.</li>
          <li>그 요청에는 gateway에서 capability·deadline·retry 경계를 건다.</li>
          <li>
            뒤에서는 GPU node와 model Pod가 실제 capacity가 되기까지의 준비 시간을 잰다.
          </li>
          <li>
            준비된 것만 받도록 probe·canary·drain으로 traffic admission과 rollout을 다스린다.
          </li>
          <li>
            마지막으로 SLI와 error budget을 scale·route·rollback의 closed-loop로 잇는다.
          </li>
        </ol>
      </div>
    </section>
  );
}
