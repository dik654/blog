import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REVIEW_SHORT, ROUTES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(routes) → 6(limits). 숫자는 ../dc-floor-load-structure.tsx 머리 주석의 공유 숫자와 Supermicro 치수(2,236 × 600 × 1,068mm). */
export default function Field() {
  return (
    <>
      <section id="routes" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 위로 쌓이는 높이와 랙이 들어오는 길</h2>
        <ShortExplainer spec={ROUTES_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바닥이 버텨도 랙이 곧바로 서는 것은 아니다. 랙 위에는 버스웨이와 트레이와 배관이 올라가고, 랙은 하역장에서 전산실까지 오는 길 전체가 같은 무게를 받아야 한다. 둘 다 지은 뒤에 고치기 어렵다는 점에서 바닥과 같은 종류의 제약이다.
          </p>
          <p className="leading-7">
            층고부터 보자. TIA-942 초판을 해설한 기사는 전산실 천장 높이 최소를 8.5ft(약 2.6m)로 적었고, Supermicro의 GB200 NVL72 랙은 높이가 2,236mm라서 최소 천장에서는 랙 위에 0.36m만 남는다. 거기에 버스웨이와 케이블 트레이와 수냉 헤더 배관과 소방 설비를 넣고 작업할 틈까지 두기는 어려우니, 실제 신축은 최소값보다 훨씬 높이 잡을 것으로 보인다. 다만 실제 층고의 공개 통계는 찾지 못해 숫자는 단정하지 않는다.
          </p>
          <p className="leading-7">
            앞뒤 통로도 바닥 계산에 들어갔던 값이다. 같은 해설 기사는 랙 앞 여유 4ft(최소 3ft), 뒤 여유 3ft(최소 2ft)를 적었다. 통로가 좁으면 분담 면적이 줄어 10.2kPa가 올라가고, ASHRAE 백서에 따르면 후면 도어 열교환기를 달 때는 랙 열의 간격을 더 잡아야 한다.
          </p>
          <p className="leading-7">
            반입 길은 하역장, 화물 엘리베이터, 복도, 전산실 문턱까지 한 줄로 이어진다. 백서는 전산 공간이 랙의 치수뿐 아니라 무게도 받아야 한다고 쓰며, 이동 중에는 접지점이 작은 캐스터로 바뀌니 길목마다 허용치를 따로 봐야 한다. 확인하는 방법은 <Link to="/cs/gpu/datacenter-site-readiness#delivery-path">데이터센터 현장 준비</Link>에, 리프트와 반입 절차는 <Link to="/cs/gpu/dc-rack-floor-practice#operations">랙 앞 현장 실무</Link>에 있다.
          </p>
          <p className="leading-7">
            공급자 치수로 바꾸면 발자국도 달라진다. Supermicro 랙은 폭 600mm, 깊이 1,068mm라서 발자국이 0.641m²이고, 같은 1,500kg(가정)이면 2,340kg/m², 약 22.9kPa로 깊이 1.2m를 가정했던 20.4kPa보다 약 12% 높다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 계산이 끝난 자리에서 시작하는 구조 기술사의 일</h2>
        <ShortExplainer spec={REVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이 글의 계산은 랙 한 대를 방 평균에 견주어 감을 잡는 도구일 뿐 판정이 아니다. 판정은 슬래브와 보에 실제 하중 배치를 올려서 하고, 이중마루와 배관과 천장 설비의 고정하중, 통로를 오가는 사람과 운반 장비의 하중은 따로 더한다.
          </p>
          <p className="leading-7">
            가정도 하나 더 짚어 두자. 1,500kg은 공개 문서로 확인한 값이 아니다. NVIDIA의 DGX GB200 사용자 가이드에는 랙 전력 약 120kW만 있고 Supermicro 데이터시트에도 무게 항목이 없었으니, 설치 전에 제조사 문서나 서면 답변으로 받아야 한다.
          </p>
          <p className="leading-7">
            간접 근거는 있다. NVIDIA가 OCP에 기여한 설계 글은 랙에 100lb(약 45kg) 넘는 강재 보강을 넣고 부품과 프레임 사이 6,000lb(약 2.7톤)의 결합력을 견디게 했다고 밝혔는데, 큰 랙이라는 것을 알려 줄 뿐 총 무게의 근거는 아니다.
          </p>
        </div>
        <ProgressiveDetail
          title="바닥을 보강하는 방법은 왜 다루지 않았을까?"
          preview="보 밑 철골 보강이나 슬래브 증타 같은 공법은 일반 건축 지식이고, 데이터센터 적용 사례의 1차 자료를 찾지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              어느 공법이든 구조 기술사의 검토가 먼저다. 일반적으로 알려진 보강 방법이 있다는 사실만으로는 이 방에서 얼마까지 올릴 수 있는지를 말할 수 없고, 보강의 비용과 기간도 공개 자료로 확인하지 못했다. 그래서 랙을 띄엄띄엄 놓거나 하중 분산판을 쓰는 방법은{" "}
              <Link to="/cs/gpu/datacenter-site-readiness#load-arithmetic">데이터센터 현장 준비</Link>의 설명으로 대신한다.
            </p>
          </div>
        </ProgressiveDetail>
        <ProgressiveDetail
          title="기준표의 5~12kPa를 한국 건물에 그대로 적용해도 될까?"
          preview="안 된다. 표준 해설 기사의 값을 비교용으로 놓았을 뿐이고, 한국 건물의 값은 도면과 건축 구조 기준이 정한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              한국의 건축 구조 기준에는 용도별 설계 활하중이 있고 개정 움직임도 있다고 알려졌지만, 이 글을 쓰며 전산실 행의 값을 원문으로 확인하지 못했다. 그래서 기억이나 2차 자료의 값은 쓰지 않고, 설계 도면에 적힌 허용치를 받는 것을 기본으로 삼았다.
            </p>
            <p className="leading-7">
              TIA 값에도 한계가 있다. 2004년 값은 초판 무렵 해설이고 현행판에서 같은지는 표준 원문이 유료라 확인하지 못했다. 2024년 값은 작은 방에 대한 완화일 뿐, 큰 방의 기준을 바꾼다는 근거는 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>
    </>
  );
}
