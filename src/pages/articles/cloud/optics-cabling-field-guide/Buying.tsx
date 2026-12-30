import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PRICE_SHORT } from "./viz/price.shorts";
import { COMPAT_SHORT } from "./viz/compat.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 6(compat, 호환 광의 두 질문) → 6(price-distance, 그림 E). 값은 2026-12-25 판매 목록 표시가에서 계산한 배수만 씁니다(달러 값은 등록 모듈 근거 장부). */
export default function Buying() {
  return (
    <>
      <section id="compat" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 호환 광 모듈은 동작 여부와 제조사 지원 여부를 따로 확인한다</h2>
        <ShortExplainer spec={COMPAT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            호환 모듈이 상표 모듈보다 몇 배 싸다는 것은 알겠는데, &quot;그래서 써도 되나&quot;에는 질문이 둘 겹쳐 있다. 스위치가 그 모듈을 받아서 링크를 올리는가, 그리고 나중에 문제가 났을 때 공급자가 그 스위치를 봐 주는가다.
          </p>
          <p className="leading-7">
            두 번째 질문은 문서로 확인할 수 있다. 한 공급자의 광 모듈 안내 문서는 자사가 공급한 광 모듈과 케이블은 기술 지원이 완전히 책임지지만, 자사가 공급하거나 검증하지 않은 서드파티 모듈과 케이블은 지원하지 않는다고 적었다. 서드파티 때문에 장비가 상한 경우의 책임도 사용자에게 있다고 밝혔다(2026-12-25에 연 문서). 다른 공급자들의 정책은 원문으로 확인하지 못했다.
          </p>
          <p className="leading-7">
            첫 번째 질문은 장비와 소프트웨어 버전의 조합마다 답이 달라서 문서 한 줄로 정할 수 없다. 어떤 장비에서 서드파티 모듈을 쓰려면 별도 명령이 필요하다는 보고가 포럼 글에 있었지만, 공급자 문서로 확인한 것이 아니므로 &quot;된다&quot;거나 &quot;안 된다&quot;고 단정하지 않는다.
          </p>
          <p className="leading-7">
            그래서 순서는 이렇게 잡는다. 쓰려는 스위치 모델과 소프트웨어 버전에서 그 규격의 호환 모듈을 지원하는지 공급자나 판매자에게 서면으로 받고, 대량 주문 전에 한 대에서 링크 상태와 오류 카운터를 며칠 지켜본다. 문제가 났을 때 상표 모듈로 바꿔 끼워 재현 여부를 가리는 조건은 지원 계약에서 확인하고, 예비 모듈도 상표 것으로 몇 개 두는 편이 낫다.
          </p>
          <p className="leading-7">
            이 수고가 아깝지 않은 것은 차액이 크기 때문이다. 앞 글 <Link to="/cs/cloud/dc-network-equipment-field-guide#rack-math">랙 계산</Link>에서 800G 64포트를 광으로 채우면 상표는 스위치 값의 약 4.9배, 호환은 약 0.9배였으니 차액이 스위치 값의 약 4배에 이른다. 그 돈을 지원의 대가로 낼지, 위험을 안고 아낄지는 위의 확인으로 정할 일이다.
          </p>
        </div>
      </section>

      <section id="price-distance" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 속도와 거리, 구리선 사용 여부에 따라 비용이 달라진다</h2>
        <ShortExplainer spec={PRICE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            값을 외우기보다 어느 축으로 움직이는지를 보면 견적서를 읽기 쉽다. 아래 표에는 2026-12-25의 판매 목록에서 상표 표시가를 직판 호환사 한 곳의 표시가로 같은 규격끼리 나눈 배수를 놓았는데, 속도가 오를수록 배수가 줄어든다는 점을 먼저 짚어 둔다.
          </p>
        </div>
        <RefTable
          caption="상표 표시가 대 직판 호환 표시가의 배수(2026-12-25 판매 목록, 같은 규격끼리)"
          head={["규격", "배수", "읽는 법"]}
          rows={[
            ["25G SR", "50~90배", "가장 큰 배수, 모듈 값 자체는 작음"],
            ["100G SR4", "30~67배", "상표가 공급자마다 크게 다름"],
            ["100G LR4", "약 6배", "거리가 늘면 호환 쪽 값이 많이 오름"],
            ["400G DR4", "약 5배", ""],
            ["400G SR4 · LR4", "약 7배", ""],
            ["800G SR8", "약 4배", "배수는 줄고 절대액은 큼"],
            ["800G DR8", "6~10배", "2km 상표와 500m LPO 상표를 호환 2×DR4에 견줌"],
            ["25G · 100G DAC", "약 9~15배", "구리도 배수가 큼"],
            ["100G AOC", "약 8~9배", ""],
            ["800G를 400G 둘로 나누는 수동 분기", "6~10배", "길이 1~3m"],
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            거리 축으로는 규칙이 다르다. 같은 상표 안에서 100G를 SR4에서 LR4로 바꾸면 값이 약 1.4배, 400G를 DR4에서 LR4로 바꾸면 약 1.9배가 되었고, 800G는 500m LPO 모듈이 2km 모듈의 약 60%였으니 거리가 네 배 이상 늘어도 값은 두 배를 못 넘은 셈이다.
          </p>
          <p className="leading-7">
            호환 쪽은 더 들쭉날쭉하다. 직판 호환사 한 곳에서 100G는 SR4에서 LR4로 가면 약 7.6배였지만 400G는 DR4에서 LR4로 가도 약 1.6배였다. 호환 SR4는 값이 아주 낮은데 LR4는 그만큼 내려가 있지 않다는 뜻이어서, 호환의 이득은 짧은 거리의 다중 모드와 구리에서 가장 크게 나타났다.
          </p>
          <p className="leading-7">
            그래서 랙 안은 구리, 랙 밖은 광이라는 기본 규칙이 값의 구조에서 그대로 나온다. 구리는 모듈 값이 아예 없고 배수도 가장 크며, 광은 속도가 오를수록 호환의 이득이 줄어들기 때문이다. 같은 가격 표시가 정가, 판매점, 호환, 중고 가운데 어느 종류인지는 <Link to="/cs/cloud/dc-network-equipment-field-guide#price-kinds">앞 글의 가격 종류 절</Link>을 같이 보면 된다.
          </p>
          <p className="leading-7">
            이 값은 직판 호환사 한 곳과 판매점 목록의 하루치 표시가다. 대형 리셀러가 파는 호환 상표는 직판 호환사 값의 5~10배였고, 한국 내 가격은 찾지 못했다. 레이저 부품 부족이 보도되었지만 400G와 800G 모듈의 실제 시세 지수는 찾지 못했으니, 이 표는 견적의 대용품이 아니라 배수의 흐름을 비교하는 데만 쓴다.
          </p>
        </div>
      </section>
    </>
  );
}
