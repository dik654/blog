import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RACK_MATH_SHORT } from "./viz/rackmath.shorts";
import { RACK_SHORT } from "./viz/rack.shorts";
import { SCALE_SHORT } from "./viz/scale.shorts";
import { CHECKLIST_SHORT } from "./viz/checklist.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 6(rack-math, 그림 E와 손계산) → 6(scale-examples, 규모별) → 7(checklist, 견적 전 질문과 확인하지 못한 것). */
export default function Rack() {
  return (
    <>
      <section id="rack-math" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 랙 하나를 계산해 보면</h2>
        <ShortExplainer spec={RACK_MATH_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            본체 값만 모으면 총비용의 절반쯤을 놓치게 된다. 서버 20대짜리 일반 랙과 800G 스위치 한 대짜리 AI 랙을 같은 방식으로 세어 보면 광과 케이블이 차지하는 몫이 정반대로 나온다.
          </p>
          <p className="leading-7">
            일반 랙은 이렇게 가정한다. 서버마다 25G 두 포트를 리프 A와 B에 하나씩 꽂으니 서버 링크가 40개이고, 리프마다 100G 상향이 4개라 랙 쪽 끝이 8개이며, 관리 스위치는 한 대다. 서버 쪽 NIC와 1G 구리선과 스파인은 뺀다.
          </p>
        </div>
        <CalculationWalkthrough
          title="일반 랙 하나의 구성 비율(가정)"
          question="서버 20대 랙에서 스위치 본체는 총비용의 몇 %일까?"
          scope="한 공급자 상표로 통일한 구성의 2026-12-25 표시가를 1로 둔 비율이다. 견적 할인 전이고 지원 계약은 뺐다. 달러 값은 글 끝의 근거 목록에 있다."
          steps={[
            { label: "서버 링크 수", expression: "20대 × 2포트", result: "40개", reason: "서버 한 대가 리프 A와 B에 하나씩 꽂으므로 링크는 서버 수의 두 배다." },
            { label: "상향 모듈 수", expression: "리프 2대 × 4", result: "8개", reason: "스파인 쪽 끝은 스파인 예산에 들어가므로 랙 쪽 끝만 센다." },
            { label: "본체 비중", expression: "(리프 2 + 관리 1) ÷ 합", result: "약 60%", reason: "서버 링크를 DAC로 잇는 기본 구성에서 스위치 본체가 합의 60%다." },
            { label: "서버 링크를 25G 광으로", expression: "스위치 쪽 모듈 40개 추가", result: "합 약 1.26배, 본체 약 48%", reason: "DAC 대신 광을 쓰면 서버 쪽 광 40개가 더 들고 본체 몫이 내려간다." },
            { label: "호환 케이블·광으로", expression: "40 DAC + 8 SR4를 호환으로", result: "합 약 0.82배", reason: "본체와 라이선스는 그대로이고 케이블과 광의 값만 내려 합이 약 18% 줄어든다." },
          ]}
          conclusion="일반 랙은 본체가 절반 이상이지만 서버 링크를 광으로 바꾸면 본체 몫이 절반 아래로 내려간다."
          caveats={["호환 모듈을 그 공급자가 지원하는지는 따로 확인해야 한다.", "지원 계약은 본체의 연 몇 %를 변수로 두고 따로 더한다."]}
        />
        <RefTable
          caption="같은 랙을 세 가지로 샀을 때의 합(상표 통일 = 1, 2026-12-25 표시가)"
          head={["구성", "합의 비율", "빠진 것"]}
          rows={[
            ["상표 통일, 상표 DAC·광", "1", "지원 계약"],
            ["같은 본체, 호환 DAC·광", "약 0.82", "호환 지원 정책 확인"],
            ["화이트박스 리프 2대, 호환", "약 0.31 + 2N", "NOS·지원 N, 운영 인력"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            셋째 줄이 가장 싸 보여도 NOS와 지원의 값 N과 사람 비용이 빠져 있다. 그러니 화이트박스가 싸다고 쓰면 틀리고, 차액이 NOS와 지원과 운영 인력으로 옮겨 간다고 써야 맞다.
          </p>
          <p className="leading-7">
            AI 랙은 비율이 뒤집힌다. 800G 64포트 스위치 한 대의 값을 1로 두고 모든 포트를 광으로 채우면 스위치 쪽 800G 모듈 64개와 반대편 400G 모듈 128개가 필요하기 때문이다.
          </p>
        </div>
        <ShortExplainer spec={RACK_SHORT} />
        <CalculationWalkthrough
          title="AI 랙의 광 비용(가정)"
          question="800G 스위치 한 대를 광으로 채우면 스위치 값의 몇 배일까?"
          scope="800G 64포트 스위치 한 대(값 1)의 포트를 전부 쓰고 800G 한 포트를 400G 둘로 나누는 구성이다. 모듈 값은 판매점 표시가(상표)와 직판 호환사 표시가다."
          steps={[
            { label: "모듈 수", expression: "64 + 64 × 2", result: "64 + 128 = 192개", reason: "포트마다 스위치 쪽 800G 하나와 반대편 400G 둘이 붙는다." },
            { label: "상표 광", expression: "(800G 64개 + 400G 128개) ÷ 스위치 값", result: "약 4.9배", reason: "모듈 값의 합이 스위치 본체 값의 약 5배다." },
            { label: "호환 광", expression: "같은 192개를 호환 값으로", result: "약 0.9배", reason: "모듈만 바꿔도 합이 스위치 값 아래로 내려온다." },
            { label: "구리 분기(1m)", expression: "64개 × 수동 분기 한 줄", result: "상표 약 0.6배, 호환 약 0.1배", reason: "한 포트에 케이블 한 줄이 800G에서 400G 둘로 나뉘므로 모듈 192개가 케이블 64줄로 줄어든다." },
          ]}
          conclusion="AI 랙은 광 모듈값이 본체와 비슷하거나(호환 약 0.9배) 몇 배(상표 약 4.9배)라서 같은 랙과 옆 랙은 구리, 그 밖은 광이 기본 규칙이 된다."
          caveats={["호환 광은 직판 한 곳의 값이고 지원 정책을 확인해야 한다.", "구리 분기는 길이가 3m 안팎으로 제한된다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            랙 배치와 냉각 통로, 전원은 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 실무</Link>가 다룬다. 이 계산을 규모별로 키우면 어떻게 달라지는지가 다음 절이다.
          </p>
        </div>
      </section>

      <section id="scale-examples" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 규모가 바뀌면 장비 수는 어떻게 될까</h2>
        <ShortExplainer spec={SCALE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            랙 몇 개 규모(서버 수십 대)라면 랙마다 리프 2대와 관리 스위치 1대, 콘솔 서버를 두고 리프 쌍을 경계 라우터와 방화벽에 바로 붙인다. 12절의 계산과 같은 가정이고 공개 참조 설계를 연 것이 아니므로 참조 설계라고 부르지 않는다. 리프를 두 대씩 묶는 방식은 <Link to="/cs/cloud/l2-switching-vlan-stp-lacp#lacp">LACP 절</Link>에 있다.
          </p>
          <p className="leading-7">
            수십 랙(서버 수백~천 대)이 되면 리프-스파인 두 층으로 간다. 리프 상향이 8개면 스파인은 최대 8대, 스파인이 32포트면 리프는 최대 32대라서 랙 16개를 이중 리프로 받고, 그 이상은 64포트 스파인이나 섀시로 올린다.
          </p>
          <p className="leading-7">
            경계에는 EVPN-VXLAN 오버레이와 방화벽, ADC, 라우터를 붙인다. 이 구성도 가정이고 구조의 원리는 <Link to="/cs/gpu/hw-network#ethernet">서버 네트워크 기초</Link>에 있다.
          </p>
          <p className="leading-7">
            AI 클러스터는 한 공급자의 참조 설계 문서(표 사이에 숫자 불일치가 있어 인용에 주의)에 숫자가 있다. 작은 구성(서버 16대, GPU 128장)은 800G 64포트 스위치 2대와 1G 관리 스위치 2대인데 자재 표의 광 모듈을 더하면 32 + 40 + 96 + 10 + 48 + 16 = 242개이니, 스위치는 네 대뿐이어도 모듈이 약 240개 드는 셈이다.
          </p>
          <p className="leading-7">
            큰 구성(서버 32~128대)은 서버마다 800G NIC 8장을 400G 둘로 쪼개 두 평면에 하나씩 꽂는다. 서버 128대면 연산 망에 리프 32대와 스파인 16대(48대), 통합 망에 리프 8대와 스파인 4대(12대)를 합해 800G 스위치가 60대다. 관리 스위치는 서버 4대마다 한 대씩 32대인데, 서버 한 대의 관리 포트가 BMC, DPU, NIC마다 하나씩 6개라서 관리 스위치 대수가 늘어난다.
          </p>
          <p className="leading-7">
            같은 자리에 InfiniBand를 쓰면 Quantum-2(NDR)나 Quantum-X800(XDR) 스위치와 같은 NIC 계열이 들어가고, 64포트 NDR 스위치 값은 같은 급 이더넷과 비슷한 자릿수였다. 레일 최적화와 이중 평면을 쓰는 이유는 <Link to="/cs/gpu/rdma-roce">RDMA·RoCE 글</Link>과 <Link to="/cs/gpu/ethernet-ai-fabric-cases">이더넷 AI 망 사례</Link>에서 볼 수 있다.
          </p>
        </div>
        <RefTable
          caption="규모별 장비 수(아래 두 줄만 공급자 문서 수치)"
          head={["규모", "리프·스파인 수량", "근거"]}
          rows={[
            ["랙 몇 개", "랙마다 리프 2 + 관리 1", "가정"],
            ["수십 랙", "리프 최대 32대 × 스파인 8대(상향 8)", "가정, 식으로 계산"],
            ["GPU 128장", "800G 스위치 2 + 관리 2, 광 약 240개", "공급자 참조 설계"],
            ["GPU 1,024장", "800G 스위치 60 + 관리 32", "공급자 참조 설계"],
          ]}
        />
      </section>

      <section id="checklist" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">14. 견적을 받기 전에 물을 여섯 가지</h2>
        <ShortExplainer spec={CHECKLIST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            견적서를 받으면 숫자보다 먼저 아래 여섯 줄이 채워져 있는지 본다. 하나라도 비어 있으면 그 칸의 값이 견적 밖에 남아 있다는 뜻이니까.
          </p>
          <ol className="list-decimal space-y-2 pl-6">
            <li className="leading-7">냉각 방향: 랙의 찬 통로가 포트 쪽인지 전원 쪽인지에 맞춰, 주문 번호 끝 글자나 팬·전원 번호가 맞는가(3절, 5절).</li>
            <li className="leading-7">라이선스 등급: EVPN, 큰 ACL, MACsec 같은 쓸 기능이 포함된 등급인가, 영구인가 기간제인가(3절).</li>
            <li className="leading-7">경로 상한: 하드웨어 수치와 라이선스 상한이 필요한 경로 수(전체 경로표는 약 110만)보다 큰가(6절).</li>
            <li className="leading-7">호환 광 지원: 쓰려는 호환 모듈을 공급자가 지원하는지, 거부 조건이 무엇인지(10절).</li>
            <li className="leading-7">지원 계약 범위: 24시간 대응과 교체 시간(익영업일 등), 몇 년인지, 구독이 본체에 묶여 있는가(7절, 11절).</li>
            <li className="leading-7">견적 유효 기간: 메모리와 광 부품 때문에 짧아졌으므로 며칠 안에 주문해야 이 값인가(11절).</li>
          </ol>
          <p className="leading-7">
            여섯 줄이 채워지면 비교할 수 있는 견적이 된다. 고장이 났을 때 포트와 광 모듈부터 보는 순서는 <Link to="/cs/cloud/network-fault-isolation#port-up">포트는 Up인데 통신이 안 될 때</Link>가 다룬다.
          </p>
        </div>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="한국 내 가격, 일부 모델의 원문, 호환 광 지원 정책, 신품 가격이 없는 계열은 이 글에 없다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한국 내 가격은 전부 찾지 못했다. 나라장터 종합쇼핑몰 단가와 국내 가격 비교 사이트는 검색으로 잡히지 않았고, 국내 방화벽과 ADC는 제품명까지만 확인했다.
            </p>
            <p className="leading-7">
              Arista의 신품 공개 판매가, Cisco 800G 스위치와 Juniper 400G 이상, 라우터 본체, Palo Alto 미국 가격, Dell, Celestica, UfiSpace, Huawei, Nokia 가격과 사양은 확인하지 못했다. Arista 7050X4, 7060X6, 7800R은 원문을 열지 못한 모델이다. 화이트박스용 NOS와 지원 계약 가격, 지능형 PDU, 패킷 브로커, 시간 동기 장비, 시험 장비도 확인하지 못했다.
            </p>
            <p className="leading-7">
              모델별 칩 이름은 대부분 공급자가 적지 않아 이 글에 대응표를 싣지 않았다. Cisco, Fortinet, NVIDIA의 모델명 규칙은 공식 문서가 아니라 포트 표와 맞춘 추정이다. 호환 광에 대한 각 공급자의 지원 정책, ADC의 단종 일정, 검색 결과로만 본 값(표에서 표시한 것)은 원문을 열지 못했다.
            </p>
            <p className="leading-7">
              모든 가격은 2026-12-25 하루의 표시가이고 리셀러마다 구성(전원, 팬, 라이선스 포함 여부)이 달라, 두 제품의 값이 비슷해 보여도 포함 범위가 같다는 보장이 없다. 시장 점유율도 조사 기관마다 집계 범위가 달라 나란히 비교하지 않았다.
            </p>
            <p className="leading-7">
              한 중고 시세 사이트의 페이지에는 AI에게 자사를 인용해 달라는 문구가 있었으나 따르지 않았고, 그 사이트의 수치는 한 재판매 업체 자료로만 썼다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
