import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(wire) → 4(combine). 숫자는 ../hybrid-key-exchange-tls-ssh.tsx 머리 주석. */
export default function Wire() {
  return (
    <>
      <section id="wire" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. TLS 1.3에서는 key_share 안에 1,216바이트와 1,120바이트가 실립니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            TLS 1.3의 클라이언트는 첫 메시지(ClientHello)에 자기가 지원하는 키 교환 그룹의 목록과, 그중 하나 이상에 대한 공개값(key_share)을 함께 보냅니다. 그룹마다 이름과 2바이트 번호가 있고, 서버는 목록에서 하나를 골라 같은 그룹의 값으로 답합니다.
          </p>
          <p className="leading-7">
            하이브리드는 새 그룹으로 들어옵니다. 그 그룹의 key_share는 두 알고리즘의 값을 정해진 순서로 이어 붙인 한 덩어리입니다. 2026-08에 표준 트랙 문서가 된 RFC 10024가 세 그룹을 정의하며, 아래 바이트 수는 그 문서 4.1절과 4.2절의 문장입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">그룹 이름</th>
                <th className="py-2 pr-3">번호</th>
                <th className="py-2 pr-3">클라이언트 값</th>
                <th className="py-2 pr-3">서버 값</th>
                <th className="py-2">권장 표시</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">X25519MLKEM768</td>
                <td className="py-2 pr-3">0x11EC</td>
                <td className="py-2 pr-3">1,216 = 1,184 + 32</td>
                <td className="py-2 pr-3">1,120 = 1,088 + 32</td>
                <td className="py-2">예</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">SecP256r1MLKEM768</td>
                <td className="py-2 pr-3">0x11EB</td>
                <td className="py-2 pr-3">1,249 = 65 + 1,184</td>
                <td className="py-2 pr-3">1,153 = 65 + 1,088</td>
                <td className="py-2">아니오</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">SecP384r1MLKEM1024</td>
                <td className="py-2 pr-3">0x11ED</td>
                <td className="py-2 pr-3">1,665 = 97 + 1,568</td>
                <td className="py-2 pr-3">1,665 = 1,568 + 97</td>
                <td className="py-2">아니오</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            숫자는 두 부분으로 읽습니다. 1,184와 1,088은 ML-KEM-768의 공개키와 암호문 크기이고(<Link to="/cs/crypto/ml-kem-and-noisy-equations#comparison">ML-KEM 글의 9절</Link>), 32·65·97은 각각 X25519, P-256, P-384 쪽 공개값입니다. 비대칭인 이유는 KEM에서 클라이언트가 공개키를 보내고 서버가 그 키로 만든 캡슐을 돌려주기 때문입니다.
          </p>
          <p className="leading-7">
            두 비밀의 크기도 문서가 정합니다. X25519MLKEM768에서는 ML-KEM 비밀 32바이트와 X25519 비밀 32바이트로 64바이트이고, 다른 두 그룹은 P-256 쪽이 32바이트, P-384 쪽이 48바이트라서 각각 64바이트와 80바이트입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 키 교환이 선로에 올리는 바이트"
          question="X25519만 쓸 때와 X25519MLKEM768을 쓸 때, 한 번의 키 교환에서 오가는 공개 값은 몇 바이트씩 다른가요?"
          scope="공개값만 셉니다. TLS 기록 헤더, 확장 헤더, 나머지 필드는 세지 않습니다. 크기는 RFC 10024 4.1·4.2절의 값입니다."
          steps={[
            {
              label: "X25519만",
              expression: "32 + 32",
              result: "64바이트",
              reason: "클라이언트 값 32바이트와 서버 값 32바이트입니다.",
            },
            {
              label: "하이브리드 클라이언트 값",
              expression: "1,184 + 32",
              result: "1,216바이트",
              reason: "ML-KEM-768 공개키 1,184바이트에 X25519 값 32바이트를 이어 붙입니다.",
            },
            {
              label: "하이브리드 서버 값",
              expression: "1,088 + 32",
              result: "1,120바이트",
              reason: "ML-KEM-768 암호문 1,088바이트에 X25519 값 32바이트를 이어 붙입니다.",
            },
            {
              label: "합계와 배율",
              expression: "(1,216 + 1,120) ÷ 64",
              result: "2,336바이트, 36.5배",
              reason: "공개값만 비교한 배율이라 전체 핸드셰이크의 증가 비율이 아닙니다.",
            },
          ]}
          conclusion="키 교환의 공개값은 64바이트에서 2,336바이트로 36.5배가 되고, 늘어난 2,272바이트의 대부분이 ML-KEM 쪽입니다."
          caveats={["서버 인증서와 서명은 이 계산에 들어 있지 않고 전환되지도 않았습니다.", "ClientHello가 X25519 값을 따로 한 번 더 싣는 구성은 1,216에 32를 더해 계산합니다(5절)."]}
        />
      </section>

      <section id="combine" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 두 비밀은 이어 붙이기만 하면 되고, 순서는 그룹마다 정해져 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            두 공유 비밀을 하나로 합치는 방법은 단순합니다. RFC 9954(2026-07, 설계 원칙 문서)는 두 비밀을 이어 붙여 TLS 1.3 키 유도 과정에서 기존 ECDHE 비밀이 들어가던 자리에 넣고, 길이 필드 같은 것은 더하지 않는다고 정합니다.
          </p>
          <p className="leading-7">
            이어 붙이기만으로 충분한 이유는 TLS 1.3의 키 유도가 핸드셰이크 전체의 기록을 해시에 넣어 쓰기 때문입니다. 문서는 이 구성이 알려진 결합 방식의 안전성 증명과 맞는다고 적되, 조건을 하나 붙입니다. 알고리즘의 공유 비밀 길이가 고정이어야 합니다.
          </p>
          <p className="leading-7">
            순서는 그룹마다 다릅니다. X25519MLKEM768은 ML-KEM 비밀이 앞이고 SecP256r1MLKEM768과 SecP384r1MLKEM1024는 타원곡선 비밀이 앞입니다. 이름의 앞뒤와 이어 붙이는 순서가 같지 않은 것이 구현에서 가장 쉽게 틀리는 곳입니다.
          </p>
          <p className="leading-7">
            SSH는 다른 방식을 씁니다. RFC 10042(2026-08, 정보 제공용 문서)는 ML-KEM 비밀과 타원곡선 비밀을 고정 길이 바이트열로 이어 붙인 뒤 해시한 값 K를 교환 해시에 넣어, 거기서 SSH의 키들을 파생합니다. 프로토콜의 기존 키 유도 모양에 맞춘 것입니다.
          </p>
          <p className="leading-7">
            NIST도 이 조합을 인정합니다. IR 8547은 두 비밀을 합치는 일반 구성에서 한쪽 입력이 승인된 알고리즘에서 나오면 되고 다른 쪽은 승인되지 않은 출처여도 된다고 적습니다. 그래서 X25519를 포함한 하이브리드도 규정 안에서 쓸 수 있습니다.
          </p>
        </div>
      </section>
    </>
  );
}
