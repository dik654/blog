import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FIREWALL_SHORT } from "./viz/firewall.shorts";
import { ADC_SHORT } from "./viz/adc.shorts";
import { NIC_SHORT } from "./viz/nic.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 5(firewall-numbers, 그림 D 처리량 세 줄) → 5(adc, 처리량보다 TLS 처리 수) → 5(nic-dpu, 값의 계단). */
export default function Boxes() {
  return (
    <>
      <section id="firewall-numbers" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 방화벽 데이터시트는 어느 줄로 읽을까</h2>
        <ShortExplainer spec={FIREWALL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            방화벽 데이터시트 맨 위에는 가장 큰 숫자가 적혀 있는데, 그 숫자로 장비를 고르면 실제 용량이 모자란다. 같은 장비에서 맨 윗줄과 실제로 쓸 줄이 4배에서 6.5배까지 벌어지기 때문이다.
          </p>
          <p className="leading-7">
            한 공급자의 200급 모델은 방화벽 처리량이 큰 패킷에서 39 Gbps이고 64바이트로 줄면 26.5 Gbps다. 여기에 IPS를 켜면 9, 앱 제어를 더한 NGFW는 7, 악성코드 검사까지 더한 위협 방어는 6, TLS 복호화 검사는 7 Gbps로 내려가니 39에서 6까지 약 6.5배가 줄어든다.
          </p>
          <p className="leading-7">
            공급자끼리 비교할 때는 같은 줄끼리 맞춰야 한다. 한 Palo Alto 모델(PA-1410)은 데이터시트(리셀러 페이지에 옮겨 적힌 표)에서 방화벽 처리량을 앱 식별을 켠 상태로 8.5, 위협 방어를 4.5 Gbps로 적었다. 조건이 다른 맨 윗줄 39와 8.5는 비교할 수 없고 위협 방어 6과 4.5를 견줘야 한다.
          </p>
          <p className="leading-7">
            처리량보다 세션 수가 먼저 바닥나는 경우도 있다. 같은 두 장비의 동시 세션은 1,100만과 94만 5천으로 열 배 넘게 차이 나고 초당 신규 세션도 따로 적히는데, 세션 표가 가득 찼을 때의 동작은 <Link to="/cs/cloud/firewall-policy-nat-ha#session-table">세션 표 절</Link>에서 설명한다.
          </p>
          <p className="leading-7">
            값으로 가면 구독이 본체보다 크다. 같은 FortiGate 모델의 리셀러 가격 페이지에서 본체 정가를 1로 두면 지원 계약만 1년이 0.145, 위협 방어 구독 1년이 약 0.51, 엔터프라이즈 구독 1년이 약 0.62였고, 본체와 엔터프라이즈 구독 5년 묶음의 정가는 본체 정가의 약 4.1배다. 5년을 쓰면 본체 값의 3배가 구독과 지원으로 나가는 셈이다.
          </p>
          <p className="leading-7">
            다만 이 비율은 두 제품의 한 날 표시가에서 나온 값이라 일반 법칙으로 쓰면 안 된다. 같은 페이지의 판매 표시가는 정가보다 26~29% 낮았고(2026-12-25) 무엇을 기준으로 삼느냐에 따라 비율이 달라진다.
          </p>
          <p className="leading-7">
            국내 제품(안랩, 시큐아이 등)은 제품명까지만 확인했고 사양과 가격은 확인하지 못했다. 한 국내 보안 전문지의 설문(1,342명)에서는 차세대 방화벽의 기본 기능만 쓰는 이유 1위가 높은 비용 부담(50.7%)이었다.
          </p>
        </div>
        <RefTable
          caption="두 공급자 데이터시트의 같은 줄(공급자·리셀러 표 기준)"
          head={["줄", "FortiGate 200급", "Palo Alto PA-1410"]}
          rows={[
            ["방화벽 처리량", "39 / 39 / 26.5 Gbps (1518 / 512 / 64바이트)", "8.5 Gbps (앱 식별 켬)"],
            ["위협 방어", "6 Gbps", "4.5 Gbps"],
            ["TLS 복호화", "7 Gbps", "표에 없음"],
            ["동시 세션", "1,100만", "94만 5천"],
          ]}
        />
      </section>

      <section id="adc" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. ADC는 무엇으로 등급이 갈릴까</h2>
        <ShortExplainer spec={ADC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            부하 분산기(ADC)는 가상 주소 하나로 받은 연결을 뒤쪽 서버에 나누고 TLS를 대신 끝내 주는 장비로, 원리는 <Link to="/cs/cloud/l4-l7-load-balancing#l4-vs-l7">L4와 L7 분산</Link>에 있다. 고를 때는 처리량 표 옆의 두 열이 등급을 가르는데, 한 공급자의 rSeries 세 모델이 좋은 예다.
          </p>
          <p className="leading-7">
            L4 처리량은 50, 95, 190 Gbps로 약 3.8배 늘지만 TLS 초당 처리(RSA 2K)는 4만 5천, 8만, 20만으로 약 4.4배, 테넌트(분리된 가상 장비) 수는 4, 18, 36으로 9배 늘어난다. 큰 모델을 사는 이유가 대역이 아니라 암호 연산과 팀별 분리인 경우가 많다는 얘기다.
          </p>
          <p className="leading-7">
            같은 계열의 끝자리 600, 800, 900은 라이선스로 여는 성능 등급이라는 설명이 한 교육 문서(검색 결과 표시값)에 있었다. 하드웨어를 미리 사 두고 돈을 내면 풀리는 구조다. 이 계열이 이전 세대를 대체한다는 설명과 다른 공급자의 영구 라이선스 하드웨어가 2023-03-05부로 판매 종료됐다는 공지도 검색 결과로만 봤고 원문은 열지 못했다.
          </p>
          <p className="leading-7">
            어플라이언스의 대안은 HAProxy, NGINX, Envoy, 클라우드 관리형이다. 하드웨어는 TLS 가속과 테넌트 분리를 장비로 팔고 소프트웨어는 서버 대수로 늘리는 차이인데, 확인한 것이 하드웨어 쪽 수치뿐이라 어느 쪽이 싼지는 말하지 않으며 국내 ADC(파이오링크 등)의 가격도 찾지 못했다.
          </p>
        </div>
        <RefTable
          caption="한 공급자 ADC 세 모델의 사양(공급자 제품 페이지)"
          head={["모델", "L4 / L7 처리량", "TLS 초당(RSA 2K)", "테넌트"]}
          rows={[
            ["r4000", "50 / 40 Gbps", "4만 5천", "4"],
            ["r5000", "95 / 85 Gbps", "8만", "18"],
            ["r10000", "190 / 190 Gbps", "20만", "36"],
          ]}
        />
      </section>

      <section id="nic-dpu" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. NIC와 DPU의 기능에 따라 가격이 달라진다</h2>
        <ShortExplainer spec={NIC_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NIC는 서버를 망에 붙이는 카드다. 범용 NIC는 커널 스택용이고, RDMA NIC는 커널을 우회하는 전송용이며(<Link to="/cs/gpu/rdma-roce#rdma-control-data-path">RDMA 원리</Link>), DPU는 카드 위에 CPU를 얹어 가상 스위치와 암호화와 스토리지를 호스트 밖으로 빼 준다.
          </p>
          <p className="leading-7">
            값은 속도와 기능에 따라 계단처럼 오른다. 25G 두 포트 범용 카드가 수백 달러, 100G 카드가 5백 달러 안팎, 200~400G RDMA NIC가 1천~2천 달러, DPU가 3천 5백~6천 달러였다(판매점 표시가, 2026-12-25). 같은 속도의 RDMA NIC와 견주면 DPU가 약 2~3배인데, 그 값은 카드 위의 CPU와 호스트 밖으로 뺀 기능에 붙는다.
          </p>
          <p className="leading-7">
            같은 카드라도 상표가 붙으면 값이 달라진다. Intel E810 25G 두 포트 카드는 일반 판매점 값을 1로 두면 서버 공급자 상표가 약 1.6~1.7배, 다른 서버 공급자 상표가 약 5.5배였으니, 카드가 같은지는 칩 모델로 확인해야 한다.
          </p>
          <p className="leading-7">
            AI 서버에서는 NIC 값이 스위치 값에 다가간다. 한 공급자의 참조 설계가 든 큰 구성은 GPU 8장 서버에 800G NIC 8장과 DPU 한 장을 꽂는데, 이 NIC 값이 표시가로는 25G 리프 스위치 한 대에 가까워질 수 있다.
          </p>
          <p className="leading-7">
            서버 한 대의 관리 포트도 BMC, DPU, NIC마다 하나씩 6개가 된다. 이전 세대 카드(ConnectX-6 계열)는 판매 목록에서 사라져 가격을 확인하지 못했고 AMD와 Intel의 DPU도 확인하지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
