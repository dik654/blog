import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import ScopeViz from "./viz/ScopeViz";
import LateralTrustViz from "./viz/LateralTrustViz";

export default function ReachScope() {
  return (
    <section id="reach-scope" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">대역 전체와 서비스 하나의 차이</h2>
      <ScopeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          사설망에 접속하면 보통 내부 주소 대역으로 가는 경로가 생긴다. 데이터베이스 하나만 필요해도 그 대역 전체에 닿는 셈이다. 접속한 기기가 감염되면 공격자도 같은 경로에 닿는다.
        </p>

        <p className="leading-7">
          필요한 자원을 하나씩 허용할 수도 있다. 접속한 뒤 특정 서비스로 가는 입구 하나만 생긴다면 그곳으로 닿을 수 있는 곳도 그 서비스 하나뿐이다. 옆으로 퍼질 길이 없다.
        </p>

        <p className="leading-7">
          평소에는 두 방식 모두 잘 동작하고 사용자 경험도 비슷해 보인다. 그런데 사고가 나면 어떨까? 계정 하나를 빼앗겼을 때 그 계정으로 다음에 접근을 시도할 수 있는 대상의 수가
          다르다.
        </p>
      </div>

      <ExplainedFormula
        question="접근 범위가 넓으면 피해가 얼마나 커질까?"
        idea="계정 하나를 빼앗겼을 때 노출되는 대상의 수는 접근 범위에 비례한다. 네트워크 대역을 허용하면 그 안의 서비스 수를 따지고 자원별로 허용하면 명시적으로 준 것만 센다."
        formula={String.raw`R_{\text{net}} = |H| \cdot p \qquad R_{\text{res}} = |G_u|`}
        mobileFormula={String.raw`\begin{gathered}\underbrace{R_{\text{net}} = |H| \cdot p}_{\text{네트워크를 준 경우}} \\ \underbrace{R_{\text{res}} = |G_u|}_{\text{자원만 준 경우}}\end{gathered}`}
        annotatedFormula={String.raw`\underbrace{R_{\text{net}} = |H| \cdot p}_{\text{네트워크를 준 경우}} \qquad \underbrace{R_{\text{res}} = |G_u|}_{\text{자원만 준 경우}}`}
        operations={[
          {
            expression: String.raw`|H|`,
            annotation: [
              "접속하면 닿을 수 있는 대역 안에서 실제로 응답하는 호스트 수다.",
              "대역을 나눠 두지 않았다면 사내 서버가 모두 들어간다.",
            ],
          },
          {
            expression: "p",
            annotation: "그중 내부 접속을 추가 인증 없이 통과시키는 비율이다. 내부를 더 신뢰하는 설계일수록 1에 가깝다.",
          },
          {
            expression: String.raw`|G_u|`,
            annotation: "사용자 u에게 명시적으로 준 자원의 수다. 목록에 없는 자원에는 닿지 않는다.",
          },
        ]}
        terms={[
          { symbol: "H", name: "도달 가능 호스트 집합", description: "경로가 생긴 대역 안에서 실제로 응답하는 대상이다." },
          { symbol: "p", name: "내부 통과 비율", description: "내부에서 왔다는 이유로 추가 확인 없이 통과하는 비율이다." },
          { symbol: String.raw`G_u`, name: "부여 집합", description: "그 사용자에게 명시적으로 허용한 자원의 목록이다." },
        ]}
        assumptions={[
          "공격자가 이미 그 계정의 접속 수단을 가졌다고 가정한다. 이 식으로 비교하는 범위는 예방 효과가 아니라 사고 뒤의 피해다.",
          "두 방식 모두 인증 자체는 통과했다고 본다. 인증 강도의 차이는 계산에 넣지 않는다.",
        ]}
        interpretation="자원 단위로 권한을 줘도 인증 자체가 더 강해지지는 않는다. 사고 이후에 닿을 수 있는 대상의 수가 줄어든다. 접근 범위를 정하는 일이 피해 범위를 설계하는 일인 이유다."
      />

      <TermBreakdown
        title="접근을 주는 세 가지 단위"
        description="같은 요구를 충족해도 허용하는 범위가 다르면 사고 뒤 피해 범위도 달라진다."
        items={[
          {
            term: "네트워크 단위",
            description: "내부 대역으로 가는 경로를 통째로 허용한다.",
            example: "주소를 모르는 내부 도구도 찾아서 쓸 수 있어 편하다.",
            boundary: "감염된 기기가 접속하면 그 대역 전체가 탐색 대상에 들어간다.",
          },
          {
            term: "서비스 단위",
            description: "특정 서비스 하나로 이어지는 입구만 만든다.",
            example: "데이터베이스 하나만 필요한 배치 작업에 알맞다.",
            boundary: "서비스가 더 필요할 때마다 입구를 만들어 관리해야 한다.",
          },
          {
            term: "요청 단위",
            description: "경로를 부여하지 않고 요청마다 신원과 상태를 확인해 판정한다.",
            example: "같은 사용자라도 기기 상태가 나쁘면 그 요청만 거절할 수 있다.",
            boundary: "판정에 쓸 신호를 모아 유지해야 한다. 판정 지점도 새 단일 지점이 된다.",
          },
        ]}
      />

      <h3 id="lateral-reach" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        내부 요청의 인증을 생략하면 생기는 일
      </h3>

      <LateralTrustViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          경로가 생기는 것만큼 그 경로를 지난 요청을 어떻게 대우하느냐가 문제다. 많은 내부 서비스에는 "내부에서 온 요청이면 인증을 생략"하는 설정이 있다. 외부에서 직접 닿지 못한다고
          전제하고 편의를 위해 둔 설정이다.
        </p>

        <p className="leading-7">
          전제가 깨지면 편의가 바로 취약점이 된다. 사설망 계정 하나를 빼앗긴 뒤에도 그 계정에서 보낸 요청은 내부 요청으로 보인다. 인증을 생략하는 서비스가 모두 열리면 계정 하나의
          사고가 대역 전체로 번진다.
        </p>

        <p className="leading-7">
          대응은 두 갈래다. 먼저 닿을 수 있는 대상을 줄인다. 이어서 내부에서 왔다는 사실만으로 권한을 주지 않는다. 다음 두 절에서 범위를 좁히는 방식을 비교한 뒤 요청마다 어떤
          기준으로 판단할지 살펴보자.
        </p>

        <p className="leading-7">
          피해 범위를 미리 제한하는 설계 일반론은{" "}
          <Link to="/cs/ai/agent-control-boundaries#blast-radius">피해 반경과 최소 권한</Link>에서 다룬다. 여기서는 이 원칙을 네트워크 접근에 어떻게 적용하는지 살폈다.
        </p>
      </div>
    </section>
  );
}
