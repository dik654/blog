import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import SnappyBoundsViz from "./viz/SnappyBoundsViz";

export default function SnappyEncoding({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="snappy-encoding" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">압축한 크기와 풀었을 때의 크기를 따로 확인한다</h2>
      <SnappyBoundsViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          B352를 압축한 상태로 받았다. 지금 받은 데이터의 길이만 보고는
          압축을 푼 뒤 얼마나 많은 메모리가 필요할지 알 수 없다.
        </p>
        <p>
          Prysm v7.3.1은 먼저 압축한 입력의 크기를 확인한다.
          그다음 <code>snappy.DecodedLen</code>으로 압축을 풀었을 때의 길이를 읽는다.
          두 값이 모두 한도 안에 있어야 메모리를 할당하고 압축을 풀어 SSZ 형식으로 읽는다.
        </p>
      </div>

      <div className="not-prose my-5 flex flex-wrap items-center gap-2">
        <CodeViewButton
          onClick={() => onCodeRef("decode-gossip", codeRefs["decode-gossip"])}
        />
        <span className="text-xs text-muted-foreground">
          Prysm v7.3.1 · DecodeGossip과 DecodeSnappy가 확인하는 두 상한
        </span>
      </div>

      <ExplainedFormula
        question="원문을 최대 n바이트까지 허용한다면 압축한 입력은 얼마나 클 수 있을까?"
        idea="Snappy로 압축한 결과가 원문보다 조금 커지는 경우도 있다. 그때 필요한 여유를 더해 최대 길이를 구한 뒤, 이를 넘는 입력은 압축을 풀기 전에 거절한다."
        formula={String.raw`C_{\max}(n)=32+n+\left\lfloor\frac{n}{6}\right\rfloor`}
        mobileFormula={String.raw`\begin{aligned}C_{\max}(n)&=32+n\\&+\left\lfloor\frac{n}{6}\right\rfloor\end{aligned}`}
        annotatedFormula={String.raw`C_{\max}(n)=\underbrace{32}_{\text{고정 여유}}+\underbrace{n}_{\text{원문 상한}}+\underbrace{\left\lfloor n/6\right\rfloor}_{\text{비례 여유}}`}
        operations={[
          {
            expression: String.raw`\begin{aligned}n&=10\times1{,}048{,}576\\&=10{,}485{,}760\end{aligned}`,
            annotation: [
              "Prysm의 메인넷 설정에서 MAX_PAYLOAD_SIZE는 10 MiB다.",
              "1 MiB는 1,048,576바이트다. 먼저 단위를 바이트로 맞춘다.",
            ],
          },
          {
            expression: String.raw`\left\lfloor n/6\right\rfloor=1{,}747{,}626`,
            annotation: [
              "10,485,760을 6으로 나눈 몫이다.",
              "정수 나눗셈이라 나머지는 버린다.",
            ],
          },
          {
            expression: String.raw`\begin{aligned}&32+10{,}485{,}760\\&+1{,}747{,}626\\&=12{,}233{,}418\end{aligned}`,
            annotation: [
              "압축한 데이터 필드에 허용하는 최대 길이다.",
              "이보다 크면 Snappy 압축을 풀기 전에 거절한다.",
            ],
          },
        ]}
        terms={[
          {
            symbol: "n",
            name: "원문 상한",
            description: "압축을 푼 SSZ 데이터의 최대 바이트 수다.",
          },
          {
            symbol: String.raw`C_{\max}(n)`,
            name: "압축 입력 상한",
            description:
              "Snappy 압축 결과가 가장 클 때까지 고려한 최대 바이트 수다.",
          },
          {
            symbol: "32",
            name: "고정 여유",
            description: "원문 크기에 관계없이 더하는 바이트 수다.",
          },
          {
            symbol: String.raw`\lfloor n/6\rfloor`,
            name: "비례 여유",
            description: "원문 크기에 비례해 더하는 여유분이다.",
          },
        ]}
        assumptions={[
          "Prysm v7.3.1의 메인넷 설정인 MAX_PAYLOAD_SIZE=10 MiB를 쓴다.",
          "압축한 크기와 원문 크기를 각각 상한과 비교한다.",
          "SSZ 타입이 정한 상한이 더 작다면 그 제한도 적용한다.",
        ]}
        interpretation="12,233,418바이트는 원문 상한이 10 MiB일 때 Snappy 블록으로 받을 수 있는 최대 길이다. 실제 B352의 크기와 평소 블록 크기는 이 수치로 알 수 없다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>두 상한은 각각 어느 단계에 적용될까?</h3>
        <p>
          첫 상한은 노드가 받아서 처리할 압축 데이터의 길이를 제한한다.
          두 번째 상한은 원문을 펼칠 때 필요한 메모리를 제한한다.
          받은 데이터가 작아도 원문이 10 MiB를 넘으면 그만큼의 메모리를 할당하기 전에 멈춘다.
        </p>
        <p>
          두 상한을 통과하면 포크에 맞는 SSZ 형식으로 B352를 읽는다.
          전파할 수 있는지 알려면 서명과 제안자, 부모 블록과 슬롯이 규칙에 맞는지도 확인해야 한다.
        </p>
      </div>
    </section>
  );
}
