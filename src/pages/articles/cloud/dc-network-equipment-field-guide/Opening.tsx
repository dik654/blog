import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OVERVIEW_SHORT } from "./viz/overview.shorts";
import { SLOTS_SHORT } from "./viz/slots.shorts";
import { SPECS_SHORT } from "./viz/specs.shorts";
import { AIRFLOW_SHORT } from "./viz/airflow.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: S(overview, 모델명 한 줄과 일곱 칸) → B(slots, 그림 A 자리별 구분) → 4(switch-specs, 사양 여섯 줄). 숫자는 조립 파일 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 견적서의 모델명 한 줄에서 무엇을 알 수 있을까?</h2>
        <ShortExplainer spec={OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            견적서에 DCS-7050SX3-48YC8-F라는 줄이 있고 서버 20대짜리 랙이면 이게 두 대 필요하다는 것까지는 알겠는데, 정작 이 문자열이 25G 포트 48개와 100G 포트 8개, 그리고 앞에서 뒤로 부는 바람을 뜻한다는 건 읽어 보기 전에는 모른다. 같은 구성의 다른 상표 장비는 값이 몇 배씩 다르게 적혀 있기까지 하다.
          </p>
          <p className="leading-7">
            그래서 데이터센터에서 실제로 쓰는 네트워크 장비를 일곱 칸(서버 NIC, 리프, 스파인, 경계 라우터, 방화벽과 ADC, 관리 스위치, 선마다 양끝에 꽂는 광 모듈과 DAC)으로 나눠 놓고, 칸마다 모델명이 무엇을 말하는지와 값이 어디서 벌어지는지를 따라가 보려 한다.
          </p>
          <p className="leading-7">
            값이 벌어지는 곳은 결국 세 군데로 모인다. 칩 위에 얹힌 NOS와 지원 계약, 선 수에 비례해 늘어나는 광 모듈, 해마다 청구되는 보안 구독인데, 본체 사양만 견주면 이 셋이 통째로 빠진다.
          </p>
          <p className="leading-7">
            값은 모두 2026-12-25에 공개 판매 페이지와 공급자 데이터시트에서 본 표시가를 자릿수와 배수로만 옮겼고, 정가인지 판매점 표시가인지 호환 제품인지 중고인지는 그때그때 적었다. 한국 내 가격은 찾지 못했으며, 정확한 값은 글 끝의 근거 목록에 있으니 실제 판단은 받은 견적서로 하는 편이 맞다.
          </p>
          <p className="leading-7">
            원리는 되풀이하지 않고 각 글로 보낸다. 프레임이 스위치를 지나는 법은 <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#mac-learning">L2 스위칭</Link>에, 경로 선택은 <Link to="/cs/cloud/ip-addressing-arp-routing-basics#route-choice">주소·라우팅 기초</Link>에, 방화벽의 상태 추적은 <Link to="/cs/cloud/firewall-policy-nat-ha#stateful">방화벽 글</Link>에 있고, 여기서는 그 원리가 상자 하나의 사양과 값으로 어떻게 드러나는지만 본다.
          </p>
        </div>
        <ContentBoundary article="dc-network-equipment-field-guide" />
      </section>

      <section id="slots" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 설치 위치에 따라 필요한 장비가 달라진다</h2>
        <ShortExplainer spec={SLOTS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            데이터센터 스위치는 거의 전부 L3까지 처리하기 때문에 스위치냐 라우터냐는 장비를 가르는 기준으로 약하고, 어느 자리에 놓이느냐가 훨씬 쓸모 있다. 자리가 정해지면 포트 모양과 속도, 버퍼 크기, 표의 크기가 거의 따라오니까.
          </p>
          <p className="leading-7">
            관리망 스위치는 1G 구리 포트 48개에 상향 몇 개가 달린 모양이다. 서버의 BMC와 장비 관리 포트가 붙고 운영 망이 죽어도 살아 있어야 해서 리프와 따로 둔다.
          </p>
          <p className="leading-7">
            서버가 붙는 리프는 신규 구축에서 25G 서버 포트 48개와 100G 상향 6~8개가 흔한 기준선인데, 100G 서버 포트에 400G 상향으로 옮겨 가는 중이다. 스파인은 리프끼리 잇는 100G나 400G 32~64포트 고정형이 기본이고, 리프 수가 포트 수를 넘을 때만 섀시로 간다.
          </p>
          <p className="leading-7">
            AI 백엔드는 GPU 서버의 RDMA NIC만 붙는 전용 망이라 400G나 800G 64포트를 쓰고, 800G 포트 하나를 400G 둘로 쪼개 쓰는 일이 흔하다. 경계 장비는 6~8절에서 따로 본다.
          </p>
          <p className="leading-7">
            시장 통계를 읽을 때는 하나만 조심하면 된다. 한 시장 조사 기관(IDC)의 2026년 1분기 집계에서 데이터센터 이더넷 스위치 매출의 35.8%가 800G였는데, 통계는 AI 백엔드가 끌고 가도 일반 서버 랙의 리프는 여전히 25G와 100G라서 많이 팔리는 급과 내 랙에 맞는 급은 별개다.
          </p>
        </div>
        <RefTable
          caption="자리별 구분(공급자 제품 구성 기준, 2026-12-25)"
          head={["자리", "포트 모양", "함께 따라오는 것"]}
          rows={[
            ["관리망(OOB)", "1G RJ45 48 + 상향 몇 개", "BMC·콘솔 서버가 붙고 리프와 다른 장비로 둔다"],
            ["ToR·리프", "25G 48 + 100G 6~8, 또는 100G 32", "서버가 붙는 랙 스위치, 얕은 버퍼 수십 MB"],
            ["스파인", "100G 32~64 또는 400G 32~64", "고정형 1~2RU, 큰 곳만 섀시"],
            ["AI 백엔드", "400G·800G 64", "RDMA NIC 전용 망, 800G를 400G 둘로 분기"],
            ["섀시형 코어", "라인카드 4~16장", "깊은 버퍼·VOQ 계열이 많음"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            리프를 두 대씩 묶는 방식은 <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#lacp">LACP와 MLAG</Link>가, 리프-스파인 구조와 초과 구독은 <Link to="/cs/gpu/hw-network#ethernet">서버 네트워크 기초</Link>가 설명한다. 자리가 정해졌으니 이제 스위치 한 대의 데이터시트에서 어디를 읽는지 볼 차례다.
          </p>
        </div>
      </section>

      <section id="switch-specs" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 스위치 데이터시트에서 읽을 여섯 줄</h2>
        <ShortExplainer spec={SPECS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫 줄인 처리 용량은 포트 수에 속도를 곱해 더한 값이라 칩 세대를 가장 쉽게 알려 준다. 48×25G에 8×100G를 더하면 2.0 Tbps, 32×400G는 12.8 Tbps, 64×400G는 25.6 Tbps, 64×800G는 51.2 Tbps이니 숫자만 알아도 어느 세대 칩인지 거의 정해진다.
          </p>
          <p className="leading-7">
            둘째는 패킷 버퍼다. 한 공급자의 리프용 계열은 40MB, 공유 버퍼 114MB, 256MB처럼 수십~수백 MB이고 깊은 버퍼 계열은 2~16GB라서 수십 배에서 수백 배가 벌어진다.
          </p>
          <p className="leading-7">
            깊은 버퍼는 속도 차가 큰 구간(경계, 스토리지 집선, 회선 연결)에 쓰고 리프와 스파인은 얕은 버퍼에 ECN을 겹쳐 간다. 순간 폭주의 원리는 <Link to="/cs/cloud/network-device-monitoring-snmp-syslog#microburst">마이크로버스트</Link>에, 깊은 버퍼를 피하는 이유는 <Link to="/cs/gpu/rdma-roce">RDMA·RoCE</Link>에 나온다.
          </p>
          <p className="leading-7">
            셋째와 넷째는 표의 크기인데, IPv4 경로는 얕은 계열이 80만 이상(적힌 조건을 확인해야 한다), 큰 계열이 179만 이상, 깊은 버퍼 계열이 200만 이상으로 적히고 MAC 표는 12만 8천에서 51만 2천이라서, L2를 넓게 펴지 않는 한 MAC 쪽은 모자랄 일이 드물다. 경로 쪽이 문제 되는 곳은 6절에서 다룬다.
          </p>
          <p className="leading-7">
            다섯째는 전력인데 표준과 최대가 따로 적혀서, 한 25G 리프는 325W와 600W, 한 800G 스위치는 972W와 2,270W다. 800G에서는 모듈 전력이 본체와 별도로 붙는다. 한 공급자는 포트당 최대 30W를 예산으로 잡으니 64포트를 전부 최대로 쓰면 64 × 30 = 1,920W가 더 든다.
          </p>
          <p className="leading-7">
            여섯째인 냉각 방향은 가장 쉽게 틀리는 줄인데, 포트 쪽에서 공기를 들이마시는지 뱉는지가 본체가 아니라 주문 번호의 끝 글자나 팬·전원 번호로 정해진다. 그러니 랙의 찬 통로가 포트 쪽인지 전원 쪽인지를 먼저 보고 주문해야 하고, 잘못 사면 장비가 더운 공기를 마신다. 방향 이름이 공급자마다 달라 생기는 혼동은 5절에서 풀어 보자.
          </p>
          <p className="leading-7">
            여섯 줄 바깥에는 기능 라이선스가 있다. 같은 하드웨어도 등급에 따라 EVPN이나 큰 ACL, 경로 수가 켜지거나 막히는데, 한 공급자는 장비를 클래스 1~5로 나누고 등급 세 가지를 영구, 3년, 5년으로 팔면서 3년은 영구의 약 80%, 5년은 약 120%였다. 장비를 샀는데 기능이 안 켜진다면 먼저 이 등급을 본다.
          </p>
        </div>
        <ShortExplainer spec={AIRFLOW_SHORT} />
        <RefTable
          caption="데이터시트 여섯 줄과 얕은 쪽·깊은 쪽 예(공급자 데이터시트)"
          head={["줄", "얕은 쪽", "깊은·큰 쪽"]}
          rows={[
            ["처리 용량", "296 Gbps(관리망)", "51.2 Tbps(800G 64), 102.4 Tbps"],
            ["패킷 버퍼", "40MB", "2~16GB(깊은 버퍼 계열)"],
            ["IPv4 경로", "80만 이상(조건 확인)", "200만 이상, 500만 이상"],
            ["전력(표준/최대)", "325W / 600W", "972W / 2,270W"],
            ["냉각 방향", "주문 번호 끝 글자로 선택", "방향 이름은 공급자마다 다름"],
          ]}
        />
      </section>
    </>
  );
}
