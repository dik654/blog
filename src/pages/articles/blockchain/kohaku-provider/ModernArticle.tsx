import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import KohakuProviderLocator, { KohakuProviderMapReturn } from "./KohakuProviderLocator";
import { kohakuProviderCodeRefs } from "./codeRefsReal";
import { KohakuProviderTraceViz, KohakuSignerBoundaryViz } from "./viz/ModernKohakuProviderViz";
import KohakuFailureBoundaryViz from "./viz/KohakuFailureBoundaryViz";
import ReadComparisonViz from "./viz/ReadComparisonViz";

const KOHAKU_SHA = "b4ad096ef738a06f3f7025aa2870875527f9e6c7";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ModernKohakuProviderArticle({ onCodeRef }: Props) {
  return (
    <article className="space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold tracking-tight">블록 17의 기록은 어디서 왔을까?</h2>
        <KohakuProviderTraceViz />
        <p className="max-w-3xl break-keep text-lg leading-8">
          지갑에서 잔액을 보다가 그 옆의 활동 기록을 열었다. 두 시험 화면에 똑같이 ‘블록 17’이 보인다.
          이 번호만 보고 두 화면이 같은 곳에서 답을 받았다고 할 수 있을까?
        </p>
        <p>
          블록에 남은 사건 기록을 로그라고 한다. 예를 들어 시험용 체인에서 블록 17이 최근 조회 범위 안에 있고,
          조건에 맞는 로그가 한 건 있다고 하자(가정). 그 기록을 읽는 요청에 <code>logs-17</code>이라는 이름을 붙인다.
          그림에서 두 사례를 나란히 읽기 위한 이름이다. 실제 요청에 이런 이름표가 붙어 있지는 않다.
        </p>
        <p>
          지갑 앱이 조회를 맡기는 프로그램을 제공자라고 한다. Kohaku Provider는 조회를 맡는 곳이 달라도
          앱이 같은 함수를 호출하고 같은 형식으로 목록을 받게 해 준다. 실제로 누가 답했고 어떤 검사를 거쳤는지는 그 목록에 적히지 않는다.
          읽을 수 있는 범위나 응답 속도도 제공자마다 다르다.
        </p>
        <p>
          먼저 화면의 17이 어디서 왔는지 따라간다. 이어지는 <Link to="/cs/blockchain/kohaku-provider-validation#overview">제공자 변경 시험</Link>에서는
          같은 요청을 두 설정에서 비교한다.
        </p>
        <KohakuProviderLocator current="kohaku-provider" />
        <ContentBoundary article="kohaku-provider" />
      </section>

      <section id="provider-interface" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">조회 함수가 약속하는 것은 어디까지일까?</h2>
        <KohakuSignerBoundaryViz />
        <p>
          시작 블록과 끝 블록을 모두 17로 제한해 <code>getLogs</code>에 넘긴다.
          앱은 이 함수가 돌려주는 목록에서 로그를 읽는다. 조건에 맞는 기록이 없다면 빈 목록도 정상적인 답이다.
        </p>
        <p>
          앱이 쓸 수 있는 함수와 결과의 자료형을 정한 약속이 인터페이스다.
          Kohaku 0.1.0-alpha.13에서는 <code>EthereumProvider&lt;T&gt;</code>가 이 역할을 한다.
          주소별 잔액과 코드, 체인과 블록 번호를 읽을 수 있고 영수증도 조회할 수 있다.
          호출 결과와 가스, 계정의 거래 횟수도 물을 수 있으며 일반 요청을 받는 함수도 있다.
        </p>
        <p>
          제공자마다 다른 호출 방식을 이 약속에 맞추는 코드를 어댑터라고 한다. Ethers와 Viem, Helios와 Colibri를 연결하는 코드가 그 예다.
        </p>
        <p>
          함수 목록이 같아도 읽을 수 있는 범위는 다르다. Helios 어댑터의 주석에 따르면 기본 로그 조회는 최근 8,191개 블록 안에서만 가능하며 느릴 수 있다.
          실제 체인에서 임의의 옛 블록 17을 읽을 수 있다고 가정하면 안 되는 이유다.
        </p>
        <p>
          기록을 읽을 때는 서명 기능이 필요 없다. <code>TxSigner</code>는 주소 확인과 서명 등 별도 역할을 맡는 인터페이스다.
          두 타입을 나눴어도 사용자 승인 절차나 키 보관 방식까지 자동으로 정해지지는 않는다.
          앱은 조회에 필요한 기능만 연결하고 중복 요청을 막는다.{" "}
          <CodeViewButton
            label="조회 함수와 TxSigner의 타입 정의"
            onClick={() => onCodeRef("kohaku-provider-interface", kohakuProviderCodeRefs["kohaku-provider-interface"])}
          />
        </p>
      </section>

      <section id="getlogs-route" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">로그와 잔액에 답한 곳은 같을까?</h2>
        <ReadComparisonViz
          caption="logs-17에 답한 곳과 잔액 조회에 답한 곳을 나란히 본다(가정)."
          headings={["로그 조회", "잔액 조회"]}
          paired
          rows={[
            ["첫째 기록 · 기본 경로", "Helios", "Helios"],
            ["둘째 기록 · 로그의 출처가 다름", "실행 RPC", "Helios"],
          ]}
        />
        <p>
          지갑이 외부 프로그램에 어떤 일을 요청하고 답을 받는 방식을 원격 호출(RPC)이라고 한다.
          두 기록의 차이를 알려면 먼저 요청을 받기 전의 준비 과정과 실제로 조회한 순간을 나눠 봐야 한다.
        </p>
        <p>
          Helios 어댑터는 실행 노드에 묻기 위한 주소인 <code>executionRpc</code>가 있는지 확인한다.
          그런 다음 Helios 클라이언트를 만들고 <code>waitSynced()</code>로 첫 동기화가 끝날 때까지 기다린다.
          동기화가 끝나면 앱이 제공자를 받는다. 시간이 지나면 동기화 상태가 달라질 수 있으므로 조회 시점의 기록도 필요하다.
        </p>
        <p>
          첫째 기록에서 블록 17의 로그를 요청한 함수는 <code>getLogs</code>다. 어댑터는 조회 조건을 변환해
          <code>eth_getLogs</code>라는 이름으로 요청한다. 기본 경로에서는 가벼운 조회 프로그램인 Helios가 이 요청을 받는다.
        </p>
        <p>
          둘째 기록에서는 실행 노드의 RPC가 로그에 답했다. 달라진 것은 로그 조회뿐이다.
          같은 화면의 잔액 조회를 비롯해 다른 함수의 요청은 여전히 Helios가 받았다.
          두 줄은 서로 독립적으로 조회한 기록이다.{" "}
          <CodeViewButton
            label="Helios의 초기화와 요청 구분"
            onClick={() => onCodeRef("kohaku-helios-route", kohakuProviderCodeRefs["kohaku-helios-route"])}
          />
        </p>
        <p>
          두 기록을 비교할 때는 함수마다 어댑터 이름과 경로 설정을 먼저 본다.
          이어서 실제 응답 출처와 거친 검사를 적고 그 함수에 정한 기준과 대조한다.
          ‘Helios 제공자’라는 이름만으로는 둘째 기록의 로그를 Helios가 검사했다고 판단할 수 없다.
        </p>
      </section>

      <section id="normalization" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">0x11을 17로 바꾸면 무엇이 남을까?</h2>
        <ReadComparisonViz
          caption="블록 17에서 받은 로그 한 건을 앱의 자료형으로 바꾼다(가정)."
          headings={["응답에 적힌 값", "앱에서 읽는 값"]}
          rows={[
            ["블록 번호 · blockNumber", "0x11", "17n"],
            ["로그 순번 · logIndex", "0x0", "0"],
            ["순번을 받지 못한 경우", "null", "항목 생략"],
          ]}
        />
        <p>
          두 곳에서 받은 로그에 블록 번호가 <code>0x11</code>로 적혀 있다고 하자(가정).
          16진수에서 왼쪽 1은 16을, 오른쪽 1은 1을 뜻한다. 합은 17이다.
          <code>convertLog</code>는 이 수를 큰 정수형인 <code>bigint</code>로 바꾼다. 코드에서는 <code>17n</code>처럼 숫자 뒤에 n을 붙여 이 타입을 나타낸다.
        </p>
        <p>
          로그 순번이 있으면 일반 숫자형인 <code>number</code>로 바꾼다.
          0을 뜻하는 문자열 <code>0x0</code>은 숫자 0으로 남고, 순번이 없거나 <code>null</code>이면 순번 항목을 생략한다.
          로그의 주소와 주제 목록, 데이터도 함께 옮긴다.
        </p>
        <p>
          이렇게 서로 다른 표현을 한 형식으로 맞추는 일을 정규화라고 한다.
          이 예에서 앱이 받는 결과는 로그 한 건을 담은 배열 <code>TxLog[]</code>이다.
          영수증을 읽을 때도 실행 상태와 사용한 가스량, 로그 목록을 공통 형식으로 바꾼다.{" "}
          <CodeViewButton
            label="로그와 영수증의 숫자 변환"
            onClick={() => onCodeRef("kohaku-raw-normalize", kohakuProviderCodeRefs["kohaku-raw-normalize"])}
          />
        </p>
        <p>
          두 결과의 자료형을 맞췄다면 다음에는 같은 체인의 같은 블록을 가리키는지 살핀다.
          그다음에야 같은 검사를 거쳤는지 확인한다. 이 세 질문은 답이 다를 수 있다.
          <code>TxLog</code>에는 응답 출처가 없으므로 앱이 함수별로 설정과 실제 호출 기록을 따로 남겨야 한다.
        </p>
        <p>
          예를 들어 검사 경로를 확인한 값만 표시하는 화면이라면 설정부터 확인한다.
          실제로 그 경로를 거쳤다는 기록이 없을 때는 값의 모양이 같아도 확인된 값으로 표시하지 않는다.
        </p>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">준비가 멈춘 경우와 조회가 실패한 경우</h2>
        <KohakuFailureBoundaryViz />
        <p>
          실행 노드의 주소가 빠지면 Helios 어댑터가 초기화를 거부한다.
          클라이언트를 만들거나 처음 동기화하는 도중 오류가 나도 앱은 제공자를 받지 못한다.
          아직 블록 17의 기록을 요청할 수 없는 상태다.
        </p>
        <p>
          반대로 제공자를 받은 다음에 로그 조회만 실패할 수도 있다.
          실행 RPC에서 답을 받는 경우에는 연결 중 오류가 나거나 응답을 JSON으로 읽지 못하거나 RPC가 오류를 돌려줄 수 있다.
          이때는 호출한 앱에 오류가 전달된다. ‘조회 실패’와 ‘일치하는 로그가 0건’은 구분해야 한다.
        </p>
        <p>
          이 어댑터에는 실패한 요청을 자동으로 다른 제공자에게 넘기는 코드가 없다.
          호출별로 출처를 남기고 확인되지 않은 값을 어떻게 표시할지 정하는 일은 앱의 몫이다.
          실제 서비스의 응답 속도나 오류 빈도는 여기서 측정하지 않았다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">코드와 실행 기록에서 각각 무엇을 알 수 있을까?</h2>
        <ReadComparisonViz
          caption="같은 17을 보고도 질문에 따라 찾아볼 곳이 다르다."
          headings={["확인할 자료", "알 수 있는 사실"]}
          rows={[
            ["b4ad096e · 함수 정의", "getLogs", "목록의 자료형"],
            ["b4ad096e · 변환 함수", "convertLog", "0x11 → 17n"],
            ["logs-17 · 실제 호출", "실행 기록", "응답한 곳"],
          ]}
        />
        <div id="paper-kohaku-provider" className="scroll-mt-24">
          <CitationBlock
            source="ethereum/kohaku · @kohaku-eth/provider 0.1.0-alpha.13"
            citeKey={1}
            type="code"
            href={"https://github.com/ethereum/kohaku/tree/" + KOHAKU_SHA + "/packages/provider"}
          >
            <p>여러 제공자에서 같은 함수로 기록을 읽으려면 호출과 응답의 모양을 맞춰야 한다.
              이 패키지에는 조회와 서명을 나누는 인터페이스, 로그를 변환하는 코드와 영수증을 기다리는 코드가 있다.</p>
            <p>기준은 0.1.0-alpha.13의 커밋 <code>{KOHAKU_SHA.slice(0, 8)}</code>이다.
              소스와 안내 문서, 변경 이력을 함께 읽고 실제로 연결한 라이브러리 버전과 설정도 확인한다.
              이 자료만으로 모든 제공자의 결과와 가용성, 개인정보 보호 수준이 같거나 실서비스 준비와 감사가 끝났다고 판단할 수 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-kohaku-helios" className="scroll-mt-24">
          <CitationBlock
            source="Kohaku Helios adapter · alpha.13"
            citeKey={2}
            type="code"
            href={"https://github.com/ethereum/kohaku/blob/" + KOHAKU_SHA + "/packages/provider/src/helios/index.ts"}
          >
            <p>같은 버전의 Helios 어댑터에서 초기화 조건과 응답 경로를 확인한다.
              처음 동기화를 기다리는 코드와 로그를 요청하는 코드는 서로 다른 시점에 실행된다.</p>
            <p>실행 RPC가 돌려준 로그도 같은 변환 함수를 거친다.
              따라서 <code>17n</code>이 보인다는 사실만으로 Helios가 답을 확인했다고 말할 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">결과가 17이면 무엇을 더 물어야 할까?</h2>
        <ReadComparisonViz
          caption="logs-17의 응답을 다시 읽는다."
          headings={["관찰한 것", "다음 질문"]}
          rows={[
            ["같은 자료형", "TxLog[]", "어느 블록인가?"],
            ["같은 번호", "17n", "같은 체인인가?"],
            ["같은 블록", "같은 로그", "누가 답했나?"],
          ]}
        />
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-6">
          <li>두 제공자가 같은 함수를 지원하면 조회 가능한 블록 범위도 같을까? <strong>(답: 2절)</strong></li>
          <li>둘째 기록에서 로그와 잔액을 읽은 곳은 각각 어디일까? <strong>(답: 3절)</strong></li>
          <li>두 화면에 모두 17이 보여도 어느 검사를 거쳤는지 확인하려면 어떤 기록이 필요할까? <strong>(답: 4절)</strong></li>
        </ol>
      </section>

      <KohakuProviderMapReturn current="kohaku-provider" />
    </article>
  );
}
