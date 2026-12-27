import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SILICON_SHORT } from "./viz/silicon.shorts";
import { NAMES_SHORT } from "./viz/names.shorts";
import { EDGE_SHORT } from "./viz/edge.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 4(silicon, 그림 B 같은 칩 다른 상표) → 5(model-names, 그림 C 해독) → 6(edge-router, 경로 110만과 라이선스 상한). */
export default function Silicon() {
  return (
    <>
      <section id="silicon" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 상표보다 칩을 먼저 보는 이유</h2>
        <ShortExplainer spec={SILICON_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            스위치의 포트와 표와 버퍼는 대부분 스위치 칩이 정한다. 머천트 실리콘은 여러 장비 회사가 사다 쓰는 칩이라 상표가 달라도 칩이 같으면 하드웨어가 닮고, 상표가 같아도 칩이 다르면 동작이 달라진다.
          </p>
          <p className="leading-7">
            한 칩 공급자의 제품 목록은 칩을 세 갈래로 나눈다. Trident는 VXLAN과 ACL 같은 표가 풍부한 리프용, Tomahawk는 표는 작아도 포트가 많은 스파인과 AI 백엔드용, Jericho는 외부 메모리로 표와 버퍼를 늘려 깊은 버퍼와 큰 경로표가 필요한 경계 라우터와 섀시용이다.
          </p>
          <p className="leading-7">
            세대는 처리 용량으로 알아본다. 12.8 Tbps면 Trident 4나 Spectrum-3, 25.6 Tbps면 Tomahawk 4, 51.2 Tbps면 Tomahawk 5나 Spectrum-4이고 102.4 Tbps가 최신이다.
          </p>
          <p className="leading-7">
            NVIDIA의 Spectrum은 자사 스위치에만 들어가 800G 이상의 적응 라우팅 같은 기능이 자사 NIC와 묶인다. Cisco는 자체 칩(Cloud Scale, Silicon One)을 쓰되 데이터시트에 칩 이름까지는 적지 않는다. 칩별 AI 기능 차이는 <Link to="/cs/gpu/ethernet-ai-fabric-cases">이더넷 AI 망 사례</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            그러면 칩이 같으면 하드웨어도 같다는 말은 어디까지 맞을까? 한 화이트박스 공급자의 48×25G + 8×100G 제품은 Trident 3 칩에 2 Tbps라고 적고 한 대에 올릴 수 있는 NOS를 9종(SONiC, OcNOS, PicOS, ArcOS 등) 나열한다. 하드웨어와 NOS가 따로 팔리는 구조이고, 같은 포트 구성이 Cisco, Juniper, Arista, HPE에 각각 있는 셈이다.
          </p>
          <p className="leading-7">
            값을 나란히 놓으면 이 구조가 보인다. 같은 포트 구성에서 화이트박스 본체(ONIE만 탑재)를 1로 두면 한 상표 제품이 약 2.2배, 다른 상표가 약 2.2배, 또 다른 상표가 약 4.7배로 표시됐는데, 전원과 팬과 기본 기능을 어디까지 포함한 값인지 같다는 보장이 없어 근삿값으로만 읽어야 한다. 그래도 차이가 하드웨어가 아니라 NOS, 지원, 보증, 유통에 붙은 값이라는 점은 분명하다.
          </p>
          <p className="leading-7">
            다만 이 읽기에는 한계가 있다. 모델과 칩의 대응은 공급자 데이터시트에 대부분 적혀 있지 않아 2차 자료로 추정할 수밖에 없다(한 상표 800G 계열이 Tomahawk 5라는 설명도 공급자 백서에서만 봤다).
          </p>
          <p className="leading-7">
            같은 칩이어도 버퍼 설정과 부하 분산과 텔레메트리는 NOS가 열어 주기 때문에 같은 SONiC 설정이 칩마다 같은 동작을 낸다고 장담하지 못한다. 모델명은 결국 칩 위에 무엇이 쌓였는지에 대한 약속이라, 다음 절에서 읽는 법을 본다.
          </p>
        </div>
      </section>

      <section id="model-names" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 주문 번호에 압축된 포트 구성</h2>
        <ShortExplainer spec={NAMES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Arista의 DCS-7050SX3-48YC8-F를 조각내면 7050은 리프 계열, SX3의 S는 SFP 포트이고 X3는 세대, 48YC8은 25G(Y) 48개에 100G(C) 8개, 끝의 F는 포트 쪽 흡기 방향이다.
          </p>
          <p className="leading-7">
            계열 숫자 자체가 자리를 말한다. 7010은 1G 관리, 7020은 1~25G, 7050은 리프, 7060은 100~800G 고밀도, 7280은 깊은 버퍼, 7500·7800은 섀시이고, 계열 뒤 글자는 X가 얕은 버퍼, R이 깊은 버퍼다.
          </p>
          <p className="leading-7">
            다른 공급자도 같은 글자를 쓴다. Juniper의 QFX5120-48Y는 25G 48개에 100G 8개이고 32C는 100G 32개, 32CD는 400G 32개, 64OD는 OSFP 800G 64개다.
          </p>
          <p className="leading-7">
            Cisco의 N9K-C93180YC-FX3는 포트 글자 YC가 25G 하향과 100G 상향이고, 93180은 48×25 + 6×100 = 1,800G를 10G 단위로 적은 값으로 읽힌다. 다만 Cisco 쪽 읽기는 공식 명명 문서가 아니라 포트 표와 맞춰 본 추정이다.
          </p>
          <p className="leading-7">
            끝 글자는 공급자마다 제각각이다. Arista는 -F(앞→뒤)와 -R(뒤→앞), Cisco는 본체가 아니라 팬·전원 번호의 PI(포트 쪽 흡기)와 PE(포트 쪽 배기), Juniper는 AFO와 AFI, HPE는 FB와 BF를 쓴다.
          </p>
          <p className="leading-7">
            Juniper의 AFO는 airflow out이라 포트 쪽 배기로 읽기 쉽지만 실제로는 포트 쪽 흡기여서 Arista의 -F와 같은 방향이다. 그러니 이름보다 포트 쪽이 찬 통로인지로 맞춰서 주문한다.
          </p>
        </div>
        <RefTable
          caption="같은 포트 구성(48×25G + 8×100G)을 부르는 이름"
          head={["공급자", "모델 표기", "읽는 곳"]}
          rows={[
            ["Arista", "DCS-7050SX3-48YC8-F", "48YC8 = 25G 48 + 100G 8, F = 앞→뒤 바람"],
            ["Juniper", "QFX5120-48Y-AFO2", "48Y = 25G 48(+100G 8), AFO = 포트 쪽 흡기"],
            ["Cisco", "N9K-C93180YC-FX3", "YC = 25G 하향·100G 상향(추정), FX3 = 칩 세대"],
            ["HPE Aruba", "CX8360-48Y6C", "48Y6C = 25G 48 + 100G 6"],
            ["Edgecore", "AS7326-56X", "56 = 48 + 8 포트, 새 이름 DCS203"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            NVIDIA의 SN5610은 첫 자리가 칩 세대(2는 Spectrum, 5는 Spectrum-4, 6은 Spectrum-6)이고, 광 모듈은 틀-속도-거리·레인 순서로 QSFP28-100G-SR4처럼 적는다.
          </p>
          <p className="leading-7">
            방화벽은 FortiGate의 FG-200G처럼 숫자가 등급이다. Palo Alto는 PA-400에서 PA-7000으로 갈수록, 같은 백의 자리 안에서는 뒤 두 자리가 클수록 상위다. Cisco, Fortinet, NVIDIA 쪽 규칙은 공식 명명 문서를 열지 못해 포트 표에 맞춰 본 추정이다.
          </p>
        </div>
      </section>

      <section id="edge-router" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 경계 라우터와 경로표의 크기</h2>
        <ShortExplainer spec={EDGE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            경계 라우터는 통신사, 인터넷 교환점, 다른 데이터센터와 BGP로 경로를 주고받으며 속도와 매체가 다른 회선을 받는 자리라서, 사양 첫 줄이 전체 인터넷 경로표를 담을 수 있느냐다. 2026-12-25 한 관측점에서 IPv4 활성 경로(FIB)는 약 110만(1,095,658개), 전체 경로(RIB)는 약 327만이었다.
          </p>
          <p className="leading-7">
            그러니 경로 수가 110만 초반인 장비는 여유가 없고, 200만을 담는 장비는 (200 − 110) ÷ 200 = 약 45%, 179만이면 약 39%의 여유가 있다. 경로가 늘어나는 쪽이라 이 여유가 얼마나 오래갈지는 이 글이 말하지 못한다.
          </p>
          <p className="leading-7">
            하드웨어 수치와 라이선스 상한은 따로 봐야 한다. Arista의 한 계열은 하드웨어가 200만 이상(R3K는 500만 이상)을 담지만 기능 묶음에 따라 25만 6천(FLX-Lite)이나 200만(FLX)으로 막히므로 주문서의 라이선스 줄이 곧 사양이다. Cisco의 한 계열은 179만이라고 적으면서도 검증 규모 안내서를 따로 확인하라고 한다.
          </p>
          <p className="leading-7">
            전체 경로표가 꼭 필요한지부터 묻는 것도 방법이다. 회선이 한두 개라 나가는 길이 하나로 정해진다면 기본 경로만 받아도 되고, 그 판단 기준은 <Link to="/cs/cloud/ip-addressing-arp-routing-basics#ospf-bgp">OSPF와 BGP</Link>에 있다.
          </p>
          <p className="leading-7">
            필요하다면 Juniper의 MX와 ACX, Cisco의 8000과 ASR·NCS, Nokia의 7750 SR 같은 라우터 계열이 있고, 깊은 버퍼 스위치(Arista 7280R3, 7020R4)를 라우터로 쓰는 선택도 데이터시트에 인터넷 피어링 용도로 적혀 있다.
          </p>
          <p className="leading-7">
            가격은 본체와 포트·기능 라이선스, 보안 피드 구독이 따로 움직인다. 한 공급자는 800G 포트 단위 영구 라이선스를 팔며 3년 기간제가 영구의 약 83%였고, 다른 라우터는 클라우드 데이터센터 기능 라이선스를 3년과 5년으로 팔았다. 라우터 본체는 대부분 공개 판매가 없이 견적 요청이었고 한국 내 가격은 찾지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
