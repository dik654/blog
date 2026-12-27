import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRUST_IDS, TRUST_SOURCE, TRUST_REACH, TRUST_NAT } from "./dht-security/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import SybilAttackViz from "./dht-security/viz/SybilAttackViz";
import EclipseAttackViz from "./dht-security/viz/EclipseAttackViz";
import AdmissionLedgerViz from "./dht-security/viz/AdmissionLedgerViz";
import RevalidationViz from "./dht-security/viz/RevalidationViz";

const GETH_TABLE =
  "https://github.com/ethereum/go-ethereum/blob/v1.17.10/p2p/discover/table.go";
const GETH_REVALIDATION =
  "https://github.com/ethereum/go-ethereum/blob/v1.17.10/p2p/discover/table_reval.go";
const GETH_NETSET =
  "https://github.com/ethereum/go-ethereum/blob/v1.17.10/p2p/netutil/net.go";

export default function DhtSecurityArticle() {
  return (
    <>
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가까운 ID는 얼마나 믿을 수 있을까?
        </h2>
        <ShortExplainer spec={TRUST_IDS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>
              파일 한 조각을 찾을 때 가까운 ID가 여럿 보여도 서로 독립적인 상대에게 물어봤다는 보장은 없다.
            </strong>{" "}
            분산 해시 테이블(DHT)에서{" "}
            <Link to="/cs/p2p/kademlia">Kademlia</Link>의 XOR 거리는 목표에 가까운 순서로 ID를 정렬할 때 쓴다. 그 ID를 누가 만들었는지까지 확인해 주지는 않는다.
          </p>
          <p>
            이 글에서는 한 사례만 끝까지 따라갑니다. 피해자 Alice는 목표 키
            <code>T</code>를 찾고 있고, 해당 거리 버킷에는 자리가 16개 있습니다.
            공격자 Mallory는 공개키와 노드 ID 40개를 만들고, <code>T</code>에
            가까운 ID를 골라 여러 endpoint에서 보냅니다. Alice가 받은 후보가
            Mallory 노드뿐이 되면 Mallory는 다음 후보를 숨기거나 자기 노드만
            되돌려 줄 수 있습니다.
          </p>
          <p>
            여기에는 두 질문이 있습니다. “Mallory가 한 사람인데 여러 노드처럼
            보일 수 있는가?”가 Sybil이고, “그 노드들이 Alice가 보는 후보를
            실제로 장악했는가?”가 Eclipse입니다. 첫 번째가 가능해도 두 번째가
            자동으로 성공하지는 않습니다. 버킷 입장, IP 제한, 교체 목록, 재검증,
            bootstrap과 transport 연결까지 통과해야 하기 때문입니다.
          </p>
          <p>
            이클립스의 범위를 판단할 때도 증거를 구분해야 한다. 한 목표 <code>T</code>를 찾을 때 보이는 후보 목록, 노드 탐색 경로표의 대부분, 실행 프로토콜의 모든 수신·발신 연결은 각각 따로 살펴야 한다. 여기서 다루는 사례는 첫째 범위에서 둘째 범위까지다. 버킷 하나만 보고 노드 전체가 고립됐다고 단정할 수 없다.
          </p>
        </div>

        <div className="not-prose my-8">
          <EclipseAttackViz />
        </div>
      </section>

      <section id="sybil" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          공개 키 40개면 운영자도 40명일까?
        </h2>
        <ShortExplainer spec={TRUST_SOURCE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Mallory는 키 쌍을 여러 번 만들 수 있습니다. 각 키에서 서로 다른 노드
            ID가 나오더라도 운영자·서버·회선·자금은 한 주체가 통제할 수
            있습니다. 이것이 Sybil의 출발점입니다. ID 생성이 싸고 목표에 가까운
            ID를 고를 수 있을수록 공격 후보를 많이 만들기 쉽습니다.
          </p>
          <p>
            그래서 구현은 ID 개수만 세지 않고 network group의 자리 점유도
            제한합니다. geth v1.17.10의 public-address 경로는 같은 24-bit
            prefix에서 한 버킷에 최대 2개, table 전체에 최대 10개만 셉니다. 버킷
            하나가 16자리이므로 Mallory가 한 public /24만 쓴다면 그 prefix에서
            들어올 수 있는 상한은 2자리입니다.
          </p>
        </div>

        <div className="not-prose my-8">
          <SybilAttackViz />
        </div>

        <CalculationWalkthrough
          title="한 prefix와 여러 prefix의 자리 상한"
          question="Mallory가 한 /24만 쓸 때와 여덟 /24를 쓸 때, 16자리 버킷에 들어갈 수 있는 후보 상한은 어떻게 달라질까요?"
          scope="go-ethereum v1.17.10의 public-address quota만 적용한 용량 상한입니다. ID 거리·liveness·기존 entry·replacement 순서는 아직 반영하지 않습니다."
          steps={[
            {
              label: "한 public /24의 버킷 상한을 적용합니다",
              expression: "min(bucket limit 2, table limit 10, bucket size 16)",
              result: "최대 2자리",
              reason:
                "같은 prefix의 세 번째 후보는 table 전체 한도 10에 닿기 전에 버킷 한도 2에서 거절됩니다.",
            },
            {
              label: "한 prefix의 관측 점유율을 계산합니다",
              expression: "q = 2 ÷ 16",
              result: "q = 0.125 = 12.5%",
              reason:
                "16자리 버킷이 꽉 찼다고 가정할 때 같은 prefix가 차지할 수 있는 비율입니다.",
            },
            {
              label: "Mallory가 public /24를 여덟 개로 나눕니다",
              expression: "8 prefixes × 2 slots per prefix",
              result: "최대 16자리",
              reason:
                "각 prefix가 버킷 한도 안에 있으므로 quota 계산만 보면 버킷 전체 크기와 같아집니다.",
            },
            {
              label: "여러 prefix의 합산 점유율을 계산합니다",
              expression: "q_Mallory = 16 ÷ 16",
              result: "용량 상한 q = 1.0",
              reason:
                "Prefix별 q는 낮아 보여도 operator가 같은 여러 prefix를 합치면 한 사람이 전체 자리를 통제할 수 있습니다.",
            },
          ]}
          conclusion="IP quota는 한 회선에서 싸게 밀어 넣는 공격의 비용을 올리지만, 여러 prefix를 가진 한 운영자를 식별하지는 못합니다. 16자리는 가능 상한이지 실제 Eclipse 성공률이 아닙니다."
          caveats={[
            "각 ID가 목표 거리 버킷에 들어와야 하고 기존 live entry와 replacement 경쟁도 통과해야 합니다.",
            "LAN 주소는 이 geth addIP 경로에서 quota를 우회합니다. 사설망 시험과 public Internet 위협 모델을 섞지 않습니다.",
            "v1.17.10의 DistinctNetSet은 IPv4와 IPv6 모두 Prefix(24)를 호출합니다. IPv6를 자동으로 /48로 센다고 가정하면 안 됩니다.",
          ]}
        />

        <ExplainedFormula
          question="Network group 집중도 q는 무엇을 알려 주고, 무엇을 알려 주지 못할까요?"
          idea="선택된 peer 중 같은 group이 차지한 비율을 셉니다. 다만 group과 operator는 같은 개념이 아니므로 q는 경보 신호이지 Sybil 판정이 아닙니다."
          formula={String.raw`q_g=\frac{n_g}{n_{\mathrm{selected}}}`}
          annotatedFormula={String.raw`q_g=\frac{\underbrace{n_g}_{\text{group }g\text{의 peer 수}}}{\underbrace{n_{\mathrm{selected}}}_{\text{선택된 peer 전체}}}`}
          operations={[
            {
              expression: String.raw`n_g`,
              annotation: [
                "같은 /24·ASN·source로 묶인 수",
                "group 규칙을 먼저 고정",
              ],
            },
            {
              expression: String.raw`n_{\mathrm{selected}}`,
              annotation: [
                "같은 snapshot의 전체 선택 수",
                "빈자리 여부도 따로 기록",
              ],
            },
          ]}
          terms={[
            {
              symbol: "g",
              name: "Network group",
              description:
                "운영자가 정한 prefix·ASN·bootstrap source 같은 묶음",
            },
            {
              symbol: "q_g",
              name: "Concentration",
              description: "선택된 peer 가운데 group g의 관측 점유율",
            },
          ]}
          assumptions={[
            "Group 정의, IPv4·IPv6 처리와 snapshot 시각을 고정합니다.",
            "NAT·cloud·relay 때문에 같은 group이 한 공격자를 뜻하지도, 다른 group이 다른 운영자를 뜻하지도 않습니다.",
          ]}
          interpretation="한 /24의 q=0.125가 낮아도 Mallory가 여덟 /24를 쓰면 operator 합산 q는 1이 될 수 있습니다. 반대로 회사 NAT 뒤의 정직한 노드가 많으면 높은 q가 정상일 수도 있습니다."
        />

        <CitationBlock
          source="Douceur (2002) — The Sybil Attack"
          citeKey={1}
          href="https://www.microsoft.com/en-us/research/publication/the-sybil-attack/"
        >
          <p id="paper-sybil" className="text-sm leading-6">
            이 논문은 중앙의 신뢰된 식별 권한이 없는 환경에서 한 entity와 여러
            identity를 일대일로 묶기 어렵다는 경계를 정식화합니다. 이를 현재
            DHT의 공격 비용이나 geth quota의 실험 결과로 확대하지 않습니다.
          </p>
        </CitationBlock>
      </section>

      <section id="eclipse" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          후보 목록만 보고 연결 전체를 판단할 수 있을까?
        </h2>
        <ShortExplainer spec={TRUST_REACH} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Alice의 lookup은 가까운 후보 몇 개에게 “<code>T</code>에 더 가까운
            노드를 아는가?”라고 반복해 묻습니다. Mallory ID가 일부 들어온
            것만으로 공격이 끝나지 않습니다. Alice가 정직한 후보도 함께 묻고 그
            후보가 더 가까운 정직한 노드를 돌려주면 시야가 다시 열릴 수
            있습니다.
          </p>
          <p>
            공격이 이어지려면 Mallory는 <code>T</code>에 가까운 ID를 만듭니다.
            그다음 bootstrap·lookup 응답·inbound 접촉 같은 입구에서 Alice에게
            노출하고, 기존 live entry나 replacement와 경쟁해야 합니다.
          </p>
          <p>
            선택된 뒤에는 자기 노드끼리만 추천하거나 정직한 후보를 숨겨 Alice의
            shortlist를 계속 자기 쪽으로 좁힙니다. 정직한 후보로 나가는 경로가
            사라졌을 때 비로소 해당 lookup의 view capture라고 부를 수 있습니다.
          </p>
          <p>
            방어도 같은 경로의 여러 문에 놓습니다. 서로 다른 bootstrap source로
            첫 표본을 만들고, prefix·방향·source가 한쪽으로 몰리지 않게 하며,
            검증된 오래된 entry를 쉽게 밀어내지 않고, full bucket의
            replacement를 제한합니다. 응답은 여러 경로에서 교차 확인하고 record
            signature와 endpoint liveness를 따로 검사합니다. 어느 한 문도 운영자
            독립성을 증명하지 못하므로 겹쳐야 합니다.
          </p>
        </div>

        <CitationBlock
          source="Marcus, Heilman & Goldberg (2018) — Low-Resource Eclipse Attacks on Ethereum’s P2P Network"
          citeKey={2}
          href="https://eprint.iacr.org/2018/236"
        >
          <p id="paper-eclipse" className="text-sm leading-6">
            이 연구는 당시 Ethereum neighbor discovery와 geth 1.8 이전 경로를
            대상으로 두 호스트·각 한 IP만으로 피해자의 연결을 고립시키는 공격을
            제시했고, 일부 대응이 geth 1.8에 반영됐다고 보고합니다. 이는 역사적
            공격 실증입니다. 당시 성공 조건·수치·취약점을 geth v1.17.10에 그대로
            적용하지 않습니다.
          </p>
        </CitationBlock>
      </section>

      <section id="geth-defense" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Geth는 새 연락처를 어떻게 확인할까?
        </h2>
        <div className="not-prose my-8">
          <AdmissionLedgerViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            앨리스(Alice)가 Geth v1.17.10을 쓴다고 하자. 버킷 한 개에 연락처를 16개, 대기 후보를 최대 10개 둔다. 처음 경로표를 구성하는 동안에는 요청하지 않았는데 먼저 접속해 온 노드를 바로 등록하지 않는다. 새 공인 IP 주소는 같은 대역에서 경로표 전체에 최대 10개, 해당 버킷에 최대 2개까지 받는다. 경로표 검사를 먼저 한다. 버킷 검사에서 거절하면 앞서 경로표에서 늘렸던 수도 되돌린다.
          </p>
          <p>
            버킷이 꽉 찼을 때는 기존 연락처를 유지하고 새 후보를 대기 명단에 올린다. 최대 10개인 대기 후보도 같은 IP 제한에 포함한다. 기존 연락처를 다시 확인해 실패하면 대기 후보 하나를 무작위로 골라 올린다. 당장 기존 노드가 밀려나는 일은 막아도 대기 후보들의 독립성까지 보장할 수는 없다.
          </p>
        </div>

        <AlgorithmBlock
          title="새 노드를 등록하거나 대기시키거나 거절하는 순서"
          input={[
            "candidate=(node ID, signed record, IP, UDP endpoint)",
            "bucket entries ≤16, replacements ≤10, table initialization state",
          ]}
          steps={[
            {
              code: "if candidate.ID == self.ID: reject(self)",
              note: "내 ID는 이웃으로 등록하지 않는다.",
            },
            {
              code: "if inbound && !initDone: reject(inbound-during-init)",
              note: "처음 경로표를 구성하는 동안에는 요청하지 않은 외부 접속을 첫 연락처로 받지 않는다.",
            },
            {
              code: "bucket = bucketFor(candidate.ID); update existing record if allowed",
              note: "이미 있는 ID는 새로 세지 않고 일련번호와 접속 주소의 변경 규칙을 적용한다.",
            },
            {
              code: "if bucket.entries == 16: tryAddReplacement(candidate); stop",
              note: "기존 연락처는 유지한다. 대기 후보도 대역별 제한과 대기 명단의 상한 10개를 지켜야 한다.",
            },
            {
              code: "if publicIP && (!tablePrefix<10 || !bucketPrefix<2): reject(ip-limit)",
              note: "내부망(LAN) 주소는 이 수량 제한에서 제외한다. 버킷 검사에서 실패하면 경로표의 수를 되돌린다.",
            },
            {
              code: "append live entry; enqueue fast revalidation",
              note: "등록만으로 지금 응답할 수 있는지는 알 수 없다. 빠른 확인 목록(fast)에 넣어 PING을 보낸다.",
            },
          ]}
          repeatUntil="fast와 slow 목록별로 노드 하나를 무작위로 골라 PING을 보낸다. 주소 기록의 일련번호가 커졌으면 새 노드 기록(ENR)을 요청한다."
          output="등록, 대기 또는 거절 결과와 거절한 단계"
        />

        <RevalidationViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            기본 <code>PingInterval</code>은 3초다. 느린 확인 목록(slow)의 간격은 그 세 배인 9초다. 이 시간은 같은 노드를 다시 확인하는 고정 주기가 아니다. 목록마다 다음 실행까지 기다릴 시간을 <code>[0, interval)</code>에서 무작위로 고른다. 실행할 때도 그 목록에서 노드 하나를 무작위로 고른다.
          </p>
          <p>
            PING이 한 번 실패했다고 항상 삭제하지는 않는다. 누적 확인 값(<code>livenessChecks</code>)을 3으로 나눈 정수 몫으로 줄이고 결과가 0 이하일 때 지운다. 응답을 받으면 1을 더한다. 검증한 노드의 접속 주소가 그대로면 slow 목록으로 옮긴다.
          </p>
        </div>

        <CalculationWalkthrough
          title="재확인에 실패했을 때 누적 확인 값의 변화"
          question="누적 확인 값이 6인 노드와 1인 노드는 왜 한 번 실패해도 결과가 다를까?"
          scope="go-ethereum v1.17.10의 table_reval.go에 있는 정수 나눗셈과 삭제 조건만 계산한다. 실제 PING의 시간 초과와 패킷 손실 확률은 포함하지 않는다."
          steps={[
            {
              label: "누적 확인 값이 6인 항목이 한 번 실패한다",
              expression: "checks = floor(6 ÷ 3)",
              result: "checks = 2, 유지",
              reason:
                "2는 0보다 크므로 유지한다. 더 빨리 다시 확인하도록 fast 목록으로 옮긴다.",
            },
            {
              label: "같은 항목이 다시 실패한다",
              expression: "checks = floor(2 ÷ 3)",
              result: "checks = 0, 삭제",
              reason:
                "연속 두 번째 실패에서 0이 되면 버킷에서 지운다. 대기 후보가 있으면 하나를 무작위로 골라 올린다.",
            },
            {
              label: "한 번 확인한 항목이 실패한다",
              expression: "checks = floor(1 ÷ 3)",
              result: "checks = 0, 삭제",
              reason:
                "누적 확인 값이 1이면 한 번 실패해도 0이 된다. 같은 실패라도 이력에 따라 결과가 달라진다.",
            },
          ]}
          conclusion="누적 확인 값이 크면 PING 한 번에 실패해도 연락처가 남을 수 있다. 실패가 이어지면 값이 빠르게 0으로 줄어든다."
          caveats={[
            "3초는 목록에 적용하는 간격이다. 모든 노드를 3초마다 검사하지는 않는다.",
            "패킷 손실과 일시적 지연도 실패로 보일 수 있다. 삭제율과 정상 노드의 접속·이탈 빈도를 함께 잰다.",
          ]}
        />

        <CitationBlock
          source="go-ethereum v1.17.10 — discovery table admission and replacement"
          citeKey={3}
          type="code"
          href={GETH_TABLE}
        >
          <p id="paper-geth-defense" className="text-sm leading-6">
            v1.17.10의 <code>table.go</code>에서 버킷 16개 자리와 대기 후보 10개, 공인 IP 대역별 버킷 2개와 경로표 10개 제한, 초기 수신 제한과 대기 명단의 상한, 무작위 승격을 확인할 수 있다. 이 버전의 규칙으로 시빌과 이클립스를 완전히 막는다고 볼 수 없다. 대역을 묶는 키의 생성 규칙은
            <a className="ml-1" href={GETH_NETSET}>
              같은 버전의 DistinctNetSet
            </a>
            에서 확인할 수 있다.
          </p>
        </CitationBlock>

        <CitationBlock
          source="go-ethereum v1.17.10 — table revalidation"
          citeKey={4}
          type="code"
          href={GETH_REVALIDATION}
        >
          <p id="source-geth-revalidation" className="text-sm leading-6">
            같은 버전의 <code>table_reval.go</code>에서 fast와 slow 목록별로 시점과 노드를 무작위로 고르는 과정을 확인할 수 있다. 실패하면 확인 값을 3으로 나누고 성공하면 1을 더한다. 새 일련번호를 확인하면 ENR을 요청한다. 3초와 9초는 목록에 쓸 기본값이고 노드별 고정 주기는 아니다.
          </p>
        </CitationBlock>
      </section>

      <section id="limits" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          주소 제한을 바꾸면 정상 사용자에게 어떤 영향이 생길까?
        </h2>
        <ShortExplainer spec={TRUST_NAT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 대역에서 받는 주소 수를 줄이면 같은 회선에서 여러 자리를 차지하는 비용이 늘어난다. 하지만 회사·학교·통신사의 주소 변환 장치(NAT)를 함께 쓰는 정상 노드도 거절될 수 있다. 반대로 한도를 높이면 접속하기 쉬워지는 만큼 한 대역에 쏠리기도 쉽다. 배포 전에 기존 설정과 새 설정에서 정상 사용자가 입는 손실과 공격자가 차지하는 비율을 함께 비교해야 한다.
          </p>
          <p>최소한 다음 세 조건을 같은 시험에 포함한다.</p>
          <ul>
            <li>한 /24의 Mallory ID 40개와 여덟 /24의 ID 40개</li>
            <li>같은 NAT 뒤의 정직한 노드 20개</li>
            <li>
              Full bucket·replacement, stale·forged ENR, PING loss와 poisoned
              seed DB 뒤 restart
            </li>
          </ul>
          <p>
            경우마다 받아들인 이유와 거절한 이유, 등록된 연락처와 대기 후보 수의 변화를 남긴다. 기존 설정과 새 설정에서 대역별·운영자별 점유율, 탐색으로 얻은 정상 후보 수, 메모리와 패킷 수의 상한을 비교한다.
          </p>
          <h3>기록을 보고 답할 수 있는 질문</h3>
          <ul>
            <li>
              Mallory가 같은 /24에서 40개 ID를 보내면 왜 버킷에 40개가 들어가지
              않는가?
            </li>
            <li>
              Mallory가 여덟 /24를 확보하면 왜 IP quota만으로는 한 버킷 장악을
              배제할 수 없는가?
            </li>
            <li>
              버킷 하나가 공격자 후보로 찼어도 왜 노드 전체 Eclipse 성공이라고
              말할 수 없는가?
            </li>
            <li>
              누적 확인 값이 <code>livenessChecks=6</code>인 노드는 한 번 실패해도 남지만 <code>checks=1</code>인 노드는 왜 바로 빠질 수 있을까?
            </li>
            <li>
              대역별 한도를 더 엄격하게 바꿨을 때 정상 사용자의 접속 시험도 필요한 이유는 무엇일까?
            </li>
          </ul>
          <p>
            지표 하나만으로 상대가 정직하다고 단정할 수 없다. ID와 IP, 응답 여부, 첫 연락처의 출처와 탐색 결과를 별도로 기록한다. 공격에 드는 비용과 정상 사용자의 접속 가능성을 함께 비교해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
