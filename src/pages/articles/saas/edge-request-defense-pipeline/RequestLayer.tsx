import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import RequestViz from "./viz/RequestViz";
import DistributedCountViz from "./viz/DistributedCountViz";

export default function RequestLayer() {
  return (
    <section id="request-layer" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">요청을 읽을 때 더 드는 비용</h2>
      <RequestViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          연결을 맺고 요청이 도착해야 경로와 헤더, 본문을 볼 수 있다. 훨씬 정밀하게 판단할 수 있는 대신 이미 연결 설정과 암호화 처리 비용을 치른 뒤다. 그래서 요청 층에서는 비용이
          낮은 앞 층에서 걸러 내지 못한 요청을 다룬다.
        </p>

        <p className="leading-7">
          알려진 공격 패턴을 규칙으로 막거나 같은 출처가 시간당 보낼 수 있는 요청 수를 제한한다. 둘 다 요청을 보고 바로 판단한다. 사람인지 확인하는 절차까지 끼워 넣을 때는
          클라이언트에 일을 맡기고 어떤 응답이 돌아오는지 살핀다.
        </p>
      </div>

      <DistributedCountViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          요청 수를 제한하는 레이트 리밋은 누가 얼마나 보냈는지 기억해야 한다. 그래서 카운터를 어디에 두고 얼마나 정확히 셀지 정해야 한다. 여러 지점에서 따로 세면 합계가 한도를 넘을
          수 있고, 한곳에 모아 세면 지연이 늘어난다.
        </p>
      </div>

      <TermBreakdown
        title="요청 층이 쓰는 세 가지 수단"
        description="무엇을 근거로 판단하고 얼마를 쓰며 어떻게 틀리는지 비교해 보자."
        items={[
          {
            term: "패턴 규칙",
            description: "요청 경로와 헤더, 본문에서 알려진 공격 패턴을 찾아 차단한다.",
            example: "주입 공격처럼 특징적인 형태가 드러나는 시도는 즉시 걸러 낼 수 있다.",
            boundary: "이미 알려진 모양만 잡아낸다. 정상 요청이 우연히 패턴과 맞아 오탐이 생기기도 한다.",
          },
          {
            term: "레이트 리밋",
            description: "출처를 구분해 각 출처가 한 시간에 보낼 수 있는 요청 수를 제한한다.",
            example: "로그인 시도처럼 반복 자체가 공격인 경로에서 효과가 크다.",
            boundary: "상태를 유지해야 한다. 여러 지점에 분산하면 집계 정확도를 높일수록 지연이 늘어난다.",
          },
          {
            term: "확인 절차",
            description: "클라이언트에 계산이나 상호작용을 요구한 뒤 응답을 보고 판단한다.",
            example: "자동화 도구가 통과하기 어려운 절차를 둬서 더 많은 비용을 치르게 한다.",
            boundary: "사람에게도 번거로운 절차라 접근성과 이탈률에 직접 영향을 준다.",
          },
        ]}
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          세 수단은 함께 쓸 수 있다. 공격이 확실한 요청은 바로 막고 애매하면 확인 절차를 거치게 한다. 정상으로 보이면 그대로 통과시킨다. 어느 쪽에 속하는지는 점수로 가르는데, 그
          점수는 어디서 얻을까?
        </p>

        <p className="leading-7">
          요청 수를 세는 알고리즘 자체와 분산 환경에서 쓰는 집계 전략은{" "}
          <Link to="/cs/ai/rate-limiting-and-reliability-patterns">레이트 리밋과 신뢰성 패턴</Link>에서 살펴볼 수 있다. 여기서는 엣지의 요청 층에서 레이트 리밋을 패턴 규칙과 확인 절차에 어떻게 결합하는지 보았다.
        </p>
      </div>
    </section>
  );
}
