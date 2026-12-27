import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import KadIterativeLookupViz from "./kademlia/viz/KadIterativeLookupViz";
import MergeStepsViz from "./kad-lookup/viz/MergeStepsViz";
import RandomTargetViz from "./kad-lookup/viz/RandomTargetViz";
import RefreshOrderViz from "./kad-lookup/viz/RefreshOrderViz";
import SlotTimelineViz from "./kad-lookup/viz/SlotTimelineViz";

export default function KadLookupArticle() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          처음 세 곳에 물어본 뒤 누구에게 물을까?
        </h2>
        <div className="not-prose my-8">
          <KadIterativeLookupViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              파일 한 조각을 찾으려 한다. 경로표에 있는 연락처 가운데 목표 ID와 가까운 여러 곳에 동시에 묻는다. 답을 받을 때마다 새로 알게 된 연락처까지 합쳐 거리순으로 다시 줄을 세운다.
            </strong>{" "}
            이렇게 탐색하면 한 곳에서 답이 늦거나 틀린 답이 와도 그곳만 믿고 다음에 물어볼 상대를 고를 필요가 없다.
          </p>
          <p>
            계산을 쉽게 하려고 목표를 <code>T=00000000₂</code>로 두자. 그러면 노드 ID를 십진수로 읽은 값이 그대로 <code>T</code>까지의 XOR 거리다. 내 경로표에서 꺼낸 첫 연락처는 <code>A=40</code>, <code>B=52</code>, <code>C=77</code>이다. 동시에 진행할 요청은 최대 <code>α=3</code>개, 목록에 남길 후보는 예시로 <code>k=4</code>개까지로 정한다.
          </p>
          <p>
            A가 <code>D=11</code>, <code>E=65</code>, 이미 아는 <code>B=52</code>를 알려 준다. 그 뒤 B의 응답 기한이 지난다. 이어서 C가 <code>F=18</code>을, D가 <code>G=3</code>을 알려 준다. E·F·G의 답에는 새 후보가 없다고 가정한다. 앞의 다섯 장면 모두 이 순서를 따른다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            거리순 후보 목록을 <strong>쇼트리스트(shortlist)</strong>라고 한다. Geth 소스 코드에서는 이 목록을 <code>result</code>에 둔다. 한 번이라도 발견한 ID는 <code>seen</code>에 표시해 중복 등록을 막는다. 이미 요청을 시작한 ID는 <code>asked</code>에 표시해 중복 요청을 막는다. 아직 끝나지 않은 요청 수는 <code>queries</code>에 기록한다.
          </p>
          <p>
            <Link to="/cs/p2p/kademlia">앞 글의 k-버킷</Link>에서 첫 연락처를 꺼낸다. 그다음에는 위 네 가지 기록을 보고 누구에게 언제 물을지, 답을 어떻게 합칠지, 언제 멈출지를 결정한다. XOR 거리는 ID 사이의 거리다. 통신 왕복 시간(RTT)과 지리적 거리, 상대의 신뢰도는 알려 주지 않는다.
          </p>
        </div>
      </section>

      <section id="algorithm" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          답을 합쳐서 가까운 네 곳을 남기는 법
        </h2>
        <div className="not-prose my-8">
          <MergeStepsViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            처음 세 곳까지의 거리는 <code>[40, 52, 77]</code>이고 A가 알려 준 세 곳까지의 거리는 <code>[11, 65, 52]</code>다. 여섯 값 중 <code>52</code>가 가리키는 B를 한 번만 세고 정렬하면 <code>[11, 40, 52, 65, 77]</code>이 된다. 이 중 앞의 네 개를 남긴 결과가 <code>[11, 40, 52, 65]</code>다.
          </p>
        </div>
        <ExplainedFormula
          question="A의 답을 받으면 왜 [11, 40, 52, 65]가 남을까?"
          idea="기존 후보와 새 후보를 합치고 같은 ID는 한 번만 남긴다. 목표까지의 XOR 거리가 짧은 순으로 k개를 고른다."
          formula={
            "S'=\\operatorname{Take}_k\\!\\left(\\operatorname{sort}_{d(\\cdot,T)}\\left(\\operatorname{unique}(S\\cup R)\\right)\\right)"
          }
          mobileFormula={String.raw`\begin{aligned}U&=\operatorname{unique}(S\cup R)\\V&=\operatorname{sort}_{d(\cdot,T)}(U)\\S^{\prime}&=\operatorname{Take}_k(V)\end{aligned}`}
          annotatedFormula={
            "S'=\\underbrace{\\operatorname{Take}_k}_{\\text{앞의 k개}}\\!\\left(\\underbrace{\\operatorname{sort}_{d(\\cdot,T)}}_{\\text{target XOR 거리순}}\\left(\\underbrace{\\operatorname{unique}(S\\cup R)}_{\\text{기존+응답, ID 중복 제거}}\\right)\\right)"
          }
          operations={[
            {
              expression: "S\\cup R=[40,52,77,11,65,52]",
              annotation: [
                "S에는 기존 후보 A·B·C가 있고 R에는 A가 알려 준 D·E·B가 있다",
                "마지막 52는 이미 아는 B다",
              ],
            },
            {
              expression: "\\operatorname{unique}=[40,52,77,11,65]",
              annotation: [
                "중복 여부는 노드 ID로 확인한다",
                "이 예에서는 B=52를 한 번만 남긴다",
              ],
            },
            {
              expression: "\\operatorname{sort}=[11,40,52,65,77]",
              annotation: [
                "모든 후보를 같은 목표 T까지의 XOR 거리로 정렬한다",
                "값이 작을수록 목표에 가깝다",
              ],
            },
            {
              expression: "\\operatorname{Take}_4=[11,40,52,65]",
              annotation: [
                "예시에서 k=4로 정했으므로 C=77은 목록에서 빠진다",
                "C에 이미 보낸 요청은 그대로 진행된다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "S",
              name: "Current result",
              description: "답을 합치기 전의 거리순 후보 목록이다.",
            },
            {
              symbol: "R",
              name: "Returned candidates",
              description: "이번에 받은 답에 들어 있는 후보들이다.",
            },
            {
              symbol: "T",
              name: "Target",
              description: "모든 후보의 거리를 잴 때 기준이 되는 ID다.",
            },
            {
              symbol: "k",
              name: "Result bound",
              description: "목록에 남길 최대 후보 수다.",
            },
          ]}
          assumptions={[
            "모든 후보 ID의 길이와 바이트 순서를 맞춰 XOR 거리를 구한다.",
            "패킷 해석과 노드 기록 검증을 통과해 질의 함수가 넘긴 후보만 합친다고 가정한다.",
            "목록을 갱신해도 상대가 지금 응답할 수 있는지, 정직한지는 알 수 없다.",
          ]}
          interpretation="후보 목록과 진행 중인 요청은 따로 관리한다. C=77이 목록에서 빠진 뒤에도 이미 요청을 보낸 C가 F=18을 알려 주면 목록에 합칠 수 있다."
        />
        <AlgorithmBlock
          title="거리순 후보 목록과 동시에 진행하는 요청을 갱신하는 순서"
          input={[
            "target T=0, alpha=3, toy k=4",
            "result=[A40,B52,C77], seen={A,B,C}, asked={}, in_flight=0",
          ]}
          steps={[
            {
              code: "while in_flight < alpha: ask(closest_unasked(result))",
              note: "아직 묻지 않은 가까운 후보가 있을 때만 빈자리를 채운다. 처음에는 A·B·C 세 곳에 요청을 보낸다.",
            },
            {
              code: "reply = await_any_reply_or_timeout(); in_flight -= 1",
              note: "가장 먼저 끝난 요청 하나의 결과를 받는다.",
            },
            {
              code: "for node in reply: if node.id not in seen: seen.add(node.id)",
              note: "여러 답에 같은 ID가 들어 있어도 한 번만 후보에 올린다.",
            },
            {
              code: "result = take_k(sort_by_xor(result + newly_seen, target))",
              note: "A가 답한 뒤에는 [11,40,52,65], C와 D까지 답한 뒤에는 [3,11,18,40]이 남는다.",
            },
            {
              code: "fill_open_slots_with_closest_unasked(result)",
              note: "A가 답하면 D에, B의 기한이 지나면 E에 묻는다. C와 D가 답하면 각각 F와 G에 바로 묻는다.",
            },
            {
              code: "stop if in_flight == 0 and no_unasked_candidate(result)",
              note: "거리가 더 줄지 않더라도 목록에 아직 묻지 않은 후보가 있으면 계속한다.",
            },
          ]}
          repeatUntil="진행 중인 요청이 없고 현재 목록의 모든 후보에 asked 표시가 생길 때까지 2~5번을 반복한다."
          output="closest_seen=[G3,D11,F18,A40] + per-query outcomes"
        />
        <CitationBlock
          source="Maymounkov & Mazières (2002) — Kademlia"
          citeKey={1}
          href="https://pdos.csail.mit.edu/~petar/papers/maymounkov-kademlia-lncs.pdf"
        >
          <p id="paper-kademlia-lookup" className="text-sm leading-6">
            원 논문에서도 처음 α곳에 동시에 묻고 거리순 후보 목록을 유지한다. 앞선 답을 모두 받기 전에 다음 질의를 시작할 수 있다. 더 가까운 곳을 찾지 못하면 가까운 k곳 중 아직 묻지 않은 곳까지 모두 확인한 뒤 끝낸다. 평균 탐색 비용이 로그 규모라는 분석은 ID 분포와 경로표 관리, 응답을 받을 경로를 전제로 한다. 네트워크가 갈라졌거나 악의적인 참여자가 연결 구조에 영향을 준 경우에도 일정한 시간 안에 끝난다는 보장은 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="geth-lookup" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Geth는 답이 하나 올 때마다 빈자리를 채운다
        </h2>
        <div className="not-prose my-8">
          <SlotTimelineViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 차례에 α곳에 묻는다고 하면 세 답을 모두 기다릴 것 같지만, go-ethereum v1.17.8의 공통 코드 <code>lookup.go</code>는 하나씩 처리한다. <code>startQueries</code>는 <code>queries&lt;alpha</code>인 동안 가까운 미조회 후보에 요청을 보낸다. <code>advance</code>는 <code>replyCh</code>에서 응답 하나를 받을 때마다 <code>queries</code>를 1 줄인다. 그러면 다음 요청을 보낼 자리가 생긴다.
          </p>
          <p>
            실제 상한은 <code>alpha=3</code>, <code>bucketSize=16</code>이다. <code>result.push</code>도 최대 16개를 유지한다. 그림의 <code>k=4</code>는 계산을 보여 주려고 정한 값이다.
          </p>
          <p>
            응답 기한이 지나거나 빈 답을 받아도 해당 노드를 <code>result</code>에서 곧바로 지우지 않는다. 반환값은 지금까지 발견한 노드를 가까운 순서로 모은 목록이다. 이들 모두가 이번 탐색에서 응답한 것은 아니다. <code>trackRequest</code>는 답에서 쓸 만한 노드를 하나라도 찾았는지를 경로표에 따로 기록한다.
          </p>
          <h3>소스 코드에서 네 가지 기록을 읽는 법</h3>
          <ul>
            <li>
              <code>seen</code>에는 한 번 발견한 ID를 남긴다. 너무 멀어 후보 목록에 들지 못해도 다시 추가하지 않는다.
            </li>
            <li>
              <code>asked</code>에는 요청을 시작할 ID를 미리 표시한다. 같은 곳에 동시에 두 번 묻는 일을 막는다.
            </li>
            <li>
              <code>queries</code>는 아직 응답 채널로 결과를 보내오지 않은 고루틴 수다.
            </li>
            <li>
              <code>replyBuffer</code>에는 방금 받은 답에서 처음 발견한 노드를 담는다. 반복자가 새 노드를 밖으로 넘길 때도 쓴다.
            </li>
          </ul>
          <p>
            실행 문맥(context)을 취소하면 <code>shutdown</code>은 새 요청을 중단한다. 이미 시작한 요청의 고루틴이 <code>queryfunc</code>를 읽고 결과를 보낼 때까지 기다린다. 채널에서 결과를 모두 받은 뒤에야 이 함수를 비운다. <code>replyCh</code>의 버퍼 크기는 alpha이고 <code>queries</code>는 alpha를 넘지 않으므로 결과를 보내는 일 자체가 막히지는 않는다.
            </p>
            <p>
            discv4와 discv5는 공통 탐색 코드에 서로 다른 패킷 질의 함수를 연결한다. 기록을 검증하고 응답 기한을 처리하는 세부 규칙은 전송 계층 소스까지 함께 봐야 한다.
          </p>
        </div>
        <CitationBlock
          source="go-ethereum v1.17.8 — p2p/discover/lookup.go"
          citeKey={2}
          type="code"
          href="https://github.com/ethereum/go-ethereum/blob/v1.17.8/p2p/discover/lookup.go"
        >
          <p id="paper-geth-lookup" className="text-sm leading-6">
            이 버전의 코드에서 asked·seen·result·queries의 변화, 진행할 요청 수와 후보 수의 상한, 빈자리 보충과 취소 후 남은 결과를 받는 순서를 확인한다. 계속 바뀌는 master 브랜치나 다른 Kademlia 구현까지 같은 방식으로 작동한다고 가정할 수 없다.
          </p>
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>탐색을 멈춘 이유는 어떻게 남길까?</h3>
          <p>
            목표와 첫 연락처의 출처를 적는다. 각 후보를 알려 준 노드(<code>discovered_by</code>), XOR 거리, 발견 시각(<code>seen_at</code>), 요청 시각(<code>asked_at</code>), 완료 시각, 응답에 담긴 노드 수를 같은 탐색 ID로 묶는다. 시간 초과와 취소, 패킷 해석 실패도 구분한다. 정상 종료를 재현하려면 <code>unasked_in_result=0</code>과 <code>in_flight=0</code>을 함께 기록해야 한다.
          </p>
          <p>
            탐색 시간과 요청 횟수의 평균에 더해 p50·p95·p99를 살핀다. 시간 초과 비율, 중복을 뺀 발견 ID 수, 가장 짧은 거리와 시작할 연락처가 없던 비율도 함께 본다. p99만 나빠졌다면 먼 노드에서 유독 늦은 응답이 왔는지, 첫 연락처가 없었는지, 특정 전송 방식에서 기한이 지났는지를 기록으로 구분한다.
          </p>
        </div>
      </section>

      <section id="refresh" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          빈 경로표는 어디서부터 채울까?
        </h2>
        <div className="not-prose my-8">
          <RefreshOrderViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            처음 물어볼 연락처가 하나도 없으면 탐색은 곧바로 빈 결과를 돌려준다. Geth v1.17.8은 경로표를 갱신할 때 데이터베이스에서 최근 연락처를 읽고 미리 설정한 시작 노드(bootnode)를 더한다. 내 ID를 먼저 찾고 이어서 목표를 무작위로 골라 세 번 더 찾는다. 이렇게 다른 거리 구간의 연락처도 다시 모은다.
          </p>
        </div>
        <RandomTargetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이 버전은 데이터베이스에서 최근 5일 이내의 연락처를 최대 30개까지 가져온다.
            Discv4 target이 512-bit public key이고 table ID는 그
            hash라 원하는 bucket에 들어가는 preimage를 만들기 어렵기 때문에, 원
            논문의 least-recently-used bucket target 대신 random target을
            사용한다고 소스 코드의 주석에 적혀 있다.
          </p>
          <p>
            시작 노드가 보내는 답에도 같은 패킷 검증, 중복 제거, 수량 제한과 응답 기한을 적용한다. 결과가 0개여도 목표가 어디에도 없다고 단정할 수 없다. 내 경로표가 비었는지, 첫 연결에 실패했는지, 모든 요청의 기한이 지났는지, 네트워크가 갈라졌는지, 탐색을 취소했는지 구분해 종료 이유를 남긴다.
          </p>
        </div>
        <CitationBlock
          source="go-ethereum v1.17.8 — p2p/discover/table.go"
          citeKey={3}
          type="code"
          href="https://github.com/ethereum/go-ethereum/blob/v1.17.8/p2p/discover/table.go"
        >
          <p id="paper-geth-refresh" className="text-sm leading-6">
            이 버전은 seedCount=30, seedMaxAge=5일로 정했다. 내 ID를 찾은 뒤 무작위로 세 번 탐색하며 갱신 주기에도 약간씩 변화를 준다. 모든 Kademlia 구현이 이 순서를 따르거나 시작 노드의 신뢰성을 보장하는 것은 아니다.
          </p>
        </CitationBlock>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>설정을 바꾼 뒤 무엇을 확인할까?</h3>
          <p>
            α를 높이면 한 노드의 느린 응답에 덜 묶일 수 있다. 그만큼 보내는 패킷과 응답 검증, 전송량 제한의 부담이 커지고 공격에 노출되는 범위도 넓어진다. k를 높이면 후보를 더 남길 수 있지만 메모리와 요청 횟수가 늘어난다. Geth 상수를 바꿨다면 정상 상태의 평균과 함께 시간 초과, ID 중복, 위조 기록, 늦은 답, 취소, 네트워크 단절이 있을 때도 작업량이 정해 둔 한도를 지키는지, 종료 이유가 남는지 확인한다.
          </p>
          <p>
            이 예에서 확인할 결과는 세 가지다. A가 답한 뒤 C가 목록에서 빠져도 C가 알려 준 F는 합쳐야 한다. B의 응답 기한이 지났다는 이유만으로 B가 목록에서 사라져서는 안 된다. 실행 문맥을 취소하면 새 요청을 멈추고 진행 중인 요청의 결과를 전부 받은 뒤 끝내야 한다. 관찰한 결과가 다르면 코드 버전이나 전송 계층을 연결한 방식이 달라졌는지 확인한다.
          </p>
        </div>
      </section>
    </>
  );
}
