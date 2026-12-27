import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import DecisionViz from "./viz/DecisionViz";
import FailDirectionViz from "./viz/FailDirectionViz";

export default function PerRequestDecision() {
  return (
    <section id="per-request-decision" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">누가 어떤 기기로 무엇을 요청했을까?</h2>
      <DecisionViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          앞의 두 방식으로 닿을 수 있는 범위를 좁혔다. 그 안에선 어떤 요청을 통과시킬까? 아무리 좁은 곳이라도 "내부 주소에서 왔으니 통과"라는 규칙이 남아 있으면 그 안에서는 여전히 확인 없이
          움직일 수 있다.
        </p>

        <p className="leading-7">
          그래서 사내망이라는 특권 구역을 없애고 내부 애플리케이션을 인터넷 쪽에 두는 설계가 나왔다. 어디서 온 요청이든 사용자와 기기를 확인해 매번 접근 여부를 판정한다. 2014년에
          공개된 사례가 이 전환을 처음 정리했다.
        </p>

        <p className="leading-7">
          신원 외에 어떤 기기로 요청했는지, 그 기기가 관리 대상인지, 최근 상태 점검을 통과했는지도 살핀다. 같은 사람이 요청해도 관리하지 않는 기기로 접근하면 결과가 달라진다.
        </p>

        <p className="leading-7">
          이제 사설망에 꼭 접속할 필요는 없다. 접속 여부는 권한을 줄 때 참고하는 여러 신호 중 하나일 뿐이다. 접속하지 않아도 조건에 맞으면 쓸 수 있고 접속했어도 조건을
          충족하지 못하면 거절당한다.
        </p>
      </div>

      <CitationBlock
        source="Ward · Beyer — BeyondCorp: A New Approach to Enterprise Security (;login: 39(6), 2014)"
        citeKey={3}
        href="https://research.google/pubs/beyondcorp-a-new-approach-to-enterprise-security/"
      >
        특권을 둔 사내망을 없애고 사내 애플리케이션을 인터넷 쪽으로 옮기자는 방향을 제시한 문헌이다. 네트워크 위치에 기대던 접근 판단을 사용자와 기기를 확인하는 방식으로 바꾼다. 일정한
        조직 규모와 기기 관리 체계를 갖춘 환경을 전제로 한 사례다. 모든 조직에 이 구성요소를 그대로 옮길 수 있다고 보기는 어렵다.
      </CitationBlock>

      <h3 id="credential-lifetime" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        자격 증명 수명이 짧아지면 철회는 어떻게 달라질까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          요청마다 판정해도 결과가 오래 남으면 그만큼 의미가 줄어든다. 한 번 통과하고 몇 달 동안 유효한 자격 증명을 받았다고 하자. 그 뒤 기기 상태가 나빠지거나 본인이 퇴사해도 그
          증명은 계속 통과한다. 판정을 아무리 정교하게 해도 마찬가지다.
        </p>

        <p className="leading-7">
          그래서 기본적으로 자격 증명의 수명을 짧게 둔다. 몇 시간 단위로 만료되고 계속 쓰려면 다시 판정을 받아야 한다. 철회할 때 모든 곳에 취소를 전파할 필요 없이 다음 갱신만
          거절하면 되니 운영이 단순해진다.
        </p>

        <p className="leading-7">
          그만큼 가용성은 갱신 경로에 달려 있다. 판정 지점이 멈추면 새 요청은 통과하지 못한다. 자격 증명의 수명이 짧을수록 그 영향도 더 빨리 나타난다.{" "}
          <Link to="/cs/saas/anycast-delivery-continuity">무중단 전달</Link>에서 본 고장 감지와 트래픽 이동에 걸리는 시간이 여기서도 문제가 된다.
        </p>

        <p className="leading-7">
          자격 증명의 발급·변경·폐기를 사람의 입·이동·퇴사 사건과 맞춰 관리하는 절차 자체는{" "}
          <Link to="/cs/isms-aml/isms-auth-management#account-lifecycle">계정·인증 관리</Link>에서 다룬다. 여기서는 그 수명이 접근 구조의 성질을 어떻게 바꾸는지 살폈다.
        </p>
      </div>

      <FailDirectionViz />

      <div className="mt-6">
        <ProgressiveDetail
          title="판정 지점이 새 단일 장애 지점이 되지 않을까?"
          preview="그렇다. 다만 새 구조를 무결점 상태와 비교할 수는 없다. 이전에도 사설망 게이트웨이라는 단일 지점이 있었다."
        >
          <p className="leading-7">
            요청마다 판정하는 구조에서는 판정 지점이 멈추면 새 접근이 전부 막힌다. 이 사실만 보면 위험이 커진 듯하지만 이전 구조에서도 사설망 접속 장치가 같은 역할을 맡았다. 그 장치가
            멈추면 역시 아무도 새로 들어올 수 없었다.
          </p>
          <p className="leading-7">
            차이는 그 지점이 고장 났을 때 어디까지 닫히느냐다. 사설망 게이트웨이가 멈춰도 이미 접속한 세션은 한동안 살아 있어 내부에서 계속 움직일 수 있었다. 판정 지점이 멈추면 새
            판정을 내리지 못하고 자격 증명 수명도 짧아 더 빨리 전부 닫힌다.
          </p>
          <p className="leading-7">
            그래서 판정 지점을 이중화하고 감지 시간을 관리하는 일은 가용성을 지키는 일이다. 단일 지점을 아예 없애지는 못하니 무엇을 단일 지점으로 둘지 골라야 한다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
