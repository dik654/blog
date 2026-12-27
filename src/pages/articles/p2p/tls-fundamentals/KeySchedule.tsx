import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import TLSKeyScheduleViz from "./viz/TLSKeyScheduleViz";
import TLSKeyUpdateViz from "./viz/TLSKeyUpdateViz";

export default function KeySchedule() {
  return (
    <section id="key-schedule" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        키 스케줄은 방향과 시점, 용도에 따라 키를 나눈다
      </h2>
      <div className="not-prose my-8">
        <TLSKeyScheduleViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          사례의 X25519 output을 그대로 모든 암호 연산에 쓰면 한 용도의 key
          노출이나 protocol confusion이 다른 용도까지 번질 수 있습니다.
        </p>
        <p>
          HKDF(HMAC-based Extract-and-Expand Key Derivation Function)는 입력 재료에서 고르게 분포하는 의사 난수 키를 추출한다. 이어서 용도를 나타내는 이름과 협상 기록을 반영해 비밀값을 따로 만든다. 클라이언트와 서버, 핸드셰이크와 애플리케이션 데이터에 쓸 비밀값이 각각 다르고 연결 재개용도 따로 있다. 예를 들어 <code>c hs traffic</code>은 클라이언트의 핸드셰이크용이고 <code>s ap traffic</code>은 서버의 애플리케이션 데이터용이다.
        </p>
      </div>
      <ExplainedFormula
        question="같은 ECDHE 비밀값에서 용도별 키를 어떻게 나눌까?"
        idea={
          <>
            HKDF-Extract는 솔트(salt)와 입력 재료를 받아 의사 난수 키(PRK)를 만든다. HKDF-Expand-Label은 여기에 프로토콜과 용도를 나타내는 이름, 협상 기록의 해시를 반영해 필요한 길이의 값을 만든다.
          </>
        }
        formula={String.raw`\begin{aligned}
PRK &= \operatorname{HKDF\!\text{-}Extract}(salt,IKM),\\
S_{role,phase} &= \operatorname{HKDF\!\text{-}Expand\!\text{-}Label}
(PRK,label,H(T),L),\\
K &= \operatorname{ExpandLabel}(S_{role,phase},\text{"key"},\varnothing,L_K).
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
PRK = \operatorname{HKDF\!\text{-}Extract}\\
(salt,IKM),\\
S_{role,phase} \\= \operatorname{HKDF\!\text{-}Expand\!\text{-}Label}\\
(PRK,label,H(T),L),\\
K = \operatorname{ExpandLabel}\\
  \quad(S_{role,phase},\text{"key"},\varnothing,L_K).
\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}
PRK &= \underbrace{\operatorname{HKDF\!\text{-}Extract}(salt,IKM)}_{\text{균일한 PRK로 압축}},\\
S_{role,phase} &= \operatorname{HKDF\!\text{-}Expand\!\text{-}Label}
\\
&\quad(PRK,\underbrace{label}_{\text{용도·방향}},\underbrace{H(T)}_{\text{transcript}},L),\\
K &= \underbrace{\operatorname{ExpandLabel}(S_{role,phase},\text{"key"},\varnothing,L_K)}_{\text{AEAD key로 분리}}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`\operatorname{HKDF\!\text{-}Extract}(salt,IKM)`,
            annotation: [
              "입력은 PSK, ECDHE 공유 비밀값 또는 0",
              "솔트와 HMAC을 써서 의사 난수 키 추출",
              "ECDHE 결과를 곧바로 키로 쓰지 않음",
            ],
          },
          {
            expression: String.raw`\operatorname{HKDF\!\text{-}Expand\!\text{-}Label}
(PRK,label,H(T),L)`,
            annotation: [
              "같은 PRK로도 용도별 이름에 따라",
              "c hs traffic과 s ap traffic 구분",
              "H(T)는 이번 핸드셰이크의 기록을 반영",
            ],
          },
          {
            expression: String.raw`\operatorname{ExpandLabel}(S_{role,phase},\text{"key"},\varnothing,L_K)`,
            annotation: [
              '방향과 단계에 맞는 비밀값에서 출발',
              "“key”로 AEAD 키를 L_K 바이트만큼 생성",
              "“iv”로 같은 비밀값에서 별도 IV 생성",
            ],
          },
        ]}
        terms={[
          {
            symbol: "IKM",
            name: "input keying material",
            description:
              "단계에 따라 PSK, ECDHE 공유 비밀값 또는 0을 넣는다.",
          },
          {
            symbol: "PRK",
            name: "pseudorandom key",
            description: "Extract의 결과다. 다음 단계인 Expand에서 키로 쓴다.",
          },
          {
            symbol: "label",
            name: "domain-separation label",
            description:
              "클라이언트와 서버, 핸드셰이크와 애플리케이션 데이터 등 방향과 용도를 구분한다.",
          },
          {
            symbol: "H(T)",
            name: "transcript context",
            description: "지금까지 주고받은 핸드셰이크 메시지의 해시다.",
          },
          {
            symbol: "L, L_K",
            name: "output lengths",
            description: "선택한 해시와 AEAD에 필요한 바이트 수다.",
          },
        ]}
        assumptions={[
          "HMAC과 선택한 해시가 안전하고 이름, 문맥, 길이를 RFC 9846에 맞춰 인코딩해야 한다.",
          "Forward secrecy는 fresh (EC)DHE를 실제로 사용하고 ephemeral private key를 보호·폐기한 handshake에서만 기대할 수 있습니다.",
          "PSK-only mode와 0-RTT early data는 full (EC)DHE handshake와 같은 forward-secrecy·anti-replay 속성을 주지 않습니다.",
        ]}
        interpretation="같은 PRK라도 label이 c hs traffic과 s ap traffic으로 다르면 별도 secret이 나옵니다. 이 분리는 키가 우연히 같지 않게 하는 encoding 계약이며, 약한 PSK나 유출된 endpoint memory를 자동으로 복구해 주는 장치는 아닙니다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>비밀값은 세 단계를 거쳐 나뉜다</h3>
        <p>
          Early Secret은 PSK 또는 0에서 출발한다. 이 예시에서는 ECDHE 결과를 반영해 Handshake Secret을 얻고 여기서 핸드셰이크 키를 만든다. 이어서 Master Secret에서 애플리케이션 데이터용 비밀값과 외부 제공용(exporter), 연결 재개용(resumption master secret) 비밀값이 갈라진다.
        </p>
      </div>
      <div className="not-prose my-8">
        <TLSKeyUpdateViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          KeyUpdate는 현재 application traffic secret에서 다음
          세대를 만들고 이전 세대를 지운 뒤 과거 레코드를 보호합니다. 그러나
          현재 secret을 얻은 공격자는 이후 세대도 계산할 수 있습니다. 미래
          데이터를 다시 안전하게 만들려면 비대칭 키 교환을 포함한 새
          핸드셰이크와 새 연결이 필요합니다.
        </p>
        <div
          id="paper-rfc5869"
          className="scroll-mt-24 border-l border-primary/50 pl-4"
        >
          <p className="text-xs font-bold text-primary">명세 읽기 · RFC 5869</p>
          <p>
            RFC 5869는 HKDF의 기본 연산인 Extract와 Expand를 정의한다. TLS 1.3에서 각 단계의 이름을 붙여 키를 나누는 구조는 RFC 9846이 이 연산을 바탕으로 정한다.
          </p>
          <CitationBlock
            source="IETF RFC 5869 — HMAC-based Extract-and-Expand Key Derivation Function"
            citeKey={3}
            href="https://www.rfc-editor.org/rfc/rfc5869.html"
          >
            Extract는 입력 재료로 PRK를 만들고 Expand는 이를 바탕으로 문맥에 맞는 키 재료를 만든다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
