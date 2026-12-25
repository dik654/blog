import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import MerkleProofViz from "./viz/MerkleProofViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(options) → 6(mtc) → 7(elsewhere). 숫자는 ../pq-certificates-and-signature-size.tsx 머리 주석. */
export default function Options() {
  return (
    <>
      <section id="options" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 대응은 큰 서명을 받아들이기, 기다리기, 구조 바꾸기의 셋입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 그냥 ML-DSA로 가는 것입니다. 양 끝을 내가 통제하는 곳, 곧 사설 인증 기관, 서비스 사이의 상호 TLS, 내부망의 서버 인증은 클라이언트를 한꺼번에 갱신할 수 있어서 14,724바이트를 감당하기만 하면 됩니다.
          </p>
          <p className="leading-7">
            TLS에서 ML-DSA를 쓰는 규격(draft-ietf-tls-mldsa)은 2026-09-11자 06판이 RFC 편집 대기열에 있고 정보 제공용 문서로 예정되어 있습니다. X.509 쪽 규격인 RFC 9881이 이미 표준 트랙이라, 사설 환경은 두 문서를 합쳐 지금도 구성할 수 있습니다.
          </p>
          <p className="leading-7">
            둘째는 더 작은 서명을 기다리는 것입니다. 하지만 인증 기관과 브라우저의 일정이 몇 해 단위로 움직이고, 표준이 된 뒤에도 구현과 인증에 시간이 걸립니다. 그동안 기존 서명만 쓰면 양자컴퓨터가 올 때 인증서가 위조될 수 있다는 위험이 남습니다.
          </p>
          <p className="leading-7">
            셋째는 구조를 바꾸는 것입니다. 서명이 다섯 개나 필요한 것은 인증서 사슬과 투명성 증거가 각자 서명을 달기 때문인데, 이 서명들을 해시 경로 하나로 바꾸자는 제안이 있습니다. 다음 절이 그 동작을 작은 예로 풉니다.
          </p>
          <p className="leading-7">
            기존과 양자내성을 함께 묶는 방법도 있습니다. RFC 10073(2026-11, 표준 트랙)은 ML-DSA와 RSA·ECDSA·Ed25519·Ed448 중 하나를 한 서명으로 묶는 합성 서명을 정의하며, 한쪽이 깨져도 다른 쪽이 남는 대신 두 서명의 바이트가 더해집니다.
          </p>
        </div>
      </section>

      <section id="mtc" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 서명 대신 포함 증명을 보내는 인증서는 해시 20개로 충분합니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 제안은 Merkle Tree Certificates(draft-ietf-plants-merkle-tree-certs)로, 09판이 2026-12-02자이고 작업 그룹 최종 검토 중인 초안입니다. 인증 기관은 발급한 인증서들을 해시 나무에 넣어 공개 기록으로 남기고, 인증서 하나는 서명 대신 나무 안에 있다는 증명을 담습니다.
          </p>
          <p className="leading-7">
            나무는 해시 함수로 쌓은 이진 나무입니다. 잎 하나가 한 인증서이고 위로 갈수록 자식 둘의 해시를 이어 해시한 값이 올라가 맨 위에 루트가 하나 남습니다. 루트를 아는 사람은 잎이 나무에 있는지를 형제 해시들만으로 확인할 수 있습니다.
          </p>
          <p className="leading-7">
            잎이 8개인 작은 예를 봅시다. 5번 잎(번호는 0부터)이 들어 있다는 증명은 같은 쌍의 4번 잎 해시, 6·7번 잎을 합친 해시, 0~3번 잎을 합친 해시의 셋입니다. 5번 잎에서 시작해 이 셋을 차례로 이어 해시하면 루트가 나와야 합니다. 증명의 길이는 나무 높이이므로 log₂ 8 = 3개입니다.
          </p>
        </div>
        <MerkleProofViz />

        <CalculationWalkthrough
          title="계산 장부 · 포함 증명의 크기"
          question="나무에 인증서가 2의 20제곱 개(약 105만 개) 들어 있다면 포함 증명은 몇 바이트이고 ML-DSA-44 서명 하나와 어떻게 다른가요?"
          scope="해시 값은 32바이트(SHA-256급)로 가정합니다. 초안은 포함 증명이 최대 ceil(log₂ n)개 해시라고 적습니다. 나무의 크기와 해시 길이는 설명용 값입니다."
          steps={[
            {
              label: "증명의 해시 개수",
              expression: "ceil(log₂ 1,048,576)",
              result: "20개",
              reason: "잎이 두 배가 될 때마다 증명이 해시 하나씩만 늘어납니다.",
            },
            {
              label: "증명의 크기",
              expression: "20 × 32",
              result: "640바이트",
              reason: "해시 20개를 이어 붙인 길이입니다.",
            },
            {
              label: "ML-DSA-44 서명 하나",
              expression: "고정",
              result: "2,420바이트",
              reason: "서명은 한 개의 크기가 이미 증명의 3배가 넘습니다.",
            },
            {
              label: "초안이 꼽은 세 서명",
              expression: "3 × 2,420",
              result: "7,260바이트",
              reason: "초안 서론이 로그 증거 둘과 리프 서명 하나가 ML-DSA-44에서 더하는 양으로 적은 값이고 ML-DSA-65에서는 9,927바이트입니다.",
            },
          ]}
          conclusion="포함 증명은 나무가 100만 개를 넘어도 640바이트이고, 서명 세 개의 7,260바이트와 한 자릿수 배 차이가 납니다."
          caveats={["나무가 커져도 증명이 길어지는 것은 해시 한 개씩뿐이라는 점이 이 방식의 핵심입니다.", "초안의 실제 인증서 크기 추정은 이 글이 읽은 부분 밖에 있어 640바이트는 단순 계산입니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            대가는 클라이언트가 미리 알고 있어야 하는 것이 생긴다는 점입니다. 초안은 인증서 종류를 둘로 나눕니다. 독립형은 포함 증명과 인증 기관 및 공동 서명자의 서명을 함께 싣고, 기준점 상대형은 클라이언트가 미리 받아 둔 나무 일부에 대한 증명만 싣고 서명이 아예 없습니다.
          </p>
          <p className="leading-7">
            그래서 초안 초록은 서명을 완전히 없애는 최적화를 선택 사항으로 두고, 최신 상태를 유지하는 클라이언트에게만 해당한다고 단서를 답니다. 그렇지 못한 클라이언트에는 서명이 든 독립형이 필요하다고 읽히므로 전환은 한 번에 끝나지 않습니다.
          </p>
          <p className="leading-7">
            이 방식은 아직 표준이 아닙니다. 초안이 9판까지 올라왔다고 해서 브라우저나 인증 기관이 언제 쓸지가 정해진 것은 아니고, 이 글은 그 일정을 확인하지 못했습니다. 지금의 판단에는 구조 변경이 가능한 방향이라는 정도로만 씁니다.
          </p>
        </div>
      </section>

      <section id="elsewhere" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 같은 문제는 DNS 응답, 토큰, 펌웨어 서명에서도 나옵니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            서명이 큰 문제는 TLS에만 있지 않습니다. DNS 응답에 서명을 싣는 DNSSEC에서는 서명 하나가 2,420바이트이면 MTU 1,500바이트 안의 UDP 한 패킷(가정)에 서명 하나도 담기지 않아, 조각화나 TCP 재시도가 필요해집니다.
          </p>
          <p className="leading-7">
            서명이 달린 토큰을 HTTP 헤더에 싣는 경우도 있습니다. 서명 2,420바이트를 base64로 쓰면 3,228글자(base64는 3바이트를 4글자로 쓰므로 4/3배를 올림한 값)로 늘어나고 헤더 크기 상한은 서버와 중간 장비마다 달라서, 쓰는 환경에서 상한을 확인해야 합니다.
          </p>
          <p className="leading-7">
            부트 롬과 펌웨어 검증 키는 사정이 다릅니다. 현장에서 갱신할 수 없는 키는 기존 서명 알고리즘으로 박혀 있고, 서명 횟수가 적고 검증기가 작아야 해서 상태를 가진 해시 서명 같은 다른 선택지가 나옵니다. 이 문제는 다음 글의 목록 조사에서 &ldquo;바꿀 수 없는 것 먼저&rdquo;로 다룹니다.
          </p>
          <p className="leading-7">
            블록체인에서는 서명이 블록 공간과 직접 닿습니다. ERC-4337 계정의 ML-DSA-44 서명 검증은 <Link to="/cs/blockchain/pq-account">양자내성 계정 글</Link>이 다룹니다. 서명 크기가 수십 배가 되면 합치거나 증명으로 압축하는 방향이 나오는 이유가 여기 있습니다.
          </p>
        </div>
      </section>
    </>
  );
}
