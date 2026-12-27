import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import BalancerViz from "./viz/BalancerViz";

export default function SiteBalancing() {
  return (
    <section id="site-balancing" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">지점 안에서 연결을 맡을 서버 고르기</h2>
      <BalancerViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          경로가 지점을 정하고 나면 그 안에서 어느 서버가 받을 차례일까? 지점 안 라우터는 같은 주소로 오는 트래픽을 여러 서버에 나눌 때 연결을 식별하는 네 값을 해시한다. 출발지
          주소와 포트, 도착지 주소와 포트다.
        </p>

        <p className="leading-7">
          같은 연결의 패킷은 네 값이 같아 해시도 같고 늘 같은 서버로 간다. 연결 상태를 어디에도 저장하지 않고도 연결을 유지하는 셈이다. 서버 목록이 바뀌지 않는 동안에는 비용이 거의
          들지 않는다.
        </p>

        <p className="leading-7">
          서버가 하나 빠지면 해시를 나누는 수가 달라져 살아 있는 연결까지 다른 서버로 옮겨 간다. 고장 난 서버가 맡지 않았던 멀쩡한 연결도 함께 끊긴다. 이렇게 서버 한 대의 장애가 훨씬 넓게 번질 수 있다.
        </p>
      </div>

      <ExplainedFormula
        question="서버 하나가 빠지면 연결 몇 개가 옮겨 갈까?"
        idea="해시를 나눈 나머지로 서버를 고르면 나누는 수가 바뀌는 순간 거의 모든 연결이 자리를 옮긴다. 각 서버에 고유한 순서를 매겨 가장 앞선 서버를 고르면 빠진 서버 몫만 옮겨도 된다."
        formula={String.raw`\text{mod: } \frac{n-1}{n} \quad\text{vs}\quad \text{consistent: } \frac{1}{n}`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{\frac{n-1}{n}}_{\text{나머지 연산에서 옮기는 비율}} \\ \text{vs} \\ \underbrace{\frac{1}{n}}_{\text{일관 해싱에서 옮기는 비율}}\end{gathered}`}
        annotatedFormula={String.raw`\underbrace{\frac{n-1}{n}}_{\text{나머지 연산에서 옮기는 비율}} \quad\text{vs}\quad \underbrace{\frac{1}{n}}_{\text{일관 해싱에서 옮기는 비율}}`}
        operations={[
          {
            expression: String.raw`h(c) \bmod n`,
            annotation: [
              "연결 c의 해시를 서버 수 n으로 나누고 나머지로 서버를 고른다.",
              "n이 n-1로 바뀌면 거의 모든 c에서 결과가 달라진다.",
            ],
          },
          {
            expression: String.raw`\arg\min_{s \in S} \; r(c, s)`,
            annotation: [
              "연결 c와 서버 s를 함께 해시해 서버별 순위 r을 구한 뒤 가장 앞선 서버를 고른다.",
              "서버 하나가 빠져도 그 서버가 1위였던 연결만 2위로 옮겨 간다. 나머지는 그대로다.",
            ],
          },
          {
            expression: String.raw`\frac{n-1}{n} \to \frac{1}{n}`,
            annotation: [
              "서버 3대라면 옮기는 비율이 3분의 2에서 3분의 1로 줄어든다.",
              "서버가 많을수록 차이가 벌어져 8대에서는 각각 87.5%와 12.5%다.",
            ],
          },
        ]}
        terms={[
          { symbol: "n", name: "서버 수", description: "지점 안에서 트래픽을 받을 서버를 센 값이다." },
          { symbol: "c", name: "연결 식별자", description: "출발지 주소와 포트, 도착지 주소와 포트를 묶은 네 값이다." },
          { symbol: String.raw`r(c, s)`, name: "순위 함수", description: "연결과 서버를 함께 해시하면 늘 같은 순서가 나온다." },
        ]}
        assumptions={[
          "해시가 연결을 고르게 나누고 키 공간이 충분히 크다고 가정한다. 편향이 있으면 두 방식 모두 한쪽에 부하가 쏠린다.",
          "나머지 연산의 비율은 n과 n-1이 서로소라서 나온다. 두 수가 연속하므로 항상 성립한다.",
          "서버가 하나 빠진다고 가정한 비율이다. 여러 대가 동시에 빠지면 비율도 그만큼 커진다.",
        ]}
        interpretation="일관 해싱은 옮길 연결 수를 줄일 뿐 끊김까지 막지는 못한다. 옮긴 연결은 여전히 상태가 없는 서버에 도착한다. 끊기지 않게 하려면 어떤 장치가 더 필요할까?"
      />

      <h3 id="connection-affinity" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        옮겨 간 연결을 직전 담당 서버로 되돌리는 법
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          각 해시 칸에 현재 담당 서버와 직전 담당 서버를 함께 적어 두자. 패킷을 받은 서버에 그 연결의 상태가 없으면 곧바로 버리지 않고 직전 담당으로 한 번 더 넘긴다. 이렇게
          재배정한 연결을 살린다.
        </p>

        <p className="leading-7">
          원래 패킷은 그대로 둔 채 겉봉투에 두 번째 서버 주소를 적어 감싸 보낸다. 받은 쪽은 원래 목적지로 온 패킷처럼 처리한다. 중앙에 연결 목록을 따로 두지 않아도 기존 연결이
          살아남는다.
        </p>

        <p className="leading-7">
          기존 연결을 끊지 않고도 서버별 담당량을 수시로 바꿀 수 있다. 세대가 다른 서버가 섞여 있어도 각자 처리할 수 있는 만큼 나눠 주면 된다. 공개된 구현에서는 주기적으로 서버
          부하를 재고 목표치에 가까워지도록 담당량을 늘리거나 줄인다.
        </p>

        <p className="leading-7">
          재배정 직후에는 일부 패킷을 한 번 더 전달해야 한다. 서버 두 대를 거치니 지연이 조금 늘고 내부 대역폭도 더 쓴다. 목록이 바뀐 직후에만 생기는 비용이라 옛 연결이 모두 끝나면
          사라진다.
        </p>
      </div>

      <CitationBlock
        source="Cloudflare — Unimog 엣지 부하 분산기 공개 기술 문서 (2026-09-11 확인)"
        citeKey={2}
        href="https://blog.cloudflare.com/unimog-cloudflares-edge-load-balancer/"
      >
        Cloudflare의 공개 문서에 따르면 모든 서버의 커널 앞단 프로그램이 연결 네 값의 해시로 담당 서버를 찾고 패킷을 캡슐화해 전달한다. 각 칸에 현재와 직전 담당을 함께 둬
        기존 연결을 살린다. 직전 담당으로 한 번 더 넘기는 기법은 인용한 선행 연구에서 왔다. 제어 루프가 부하를 재고 담당량을 조정한다는 설명도 같은 문서의 자기보고다.
      </CitationBlock>

      <CitationBlock
        source="Eisenbud et al. — Maglev: A Fast and Reliable Software Network Load Balancer (USENIX NSDI 2016)"
        citeKey={3}
        href="https://research.google/pubs/maglev-a-fast-and-reliable-software-network-load-balancer/"
      >
        라우터가 여러 분배기에 트래픽을 고르게 나누고 분배기는 일관 해싱과 연결 추적을 함께 쓰는 구조를 제시한 논문이다. 장애가 연결 지향 프로토콜에 미치는 영향을 줄이는 설계로, 전용
        장비 없이 일반 서버에서 동작한다고 전제한다. 보고한 처리량은 논문의 실험 환경에서 얻은 값이다.
      </CitationBlock>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          복제본 사이의 요청 분배 전략 일반론은{" "}
          <Link to="/cs/ai/llm-serving-ops">서빙 운영</Link> 에서 다룬다. 여기서는 커널 앞단에서 상태를 저장하지 않고 나눌 때 생기는 재해시 문제와 그 해법을 살폈다.
        </p>
      </div>
    </section>
  );
}
