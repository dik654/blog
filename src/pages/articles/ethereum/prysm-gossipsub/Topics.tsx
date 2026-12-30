import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOPIC } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";

export default function Topics({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="topics" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">주제 이름을 보고 B352를 읽을 형식을 고른다</h2>
      <ShortExplainer spec={TOPIC} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          B352에 붙은 주제 이름은{" "}
          <code className="wrap-anywhere">/eth2/&lbrace;fork digest&rbrace;/beacon_block/ssz_snappy</code>
          형태다.
        </p>
        <p>
          앞쪽의 포크 구분자(fork digest)는 적용할 규칙을,
          가운데 <code>beacon_block</code>은 비콘 블록이라는 메시지 종류를 알려 준다.
          끝의 <code>ssz_snappy</code>는 SSZ로 기록하고 Snappy로 압축했다는 뜻이다.
        </p>
        <p>
          Prysm은 이 주제를 구독할 때 먼저 검사 함수를 등록한다. 실제로 B352가
          도착하면 그 주제에 맞는 형식을 고른 뒤 받은 데이터를 읽는다.
        </p>
      </div>

      <div className="not-prose my-5 flex flex-wrap items-center gap-2">
        <CodeViewButton
          onClick={() =>
            onCodeRef("subscribe-topic", codeRefs["subscribe-topic"])
          }
        />
        <CodeViewButton
          onClick={() => onCodeRef("decode-pubsub", codeRefs["decode-pubsub"])}
        />
        <span className="text-xs text-muted-foreground">
          Prysm v7.3.1 · 주제를 구독하고 수신한 자료의 Go 타입을 고르는 부분
        </span>
      </div>

      <ExplainedFormula
        question="같은 beacon_block이라도 포크나 네트워크에 따라 주제를 어떻게 구별할까?"
        idea="포크 버전과 제네시스 검증자 루트를 ForkData로 묶는다. 아래 식은 이때 얻는 해시값의 앞 4바이트를 구분자로 쓰는 과정을 간략히 나타낸다. 받은 알림에서는 주제 이름에 적힌 값을 읽는다."
        formula={String.raw`d_f=\operatorname{SHA256}(\operatorname{SSZ}(v_f,g))_{0:4}`}
        mobileFormula={String.raw`\begin{gathered}d_f=\\\operatorname{SHA256}(\operatorname{SSZ}(v_f,g))_{0:4}\end{gathered}`}
        annotatedFormula={String.raw`d_f=\operatorname{SHA256}(\underbrace{\operatorname{SSZ}(v_f,g)}_{\text{포크 버전과 제네시스 루트}})_{0:4}`}
        operations={[
          {
            expression: String.raw`\operatorname{SSZ}(v_f,g)`,
            annotation: [
              "현재 포크 버전과 제네시스 검증자 루트를 묶는다.",
              "포크 버전이나 네트워크에 따라 입력이 달라진다.",
            ],
          },
          {
            expression: String.raw`\operatorname{SHA256}(\cdot)_{0:4}`,
            annotation: [
              "32바이트 해시값에서 앞 4바이트를 골라 주제 이름에 넣는다.",
              "메시지가 갈 곳을 구별하는 값이다. 블록은 따로 검증한다.",
            ],
          },
        ]}
        terms={[
          {
            symbol: "d_f",
            name: "포크 다이제스트",
            description: "주제 이름에 들어가는 4바이트 포크 구분자다.",
          },
          {
            symbol: "v_f",
            name: "포크 버전",
            description: "그 에포크에 적용되는 4바이트 버전이다.",
          },
          {
            symbol: "g",
            name: "제네시스 검증자 루트",
            description: "비콘 네트워크를 구분하는 32바이트 루트다.",
          },
          {
            symbol: "0{:}4",
            name: "앞 네 바이트",
            description: "해시값에서 주제 이름에 넣을 부분이다.",
          },
        ]}
        assumptions={[
          "노드의 시계와 포크 일정이 해당 네트워크의 설정과 맞아야 한다.",
          "메시지 이름과 끝의 /ssz_snappy도 정확히 맞아야 한다.",
          "4바이트 구분자가 일치해도 서명과 부모 블록, 상태의 유효성은 별도로 검사한다.",
        ]}
        interpretation="주제를 확인하면 데이터를 어떤 형식으로 읽을지 알 수 있다. B352의 내용이 합의 규칙에 맞는지는 아직 모른다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>포크가 바뀌면 왜 읽을 형식도 다시 고를까?</h3>
        <p>
          이름이 같은 <code>beacon_block</code>이라도 포크에 따라 블록 본문에
          들어가는 필드가 달라진다. Prysm은 주제에서 구분자를 꺼내 포크 일정과 대조한다.
          맞는 버전을 찾으면 그 버전의 <code>SignedBeaconBlock</code> 타입을 고른다.
          알 수 없는 구분자라면 최신 타입이라고 짐작해 읽지 않는다.
        </p>
        <p>
          검증자의 표나 동기화 위원회 메시지, 데이터 열에는 하위 네트워크 번호가
          붙어 주제가 더 잘게 나뉜다. 어떤 주제를 구독할지는 맡은 임무와 포크 일정에
          따라 달라질 수 있다. 주제가 맞더라도 메시지는 합의 규칙에 따라 검사해야 한다.
        </p>
      </div>
    </section>
  );
}
