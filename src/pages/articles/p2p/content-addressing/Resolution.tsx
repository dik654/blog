import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import DnsLinkChainViz from "./viz/DnsLinkChainViz";
import ResolutionViz from "./viz/ResolutionViz";

export default function Resolution() {
  return (
    <section id="resolution" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        프로젝트 이름은 그대로 두고 새 루트는 어떻게 찾을까?
      </h2>
      <div className="not-prose my-8">
        <ResolutionViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <strong>IPNS와 DNSLink를 쓰면 같은 이름 아래에서 최신 CID를 가리키는 경로만 바꿀 수 있다.</strong>{" "}
          이름을 해석할 때는 누가 어떤 CID를 최신이라고 알렸는지 살핀다. 블록을 받은 뒤에는 실제 바이트가 그 CID와 맞는지 검증한다.
        </p>
        <p>
          프로젝트 v1의 <code>C_root1</code>은 그대로 남아 있고, lib.rs를 고친 v2에는 <code>C_root2</code>가 생겼다. 같은 IPNS 이름으로 찾은 레코드 중 seq 7은 C_root1, seq 8은 C_root2를 가리킨다고 하자. 먼저 그 이름에 맞는 키로 서명을 확인하고 만료되지 않은 후보만 남긴다. 둘 다 통과하면 순번이 높은 seq 8을 고른다.
        </p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>IPNS에서 순번과 유효 기간, TTL을 구별하는 법</h3>
        <p>
          IPNS 이름은 공개 키를 직렬화한 뒤 얻은 멀티해시다. 현재는 <code>libp2p-key</code> 코덱을 쓰는 CIDv1로 이름을 표기한다.
        </p>
        <p>
          서명으로는 해당 키의 소유자가 레코드를 만들었는지 확인하고, 순번(sequence)으로는 유효한 후보의 버전을 비교할 수 있다. 유효 기간(validity)은 만료 시점을 뜻한다. TTL은 이름 해석기가 다시 조회할 때까지 얼마나 오래 결과를 캐시에 보관할지 알려 주는 참고값이다.
        </p>
        <AlgorithmBlock
          title="seq 7과 seq 8에서 C_root2를 고르는 순서"
          input={[
            "IPNS 이름 /ipns/k51…",
            "후보 A는 seq=7 → C_root1, 후보 B는 seq=8 → C_root2",
          ]}
          steps={[
            {
              code: "decode candidate; enforce record_size <= 10 KiB",
              note: "먼저 레코드의 구조와 크기 제한을 확인한다.",
            },
            {
              code: "derive_public_key(name); verify_signatureV2(data)",
              note: "분산 해시 테이블(DHT)에서 읽은 값도 이름에 맞는 키로 서명을 검증해야 한다.",
            },
            {
              code: "reject if validity_expired(candidate)",
              note: "순번이 높아도 만료된 레코드는 후보에서 뺀다.",
            },
            {
              code: "best = max(valid_candidates, key=sequence)",
              note: "검증을 통과한 후보 가운데 seq 8을 고른다.",
            },
            {
              code: "cache_until_ttl_hint; resolve(best.value)",
              note: "TTL이 지나면 더 최신 레코드가 있는지 다시 확인한다.",
            },
            {
              code: "fetch(C_root2); verify_each_block_by_cid()",
              note: "경로를 확인한 뒤에도 각 블록의 바이트를 검증한다.",
            },
          ]}
          output="유효한 최신 경로 /ipfs/C_root2와 검증을 마친 DAG 블록들"
        />

        <h3>DNSLink에서 경로를 바꿀 권한은 누구에게 있을까?</h3>
        <p>
          DNSLink에서는 <code className="[overflow-wrap:anywhere]">_dnslink.docs.example</code>의 TXT 레코드를 읽어 <code className="[overflow-wrap:anywhere]">dnslink=/ipfs/C_root2</code> 같은 경로를 얻는다. IPNS에서는 해당 이름의 개인 키가 필요하지만 이 경로를 바꾸려면 DNS 영역을 운영할 권한이 있어야 한다. DNSSEC 사용 여부, 이름 해석기와 캐시 정책, 도메인 복구 절차는 따로 살펴야 한다.
        </p>
      </div>
      <DnsLinkChainViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          DNSLink가 다른 DNSLink나 IPNS 경로를 가리킬 수도 있다. 게이트웨이는 경로의 뒷부분을 보존하고 이름을 따라가는 횟수에 한도를 둬야 한다. 최종 CID를 얻어도 블록을 받으려면 제공자를 찾아야 한다. 블록을 받으면 각각의 CID와 대조할 차례다.
        </p>

        <h3>CID와 서명만으로 확인할 수 없는 것</h3>
        <ul>
          <li>
            제공자가 다른 바이트를 보내면 CID를 대조해 걸러 낼 수 있다. 하지만 아무도 블록을 보내지 않으면 파일을 받을 수 없다.
          </li>
          <li>
            IPNS 개인 키가 유출되면 권한이 없는 사람도 유효한 새 레코드에 서명할 수 있다. 키 교체와 복구 방침이 필요한 이유다.
          </li>
          <li>
            이름 해석기의 캐시에 TTL 동안 이전 값이 남아 있을 수 있다. 배포를 확인할 때는 이름을 해석하는 단계와 파일을 받는 단계를 따로 측정한다.
          </li>
        </ul>
      </div>
      <CitationBlock
        source="IPFS Standards — IPNS Record and Protocol"
        citeKey={3}
        href="https://specs.ipfs.tech/ipns/ipns-record/"
      >
        <p id="paper-ipns-spec" className="text-sm leading-6">
          2025-02-28자 IPNS 규격에서 공개 키로 만든 이름, signatureV2, 순번과 유효 기간, TTL, 레코드 크기 한도 10 KiB를 확인했다. 경로 탐색과 검증의 역할을 구분하며, 특정 라우터가 언제나 최신 레코드를 준다고 가정하지 않는다.
        </p>
      </CitationBlock>
      <CitationBlock
        source="IPFS Standards — DNSLink Gateway Specification"
        citeKey={4}
        href="https://specs.ipfs.tech/http-gateways/dnslink-gateway/"
      >
        <p id="paper-dnslink-spec" className="text-sm leading-6">
          DNSLink 이름을 따라 최종 루트까지 갈 때 경로를 보존하고 반복 횟수를 제한하는 규칙을 따랐다. 이 규격만으로 DNS 영역의 보안이나 파일의 가용성까지 보장되지는 않는다.
        </p>
      </CitationBlock>
    </section>
  );
}
