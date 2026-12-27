import ShortExplainer from "@/components/viz/ShortExplainer";
import { LD4_WAIT, LD4_CHECK } from "./kademlia/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import GethBucketFoldViz from "./kademlia/viz/GethBucketFoldViz";
import LogDistRangeViz from "./kademlia/viz/LogDistRangeViz";
import RoutingTableViz from "./kademlia/viz/RoutingTableViz";
import XORDistanceViz from "./kademlia/viz/XORDistanceViz";

export default function KademliaArticle() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          주소록에 누구의 연락처를 남길까?
        </h2>
        <div className="not-prose my-8">
          <XORDistanceViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              파일 한 조각을 찾을 때 누구에게 먼저 물어볼까? 카뎀리아(Kademlia)는 내 ID와 가까운 구간은 좁게, 먼 구간은 넓게 나누고 구간마다 노드 몇 개의 연락처만 남긴다.
            </strong>{" "}
            네트워크에 참여하는 컴퓨터를 노드라고 한다. 각 노드에는 고유한 번호인 ID가 있다. 모든 노드의 주소를 몰라도 아는 노드에 물어보면 목표 ID에 더 가까운 후보를 찾을 수 있다.
          </p>
          <p>
            예를 들어 0과 1을 여덟 자리로 늘어놓은 8비트 ID를 쓰는 작은 네트워크를 보자. 내 ID는 <code>S=10110100₂=180</code>이다. 다른 노드의 ID는 P1이 <code>185</code>, P2가 <code>182</code>, P4가 <code>244</code>, P3이 <code>52</code>다. P1이 속한 거리 구간(LogDist 4)의 연락처 목록을 버킷이라고 한다. 이 예에서는 버킷에 연락처를 세 개(<code>k=3</code>)까지 담는다. 이미 P1·N188·N189가 있는데 N190을 새로 발견하면 누가 남을까?
          </p>
          <p>
            두 ID의 다른 자리를 찾는 연산(XOR)으로 거리를 계산하고, 버킷에 있는 연락처와 대기 중인 후보가 언제 자리를 바꾸는지 살펴본다. 후보 α개에 동시에 물어보고 언제 탐색을 끝낼지는 다음 글인{" "}
            <Link to="/cs/p2p/kad-lookup">Kademlia 반복 탐색</Link>에서 다룬다.
          </p>
        </div>
        <ExplainedFormula
          question="S에서 P1까지의 거리는 얼마일까?"
          idea="두 ID에서 같은 자리의 비트가 같으면 0, 다르면 1을 쓴다. 이렇게 얻은 이진수를 부호 없는 정수로 읽는다."
          formula={String.raw`d(x,y)=x\oplus y`}
          annotatedFormula={String.raw`\underbrace{d(x,y)}_{\text{ID 공간의 논리 거리}}=\underbrace{x\oplus y}_{\text{다른 bit만 1인 정수}}`}
          operations={[
            {
              expression: String.raw`x\oplus y`,
              annotation: [
                "S의 10110100과 P1의 10111001을 같은 자리끼리 비교한다",
                "서로 다른 자리에만 1을 쓰면 00001101이 된다",
              ],
            },
            {
              expression: String.raw`00001101_2`,
              annotation: [
                "1이 있는 자리의 값 8+4+1을 더하면 13이다",
                "S에서 P1까지의 XOR 거리가 13이라는 뜻이다",
              ],
            },
            {
              expression: String.raw`d(x,y)`,
              annotation: [
                "같은 목표 ID까지의 거리로 후보의 순서를 정한다",
                "왕복 시간(RTT), 지리적 거리, 신뢰 점수는 이 값으로 알 수 없다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "x,y",
              name: "Fixed-length IDs",
              description: "길이와 바이트 순서가 같은 노드 ID 또는 키다.",
            },
            {
              symbol: "\\oplus",
              name: "Bitwise XOR",
              description: "두 비트가 같으면 0, 다르면 1을 내는 연산이다.",
            },
            {
              symbol: "d(x,y)",
              name: "XOR distance",
              description: "XOR 결과를 부호 없는 정수로 읽은 값이다.",
            },
          ]}
          assumptions={[
            "비교할 두 ID의 비트 수와 바이트 순서가 같아야 한다.",
            "ID 사이의 거리에 통신 지연 시간이나 상대의 신뢰도는 반영되지 않는다.",
          ]}
          interpretation="S⊕P1=00001101₂=13이다. P2는 거리가 2여서 P1보다 가깝다. P4와 P3은 각각 64와 128로 더 멀다."
        />
        <CitationBlock
          source="Maymounkov & Mazières (2002) — Kademlia"
          citeKey={1}
          href="https://pdos.csail.mit.edu/~petar/papers/maymounkov-kademlia-lncs.pdf"
        >
          <p id="paper-kademlia" className="text-sm leading-6">
            원 논문은 어느 쪽에서 재도 같은 XOR 거리와 k-버킷을 쓰고, 오랫동안 응답한 노드를 우선한다. 탐색 비용을 분석할 때는 ID가 고르게 분포하고, 경로표를 꾸준히 관리하며, 응답을 받을 경로가 있다고 가정했다. 모든 환경에서 O(log N) 수준의 서비스 목표(SLO)를 충족한다는 보장은 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="xor-distance" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          거리 13은 왜 4번 구간에 들어갈까?
        </h2>
        <div className="not-prose my-8">
          <LogDistRangeViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            P1의 XOR 결과 <code>00001101</code>에서 맨 왼쪽 1은 오른쪽 끝을 0번으로 세면 3번 자리에 있다. 여기에 1을 더한 4가 거리 구간 번호(LogDist, 줄여서 LD)다. 이 예에서는 8비트 중 앞의 네 자리가 같아서 공통으로 시작하는 부분의 길이도 우연히 4다. 일반적으로는 <code>전체 비트 수 − 앞에서부터 연속으로 일치하는 비트 수</code>가 구간 번호다.
          </p>
        </div>
        <ExplainedFormula
          question="XOR 거리로 버킷을 어떻게 고를까?"
          idea="XOR 결과가 0이면 두 ID가 같다. 양수이면 맨 왼쪽 1의 자리 번호에 1을 더한다."
          formula={String.raw`\operatorname{LogDist}(x,y)=\begin{cases}0,&x=y\\ \lfloor\log_2(x\oplus y)\rfloor+1,&x\ne y\end{cases}`}
          mobileFormula={String.raw`\begin{gathered}d=x\oplus y\\ \operatorname{LogDist}(x,y)\\=\begin{cases}0,&d=0\\ \lfloor\log_2 d\rfloor+1,&d>0\end{cases}\end{gathered}`}
          annotatedFormula={String.raw`\operatorname{LogDist}(x,y)=\begin{cases}\underbrace{0}_{\text{같은 ID}},&x=y\\ \underbrace{\lfloor\log_2(x\oplus y)\rfloor}_{\text{가장 높은 1의 위치}}+\underbrace{1}_{\text{거리 구간 번호}},&x\ne y\end{cases}`}
          operations={[
            {
              expression: String.raw`x\oplus y=13`,
              annotation: [
                "P1의 XOR 결과 00001101₂는 십진수로 13이다",
                "13은 8 이상 16 미만이다",
              ],
            },
            {
              expression: String.raw`\lfloor\log_2 13\rfloor=3`,
              annotation: [
                "2³=8≤13<16=2⁴이므로 log₂ 13의 소수점 아래를 버리면 3이다",
                "맨 왼쪽 1도 3번 자리에 있다",
              ],
            },
            {
              expression: String.raw`3+1=4`,
              annotation: [
                "구간 번호는 3에 1을 더한 LogDist 4다",
                "구간 번호를 배열의 몇 번째 칸에 대응시킬지는 구현마다 다르다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "\\operatorname{LogDist}",
              name: "Logarithmic distance",
              description: "0부터 ID의 전체 비트 수까지 매기는 거리 구간 번호다.",
            },
            {
              symbol: "\\lfloor\\log_2 z\\rfloor",
              name: "Highest set-bit index",
              description: "양수 z에서 가장 왼쪽에 있는 1의 자리다. 오른쪽 끝을 0번으로 센다.",
            },
          ]}
          assumptions={[
            "두 ID가 다를 때만(x≠y) log₂를 계산한다.",
            "여러 구간을 같은 버킷에 모으는 구현도 있다. 구간 번호와 버킷 배열의 위치가 일치하는지는 해당 구현에서 확인한다.",
          ]}
          interpretation="P2는 거리가 2라 LD2, P1은 13이라 LD4, P4는 64라 LD7, P3은 128이라 LD8이다. 값이 작을수록 내 ID와 앞에서부터 연속으로 일치하는 비트가 많다."
        />
      </section>

      <section id="routing" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          구간마다 연락처를 몇 개씩 둘까?
        </h2>
        <div className="not-prose my-8">
          <RoutingTableViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>
              가까운 구간에는 ID가 적고 먼 구간에는 ID가 많다.
            </strong>{" "}
            구간마다 최대 k개씩 연락처를 보관하는 목록을 k-버킷이라 한다. 이렇게 하면 전체 주소록이 없어도 여러 거리에서 다음에 물어볼 노드가 남는다. 이 경로표에 담는 것은 노드에 접속할 주소와 포트다. 파일 내용이나 조회의 정답까지 보관하지는 않는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            그림의 <code>k=3</code>은 연락처가 바뀌는 과정을 보여 주기 위한 예다. 원 논문의 대표값은 k=20이고 구현마다 값이 다르다. Go-ethereum(Geth) v1.17.8은 버킷에 연락처 16개(<code>bucketSize=16</code>), 대기 명단에 후보 10개(<code>maxReplacements=10</code>)까지 둔다. 동시에 질의할 수 있는 노드는 최대 3개(<code>alpha=3</code>)다.
          </p>
        </div>
        <div className="not-prose my-8">
          <GethBucketFoldViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Geth v1.17.8은 거리 구간 256개를 버킷 17개로 묶는다. 정수 나눗셈으로 <code>nBuckets=256/15=17</code>을 구하면 <code>bucketMinDistance=256−17=239</code>다. 실제로 배열의 위치를 구하는 식에 대입하면 240번까지는 첫 버킷에 들어간다. 241번부터 256번까지는 나머지 16개 버킷에 하나씩 들어간다. 이 방식은 해당 버전에서 정한 규칙이다.
          </p>
        </div>
        <CitationBlock
          source="go-ethereum v1.17.8 — p2p/discover/table.go"
          citeKey={2}
          type="code"
          href="https://github.com/ethereum/go-ethereum/blob/v1.17.8/p2p/discover/table.go"
        >
          <p id="paper-geth-table" className="text-sm leading-6">
            v1.17.8의 alpha=3, bucketSize=16, maxReplacements=10과 17개 버킷으로 묶는 방식, /24 단위의 IP 제한, 대기 후보를 무작위로 고르는 규칙을 확인할 수 있다. 다른 Kademlia 구현에서도 같은 값을 쓰리라고 가정할 수는 없다.
          </p>
        </CitationBlock>
      </section>

      <section id="bucket-ops" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          세 자리가 다 차면 N190은 어디서 기다릴까?
        </h2>
        <ShortExplainer spec={LD4_WAIT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            예시의 LD4 버킷은 P1·N188·N189로 세 자리가 모두 찼다. 같은 구간에서 N190을 발견하면 이미 등록한 ID인지, 주소와 포트가 유효한지, IP 제한을 지키는지 확인한다. 조건을 통과한 새 후보는 대기 명단에 넣고 P1은 일단 그대로 둔다.
          </p>
          <AlgorithmBlock
            title="P1을 다시 확인한 뒤 N190으로 교체하는 순서"
            input={[
              "self S=180, toy bucket LD4, k=3",
              "live=[P1(185), N188, N189], replacement=[N190]",
            ]}
            steps={[
              {
                code: "if candidate.id already_live: update_by_record_policy()",
                note: "같은 ID가 있으면 자리를 더 쓰지 않고 기존 기록의 갱신 규칙을 따른다.",
              },
              {
                code: "if live_count == k: keep N190 in bounded replacements",
                note: "버킷이 꽉 차도 기존 연락처를 그대로 두고, 정해진 수만큼 후보를 대기시킨다.",
              },
              {
                code: "outcome = revalidate(P1)",
                note: "시간 안에 응답이 없었다는 사실만으로 상대에게 악의가 있다고 판단할 수 없다.",
              },
              {
                code: "if outcome failed: remove(P1); promote(N190)",
                note: "여기서는 대기 후보가 N190 하나여서 P1을 지운 자리에 N190을 넣는다.",
              },
              {
                code: "record(reason, endpoint, IP counts, timestamps)",
                note: "나중에 잦은 접속과 이탈, 수량 제한, 공격을 구분할 수 있도록 이유를 기록한다.",
              },
            ]}
            output="live=[N190, N188, N189], replacement=[] + revalidation receipt"
          />
          <p>
            Geth v1.17.8은 더는 응답하지 않는 항목을 지울 때 대기 후보가 여러 개면 하나를 무작위로 고른다. 같은 /24 대역의 주소 수를 제한하면 한 대역에 버킷이 쏠릴 가능성이 줄어든다. 여러 대역이나 IPv6, 중계기를 쓰는 경우까지 모두 걸러 내지는 못한다. 큰 주소 변환 장치(NAT)를 공유하는 정상 사용자도 잘못 걸러 낼 수 있다.
          </p>
        </div>
      </section>

      <section id="revalidation" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          주소록이 꽉 차도 다시 확인하는 이유
        </h2>
        <ShortExplainer spec={LD4_CHECK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            주소록이 꽉 차도 각 주소에서 응답이 올지, 탐색 끝에 올바른 후보를 찾을지는 알 수 없다. 같은 버전의 같은 시점에 기록한 자료로 거리별 응답 가능 비율, 서로 다른 네트워크 대역 수, 재확인 중 시간 초과와 그 원인, 대기 후보의 승격률, 실제 탐색 수렴률을 함께 살펴야 한다.
          </p>
          <p>
            접속 주소가 바뀐 경우와 기록의 일련번호가 바뀐 경우, FIND_NODE 요청에 반복해서 실패한 경우를 구분해서 기록하고 재시도 횟수도 제한한다. 특정 /24 대역에 연락처가 몰리거나 가까운 구간에서 실패가 이어지면 최초 연락처의 출처와 대역을 고르게 유지하는 기준을 점검한다. 시빌(Sybil)과 이클립스(Eclipse) 위협에 대한 방어의 한계는{" "}
            <Link to="/cs/p2p/dht-security">DHT 보안</Link>에서 살펴본다.
          </p>
          <h3>다음 읽기</h3>
          <p>
            이제 버킷에서 연락처를 꺼내 목표에 가까운 순으로 α개까지 동시에 물어볼 차례다. 다음 글에서는 탐색 기록 한 건을 따라가며 답을 받을 때마다 후보 목록이 어떻게 바뀌고 어느 시점에 멈추는지 살펴본다.
          </p>
        </div>
      </section>
    </>
  );
}
