import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import SignalViz from "./viz/SignalViz";
import ThresholdCostViz from "./viz/ThresholdCostViz";

export default function ClientSignals() {
  return (
    <section id="client-signals" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">연결을 맺는 방식에서 얻는 단서</h2>
      <SignalViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          클라이언트가 암호화 연결을 시작하며 보내는 첫 메시지를 보자. 지원하는 암호 목록과 확장 기능, 상위 프로토콜 협상 정보가 들어 있다. 이 조합은 소프트웨어마다 달라서 같은
          사이트에 접속해도 브라우저와 스크립트 라이브러리의 첫 인사는 모양부터 다르다.
        </p>

        <p className="leading-7">
          그래서 첫 메시지를 해시해 지문으로 쓴다. 초기 방식은 확장 순서에 의존해 순서가 무작위로 바뀌면 약했다. 이후에는 순서에 덜 의존하면서 상위 프로토콜 협상 정보까지 반영해 더
          안정적인 지문을 만든다.
        </p>

        <p className="leading-7">
          이 신호는 연결을 맺는 동안 별도 비용 없이 들어온다. 스크립트가 돌거나 쿠키가 생기기 전이다. 요청 내용을 읽기도 전에 대략 구분할 수 있으니 처리 비용이 낮은 층에서 쓸 판단
          근거가 하나 늘어난 셈이다.
        </p>

        <p className="leading-7">
          상위 프로토콜도 마찬가지다. 구현마다 프레임 설정값과 우선순위를 표현하는 방식이 달라 또 하나의 지문을 얻는다. 두 지문을 함께 보면 "브라우저라고 주장하지만 연결 방식은
          스크립트"인 경우도 드러난다.
        </p>
      </div>

      <h3 id="score-and-action" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        신호를 점수로 모으면 어디서부터 막을까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          지문 하나만 보고 결론을 내리지는 않는다. 여러 신호를 하나의 점수로 모아 구간별로 통과·확인·차단을 정한다. 규칙이 이 점수를 조건으로 삼으니 운영자는 구간을 가르는 임계만
          조정하면 된다.
        </p>

        <p className="leading-7">
          판단 기준을 점수 하나로 모으면 신호를 추가하거나 모델을 바꿔도 규칙은 그대로 두고 점수 계산만 고치면 된다. 다만 운영자는 왜 그 점수가 나왔는지 알기 어렵다. 그래서 지문별로
          무엇을 관측했는지 함께 보여 주는 기능이 따라붙는다.
        </p>

        <p className="leading-7">
          검색 엔진 수집기처럼 자동으로 동작해도 막으면 안 되는 클라이언트가 있다. 이 층에서 허용 목록을 따로 관리하는 이유다. 스스로 밝힌 이름만 믿지 않고 역방향 조회 등으로 확인해
          목록에 올린다.
        </p>
      </div>

      <ThresholdCostViz />

      <ExplainedFormula
        question="어디서부터 요청을 막는 편이 나을까?"
        idea="정상 요청을 막아 생긴 손실과 막아야 할 요청을 통과시켜 생긴 손실을 같은 단위로 환산한 뒤 총비용이 가장 작은 임계를 고른다."
        formula={String.raw`C(\tau) = c_{\text{fp}}\,\mathrm{FP}(\tau) + c_{\text{fn}}\,\mathrm{FN}(\tau)`}
        mobileFormula={String.raw`\begin{aligned}C(\tau) &= \underbrace{c_{\text{fp}}\,\mathrm{FP}(\tau)}_{\text{정상을 막아 잃는 비용}} \\ &+ \underbrace{c_{\text{fn}}\,\mathrm{FN}(\tau)}_{\text{공격을 통과시켜 잃는 비용}}\end{aligned}`}
        annotatedFormula={String.raw`C(\tau) = \underbrace{c_{\text{fp}}\,\mathrm{FP}(\tau)}_{\text{정상을 막아 잃는 비용}} + \underbrace{c_{\text{fn}}\,\mathrm{FN}(\tau)}_{\text{공격을 통과시켜 잃는 비용}}`}
        operations={[
          {
            expression: String.raw`\mathrm{FP}(\tau)`,
            annotation: [
              "임계 τ에서 정상 클라이언트가 차단되거나 확인 절차를 거치는 비율이다.",
              "이탈률과 문의 건수로 환산할 수 있다.",
            ],
          },
          {
            expression: String.raw`\mathrm{FN}(\tau)`,
            annotation: "임계 τ에서 자동화 트래픽이 그대로 통과하는 비율을 뜻한다.",
          },
          {
            expression: String.raw`c_{\text{fp}},\ c_{\text{fn}}`,
            annotation: "조직이 오탐과 미탐 한 건에 각각 치르는 비용으로 서비스 성격에 따라 달라진다.",
          },
        ]}
        terms={[
          { symbol: String.raw`\tau`, name: "임계", description: "이 값에 따라 통과·확인·차단이 갈린다." },
          { symbol: String.raw`c_{\text{fp}}`, name: "오탐 단가", description: "정상 사용자를 막으면 드는 비용이다." },
          { symbol: String.raw`c_{\text{fn}}`, name: "미탐 단가", description: "공격을 통과시키면 드는 비용이다." },
        ]}
        assumptions={[
          "두 오류의 비용을 같은 단위로 환산할 수 있다고 가정한다. 어떻게 환산할지는 조직이 판단한다.",
          "임계를 올리거나 내리면 두 비율이 서로 반대 방향으로 움직인다고 가정한다.",
        ]}
        interpretation="모델 성능만 알아서는 최적 임계를 정할 수 없다. 두 단가의 비율이 임계를 좌우하기 때문이다. 로그인 페이지와 공개 문서 페이지에 같은 임계를 쓰면 안 되는 이유도 여기에 있다."
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          암호화 연결의 첫 메시지에 무엇이 담기는지는{" "}
          <Link to="/cs/p2p/tls-fundamentals#handshake">TLS 1.3 기초</Link>에서 살펴볼 수 있다. 그 메시지는 보안 외에도 클라이언트를 식별하고 어떤 요청을 확인할지 판단하는 데 쓰인다.
        </p>
      </div>

      <CitationBlock
        source="Cloudflare — JA4 지문과 요청 간 신호에 대한 공개 기술 문서 (2026-09-11 확인)"
        citeKey={2}
        href="https://blog.cloudflare.com/ja4-signals/"
      >
        Cloudflare는 공개 문서에서 연결을 맺는 중에 별도 비용 없이 얻은 첫 메시지를 해시해 클라이언트 소프트웨어를 구분한다고 설명한다. 이 지문은 규칙과 점수 모델의 입력이다.
        지문 하나로 정체를 확정한다는 뜻은 아니며 실제로는 여러 신호를 합친 점수로 판정한다.
      </CitationBlock>
    </section>
  );
}
