import ShortExplainer from "@/components/viz/ShortExplainer";
import { PLACEMENT } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";

export default function FormFactor() {
  return (
    <section id="form-factor" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        자체 랙과 통합 시스템, 클라우드에 맡길 일을 먼저 나눈다
      </h2>
      <ShortExplainer spec={PLACEMENT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          이 예에서는 평소의 요청은 자체 데이터센터 두 곳에서 처리하고 급증한 요청만 클라우드로 보낸다. 같은 70B 모델을 실행하더라도 세 가지 형태를 구분해야 한다. 직접 구매해 설치할 모듈과 서버, 랙 전체를 구입하는 통합 시스템, 특정 클라우드에서 시간 단위로 빌리는 서비스는 확보하는 방법과 장애 대응 책임이 다르다.
        </p>
        <p className="leading-7">
          여기서 Google TPU와 AWS Trainium은 수요가 늘었을 때 클라우드에서 쓸 후보다. 같은 모듈을 사서 자체 랙에 끼우는 방식으로 계산하지 않는다. NVIDIA와 AMD, Intel 제품은 제조사의 서버나 통합 랙으로 자체 시설에 들일 수 있다. 다만 제품이 공개됐어도 필요한 지역에서 수량과 납기를 맞출 수 있는지 따로 확인해야 한다.
        </p>
      </div>

      <TermBreakdown
        title="성능을 비교하기 전에 설치하거나 빌릴 수 있는지 살펴본다"
        items={[
          {
            term: "자체 랙의 모듈과 서버",
            description: "서버 소유자가 전력과 냉각, 네트워크와 예비품, 업그레이드를 책임진다.",
            example: "PCIe 카드나 OAM 또는 SXM 규격의 모듈을 담은 제조사 서버를 설치한다.",
            boundary: "모듈 규격이 같아도 기판이나 펌웨어, 연결 구성과 기술 지원이 가능한 조합은 달라질 수 있다.",
          },
          {
            term: "랙 단위 통합 시스템",
            description: "가속기와 고속 연결망, CPU와 네트워크 카드, 전력과 액체 냉각 설비를 랙 단위로 함께 구입한다.",
            example: "한 랙에 연결된 장치를 한 모델에 쓰면 자주 통신할 수 있는 범위를 넓힐 수 있다.",
            boundary: "기존 랙에 넣으려면 가속기 수 외에 바닥 하중과 배전 통로, 냉각수 분배 장치(CDU)와 정비 공간까지 맞아야 한다.",
          },
          {
            term: "클라우드 가속기 서비스",
            description: "클라우드 사업자가 장비와 시설을 운영한다. 사용자는 인스턴스나 슬라이스, 포드를 예약한다.",
            example: "TPU와 Trainium은 지역별 할당량과 예약 단위를 확인한 뒤 수요가 늘었을 때 쓴다.",
            boundary: "제품 페이지에 정식 출시(GA)라고 적혀 있어도 내 계정과 지역에서 즉시 확보할 수 있는 양은 다르다.",
          },
        ]}
      />

      <h3 id="facility-gate" className="mt-10 mb-3 scroll-mt-24 break-keep text-xl font-semibold">
        자체 랙이 전력과 발열을 감당할 수 있을까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          전력을 많이 쓰는 모듈을 고르면 서버 전원 공급 장치(PSU)부터 랙 전체의 지속 전력(kW)까지 다시 봐야 한다. 전력 공급로 A와 B 중 한쪽이 끊긴 N−1 상태에서도 견디는지 확인한다. 공랭과 직접 액체 냉각, CDU와 시설의 냉각수 순환 경로, 배관 누수 때의 격리 방식도 달라진다. 전력 증설과 냉각 공사가 늦어지면 장비가 먼저 와도 가동할 수 없다.
        </p>
        <p className="leading-7">
          자체 랙에서는 장비 가격과 시설 준비 기간, 남은 전력과 냉각 용량, 예비품과 현장 교체, 가중치를 가져오는 저장소와 네트워크 경로를 살핀다. 클라우드에서는 지역별 지연과 데이터 반출 요금, 할당량과 예약 할인, 데이터 위치와 사업자 장애에 따른 이전 비용을 살핀다. 두 방식은 비용 단위가 달라 월간 기본 사용량과 수요가 늘어난 시간의 추가 사용량을 같게 맞춰 환산한다.
        </p>
        <p className="leading-7">
          전력 공급과 열 제거 계산은 <Link to="/cs/gpu/hw-power-cooling">전력과 냉각</Link>에서 다룬다. 자체 시설과 클라우드에 요청을 나눠 보내는 정책은 이후 플랫폼 글에서 살펴본다. 이 사례에서는 배치할 수 없는 후보를 FLOPS 비교에서 뺀다.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-border bg-muted/20 p-5 text-sm leading-7">
        <p className="font-semibold text-foreground">다음 비교를 위해 남길 기록</p>
        <p className="mt-2 text-muted-foreground">
          자체 랙 후보에는 제조사의 부품표(BOM)와 인도 일정, 전력과 냉각 조건을 한 문서에 기록한다. 클라우드 후보에는 지역과 할당량, 예약 단위와 반출 조건을 적는다. 출시나 지원 표시만으로는 실제 배치 가능 여부를 알 수 없다.
        </p>
      </div>
    </section>
  );
}
