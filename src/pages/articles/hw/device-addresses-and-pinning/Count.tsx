import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COUNT_SHORT, HUGE_PAGES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(count) → 7(huge-pages). 숫자는 ../device-addresses-and-pinning.tsx 머리 주석의 공유 숫자(모두 설명용 가정). */
export default function Count() {
  return (
    <>
      <section id="count" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 손으로 세어 보기: 1GiB는 262,144칸일까, 512칸일까</h2>
        <ShortExplainer spec={COUNT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            1GiB 버퍼를 등록하려면 고정할 페이지가 몇 개이고, 페이지를 키우면 얼마나 줄어들까?
          </p>
          <p className="leading-7">
            아래 값은 설명용 가정이다. 페이지 크기는 4KiB와 2MiB를 견주고, NIC 안에 주소 변환 항목을 2,000개까지 들고 있는 캐시가 있다고 놓았다. 실제 항목 수와 구조는 장치마다 다르며 고정에 걸리는 시간도 환경 따라 달라지므로, 시간은 숫자로 적지 않고 칸 수만 센다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 1GiB를 등록할 때 칸의 수"
          question="고정할 페이지 수와 장치 변환 캐시가 덮는 크기는 페이지 크기별로 얼마일까?"
          scope="설명용 가정이다. 버퍼 1GiB = 2^30 바이트, 페이지 4KiB = 2^12와 2MiB = 2^21, NIC 변환 캐시 2,000항목, 호스트 메모리 256GiB 중 192GiB 등록."
          steps={[
            {
              label: "4KiB 페이지로 센 칸 수",
              expression: "2^30 ÷ 2^12 = 2^18",
              result: "262,144개",
              reason: "고정은 페이지마다 하고 장치의 변환표도 페이지마다 항목이 필요하니, 칸 수가 곧 고정 횟수와 표 크기의 척도다.",
            },
            {
              label: "2MiB 페이지로 센 칸 수",
              expression: "2^30 ÷ 2^21 = 2^9",
              result: "512개",
              reason: "같은 1GiB를 더 큰 조각으로 세면 칸이 줄어든다. 단, 이 숫자가 맞으려면 버퍼가 실제로 2MiB 페이지들로 받쳐져 있어야 한다.",
            },
            {
              label: "줄어드는 배수",
              expression: "262,144 ÷ 512",
              result: "512배",
              reason: "페이지 크기가 2^9배(2MiB ÷ 4KiB)이므로 칸 수는 정확히 그만큼 줄어든다.",
            },
            {
              label: "변환 캐시 2,000항목이 덮는 크기, 4KiB 페이지",
              expression: "2,000 × 4KiB = 8,000KiB",
              result: "약 7.8MiB",
              reason: "캐시가 항목을 2,000개까지만 들 수 있다면 4KiB 페이지로는 1GiB 버퍼의 0.8%만 덮고, 나머지는 접근할 때마다 메모리에서 변환 항목을 가져와야 한다.",
            },
            {
              label: "변환 캐시 2,000항목이 덮는 크기, 2MiB 페이지",
              expression: "2,000 × 2MiB = 4,000MiB",
              result: "약 3.9GiB",
              reason: "같은 캐시가 1GiB 버퍼 전체를 덮고도 남는다. 큰 페이지가 변환 캐시 적중을 높이는 이유다.",
            },
            {
              label: "고정으로 회수할 수 없게 된 몫",
              expression: "256GiB − 192GiB",
              result: "64GiB",
              reason: "192GiB를 고정해 등록했다면 커널이 회수하거나 옮길 수 있는 몫은 최대 64GiB이고, 프로그램 본체와 파일 캐시가 이 안에서 움직인다. 고정량이 전체의 75%다.",
            },
          ]}
          conclusion="1GiB 등록은 4KiB 페이지에서 262,144번, 2MiB 페이지에서 512번의 고정과 변환 항목이 필요하고, 고정한 메모리는 그만큼 커널의 회수 대상에서 빠진다."
          caveats={[
            "NIC 변환 캐시의 항목 수와 교체 방식은 가정이다. 항목 하나가 연속한 여러 페이지를 덮는 장치도 있으니 장치 문서를 봐야 한다.",
            "고정에 걸리는 시간은 칸 수에 비례한다는 방향만 말할 수 있고, 계수는 CPU와 커널과 메모리 상태에 따라 달라서 측정으로만 알 수 있다.",
          ]}
        />
      </section>

      <section id="huge-pages" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 큰 페이지는 칸을 줄이는 대신 예약이 든다</h2>
        <ShortExplainer spec={HUGE_PAGES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            큰 페이지(huge page)는 항목 하나가 더 큰 조각을 가리키는 방식이다. 6절에서 본 대로 고정 횟수와 장치 변환 항목이 함께 줄어드니 큰 버퍼를 등록하는 서버가 큰 페이지를 찾는 것인데, 공짜는 아니다.
          </p>
          <p className="leading-7">
            연속한 물리 메모리가 필요한데 서버가 오래 돌아 메모리가 조각난 뒤에는 그런 공간을 구하기 어렵다. 그래서 미리 예약해 두는 방식을 쓰고, 예약한 만큼은 일반 용도로 쓰지 못한다. 리눅스에서는 예약한 개수를 /proc/meminfo의 HugePages_Total에서 본다.
          </p>
          <p className="leading-7">
            장치 쪽 단위는 또 따로다. 장치가 받아들이는 페이지 크기는 장치와 드라이버가 정하는데, GPU 메모리를 고정하는 NVIDIA 문서의 예제는 시작 주소를 64KB 경계로 맞춘 뒤 고정 함수를 부른다.
          </p>
          <p className="leading-7">
            문서의 64KB를 계산에서는 64KiB(2^16바이트)로 센다. 1GiB는 2^30을 2^16으로 나눈 16,384칸이라 호스트 쪽 4KiB 계산과는 척도가 다르다. 큰 페이지는 켜기만 하면 빨라지는 옵션이 아니라 칸 수와 장치 쪽 캐시를 맞추는 설계 결정인 셈이다.
          </p>
        </div>
      </section>
    </>
  );
}
