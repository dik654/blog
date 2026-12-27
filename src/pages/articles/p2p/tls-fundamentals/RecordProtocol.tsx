import ExplainedFormula from "@/components/ui/explained-formula";
import TLSRecordViz from "./viz/TLSRecordViz";
import TLSNonceXorViz from "./viz/TLSNonceXorViz";

export default function RecordProtocol() {
  return (
    <section id="record-protocol" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        레코드마다 순번을 바꿔 데이터를 보호한다
      </h2>
      <div className="not-prose my-8">
        <TLSRecordViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          AEAD(Authenticated Encryption with Associated Data)는 암호화로 평문을 숨기고 인증 태그로 내용이 바뀌었는지 확인한다. 이 두 기능을 한 번에 쓸 수 있다.
        </p>
        <p>
          TLS 1.3은 핸드셰이크에서 비밀값을 방향별로 만든다. 송신자와 수신자는 같은 순번을 따라 레코드마다 다른 값인 논스(nonce)를 만든다. 헤더는 그대로 보이지만 추가 인증 데이터로 포함하므로 내용과 함께 변경 여부를 확인할 수 있다.
        </p>
      </div>
      <div className="not-prose my-8">
        <TLSNonceXorViz />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          예시의 서버가 지금 키로 보내는 여섯 번째 보호 레코드는 순번이 <code>i=5</code>다. 0부터 세기 때문이다. 서버는 64비트로 나타낸 5의 왼쪽에 0을 채워 12바이트로 만든 뒤 AES‑GCM에 쓰는 12바이트 초기화 벡터(IV)와 XOR한다.
        </p>
      </div>
      <ExplainedFormula
        question="같은 키로 여러 레코드를 보낼 때 논스를 어떻게 구분할까?"
        idea={
          <>
            핸드셰이크에서 얻은 고정 IV에 레코드마다 늘어나는 순번을 같은 길이로 맞춰 XOR한다. 방향마다 키와 IV, 순번을 따로 관리하므로 양쪽이 같은 순번을 써도 각자 다른 키와 IV를 쓴다.
          </>
        }
        formula={String.raw`\begin{aligned}
N_i &= IV \oplus \operatorname{leftpad}_{ivlen}(\operatorname{uint64be}(i)),\\
E_i &= \operatorname{AEAD\!\text{-}Encrypt}(K,N_i,A_i,P_i),\\
P_i &= \text{content}\,\|\,\text{inner type}\,\|\,\text{zero padding}.
\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
N_i = IV\oplus\operatorname{leftpad}_{ivlen}\\
  \quad(\operatorname{uint64be}(i)),\\
E_i = \operatorname{AEAD\!\text{-}Encrypt}\\
  \quad(K,N_i,A_i,P_i),\\
P_i = \text{content}\,\|\,\text{inner type}\\
  \quad\|\,\text{zero padding}.
\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}
N_i &= \underbrace{IV}_{\text{방향별 고정 IV}} \oplus \underbrace{\operatorname{leftpad}_{ivlen}(\operatorname{uint64be}(i))}_{\text{64bit 순번을 IV 길이에 맞춤}},\\
E_i &= \operatorname{AEAD\!\text{-}Encrypt}(K,N_i,\underbrace{A_i}_{\text{인증만 하는 header}},\underbrace{P_i}_{\text{숨길 내용}}),\\
P_i &= \underbrace{\text{content}\,\|\,\text{inner type}\,\|\,\text{zero padding}}_{\text{진짜 type은 암호문 안에}}.
\end{aligned}`}
        operations={[
          {
            expression: String.raw`IV \oplus \operatorname{leftpad}_{ivlen}(\operatorname{uint64be}(i))`,
            annotation: [
              "순번은 네트워크 바이트 순서로 64비트",
              "왼쪽에 0을 채워 IV 길이에 맞춘 뒤 XOR",
              "12바이트 IV와 순번 5로 여섯 번째 논스 계산",
            ],
          },
          {
            expression: String.raw`\operatorname{AEAD\!\text{-}Encrypt}(K,N_i,A_i,P_i)`,
            annotation: [
              "같은 K를 써도 레코드마다 N_i가 달라짐",
              "암호문과 인증 태그를 합친 E_i 생성",
              "헤더 A_i는 밖에서 보이지만 함께 인증",
            ],
          },
          {
            expression: String.raw`\text{content}\,\|\,\text{inner type}\,\|\,\text{zero padding}`,
            annotation: [
              "바깥쪽 유형은 application_data",
              "실제 내용 유형은 평문에서 내용 뒤에 배치",
              "패딩은 길이 패턴만 완화",
            ],
          },
        ]}
        terms={[
          {
            symbol: "i",
            name: "record sequence number",
            description:
              "지금 쓰는 키에서 0부터 하나씩 늘어나는 레코드 순번이다.",
          },
          {
            symbol: "IV, K",
            name: "traffic IV and key",
            description:
              "방향별 비밀값에서 HKDF로 얻은 IV와 AEAD 키다. 이 예시에서 AES-GCM의 IV는 12바이트다.",
          },
          {
            symbol: "N_i",
            name: "per-record nonce",
            description:
              "같은 키를 쓰는 동안 레코드마다 달라야 하는 논스다.",
          },
          {
            symbol: "A_i",
            name: "associated data",
            description:
              "TLSCiphertext 헤더처럼 외부에서 보이며 인증 태그로 무결성을 확인할 바이트다.",
          },
          {
            symbol: "E_i",
            name: "AEAD encrypted record",
            description:
              "암호문에 AEAD가 덧붙인 인증 태그까지 포함한 encrypted_record다.",
          },
        ]}
        assumptions={[
          "같은 K에서는 순번을 다시 쓰지 않는다. 키 사용 한도에 이르기 전에 KeyUpdate를 하거나 연결을 끝낸다.",
          "수신자는 인증 태그 검증에 실패한 평문을 애플리케이션에 넘기지 않는다.",
          "Padding은 길이 정보를 줄일 수 있지만 packet timing과 완전한 traffic shape까지 숨기지는 않습니다.",
        ]}
        interpretation="이 사례에서 i=5는 여섯 번째 레코드입니다. 64-bit 값 5를 12바이트로 왼쪽 0 채움한 뒤 서버 쓰기 IV와 XOR합니다. 키가 바뀌면 순번은 다시 0이 되지만 IV와 키도 함께 바뀌어야 합니다. 스냅샷 복원처럼 순번만 되돌리고 같은 키를 재사용하면 nonce가 겹칠 수 있습니다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>헤더와 전송 시각은 밖에서도 보인다</h3>
        <p>
          TLS 1.3으로 보호한 레코드의 바깥쪽 내용 유형은 application_data로 보인다. 실제 내용 유형은 암호문 안에 있다. 레코드 길이와 전송 시각, 양 끝점의 IP 주소 같은 정보는 남는다.
        </p>
        <p>
          Padding은 길이 패턴을 완화하는 대신 bandwidth 비용이 듭니다.
          일정하지 않은 padding 정책은 오히려 fingerprint가 될 수도 있습니다.
        </p>
      </div>
    </section>
  );
}
