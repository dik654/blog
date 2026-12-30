import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECEIPT, CODE, CHECK, NEXT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import CommonwareP2PLocator, { CommonwareP2PMapReturn } from "./CommonwareP2PLocator";
import { codeRefs } from "./codeRefs";
import { commonwareP2PTree } from "./fileTrees";
import {
  CommonwareChannelCapacityViz,
  CommonwareHandshakeViz,
  CommonwareP2PBoundaryViz,
  CommonwareP2PFlowViz,
} from "./viz/ModernCommonwareP2PViz";
import {
  CommonwareFailureStopViz,
  CommonwareLocalSubmissionViz,
  CommonwareTimestampWindowViz,
} from "./viz/CommonwareStopPointViz";

export default function ModernCommonwareCryptoP2PArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">Alice 쪽에서 접수한 m7은 Bob에게 도착했을까?</h2>
        <CommonwareP2PFlowViz />
        <p className="text-lg leading-8">
          Alice가 Bob에게 메시지 한 건을 보냈다. Alice의 화면에는 전송 요청을 받았다고
          나오는데 Bob의 프로그램에는 아직 메시지가 보이지 않는다. 두 기록이 어떻게
          동시에 맞을 수 있을까?
        </p>
        <p>
          두 프로그램이 쓰는 통로를 7번 채널이라 하고 보낼 데이터를 <code>m7</code>이라고 하자.
          같은 데이터가 지금 어느 프로그램의 어느 대기열에 있는지 따라가기 위해 붙인 이름이다.
          실제 메시지의 식별자나 프로토콜 필드로 쓰이지는 않는다.
        </p>
        <p>
          <strong>Alice의 전송 결과로는 Bob의 수신 여부를 알 수 없다.</strong>{" "}
          Alice 쪽에서 전송 한도를 확인하고 대기열에 요청을 넣었다. 이제 Bob과 연결된
          중계 경로를 찾아 암호화된 연결로 보낸다. Bob 쪽에서는 메시지를 읽고 채널과
          수신 한도를 확인한 뒤 빈자리가 있는 수신함에 넣는다.
        </p>
        <p>
          Bob 쪽의 수신 함수 <code>Receiver</code>가 Alice의 공개 키와 m7을
          함께 돌려줄 때 비로소 Bob의 프로그램이 데이터를 받았다고 할 수 있다.
          이 결과가 Alice에게 자동으로 전달되지는 않는다.
        </p>
        <CommonwareP2PLocator />
        <p>
          여기서는 Commonware <code>v2026.9.0</code>에서 상대를 확인한 뒤 암호화된
          연결로 데이터를 주고받는 과정만 본다. 합의로 메시지 순서를 정하는 일,
          디스크에 저장하는 일과 업무 권한을 승인하는 일은 별도로 처리한다.
        </p>
        <p>
          두 쪽이 공유할 값과 서로 주고받은 내용을 확인하는 원리는{" "}
          <Link to="/cs/crypto/diffie-hellman#authenticated-transcript" className="font-bold text-primary hover:underline">디피–헬먼 키 교환과 인증</Link>에서 다룬다.
        </p>
        <ContentBoundary article="commonware-crypto-p2p" />
      </section>

      <section id="handshake" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">서로 누구와 연결했는지 확인한다</h2>
        <CommonwareHandshakeViz />
        <p>
          연결을 받는 Bob은 먼저 Alice의 고정 공개 키를 읽고 허용된 상대인지
          확인하는 함수인 <code>bouncer</code>에 넘긴다. 허용된 상대라면
          연결을 시작하는 메시지 Syn을 읽는다. Bob은 SynAck로 답하고 Alice는 Ack를 보낸다.
        </p>
        <p>
          두 쪽이 연결을 여는 동안 주고받은 내용을 순서대로 묶은 기록을
          트랜스크립트(transcript)라고 한다. Syn과 SynAck를 처리할 때는 네임스페이스와
          연결을 거는 쪽과 받는 쪽의 역할을 순서대로 기록한다.
        </p>
        <p>
          이어서 양쪽의 신원, 시각, 임시 공개 키와 공유 비밀값을 순서대로 반영한다.
          장기 키로 만든 서명과 양방향 확인값이 모두 맞아야 통신에 쓸 암호화 객체를 돌려준다.
        </p>
        <CommonwareTimestampWindowViz />
        <p>
          상대가 보낸 시각도 확인한다. 현재 시각에서 <code>max_handshake_age</code>를
          뺀 하한은 포함하고 <code>synchrony_bound</code>를 더한 상한은 제외한다.
          서명이 맞아도 이 범위를 벗어나면 연결 요청을 거절한다.
          연결 절차 전체에 적용하는 제한 시간도 따로 있다.
        </p>
        <ExplainedFormula
          question="상대가 연결을 요청한 시각이 허용 범위에 들까?"
          idea={<>현재 시각에서 요청의 최대 유효 시간을 빼서 하한을 구한다. 허용하는 시계 차이를 더해 상한을 구한다. 이처럼 한쪽 끝만 포함하는 범위를 반열린 구간이라고 한다.</>}
          formula={String.raw`t_{now}-a_{max}\le t_{peer}<t_{now}+s`}
          mobileFormula={String.raw`\begin{aligned}t_{now}-a_{max}&\le t_{peer}\\&<t_{now}+s\end{aligned}`}
          annotatedFormula={String.raw`\underbrace{t_{now}-a_{max}}_{\text{오래된 요청 하한}}\le\underbrace{t_{peer}}_{\text{서명된 상대 시각}}<\underbrace{t_{now}+s}_{\text{미래 시각 상한}}`}
          operations={[
            { expression: String.raw`t_{min}=t_{now}-a_{max}`, annotation: ["현재 시각에서 요청의 최대 유효 시간을 뺀다.", "그 결과가 허용 구간의 하한이다."] },
            { expression: String.raw`t_{max}=t_{now}+s`, annotation: ["현재 시각에 허용하는 시계 차이를 더한다.", "상한과 같은 시각은 허용하지 않는다."] },
            { expression: String.raw`t_{peer}\in[t_{min},t_{max})`, annotation: ["두 조건을 모두 확인한다.", "통과하면 서명과 확인값을 계속 검증한다."] },
          ]}
          terms={[
            { symbol: "t_now", name: "현재 시각", description: "실행 환경의 시계에서 읽은 현재 시각이다. 단위는 밀리초다." },
            { symbol: "a_max", name: "요청의 최대 유효 시간", description: "이보다 오래된 연결 요청은 거절한다." },
            { symbol: "s", name: "synchrony bound", description: "상대의 시계가 앞선 경우에 적용하는 한도다." },
            { symbol: "t_peer", name: "상대 시각", description: "Syn이나 SynAck를 처리할 때 기록하고 서명으로 확인하는 값이다." },
          ]}
          assumptions={[
            "모든 시각은 같은 시계 기준을 쓰고 밀리초로 나타낸다.",
            "시각 검사와 별도로 신원을 증명하는 서명과 키 확인값을 검증한다.",
            "시간 범위를 넓히면 연결 성공 가능성뿐 아니라 허용하는 replay window도 커집니다.",
          ]}
          interpretation="현재 시각은 100,000ms, 최대 유효 시간은 5,000ms, 허용한 시계 차이는 2,000ms다. 그러면 [95,000, 102,000)ms만 통과한다. 95,000ms는 포함하고 102,000ms는 거절한다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Syn·SynAck·Ack 코드" onClick={() => sidebar.open("handshake-flow", codeRefs["handshake-flow"])} />
          <CodeViewButton label="암호화 연결을 받는 코드" onClick={() => sidebar.open("encrypted-listener", codeRefs["encrypted-listener"])} />
        </div>
      </section>

      <section id="local-submission" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Alice가 받은 전송 결과는 어디까지 알려 줄까?</h2>
        <CommonwareLocalSubmissionViz />
        <p>
          Alice 쪽에서 먼저 메시지 크기를 검사한다. 다음으로 수신자마다 남은
          전송 한도를 확인한다. 모두 한도에 걸렸다면 <code>check</code>는
          가장 일찍 다시 시도할 수 있는 시각을 돌려준다.
        </p>
        <p>
          Bob에게 보낼 수 있고 라우터가 이미 동작 중이라면 7번 채널과 m7을 한 번에
          인코딩해 여러 채널이 함께 쓰는 라우터 대기열에 넣는다. 기본{" "}
          <code>Sender::send</code> 경로에서는 실제로 전송을 시도한 수신자 목록과
          Alice 노드의 접수 결과까지만 알 수 있다.
        </p>
        <p>
          라우터가 시작되기 전이라면 연결된 상대가 없다. 이때 라우터가{" "}
          <code>Feedback::Ok</code>를 돌려줘도 전송 단위인 프레임을 만들거나
          대기열에 넣지는 않는다.
        </p>
        <p>
          라우터는 현재 연결된 상대의 중계 경로만 찾는다. 우선순위가 높은 대기열과
          낮은 대기열 중 한 곳에 넣은 결과는 라우터 내부에서 처리한다.
          처음 요청한 Alice의 프로그램에는 Bob의 수신 확인이 돌아오지 않는다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="라우터와 중계 경로 코드" onClick={() => sidebar.open("delivery-path", codeRefs["delivery-path"])} />
        </div>
      </section>

      <section id="channel-quota" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Bob의 7번 채널에 네 건이 차면 다섯 번째는 어떻게 될까?</h2>
        <CommonwareChannelCapacityViz />
        <p>
          채널을 등록하는 <code>register(channel, quota)</code>는 전송과 수신에 쓸
          객체를 하나씩 만든다. 같은 채널의 전송 객체를 복제해도 한도는 함께 쓰며
          보낼 수 있는 양은 받는 상대별로 따로 센다.
        </p>
        <p>
          Bob이 7번 채널을 등록하면 허용된 모든 상대가 보내는 메시지가 같은 수신함에 모인다.
          수신함의 크기는 <code>max_peers × burst_size</code>다.
          Bob의 프로그램이 메시지를 늦게 꺼내면 수신함 전체가 찰 수 있다.
        </p>
        <p>
          Bob 쪽에서 연결을 담당하는 코드는 암호화가 풀린 프레임을 읽고
          등록된 채널인지 확인한다. Alice에게 적용되는 수신 한도를 다 썼다면
          다음에 받을 수 있는 시각까지 기다린다.
        </p>
        <p>
          그 뒤에는 수신함에 넣기를 시도하되 빈자리가 생길 때까지 기다리지는 않는다.
          수신함이 다 차면 기존 메시지를 남기고 새로 도착한 한 건만 버린다.
          그러면 연결을 확인하는 핑(ping)과 다른 채널의 처리를 이어 갈 수 있다.
        </p>
        <ExplainedFormula
          question="7번 채널의 수신함에는 몇 건까지 들어갈까?"
          idea={<>동시에 연결할 수 있는 상대 수에 한 상대가 한꺼번에 보낼 수 있는 메시지 수를 곱한다.</>}
          formula={String.raw`C_{in}=P_{max}\times B`}
          mobileFormula={String.raw`C_{in}=P_{max}\times B`}
          annotatedFormula={String.raw`\underbrace{C_{in}}_{\text{채널 수신함 용량}}=\underbrace{P_{max}}_{\text{허용한 상대 수}}\times\underbrace{B}_{\text{상대별 순간 허용량}}`}
          operations={[
            { expression: String.raw`P_{max}=2,\ B=2`, annotation: ["공식 테스트에서 쓰는 두 값이다."] },
            { expression: String.raw`C_{in}=2\times2=4`, annotation: ["네 건까지 받으면 수신함이 찬다.", "이때 다섯 번째를 넣으면 Rejected가 나온다."] },
          ]}
          terms={[
            { symbol: "C_in", name: "inbound capacity", description: "이 노드가 등록한 채널 하나의 수신함 용량이다." },
            { symbol: "P_max", name: "maximum peers", description: "네트워크가 동시에 허용하는 상대 수의 상한이다." },
            { symbol: "B", name: "burst size", description: "한 상대가 이 채널로 한꺼번에 보낼 수 있는 메시지 수다." },
          ]}
          assumptions={[
            "공식 구현의 register 계산과 용량 초과 테스트에 쓰인 식이다.",
            "수신함 용량으로는 상대의 수신 여부나 처리 완료 건수를 알 수 없다.",
            "프로그램이 메시지를 꺼내지 않으면 네 칸은 계속 차 있을 수 있다.",
          ]}
          interpretation="max_peers=2와 burst_size=2이면 수신함에 최대 네 건을 둔다. 네 칸이 다 찬 상태에서 다섯 번째를 넣으면 Rejected가 나온다. 처음 네 건은 그대로 남고 새로 온 한 건만 들어가지 못한다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="채널 등록과 수신함 용량 확인 코드" onClick={() => sidebar.open("channel-registration", codeRefs["channel-registration"])} />
        </div>
      </section>

      <section id="bob-receipt" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Bob이 보낸 사람과 메시지를 함께 받는다</h2>
        <ShortExplainer spec={RECEIPT} />
        <p>
          이번에는 Bob의 수신함에 빈자리가 있다고 하자. 그 전에 암호화된 연결에서
          프레임을 읽는 쪽은 AEAD 태그와 순서대로 증가하는 카운터로 프레임을 확인한다.
          복호화에 실패하면 같은 연결의 카운터를 되돌리지 않는다. 해당 연결을 맡은
          작업을 끝내고 새로 연결해 상대를 다시 확인한다.
        </p>
        <p>
          정상적으로 받은 m7을 수신함에서 꺼내면 <code>Receiver</code>가{" "}
          <code className="wrap-anywhere">(sender public key, decrypted bytes)</code>를 돌려준다.
          첫 값은 Alice의 공개 키이고 둘째 값은 m7의 원문이다. 이제 Bob의 프로그램에서
          보낸 사람과 메시지를 함께 확인할 수 있다.
        </p>
        <p>
          프로그램은 메시지 형식과 개별 서명을 확인해야 한다. 같은 작업을 여러 번 요청받아도
          결과가 달라지지 않게 처리해야 한다. 디스크에 저장하는 일도 별도로 남아 있다.
        </p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Bob의 메시지 해석과 수신함 코드" onClick={() => sidebar.open("delivery-path", codeRefs["delivery-path"])} />
          <CodeViewButton label="Receiver 반환 코드" onClick={() => sidebar.open("channel-registration", codeRefs["channel-registration"])} />
        </div>
      </section>

      <section id="failure-boundaries" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">메시지가 멈춘 곳에 따라 남는 기록이 다르다</h2>
        <CommonwareP2PBoundaryViz />
        <CommonwareFailureStopViz />
        <p id="release" className="scroll-mt-20">
          상대의 신원이나 시각, 서명, 확인값이 맞지 않으면 연결을 열지 않는다.
          이미 열린 연결에서 AEAD 오류가 나도 연결을 끝내고 상대를 다시 확인해야 한다.
          둘 다 통신에 쓸 세션을 유지할 수 없는 경우다.
        </p>
        <p>
          Alice가 전송 한도를 다 썼거나 라우터 대기열이 찼다면 자기 노드에서 요청을
          처리하지 못한 경우다. 접수 뒤에도 Bob과 연결이 끊겼거나 중계 대기열이 차면
          전달이 멈춘다. 이 결과는 처음 호출한 프로그램에 원격 수신 확인으로 돌아가지 않는다.
        </p>
        <p>
          Bob 쪽에서 등록하지 않은 채널이거나 프레임을 읽을 수 없으면
          연결을 담당하는 작업이 끝날 수 있다. 수신함이 가득 찬 경우에는
          새 메시지만 버리고 기존 메시지를 유지한다.
        </p>
        <p>
          재시도 여부를 정하려면 어느 단계에서 멈췄는지 알아야 한다.
          Alice도 결과를 확인해야 한다면 프로그램이 메시지에 작업 번호를 넣고 Bob이
          별도로 응답하도록 정한다. 응답도 같은 통신 경로를 거치므로 중복 처리와
          시간 초과는 프로그램이 맡는다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">버전과 코드에서 확인할 수 있는 범위를 구분한다</h2>
        <ShortExplainer spec={CODE} />
        <div className="not-prose grid grid-cols-1 gap-px bg-border p-px wrap-anywhere lg:grid-cols-3">
          <div id="paper-commonware-handshake-v2026">
            <CitationBlock source="Commonware handshake source · v2026.9.0 · d476a236" citeKey={1} type="code" href="https://github.com/commonwarexyz/monorepo/blob/d476a2361ce6840d2b9d0aa6fb30a924429046d4/cryptography/src/handshake.rs">
              <p>Syn, SynAck, Ack를 처리하며 주고받은 내용과 시각 범위, 서명, 확인값을 검사하고 방향별로 암호화 객체를 준비하는 부분을 읽는다.</p>
              <p>이 절차가 업무 권한이나 메시지 내용의 정확성, 영구 저장까지 보장하지는 않는다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-encrypted-v2026">
            <CitationBlock source="Commonware encrypted stream · v2026.9.0 · d476a236" citeKey={2} type="code" href="https://github.com/commonwarexyz/monorepo/blob/d476a2361ce6840d2b9d0aa6fb30a924429046d4/stream/src/encrypted.rs">
              <p><strong>확인한 것:</strong> Static key bouncer, handshake timeout, 시각 범위와 encrypted sender·receiver 생성 경로입니다.</p>
              <p><strong>말하지 않는 것:</strong> Identity hiding, padding, 0-RTT와 long-term identity key 탈취 뒤의 미래 session 안전을 제공하지 않습니다.</p>
            </CitationBlock>
          </div>
          <div id="paper-commonware-p2p-v2026">
            <CitationBlock source="Commonware authenticated P2P · v2026.9.0 · d476a236" citeKey={3} type="code" href="https://github.com/commonwarexyz/monorepo/tree/d476a2361ce6840d2b9d0aa6fb30a924429046d4/p2p/src/authenticated">
              <p>채널 등록과 발신 한도 확인, 라우터와 중계 경로, 상대별 처리를 거쳐 크기가 정해진 수신함에 넣는 부분을 읽는다.</p>
              <p>원격 수신 확인, 합의 순서, 디스크 저장 완료, 실제 업무 처리 결과는 이 코드가 제공하지 않는다.</p>
            </CitationBlock>
          </div>
        </div>
        <p>
          Alice와 Bob, 7번 채널, m7은 이 글의 예시다.
          Commonware v2026.9.0에서 <code>Feedback</code>의 값은{" "}
          <code>Ok</code>, <code>Backoff</code>, <code>Closed</code>다.
          수신함에 넣지 못했을 때 본 <code>Rejected</code>는 크기가 정해진
          대기열의 <code>Unreliable</code> 결과다.
        </p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">m7을 접수한 뒤 수신하기까지 무엇을 확인했을까?</h2>
        <ShortExplainer spec={CHECK} />
        <ol className="list-decimal space-y-4 pl-5 text-sm leading-7">
          <li>
            Alice의 노드가 요청을 받았다. 아직 어떤 과정이 남았을까? (답: 3~5절)
            <p>라우터와 중계 경로, 암호화된 연결을 거친다. Bob 쪽에서 메시지 형식과 채널, 수신 한도를 확인한 뒤 수신함에 넣고 프로그램이 꺼내야 한다.</p>
          </li>
          <li>
            SynAck 뒤에도 왜 Ack를 확인할까? (답: 2절)
            <p>Bob도 Alice가 같은 기록과 공유 비밀값을 얻었는지 확인한 뒤에야 통신에 쓸 암호화 객체를 돌려줄 수 있다.</p>
          </li>
          <li>
            max_peers=2, burst_size=2일 때 다섯 번째 도착을 거절하면 앞의 네 건은 어떻게 될까? (답: 4절)
            <p>가득 찬 수신함은 새로 넣으려는 메시지에만 Rejected를 돌려준다. 앞서 들어간 네 건은 그대로 남아 있다.</p>
          </li>
          <li>
            Bob의 Receiver가 <code>(Alice, m7)</code>을 돌려주면 업무도 끝난 걸까? (답: 5~6절)
            <p>프로그램이 메시지 형식과 서명, 중복 처리, 디스크 저장과 실제 작업 결과를 따로 확인해야 한다.</p>
          </li>
        </ol>
        <p className="text-sm text-muted-foreground">
          이 메시지가 여러 상대에게 퍼지면서 식별값을 기다리는 작업과 캐시가 어떻게 바뀌는지는{" "}
          <Link to="/cs/blockchain/commonware-broadcast#overview" className="font-bold text-primary hover:underline">Commonware의 블록 원문 전파</Link>에서 이어진다.
        </p>
      </section>

      <section id="return-map" className="scroll-mt-20 space-y-5 border-y border-border py-6">
        <h2 className="break-keep text-2xl font-bold">수신 기록을 확인한 뒤에도 남는 일</h2>
        <ShortExplainer spec={NEXT} />
        <CommonwareP2PMapReturn />
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ commonware: commonwareP2PTree }}
        projectMetas={{
          commonware: {
            id: "commonware",
            label: "Commonware v2026.9.0 · Rust",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </article>
  );
}
