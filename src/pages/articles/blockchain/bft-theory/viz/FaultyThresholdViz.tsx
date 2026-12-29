import { DistributedFrame, Ledger } from "../../distributed-systems/viz/DistributedVizPrimitives";

export default function FaultyThresholdViz() {
  return (
    <DistributedFrame
      eyebrow="Quorum arithmetic"
      title="n=4, f=1이면 인증서마다 3표가 필요하고 적어도 1명의 정직한 사람이 겹친다"
      description="두 인증서에 각각 3표가 있다면 서명자가 최소 2명 겹친다. 비잔틴 장애를 일으킬 수 있는 사람은 최대 1명이므로 겹친 서명자 중 적어도 1명은 정직하다."
      note="교집합만으로는 안전성을 보장할 수 없다. 정직한 사람이 모순된 인증서에 서명하지 않도록 단계와 잠금, 서명에 관한 규칙도 필요하다."
    >
      <Ledger columns={2} items={[
        { label: "Qx", title: "x certificate", body: "{A,B,D}가 x에 투표했다고 가정한다.", example: "|Qx|=3" },
        { label: "Qy", title: "y certificate", body: "{B,C,D}가 y에 투표했다고 가정한다.", example: "|Qy|=3" },
        { label: "intersection", title: "두 signer가 겹침", body: "{B,D} 두 명이 두 인증서에 모두 들어간다.", example: "3+3−4=2=f+1" },
        { label: "honest overlap", title: "최소 한 명은 honest", body: "장애는 최대 한 명이므로 B와 D가 모두 비잔틴 장애를 일으킬 수는 없다.", example: "honest signer refuses conflict" },
      ]} />
    </DistributedFrame>
  );
}
