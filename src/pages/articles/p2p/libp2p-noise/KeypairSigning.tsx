import ExplainedFormula from "@/components/ui/explained-formula";
import BindingCheckViz from "./viz/BindingCheckViz";

export default function KeypairSigning() {
  return (
    <section id="keypair-signing" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">서명으로 확인한 PeerId를 밥의 ID와 대조한다</h2>
      <BindingCheckViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          양쪽은 각각 새 Noise 고정 키 쌍을 만든다. 명세가 정한 접두어 뒤에 고정 공개 키의 바이트를 붙이고 장기 libp2p 신원 개인 키로 서명한다. 핸드셰이크 메시지에 신원 공개 키와 서명을 함께 싣는다.
        </p>
        <p>
          받는 쪽은 서명을 확인한 뒤 신원 공개 키에서 PeerId를 구한다. Noise가 실제로 확인한 PeerId와 보호된 입출력 통로를 돌려주면 연결을 요청한 상위 계층이 이 ID를 주소에서 얻은 밥의 ID와 비교한다.
        </p>
      </div>
      <ExplainedFormula
        question="받은 Noise 고정 공개 키는 어느 PeerId에 속할까?"
        idea={<>서명에는 용도를 구분하는 접두어와 Noise 고정 공개 키의 정확한 바이트가 들어간다. 받는 쪽은 메시지에 담긴 신원 공개 키로 서명을 확인하고 그 키에서 PeerId를 구한다.</>}
        formula={String.raw`\begin{aligned}m &= \texttt{prefix}\,\|\,s_{noise}\\
\sigma &= \operatorname{Sign}_{sk_{id}}(m)\\
v &= \operatorname{Verify}_{pk_{id}}(m,\sigma)\\
p_{observed} &= \operatorname{PeerId}(pk_{id})\\
\operatorname{noise\_accept} &\iff v\\
\operatorname{target\_accept} &\iff p_{observed}=p_{target}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
m = \texttt{prefix}\,\|\,s_{noise}\\
\sigma = \operatorname{Sign}_{sk_{id}}(m)\\
v = \operatorname{Verify}_{pk_{id}}(m,\sigma)\\
p_{observed} = \operatorname{PeerId}(pk_{id})\\
\operatorname{noise\_accept} \iff v\\
\operatorname{target\_accept}\iff\\
p_{observed}=p_{target}
\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}m &= \underbrace{\texttt{prefix}}_{\text{domain 분리}}\,\|\,\underbrace{s_{noise}}_{\text{이번 채널의 static key}}\\
\sigma &= \underbrace{\operatorname{Sign}_{sk_{id}}(m)}_{\text{장기 identity가 승인}}\\
v &= \underbrace{\operatorname{Verify}_{pk_{id}}(m,\sigma)}_{\text{payload의 key로 검사}}\\
p_{observed} &= \underbrace{\operatorname{PeerId}(pk_{id})}_{\text{같은 key에서 유도}}\\
\operatorname{noise\_accept} &\iff \underbrace{v}_{\text{Noise가 검증}}\\
\operatorname{target\_accept} &\iff \underbrace{p_{observed}=p_{target}}_{\text{상위 dial이 비교}}\end{aligned}`}
        operations={[
          { expression: String.raw`\texttt{prefix}\,\|\,s_{noise}`, annotation: ["명세가 정한 접두어에", "Noise 고정 공개 키 바이트를 그대로 이어 붙임", "다른 용도 서명과 혼동 방지"] },
          { expression: String.raw`\operatorname{Sign}_{sk_{id}}(m)`, annotation: ["장기 libp2p 신원 개인 키로 서명", "이 신원과 Noise 고정 키의 관계 증명"] },
          { expression: String.raw`\operatorname{Verify}_{pk_{id}}(m,\sigma)`, annotation: ["전달받은 신원 공개 키로 검증", "실패하면 연결 즉시 종료"] },
          { expression: String.raw`\operatorname{noise\_accept}\iff v`, annotation: ["Noise가 고정 키에 대한 서명을 검증", "신원 공개 키로 PeerId를 계산해 반환"] },
          { expression: String.raw`p_{observed}=p_{target}`, annotation: ["연결 요청에 있던 밥의 ID와", "실제 상대의 PeerId를 대조", "다르면 요청한 연결로 넘기지 않음"] },
        ]}
        terms={[
          { symbol: "s_{noise}", name: "Noise static public key", description: "이번 연결의 키 교환에 쓰는 Noise 고정 공개 키다." },
          { symbol: "sk_{id}, pk_{id}", name: "libp2p identity keypair", description: "장기 신원과 서명을 담당하는 libp2p 키 쌍이다." },
          { symbol: String.raw`\sigma`, name: "identity signature", description: "신원 개인 키로 정해진 바이트열에 서명한 값이다." },
          { symbol: "v", name: "signature verification result", description: "같은 메시지와 신원 공개 키로 서명을 확인한 결과다. 참 또는 거짓을 갖는다." },
          { symbol: "p_{observed}", name: "observed PeerId", description: "검증한 신원 공개 키에서 얻은 실제 상대의 PeerId다." },
          { symbol: "p_{target}", name: "target PeerId", description: "주소나 상위 정책에서 기대한 밥의 PeerId다." },
        ]}
        assumptions={[
          "정해진 서명 알고리즘과 PeerId 계산 규칙을 따르고 공개 키를 모호하지 않게 인코딩해야 한다.",
          "핸드셰이크의 암호화와 해시 상태에 신원 정보를 포함한다. 검증에 실패하면 즉시 연결을 닫는다.",
          "PeerId가 맞으면 그 노드의 키를 갖고 있음을 확인할 수 있다. 서비스 이용 권한과 상대의 신뢰도는 따로 판단한다.",
        ]}
        interpretation="Noise는 서명을 확인해 실제 상대의 PeerId를 반환한다. 연결을 요청한 상위 계층이 이 값을 밥의 ID와 대조한다. 두 검사를 모두 통과한 채널만 요청한 상대와의 보안 연결로 넘길 수 있다."
      />
    </section>
  );
}
