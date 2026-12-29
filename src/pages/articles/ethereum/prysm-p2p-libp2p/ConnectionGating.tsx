import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import StatusHandshakeViz from "./viz/StatusHandshakeViz";

export default function ConnectionGating({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="connection-gating" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        libp2p 연결 다음의 관문, Status
      </h2>
      <StatusHandshakeViz />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() => onCodeRef("connect-peer", codeRefs["connect-peer"])}
        />
        <CodeViewButton
          onClick={() =>
            onCodeRef("connection-handler", codeRefs["connection-handler"])
          }
        />
        <CodeViewButton
          onClick={() =>
            onCodeRef("status-validation", codeRefs["status-validation"])
          }
        />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          후보 N42에 dial할 때 Prysm은 먼저 자기 자신이거나 이미 bad인 PeerId가
          아닌지 확인하고, <code>maxDialTimeout</code> 안에서{" "}
          <code>host.Connect</code>를 부른다. libp2p host는 설정에 따라 TCP나 QUIC
          transport를 쓰는데, TCP에서는 Noise로 상대 PeerId를 인증한 뒤 stream
          multiplexer를 준비하고 QUIC에서는 TLS 1.3으로 인증하며 stream 다중화는
          QUIC 자체가 맡는다. 여기까지 성공해도 합의 protocol 쪽에서 보는 Prysm의 상태는
          아직<strong> Connecting</strong>이다. libp2p 연결만으로는 Connected 피어가
          되지 못하고 Status까지 통과해야 한다.
        </p>

        <h3>Status를 먼저 보내는 쪽: outbound와 inbound</h3>
        <p>
          우리가 먼저 건 outbound 연결에서는 Prysm이 N42에게 Status request를
          보낸다. 돌아온 응답을 decode해
          <strong>
            {" "}
            fork digest, 지나치게 미래인 head slot, finalized epoch와 finalized
            root
          </strong>
          를 local chain과 비교하고, 이 검사에 성공해야 connection state를
          Connected로 올린다.
        </p>
        <p>
          상대가 먼저 건 inbound 연결에서는 상대가 Status request를 시작해야 한다.
          현재 Prysm source는 최대 10초를 기다렸다가 chain state가 기록되지 않았거나
          갱신되지 않았으면 Goodbye를 보내며 연결을 닫는다. 확인하는 질문은 양쪽이
          같고 먼저 묻는 쪽만 다르다.
        </p>

        <h3>암호화까지 했는데 Status가 왜 필요할까</h3>
        <p>
          보안 handshake(TCP는 Noise, QUIC은 TLS 1.3)가 확인해 주는 것은 PeerId의 주인과 암호화 통로까지라서, 그 PeerId가
          어느 Ethereum network와 fork를 따르는지는 알 수 없다. Status에 wrong
          fork나 local finalized chain과 모순되는 root가 담겨 오면 protocol상 대화할
          수 없는 상대이므로, 피어 점수 평균이 좋아지기를 기다리지 않고 terminal
          오류로 처리한다.
        </p>
        <p>
          거꾸로 Status를 통과했다고 N42가 앞으로 보내는 block이 모두 유효하다는
          보증이 되지는 않는다. Connected는 “합의 메시지를 주고받아도 된다”는 권한일
          뿐이다. gossip message와 Req/Resp response는 하나하나 별도의 검증기를 다시
          거치고, 그 결과가 다음 절의 peer score와 bad 판정에 들어간다.
        </p>

        <h3>연결 수와 들어오는 속도는 앞에서 제한한다</h3>
        <p>
          현재 Prysm의 connection gater는 시작 전의 inbound를 거절하고, IP별
          leaky-bucket, inbound·전체 peer limit, CIDR allow/deny filter를 적용한다.
          이 gate가 Status의 chain 검사를 대신하지는 않는다. 앞의 gate는 연결
          자원을 지키고, Status는 protocol 호환성을 확인한다.
        </p>
      </div>
    </section>
  );
}
