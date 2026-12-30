import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REACH_SHORT } from "./viz/reach.shorts";
import { ORDER_SHORT } from "./viz/order.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: S(overview, 선 한 줄의 주문) → 5(reach-code, 그림 A 이름에서 거리·커넥터 읽기). 숫자는 조립 파일 머리 주석. */
export default function Intro() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 랙과 랙을 잇는 케이블 한 가닥을 주문하려면?</h2>
        <ShortExplainer spec={ORDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            리프 스위치에서 두 랙 건너 있는 서버까지 400G 선 한 줄을 주문한다고 해 보자. 장바구니에는 구리 케이블, 양끝에 모듈이 붙은 광 케이블, 모듈 두 개와 광섬유 한 가닥이 모두 후보로 올라오고, 값 차이는 조금이 아니라 여러 배까지 벌어진다.
          </p>
          <p className="leading-7">
            그래서 고르는 순서를 정해 두고 따라간다. 먼저 모듈 이름이 거리와 커넥터를 어떻게 말하는지 읽고, 그 거리가 손실 예산으로 실제 닿는지 손으로 확인한 다음, 선 길이를 기준으로 구리와 능동 케이블 중 무엇이 맞는지 가린다.
          </p>
          <p className="leading-7">
            그 뒤로는 포트 하나를 둘이나 넷으로 쪼개는 분기와 호환 광의 지원 문제, 속도와 거리에 따라 움직이는 값을 보고, 마지막으로 망이 죽었을 때 닿는 콘솔 선에 이른다.
          </p>
          <p className="leading-7">
            앞 글 <Link to="/cs/cloud/dc-network-equipment-field-guide#optics">데이터센터 네트워크 장비 실물 편의 광 모듈 절</Link>이 틀과 거리를 한 번에 훑었다면, 여기서는 그 절을 선 한 줄 단위로 깊이 푼다. 사양은 공급자 데이터시트에서 직접 열어 본 값만 쓰고, 가격은 2026-12-25에 본 표시가를 배수와 비율로만 옮겼으며, 판매 목록에서 읽은 값은 그렇게 밝혀 두었다. 한국 내 가격은 찾지 못했다.
          </p>
        </div>
      </section>

      <section id="reach-code" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 모듈 이름에서 전송 거리와 커넥터를 확인한다</h2>
        <ShortExplainer spec={REACH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            QDD-400G-DR4-S 같은 이름은 앞에서부터 틀(QDD는 QSFP-DD), 속도(400G), 거리 코드(DR4), 공급자 꼬리표(S)를 차례로 적은 것이다. 선을 고를 때 읽어야 하는 것은 이 가운데 거리 코드인데, 글자는 도달 거리를 뜻하고 뒤의 숫자는 레인 수다.
          </p>
          <p className="leading-7">
            Cisco의 400G 광 모듈 데이터시트 표를 그대로 읽으면 DR4가 단일 모드 500m, FR4가 2km, LR4가 10km이고, 같은 400G인데 다중 모드로 가는 SR8은 OM4에서 100m다. 단일 모드 쪽은 글자가 올라갈수록 거리가 늘지만 다중 모드는 한 단계 위에서 거리가 확 줄어든다는 점을 눈여겨볼 만하다.
          </p>
          <p className="leading-7">
            커넥터는 거리 글자에서 거의 따라온다. DR4는 레인마다 가닥이 따로 있는 병렬형이라 MPO-12 APC 커넥터를 쓰고 12가닥 중 8가닥(송신 넷, 수신 넷)이 살아 있는 반면, FR4와 LR4는 파장 넷을 한 가닥에 섞는 대신 LC 2심 한 쌍이면 되며, SR8은 MPO-16 APC를 쓴다.
          </p>
          <p className="leading-7">
            연마 방식도 이름만큼 중요하다. Cisco 표는 DR4·SR8과 100G PSM4에 APC 패치 코드를 요구하고, 나머지 100G 모듈(SR4, LR4, CWDM4)은 PC나 UPC를 쓰는 것으로 적었다. 앞 글에서 말한 &quot;섞으면 안 된다&quot;는 주의가 바로 이 줄이어서, 케이블 주문서에는 연마 방식 칸이 따로 있어야 한다.
          </p>
          <p className="leading-7">
            100G 쪽도 같은 규칙이다. 같은 Cisco 표에서 SR4는 MPO-12로 OM3 70m와 OM4 100m, LR4는 LC로 10km, CWDM4는 LC로 2km, PSM4는 MPO-12로 500m였고, 10G는 SFP-10G-SR이 OM3 300m와 OM4 400m, SFP-10G-LR이 10km였다.
          </p>
        </div>
        <RefTable
          caption="공급자 데이터시트에서 열어 본 도달 거리와 커넥터(Cisco 100G·400G 광 모듈 표, 10G SFP 표, 2026-12-25 확인)"
          head={["모듈", "광섬유", "도달 거리", "커넥터"]}
          rows={[
            ["10G SR / LR", "다중 모드 / 단일 모드", "OM3 300m, OM4 400m / 10km", "LC"],
            ["100G SR4", "다중 모드", "OM3 70m, OM4 100m", "MPO-12"],
            ["100G CWDM4 / LR4", "단일 모드", "2km / 10km", "LC 2심"],
            ["100G PSM4", "단일 모드", "500m", "MPO-12 APC 패치 코드"],
            ["400G DR4", "단일 모드", "500m", "MPO-12 APC"],
            ["400G FR4 / LR4", "단일 모드", "2km / 10km", "LC 2심(PC·UPC)"],
            ["400G SR8", "다중 모드", "OM4 100m, OM3 70m", "MPO-16 APC"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            800G는 글을 쓰는 시점에 공급자 데이터시트를 열지 못해 표에서 뺐다. 판매 목록에는 DR8이 500m, 2×FR4가 2km로 적혀 있었지만 목록의 제품 설명일 뿐이라 같은 방식으로 읽지는 않았다.
          </p>
          <p className="leading-7">
            거리가 길수록 안전하다고 생각하기 쉽지만, 이 표의 거리는 &quot;이 경로가 허용 손실을 넘지 않을 때 닿는다&quot;는 조건부 숫자다. 그 조건이 얼마나 빡빡한지 다음 절에서 손으로 세어 보자. 기본 원리와 고장 났을 때 포트와 모듈부터 보는 순서는 <Link to="/cs/cloud/network-fault-isolation#port-up">포트는 Up인데 통신이 안 될 때</Link>가 다룬다.
          </p>
        </div>
      </section>
    </>
  );
}
