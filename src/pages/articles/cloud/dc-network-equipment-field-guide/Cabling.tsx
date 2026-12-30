import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPTICS_SHORT } from "./viz/optics.shorts";
import { PRICE_SHORT } from "./viz/price.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 5(optics, 그림 F 틀과 거리, 한 절로 요약) → 5(price-kinds, 가격의 네 종류). 후속 편 링크 자리는 아래 주석. */
export default function Cabling() {
  return (
    <>
      <section id="optics" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 광 모듈과 케이블은 양 끝의 비용을 합한다</h2>
        <ShortExplainer spec={OPTICS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            스위치 포트는 모양만 정하고 거리와 매체는 꽂는 모듈이 정한다. 그래서 포트 수가 같은 두 스위치도 선의 거리와 종류에 따라 총비용이 달라지는데, 광 모듈은 선 하나에 양끝 둘이 들어가니 선이 늘수록 값이 빠르게 불어난다.
          </p>
          <p className="leading-7">
            포트 틀은 속도별로 정해진다. 10G는 SFP+, 25G는 SFP28, 100G는 QSFP28, 400G는 QSFP-DD와 QSFP112와 OSFP, 800G는 QSFP-DD800과 OSFP이고, 모듈 이름은 틀-속도-거리·레인 순서(QSFP28-100G-SR4)다.
          </p>
          <p className="leading-7">
            거리 글자는 SR이 다중 모드 광섬유의 짧은 거리(25G는 70~100m), DR이 단일 모드 500m, FR이 2km, LR이 10km, ER이 40km이며 뒤 숫자는 레인 수다.
          </p>
          <p className="leading-7">
            커넥터는 거리 글자를 따라간다. 레인을 나란히 쓰는 병렬형(SR4, DR4, PSM4)은 MPO 커넥터 하나에 여러 가닥을 꽂고, 파장을 섞는 FR4와 LR4는 LC 2심 한 쌍을 쓴다.
          </p>
          <p className="leading-7">
            400G 이상의 병렬형은 비스듬히 깎은 MPO-12 APC인데 100G SR4의 MPO와 연마 방식이 달라서 섞어 꽂으면 안 되고, OSFP는 방열판이 있는 스위치용과 평평한 NIC용이 따로 팔려 서로 바꿔 꽂지 못한다.
          </p>
          <p className="leading-7">
            거리 사다리의 맨 아래는 구리와 능동 케이블이다. DAC(수동 구리)는 값이 싸고 전력이 거의 없는 대신 25G와 100G는 0.5~5m, 400G와 800G는 0.5~3m로 짧다. AOC는 양끝에 광 모듈이 붙어 나오는 1~100m 케이블이며, AEC는 구리선에 신호 재생 칩을 넣어 2~5m까지 간다.
          </p>
          <p className="leading-7">
            800G에서 랙 사이 몇 미터를 광 없이 잇고 싶을 때 쓰는 것이 AEC다. 분기(breakout)는 800G 포트 하나를 400G 둘이나 200G 넷으로 쪼개 스위치 포트 수를 서버 포트 수로 바꿔 준다.
          </p>
          <p className="leading-7">
            값은 속도가 높을수록 배수가 줄고 절대액은 커진다. 같은 날 같은 규격에서 공급자 상표 광과 직판 호환 제품을 견주면 25G SR이 50~90배, 100G SR4가 30~70배, 400G DR4가 약 5배, 800G SR8이 약 4배였고, 구리는 25G DAC가 약 15배, 800G를 400G 둘로 나누는 수동 분기가 6~10배였다.
          </p>
          <p className="leading-7">
            호환이 한 가격이라는 뜻은 아니다. 위 호환 값은 직판 호환사 한 곳의 표시가이고 대형 리셀러가 파는 호환 상표는 그 5~10배였다. 스위치가 호환 모듈을 받아 주는지는 공급자마다 달라 원문으로 확인하지 못했으니, 쓸 수 있다고 단정하지 말고 공급자의 지원 정책부터 확인해야 한다.
          </p>
          <p className="leading-7">
            같은 Cisco 모듈도 주문 번호 끝에 =가 붙은 것과 안 붙은 것이 한 리셀러 안에서 2배 가까이 달랐는데 이 번호의 공식 설명은 찾지 못했다.
          </p>
          <p className="leading-7">
            LPO(선형 구동 플러그형 광)는 모듈 안의 신호 처리 칩을 빼 전력과 값을 낮춘 제품이다. 800G DR8 LPO가 같은 급 일반 2km 모듈의 약 60% 값에 팔렸고 한 스위치 데이터시트가 800G OSFP LPO 지원을 적었지만, 스위치 칩의 신호 처리에 기대는 만큼 스위치와 모듈 조합을 검증하는 것이 전제다.
          </p>
          <p className="leading-7">
            CPO(공동 패키징 광)는 한 칩 공급자가 제품 페이지에 올리며 전력 효율 5배를 주장하는 초대형 전용 장비이고, 시장 조사 기관은 당분간 플러그형이 주류일 것으로 본다. 2026년 말 기준으로 LPO는 살 수 있되 조합을 가리고, CPO는 초대형 전용 장비에 들어가기 시작한 정도다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            광 모듈 이름 코드를 읽는 법과 링크 예산, 직접 연결 케이블과 광 케이블을 고르는 순서는 <Link to="/cs/cloud/optics-cabling-field-guide">광·케이블 실물 편</Link>에서 이어서 따라간다.
          </p>
        </div>
        <RefTable
          caption="틀과 대표 모듈의 거리(판매 목록의 제품 설명, 2026-12-25)"
          head={["속도", "틀", "대표 모듈과 거리"]}
          rows={[
            ["10G", "SFP+", "SR 300~400m, LR 10km, 10GBASE-T 30~80m"],
            ["25G", "SFP28", "SR 70~100m, LR 10km"],
            ["100G", "QSFP28", "SR4 70~100m(MPO), DR1 500m, CWDM4 2km(LC), LR4 10km(LC)"],
            ["400G", "QSFP-DD·QSFP112·OSFP", "SR4 50m, DR4 500m(MPO-12 APC), FR4 2km, LR4 10km"],
            ["800G", "QSFP-DD800·OSFP", "SR8 50m, DR8 500m, DR8-2 2km"],
          ]}
        />
      </section>

      <section id="price-kinds" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 정가부터 실제 견적까지 네 가지 가격을 구분한다</h2>
        <ShortExplainer spec={PRICE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 장비를 두고 사람마다 다른 값을 말하는 건 가격이 네 종류이기 때문이다. 정가는 공급자나 리셀러가 list나 MSRP라고 적은 값, 판매점 표시가는 리셀러가 공개한 판매가, 호환은 서드파티 제품의 값, 중고와 리퍼는 한 세대 전이나 재생품의 값이다.
          </p>
          <p className="leading-7">
            한 모델로 네 값이 얼마나 벌어지는지 본다. 한 Cisco 25G 리프 모델은 한 리셀러의 정가 표시(검색 결과 표시값)를 1로 두면 다른 리셀러의 판매 표시(검색 결과 표시값)가 약 0.7, 또 다른 리셀러의 판매 표시(2026-12-25에 페이지를 직접 연 값)가 약 0.44였고, 비공식 유통 신품과 리퍼는 더 낮았다(검색 결과 표시값).
          </p>
          <p className="leading-7">
            한 Juniper 25G 리프도 한 리셀러의 기준가와 판매가, 공급자 스토어의 리셀러 표시가가 서로 달라서 정가 표시와 판매 표시가 2배 넘게 벌어질 수 있다.
          </p>
          <p className="leading-7">
            할인은 공개 근거가 있는 최소치만 말할 수 있다. 한 공공 협동 계약 문서는 Cisco 하드웨어와 소프트웨어를 정가에서 35% 이상, 유지보수 서비스를 10% 이상 깎아 주기로 하고(계약 기간 2019-10-01~2027-01-28) 실행 리셀러가 더 깎을 수 있다고 적었다.
          </p>
          <p className="leading-7">
            같은 종류 계약에서 Juniper 쪽 제품 45%라는 값은 검색 결과에만 보였고 원문은 열지 못했다. 실제 견적은 물량, 경쟁, 시기에 따라 더 내려가며 그 폭은 공개 자료로 확정할 수 없다.
          </p>
          <p className="leading-7">
            지원 계약도 값에 들어간다. 한 HPE 스위치(100G 32포트)는 소프트웨어와 기술 지원이 1년에 본체의 3.1%, 24시간 기술 지원이 4.0%, 익영업일 교체까지 넣으면 6.7%였고 7절의 방화벽은 지원만으로 14.5%였는데, 이 비율은 두 제품에서 계산했을 뿐이라 공급자와 등급에 따라 달라진다.
          </p>
          <p className="leading-7">
            중고는 한 재판매 업체의 12개월 거래 자료(2026-08까지)에 한 세대 전 100G 32포트급이 1천 달러 안팎이라고 적힌 것이 전부이고, 산출 방법이 불투명해 한 업체의 자료로만 읽는다.
          </p>
          <p className="leading-7">
            값은 2026년 한 해에도 여러 번 움직였다. Cisco는 2026 회계 2분기 실적 발표에서 메모리 원가 때문에 하드웨어 가격을 올렸고 계약 조건도 고치는 중이라고 밝혔으며, 한 시장 조사 기관은 2026년 3분기 캠퍼스 스위치 평균가가 18% 올랐다고 집계했다. 방화벽 쪽을 보면 분석가는 메모리 때문에 원가가 오를 것으로 봤고, 광 부품은 레이저 부족이 보도됐지만 400G·800G 모듈의 실제 시세 지수를 찾지 못한 상태다.
          </p>
          <p className="leading-7">
            한 Juniper 25G 리프는 검색 색인 때 값보다 2026-12-25에 연 페이지 값이 31% 높았는데, 색인 시점을 몰라 올랐을 가능성까지만 말할 수 있다. 그래서 이 글의 값은 2026-12-25 하루의 표시가이고, 견적 유효 기간이 짧아졌다는 점도 같이 기억해야 한다.
          </p>
          <p className="leading-7">
            한국 내 가격(나라장터 종합쇼핑몰 단가, 국내 비교 사이트)은 검색으로 잡히지 않아 찾지 못했다. 이런 가격 종류가 랙 하나의 계산에서 어떻게 합쳐지는지는 다음 절에서 본다.
          </p>
        </div>
      </section>
    </>
  );
}
