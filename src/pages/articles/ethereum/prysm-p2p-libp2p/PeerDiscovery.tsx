import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DISCOVERY_HEAD } from "./viz/sectionHeads.shorts";

export default function PeerDiscovery({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="peer-discovery" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        Discv5가 찾아 주는 것: 연결이 아니라 연결해 볼 후보
      </h2>
      <ShortExplainer spec={DISCOVERY_HEAD} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() =>
            onCodeRef("discovery-filter", codeRefs["discovery-filter"])
          }
        />
        <span className="self-center text-xs text-muted-foreground">
          Prysm v7.3.1의 실제 filterPeer 조건
        </span>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          N42의 ENR을 받았다고 하자. ENR의 서명이 맞으면 “N42의 discovery key를
          가진 쪽이 이 내용을 광고했다”는 것까지는 확인된다. 그러나 그 주소가 지금
          열려 있는지, libp2p PeerId가 예상과 같은지, 실제 Status도 같은 fork인지는
          아직 모른다. 그래서 이때의 N42는{" "}
          <strong>candidate, 즉 연결 후보</strong>다.
        </p>

        <h3>Prysm은 후보에서 무엇을 거를까?</h3>
        <ol>
          <li>
            IP와 TCP 또는 QUIC port를 실제 multiaddr로 바꿀 수 있어야 한다.
          </li>
          <li>이전에 bad peer로 판정한 PeerId가 아니어야 한다.</li>
          <li>
            이미 active이거나 libp2p에서 connected인 중복 후보가 아니어야 한다.
          </li>
          <li>backoff가 끝나 다시 dial할 수 있는 피어여야 한다.</li>
          <li>local ENR과 후보 ENR의 fork digest가 맞아야 한다.</li>
        </ol>
        <p>
          조건을 모두 통과하면 Prysm은 ENR, PeerId, multiaddr를 peer store에
          더하는데, 이 <code>Add</code>는 후보 정보를 기억해 두는 일일 뿐 socket이
          열린 것은 아니다. QUIC 주소와 TCP 주소가 함께 있으면 현재 source는 앞에
          놓인 QUIC 주소를 고른다.
        </p>

        <h3>같은 node ID의 ENR이 두 개라면?</h3>
        <p>
          discovery 반복자는 node ID마다 sequence number가 더 큰 ENR을 남긴다. N42의
          sequence 11과 12가 함께 보이면 12가 최신 후보인 셈이다. 다만 sequence가
          크다는 것은 안내문이 새것이라는 뜻일 뿐, 상대가 더 정직하거나 빠르다는
          뜻은 아니다. 이 주장은 뒤에서 연결과 Status 결과가 다시 확인한다.
        </p>
        <p>
          그러니 “discovery에 보였다”, “peer store에 추가됐다”, “socket이 연결됐다”,
          “합의 protocol을 쓸 수 있다”는 서로 다른 상태다. 이 넷을 섞으면 주소를
          찾는 데 성공한 비율을 실제로 쓸 수 있는 피어 수로 잘못 읽게 된다.
        </p>
      </div>
    </section>
  );
}
