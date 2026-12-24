import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { QKD_BLINDING_SHORT } from "./viz/blinding.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Pirandola 외, Fundamental Limits of Repeaterless Quantum Communications (arXiv 1510.08863)",
    href: "https://arxiv.org/abs/1510.08863",
    note: "초록과 본문 PDF 일부. 비밀 키 용량 K = −log₂(1−η), 높은 손실에서 약 1.44η, 그림이 0.2 dB/km를 가정함을 확인. 이론 상한이며 장비 사양이 아님",
  },
  {
    label: "twin-field QKD 1,002 km 실험 (arXiv 2303.15795)",
    href: "https://arxiv.org/abs/2303.15795",
    note: "초록만. 점근 키 속도 펄스당 9.53×10⁻¹²(1,002 km), 유한 길이 8.75×10⁻¹²(952 km), 시스템 잡음 약 0.02 Hz",
  },
  {
    label: "위성-지상 QKD 실험 (arXiv 1707.00542)",
    href: "https://arxiv.org/abs/1707.00542",
    note: "초록만. 최대 1,200 km, 1 kHz 초과, 같은 길이 광섬유보다 최대 20자릿수 효율",
  },
  {
    label: "초소형 위성 실시간 QKD (arXiv 2408.10994)",
    href: "https://arxiv.org/abs/2408.10994",
    note: "초록만. 탑재체 약 23 kg, 이동식 지상국 약 100 kg, 한 번 통과에 최대 59만 비트. 궤도 고도와 거리는 초록에 없음",
  },
  {
    label: "상용 QKD 장치 검출기 원격 제어 (arXiv 1008.4593)",
    href: "https://arxiv.org/abs/1008.4593",
    note: "초록만. 밝은 빛으로 검출기를 제어해 흔적 없이 전체 키를 얻을 수 있음을 상용 두 종에서 보임, 눈사태 광다이오드를 쓰는 대부분의 시스템에 해당할 것이라고 저자가 적음",
  },
  {
    label: "영국 국가사이버보안센터 양자 네트워킹 기술 백서",
    href: "https://www.ncsc.gov.uk/whitepaper/quantum-networking-technologies",
    note: "2026-12-24 확인. 2025-08-05 게시, 2026-04-10 수정. 정부·군용 QKD 미지원, QKD 단독 의존 지양, 인증 제공 안 함, 복잡성과 공격 면, 양자 난수 연구 지지",
  },
  {
    label: "독일 연방정보보안청 QKD 입장문 안내 페이지",
    href: "https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Crypto/Quantum_Positionspapier.html",
    note: "2026-12-24 확인. 독일·프랑스·네덜란드·스웨덴 기관의 2024-01-26 공동 입장문이라는 사실과 한계와 과제를 분석한다는 소개만. PDF 본문은 읽지 못함",
  },
  {
    label: "중국과학원 보도자료, 장치 독립 QKD 100 km 초과와 중계기 요소 (2026-02-11)",
    href: "https://english.cas.cn/newsroom/headlines/202602/t20260212_1150828.shtml",
    note: "보도자료만. 두 노드 메모리 간 얽힘, 장치 독립 QKD 100 km 초과, 이전 기록은 수백 m. 키 속도·오류율 없음. 두 논문 원문은 열지 못함",
  },
];

/** 본문 대응: 7(blinding) → 8(agencies) → 9(use) → 10(sources) → review(prediction-questions). 숫자는 ../qkd-distance-nodes-and-device-attacks.tsx 머리 주석의 공유 숫자. */
export default function Devices() {
  return (
    <>
      <section id="blinding" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 검출기를 눈멀게 하면 증명된 프로토콜도 오류 없이 키가 샙니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            BB84의 보안 증명은 장치가 모형대로 동작한다고 가정합니다. 수신 장비의 검출기가 광자 하나에 반응한다는 가정이 대표적입니다. 실제 검출기는 모형 밖의 입력을 받으면 다르게 동작하고, 그 틈을 파고드는 것이 구현 공격입니다.
          </p>
          <p className="leading-7">
            한 연구팀은 상용 QKD 시스템 두 종에서 밝은 빛으로 검출기를 원격 제어해 흔적 없이 전체 키를 얻을 수 있음을 실험으로 보였습니다(논문 초록, 2026-12-24 확인). 저자는 눈사태 광다이오드로 단일 광자를 검출하는 대부분의 시스템에 같은 약점이 있을 것이라 적습니다.
          </p>
          <p className="leading-7">
            그림은 이런 종류의 공격이 동작하는 방식의 일반적인 설명입니다. 이 논문 본문은 이번에 읽지 않았으므로 세부 절차는 이 공격 유형의 설명이며 그 실험의 측정 조건이 아닙니다.
          </p>
        </div>
        <ShortExplainer spec={QKD_BLINDING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            핵심은 도청자가 받는 쪽에게 도청자 자신과 같은 기저로 잰 회차만 기록하게 만든다는 점입니다. 8회차를 손으로 따라가 봅시다(설명용 가정). 기저는 +와 ×이고 도청자가 모든 회차에서 자기 기저를 정해 잽니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">회차</th>
                <th className="py-2 pr-3">송신(값, 기저)</th>
                <th className="py-2 pr-3">도청자 기저</th>
                <th className="py-2 pr-3">수신 기저</th>
                <th className="py-2 pr-3">클릭</th>
                <th className="py-2">기저 비교 뒤</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">1</td><td className="py-2 pr-3">0, +</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">있음</td><td className="py-2">남음(0)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">2</td><td className="py-2 pr-3">1, +</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">있음</td><td className="py-2">송신과 기저가 달라 버림</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">3</td><td className="py-2 pr-3">1, ×</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">없음</td><td className="py-2">기록 없음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">4</td><td className="py-2 pr-3">0, ×</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">있음</td><td className="py-2">송신과 기저가 달라 버림</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">5</td><td className="py-2 pr-3">1, +</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">있음</td><td className="py-2">남음(1)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">6</td><td className="py-2 pr-3">0, +</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">없음</td><td className="py-2">기록 없음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">7</td><td className="py-2 pr-3">1, ×</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">있음</td><td className="py-2">남음(1)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">8</td><td className="py-2 pr-3">0, ×</td><td className="py-2 pr-3">+</td><td className="py-2 pr-3">×</td><td className="py-2 pr-3">없음</td><td className="py-2">기록 없음</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            수신 기저가 도청자와 같은 5개 회차(1, 2, 4, 5, 7)에서만 클릭이 있고, 기저 비교에서 송신과 맞는 1, 5, 7번만 남습니다. 이 회차에서는 송신·도청자·수신 기저가 모두 같으므로 수신 값이 송신 값과 같고 도청자도 그 값을 압니다.
          </p>
          <p className="leading-7">
            남은 3비트의 오류는 0이라 표본 검사를 통과하고, 도청자는 3비트 전부를 알고 있습니다. 평소의 가로채기-재전송 공격이 25% 오류를 남기던 것과 정반대입니다. 프로토콜의 검사는 정상인데 검사가 보는 통계가 도청자가 고른 것으로 바뀐 것입니다.
          </p>
          <p className="leading-7">
            같은 부류로 검출 시간 창을 노리는 공격, 송신기에 빛을 쏘아 반사광으로 설정을 읽는 공격이 알려져 있습니다. 대응은 검출기 동작의 감시와, 측정소를 아예 믿지 않는 MDI 방식입니다. MDI도 송신기 쪽 공격은 막지 못합니다.
          </p>
          <p className="leading-7">
            이 사례가 말하는 것은 구분입니다. 프로토콜의 보안 증명은 장치 모형이 맞다는 조건에서 성립하는 성질이고, 제품의 보안은 구현이 그 모형에 얼마나 가까운지를 검증하는 문제입니다. 일반 암호 모듈도 사정이 같지만, 그 검증 체계는 QKD가 훨씬 덜 성숙했습니다.
          </p>
        </div>
      </section>

      <section id="agencies" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 기관들이 QKD보다 PQC를 먼저 권하는 이유</h2>
        <div className={PROSE}>
          <p className="leading-7">
            영국 국가사이버보안센터의 양자 네트워킹 백서(2025-08-05 게시, 2026-04-10 수정, 2026-12-24 확인)는 정부와 군 용도의 QKD를 지원하지 않는다고 적고 양자내성암호(PQC)를 권합니다. 다른 부문에도 QKD만으로 키를 만들고 나누지 말라고 하며, QKD를 쓴 것을 전송 중 데이터 보호의 증거로 인정하지 않는다고 합니다.
          </p>
          <p className="leading-7">
            이유로 든 것은 셋입니다. QKD는 상대를 인증하지 못하므로 양자내성 서명이나 미리 나눈 대칭 키가 따로 필요합니다. 양자 부품과 고전 부품을 통합하면 보안이 더 어렵고 공격 면이 넓어집니다. 자원이 많은 공격자를 견디는 QKD를 만드는 일은 아직 열린 과제입니다.
          </p>
          <p className="leading-7">
            미국 국가안보국은 국가안보시스템에 QKD를 권하지 않으며 장치 검증, 신뢰 중계, 비용, 서비스 거부를 문제로 듭니다(기존 <Link to="/cs/crypto/quantum-key-distribution#limits">양자키분배 글</Link>이 2026-10-04에 확인). 독일·프랑스·네덜란드·스웨덴 기관은 2024-01-26에 공동 입장문을 냈지만 이 글은 소개 페이지만 읽어서 결론을 옮기지 않습니다.
          </p>
          <p className="leading-7">
            이 글의 앞 절들이 그 이유를 계산으로 받칩니다. 인증은 키를 주고받는 일과 따로이고, 거리는 신뢰 노드를 낳고, 장치는 검출기 공격으로 뚫리며, 끊기만 해도 서비스가 멈춥니다. 전용 장비와 전용 선로가 필요해 소프트웨어 갱신으로 배포할 수 없다는 점도 PQC와 가장 크게 다릅니다.
          </p>
          <p className="leading-7">
            반대편의 논리도 공정하게 적습니다. QKD를 쓰자는 쪽은 수학적 난제 가정이 없는 키 합의를 PQC와 겹쳐 쓰자고 말합니다. 맞는 말이지만, QKD는 키 합의의 수학 가정을 없애는 대신 인증, 장치, 노드라는 다른 가정을 들여옵니다. 가정이 줄어드는 것이 아니라 바뀝니다.
          </p>
        </div>
      </section>

      <section id="use" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 제안서를 읽을 때 확인할 것과 쓸 곳</h2>
        <div className={PROSE}>
          <p className="leading-7">
            앞의 계산을 모으면 사양표를 읽는 질문이 나옵니다. 거리와 키 속도가 같은 조건에서 나온 숫자인지, 직결인지 twin-field인지 신뢰 노드 구성인지, 그 키 속도가 점근 값인지 유한 길이 값인지, 광섬유 손실을 얼마로 잡았는지를 먼저 묻습니다.
          </p>
          <p className="leading-7">
            다음은 보안 쪽입니다. 신뢰 노드가 몇 개이고 누가 어떻게 지키는지, 검출기 공격에 대한 시험과 인증이 있는지, 상대 인증에 무엇을 쓰는지, 선로가 끊기거나 방해받을 때 서비스가 어떻게 되는지를 확인합니다. 인증에 양자내성 서명을 쓰면 그 서명의 계산 가정이 들어옵니다.
          </p>
          <p className="leading-7">
            쓰임새는 좁습니다. 144 kbit/s 같은 속도에서 데이터를 일회용 패드로 가릴 수는 없으므로, 대칭 암호의 키를 갈아 주는 용도가 현실적입니다. 256비트 키를 1분마다 갈아도 필요한 속도는 초당 약 4.3비트이고, 이 정도는 수십 km 구간에서 충분하다는 계산이 나옵니다(설명용 가정).
          </p>
          <p className="leading-7">
            일반 네트워크의 키 합의와 서명은 <Link to="/cs/crypto/ml-kem-and-noisy-equations">ML-KEM</Link>과 <Link to="/cs/crypto/post-quantum-signatures">양자내성 서명</Link>으로, 표준과 계열의 전체 지도는 <Link to="/cs/crypto/pqc-standards-map-and-families">양자내성암호 지도</Link>로 이어집니다. 입구 글 <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk">양자컴퓨터와 암호 위험</Link>은 왜 지금 전환을 서두르는지를 설명합니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료를 2026-12-24에 직접 열어 확인했습니다. 펄스율 초당 10억, 손실 0.2 dB/km, 8비트 키 예, 8회차 표는 설명을 위해 구성한 가정이며 측정값이 아닙니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="현장 시험의 세부, 입장문 본문, 검출기 공격의 본문, 중계기 시연의 수치는 쓰지 않았습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              428 km 현장 twin-field 시험과 위성 실험의 세부 수치는 초록 밖이라 열지 못했습니다. 4개국 기관 입장문의 본문 PDF와 독일 기관의 QKD 장치 보호 프로파일 인증 내용도 확인하지 못했습니다.
            </p>
            <p className="leading-7">
              검출기 공격 논문은 초록만 읽었고 그림의 기저별 클릭 규칙은 이 공격 유형의 일반 설명입니다. 2026-01 중계기 시연과 장치 독립 QKD는 보도자료만 읽었고 두 논문과 키 속도는 열지 못했습니다.
            </p>
            <p className="leading-7">
              상한 논문은 그림이 0.2 dB/km를 가정한다는 것까지만 확인했고 장비 사양과 비교하지 않았습니다. 사업자의 실제 제품 키 속도는 이 글이 다루지 않습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            광섬유 손실이 0.2 dB/km에서 0.25 dB/km가 되면 100 km 도착 비율은 얼마일까요? (답: 25 dB라 약 0.32%, 2절)
          </p>
          <p className="leading-7">
            펄스율이 두 배가 되면 직결 링크의 속도 상한은 어떻게 될까요? (답: 펄스당 상한은 그대로이고 초당 값이 두 배, 3절)
          </p>
          <p className="leading-7">
            신뢰 노드를 하나 더 두면 종단 키를 평문으로 아는 장비는 몇 개가 될까요? (답: 노드 수만큼 늘어납니다, 5절)
          </p>
          <p className="leading-7">
            위성이 두 지상국과 따로 키를 만든다면 위성은 종단 키를 볼까요? (답: 봅니다, 신뢰 노드와 같습니다, 6절)
          </p>
          <p className="leading-7">
            8회차 표에서 수신 기저가 도청자와 다른 회차에는 무엇이 기록될까요? (답: 클릭이 없어 기록이 남지 않습니다, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
