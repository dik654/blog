import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import EncodingViz from "./viz/EncodingViz";
import TruncationPolicyViz from "./viz/TruncationPolicyViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SMT_ENCODING } from "./viz/section-flows.shorts";

export default function Encoding() {
  return (
    <section id="encoding" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Event token: 의미·순번·경과 시간을 따로 실어 합치기
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={SMT_ENCODING} />
      </div>

      <div className="not-prose my-8">
        <EncodingViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Event type은 discrete embedding으로, amount·duration 같은 numerical
          attributes는 projection으로 같은 hidden width에 맞춘다. 여기에 sequence
          position과 직전 event부터 흐른 time delta를 더하거나 concat한다. Position
          3이라는 순번과 14일이 흘렀다는 간격은 irregular log에서 서로를 대신하지
          못한다.
        </p>
      </div>

      <ExplainedFormula
        question="한 event의 종류·속성·순서·시간 간격을 하나의 d차원 token으로 어떻게 만들까?"
        idea={
          <>
            각 신호를 d차원으로 바꾼 뒤 같은 좌표계에서 더하는 설계 하나다.
            Concatenation을 쓴다면 뒤에 projection이 필요하다. 어느 쪽이든 신호별
            source와 단위는 분명해야 한다.
          </>
        }
        formula={String.raw`\begin{aligned}z_j={}&E_{\mathrm{type}}[a_j]+W_{\mathrm{num}}u_j\\&+p_j+g_{\psi}(\Delta t_j),\\z_j\in{}&\mathbb R^d.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}z_j={}&\underbrace{E_{\mathrm{type}}[a_j]}_{\text{event 종류}}+\underbrace{W_{\mathrm{num}}u_j}_{\text{amount 등 수치}}\\&+\underbrace{p_j}_{\text{몇 번째인가}}+\underbrace{g_{\psi}(\Delta t_j)}_{\text{얼마나 흘렀나}},\\z_j\in{}&\underbrace{\mathbb R^d}_{\text{같은 hidden width}}.\end{aligned}`} mobileFormula={String.raw`\begin{gathered}z_j={}\underbrace{E_{\mathrm{type}}[a_j]}_{\text{event 종류}}+\underbrace{W_{\mathrm{num}}u_j}_{\substack{\text{amount 등}\\[2pt]\text{수치}}}\\[9pt]{}+\underbrace{p_j}_{\text{몇 번째인가}}+\underbrace{g_{\psi}(\Delta t_j)}_{\text{얼마나 흘렀나}},\\[9pt]z_j\in{}\underbrace{\mathbb R^d}_{\text{같은 hidden width}}.\end{gathered}`}
        operations={[
          {
            expression: String.raw`E_{\mathrm{type}}[a_j]+W_{\mathrm{num}}u_j`,
            annotation: [
              "view·cart·purchase는 embedding 조회,",
              "amount 같은 수치는 projection으로",
              "같은 d차원에 맞춘다",
            ],
          },
          {
            expression: String.raw`p_j+g_{\psi}(\Delta t_j)`,
            annotation: [
              "position 3이라는 순번과 14일 경과는",
              "irregular log에서 서로를 대신 못 해",
              "두 신호를 따로 더한다",
            ],
          },
        ]}
        terms={[
          {
            symbol: "a_j",
            name: "event type",
            description:
              "View·cart·purchase처럼 j번째 event의 categorical action ID다.",
          },
          {
            symbol: "u_j",
            name: "numerical attributes",
            description:
              "Amount·device score처럼 event에 붙은 수치 vector이며 단위와 missing rule이 필요하다.",
          },
          {
            symbol: "p_j",
            name: "order signal",
            description:
              "Sequence 안에서 j번째라는 상대·절대 순번을 나타낸다.",
          },
          {
            symbol: "g_ψ(Δt_j)",
            name: "elapsed-time encoding",
            description:
              "직전 event 또는 cutoff와의 실제 시간 간격을 learned/fixed vector로 바꾼다.",
          },
        ]}
        assumptions={[
          "모든 term이 같은 width d이거나 concat 뒤 projection된다.",
          "Δt의 단위·clipping·log transform이 artifact에 기록된다.",
          "Unknown event type과 simultaneous-event ordering rule이 있다.",
        ]}
        interpretation="Token 하나에 신호를 합쳐도 model이 의미·순번·간격을 같은 것으로 다루는 것은 아니다. 서로 다른 parameter path가 각 역할을 가른다."
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Padding과 truncation은 tensor shape 이상의 정책</h3>
        <p>
          Batch의 짧은 sequence 뒤에는 PAD를 붙이고 valid-length mask로 attention과
          pooling에서 뺀다. Max length를 줄이면 memory는 아끼지만 잘린 event는
          되살릴 수 없다.
        </p>
      </div>

      <div className="not-prose my-8">
        <TruncationPolicyViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          그래서 최근 L개 유지, 균등 sampling, 중요 event 보존, 오래된 구간의
          hierarchical summary가 각각 어떤 target evidence를 버리는지를 length
          slice와 positive-pattern coverage로 비교한다.
        </p>
        <p>
          Cap은 sequence length percentile만 보고 정하지 않는다. Padding waste, peak
          memory, latency와 함께 잘리는 label precursor의 비율도 기록한다. Golden
          fixture도 필요한데, 같은 raw log에서 training tokenizer와 serving
          tokenizer가 완전히 같은 token IDs·delta·mask를 만들어야 한다.
        </p>
        <p>
          예를 들어 event 1,000개짜리 history를 최근 128개로 제한하면 872개를
          버린다. 이 숫자는 memory를 얼마나 아꼈는지만 말하지 않는다. Purchase
          직전의 precursor가 오래된 구간에 있었다면 recent-only 정책은 그
          evidence까지 함께 없앤다. Important-event 보존 정책과 같은 cutoff·split에
          놓고 비교해야 한다.
        </p>
        <div className="not-prose my-8 border-l border-primary/50 pl-4">
          <p className="text-xs font-bold text-primary">
            논문 따라 읽기 · Time2Vec
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Time2Vec은 scalar time을 linear coordinate와 학습 가능한 periodic
              coordinates로 바꾸며, event 사이의 Δt에도 적용할 수 있다. 다만
              position과 available-time 경계까지 대신 정해 주지는 않는다.
          </p>
          <Link
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
            to="/cs/ai/time-features#paper-time2vec"
          >
            시간 표현 글의 수식·전제·근거 범위 보기
          </Link>
        </div>
      </div>
    </section>
  );
}
