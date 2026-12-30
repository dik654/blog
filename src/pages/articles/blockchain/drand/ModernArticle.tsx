import ShortExplainer from "@/components/viz/ShortExplainer";
import { DRAW_RELEASE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import DrandRoundViz from "./DrandRoundViz";
import BeaconVerifyGateViz from "./viz/BeaconVerifyGateViz";
import ThresholdCurveViz from "./viz/ThresholdCurveViz";

const DRAND_CRYPTO = "https://docs.drand.love/docs/cryptography/";
const DRAND_SOURCE =
  "https://github.com/drand/drand/tree/e8dd607147c676086312b21c22d923dd6a07209a";
const CLIENT_VERIFY =
  "https://github.com/drand/drand-client/blob/0370e7dd5c0f09685ffea290a81af2451e97700e/lib/beacon-verification.ts";

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            다섯 노드 중 셋이 참여하는 42회차 추첨
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            추첨에 쓸 난수를 한 사람이 미리 정할 수 없게 하려면?
          </h2>
        </header>
        <DrandRoundViz />
        <p className="text-lg leading-8 text-foreground/90">
          지금은 40회차다. 추첨 참가 신청을 마감하기 전에 운영자는 “42회차에 공개될 값으로 추첨한다”고 공지한다.
          서버 한 대에서 결과를 여러 번 뽑아 그중 하나를 발표한다면 참가자는 어느 값을 처음 뽑았는지 알기 어렵다.
        </p>
        <p className="text-lg leading-8 text-foreground/90">
          drand에서는 여러 노드가 함께 서명해 회차별 공개 난수인 비콘을 만든다. 예시 네트워크에는 노드가 5개 있고 필요한 수는 3개다.
          42회차에 서로 다른 노드가 낸 부분 서명이 두 개뿐이면 아직 결과가 없다. 세 번째까지 확인하면 하나의 BLS 서명을 얻는다.
          누구나 공동 공개 키로 이 서명을 검증하고 서명을 해시해 같은 공개 난수를 구할 수 있다.
        </p>
        <p>
          유효한 서명이 있어도 처음 약속한 회차를 썼는지는 따로 확인해야 한다. 두 참가자가 서로 다른 시각에 봐도 같은 추첨을 확인할 수 있도록
          네트워크와 회차, 확인 결과를 기록한다. 42회차의 서명을 모으는 과정부터 앱이 추첨 결과를 남기는 시점까지 따라가 보자.
        </p>
        <ContentBoundary article="drand" />
      </section>

      <section id="threshold-round" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · 서명을 만드는 조건
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            부분 서명 세 개가 모이면 무엇이 달라질까?
          </h2>
        </header>
        <ThresholdCurveViz />
        <p>
          분산 키 생성(DKG)을 마치면 네트워크에는 공동 공개 키 하나가 생기고 각 노드는 비밀 키의 한 조각을 갖는다. 이 과정에서 완전한 비밀 키가
          한곳에 모이지 않는다. 이 예에서 노드 하나만으로는 비콘을 만들 수 없다.
        </p>
        <p>
          각 노드는 같은 메시지에 자기 몫의 서명을 한다. 연결하지 않는 방식(unchained)은 회차로 메시지를 만들고, 앞 회차와 연결하는 방식(chained)은
          이전 서명도 넣는다. 체인과 서명 방식, 회차 중 하나라도 다른 부분 서명은 함께 쓸 수 없다.
        </p>
        <ExplainedFormula
          question="서로 다른 노드가 낸 부분 서명 t개로 어떻게 서명 하나를 얻을까?"
          idea={
            <>
              같은 메시지에 서명한 노드들의 번호로 라그랑주 계수를 구한다. 이 계수로 부분 서명을 군에서 보간한다.
            </>
          }
          formula={String.raw`\sigma=\prod_{i\in S}\sigma_i^{\lambda_i},\qquad |S|\ge t`}
          annotatedFormula={String.raw`\underbrace{\sigma}_{\text{공동 서명}}=\underbrace{\prod_{i\in S}\sigma_i^{\lambda_i}}_{\text{서명자 번호로 보간}},\qquad\underbrace{|S|\ge t}_{\text{서로 다른 서명자 수}}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{\sigma}_{\text{공동 서명}}=\underbrace{\prod_{i\in S}\sigma_i^{\lambda_i}}_{\text{서명자 번호로 보간}}\\[10pt]\underbrace{|S|\ge t}_{\text{서로 다른 서명자 수}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\prod_{i\in S}\sigma_i^{\lambda_i}`,
              annotation: [
                "체인과 방식, 회차의 메시지를 맞춘다",
                "서명자 번호로 라그랑주 계수를 구한다",
                "군 연산으로 부분 서명을 합친다",
              ],
            },
            {
              expression: String.raw`|S|\ge t`,
              annotation: [
                "노드 n=5, 문턱 t=3이면 세 노드가 필요하다",
                "1번과 3번, 5번이 서명하면 셋이다",
                "41회차와 42회차의 서명을 섞으면 거절한다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "σ_i",
              name: "부분 서명",
              description:
                "노드 i가 DKG로 받은 비밀 키 조각을 써서 해당 회차의 메시지에 한 서명이다.",
            },
            {
              symbol: "λ_i",
              name: "라그랑주 계수",
              description:
                "서명자 번호로 구한 계수다. 비밀 다항식의 0 지점에 해당하는 서명을 군에서 구할 때 쓴다.",
            },
            {
              symbol: "S",
              name: "서명자 집합",
              description:
                "이번 서명을 합칠 때 실제로 사용한 서로 다른 유효 서명자의 번호를 모은 집합이다.",
            },
            {
              symbol: "t",
              name: "문턱",
              description: "공동 서명을 얻는 데 필요한 서로 다른 서명자의 최소 수다.",
            },
          ]}
          assumptions={[
            "부분 서명은 모두 같은 체인에서 같은 방식으로 같은 회차의 메시지에 한 것이다.",
            "서명자 번호가 겹치지 않는지 확인하고 각 부분 서명을 먼저 검증한다.",
            "BLS 곡선과 곡선으로의 해시, 부분군과 도메인 설정을 체인 정보에 맞춘다.",
          ]}
          interpretation="1번과 3번, 5번이 내놓은 서명으로 문턱 t=3을 채우면 42회차의 서명 σ42를 얻는다. 1번과 3번만 응답했다면 아직 결과가 없다."
        />
        <div id="paper-drand-crypto">
          <CitationBlock
            source="drand · Cryptography specification"
            citeKey={1}
            href={DRAND_CRYPTO}
          >
            <p>
              <strong>문제</strong> 운영자 한 사람이 미래의 난수를 미리 알거나 원하는 값을 고르지 못하게 하려면 어떻게 해야 할까?
            </p>
            <p>
              <strong>기여</strong> DKG에서 문턱 BLS 서명, 앞 회차와의 연결 여부에 따른 메시지 구성, 서명의 해시까지 설명한다.
            </p>
            <p>
              <strong>전제</strong> 선택한 네트워크의 문턱과 서명 방식, 공동 공개 키와 해시 규칙을 고정한다.
            </p>
            <p>
              <strong>확인한 범위</strong> 회차에 해당하는 서명과 공개 난수를 만드는 절차를 다룬다.
            </p>
            <p>
              <strong>한계</strong> 중계 서버가 항상 응답한다거나 앱이 회차를 공정하게 선택한다는 보장은 없다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="verification" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            02 · 응답 대조
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            중계 서버가 보낸 난수를 왜 직접 계산해 볼까?
          </h2>
        </header>
        <BeaconVerifyGateViz />
        <p>
          중계 서버는 결과를 전달한다. 앱은 확인할 체인의 해시와 공동 공개 키를 미리 정해 둔다. 체인 정보에 담긴 서명 방식과 시작 시각, 회차 간격도
          기록한다. 그래야 42회차가 언제인지, 어느 메시지에 서명한 것인지 알아낼 수 있다.
        </p>
        <p>
          우선 요청한 회차와 응답에 적힌 회차가 같은지 본다. 이어 해당 방식에 맞춰 메시지를 만들고 BLS 서명을 검증한다. 그런 다음
          <code>SHA-256(signature)</code>를 직접 계산해 응답의 <code>randomness</code>와 대조한다. V2 중계 서버가 이 항목을 생략해도
          서명에서 같은 값을 얻을 수 있다.
        </p>
        <p>
          앞 회차와 연결하는지에 따라 메시지가 달라진다. 서명을 G1과 G2 중 어느 군에 두는지도 방식마다 다를 수 있다. 인용한 공식 JavaScript
          클라이언트는 어떤 방식인지 확인하고 그에 맞춰 메시지와 곡선 연산을 선택한다.
        </p>
        <div id="paper-drand-client">
          <CitationBlock
            source="drand-client beacon verification · commit 0370e7d"
            citeKey={2}
            type="code"
            href={CLIENT_VERIFY}
          >
            <p>
              <strong>문제</strong> HTTP 중계 서버에서 받은 비콘이 선택한 네트워크의 해당 회차에 속하는지 확인해야 한다.
            </p>
            <p>
              <strong>기여</strong> 예상 회차를 대조하고 난수를 다시 계산한다. 이전 서명을 포함하는지와 BLS 서명 방식에 따라 검증 절차를 나눈다.
            </p>
            <p>
              <strong>전제</strong> 커밋 0370e7d의 클라이언트와 미리 확인한 체인 해시와 공개 키를 사용한다.
            </p>
            <p>
              <strong>확인한 범위</strong> 클라이언트가 수신한 비콘의 바이트를 검증하는 절차다.
            </p>
            <p>
              <strong>한계</strong> 중계 서버의 가용성과 앱의 회차 선택 규칙은 별도로 확인해야 한다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · 추첨 규칙과 사용 기록
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            비콘을 제대로 검증해도 추첨이 불공정할 수 있을까?
          </h2>
        </header>
        <ShortExplainer spec={DRAW_RELEASE} />
        <p>
          42회차와 43회차가 모두 유효해도 운영자가 결과를 본 뒤 마음에 드는 회차를 고르면 약속한 추첨이 아니다. 참가 신청을 마감하기 전에
          어느 체인의 42회차를 쓸지 공지하고 예상 시각과 허용할 지연 시간도 함께 정한다.
        </p>
        <p>
          앱은 검증을 마친 뒤 <code>app-tag ∥ chain-hash ∥ round ∥ signature</code>를 해시해 용도별 난수를 만든다. 추첨과 게임, 위원회 선출에
          각기 다른 용도 표시를 붙여 같은 비콘을 구별해 쓴다. 사용 기록에는 선택 규칙과 체인 정보의 요약값, 회차, 서명, 검증 결과와 사용 시각을 남긴다.
        </p>
        <p>
          중계 서버에 장애가 나면 다른 중계 서버에서 같은 회차를 받아 검증할 수 있다. 아직 미래 회차의 결과가 없거나 이전 회차만 보인다면 미리 정한
          규칙에 따라 기다리거나 실패를 알린다. 앱이 즉석에서 뽑은 난수나 검증하지 않은 응답으로 바꾸지 않는다.
        </p>
        <div id="paper-drand-source">
          <CitationBlock
            source="drand v2.1.8 · commit e8dd607"
            citeKey={3}
            type="code"
            href={DRAND_SOURCE}
          >
            <p>
              <strong>문제</strong> 분산 키 생성과 회차별 비콘, 공개 API가 실제 서비스에서 어떻게 이어지는지 살펴본다.
            </p>
            <p>
              <strong>기여</strong> v2.1.8의 공식 Go 소스와 protobuf 정의, 테스트를 함께 제공한다.
            </p>
            <p>
              <strong>전제</strong> 커밋 e8dd607과 해당 네트워크의 그룹 및 체인 설정을 고정한다.
            </p>
            <p>
              <strong>확인한 범위</strong> 데몬과 공개 비콘 API가 회차를 처리하는 범위까지 확인했다.
            </p>
            <p>
              <strong>한계</strong> 현재 League of Entropy의 가동률이나 사용처의 공정성, 일정한 응답 시간을 보장하지 않는다.
            </p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
