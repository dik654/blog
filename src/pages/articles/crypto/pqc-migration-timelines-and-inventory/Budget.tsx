import { SECTION_4 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MIGRATION_INEQUALITY_SHORT } from "./viz/migration.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(inequality) → 4(order). 숫자는 ../pqc-migration-timelines-and-inventory.tsx 머리 주석. */
export default function Budget() {
  return (
    <>
      <section id="inequality" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 필요한 기간 X + Y와 가정한 기간 Z를 비교한다</h2>
        <ShortExplainer spec={MIGRATION_INEQUALITY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            회사의 고객 기록을 떠올려 보자. 기록의 기밀을 유지할 기간을 X, 조사부터 전환 완료까지 걸리는 기간을 Y라고 한다. 기존 방식을 계속 신뢰할 수 있다고 가정한 기간은 오늘부터 Z년이다. 셋을 모두 같은 단위로 놓고 비교한다.
          </p>
          <p className="leading-7">
            전환을 마치기 직전까지도 기존 방식으로 통신한다. 그때의 마지막 기록까지 X년 동안 보호해야 하므로 오늘부터 필요한 기간은 Y년에 X년을 더한 값이다. X + Y가 Z보다 길면 계획한 기간 안에 보호해야 할 시간을 모두 담지 못한다.
          </p>
          <p className="leading-7">
            실제 Z는 알 수 없다. 이 계산에서는 Z를 몇 가지 값으로 가정해 일정을 점검한다. X는 기록의 성격과 보관 의무에 따라 정해지는 경우가 많다. 담당자가 줄이기 쉬운 쪽은 조사와 준비에 드는 Y다.
          </p>
        </div>

        <CalculationWalkthrough
          title="고객 기록을 보호하는 데 필요한 기간"
          question="비밀 기간 X가 10년, 전환 기간 Y가 6년이면 가정한 15년 안에 들어갈까? Y를 줄이면 얼마나 달라질까?"
          scope="단위는 연이다. 모든 기간은 예시로 정했다. Z의 실제 값은 알려져 있지 않으므로 이 계산으로 미래 시점을 예측할 수 없다."
          steps={[
            {
              label: "필요한 총기간",
              expression: "X + Y = 10 + 6",
              result: "16년",
              reason: "6년 뒤 전환을 마치기 직전의 기록도 10년간 보호해야 한다.",
            },
            {
              label: "Z와 비교",
              expression: "16 − 15",
              result: "1년 늦음",
              reason: "필요한 기간이 가정한 Z보다 1년 길다.",
            },
            {
              label: "Y를 줄이면",
              expression: "10 + 4",
              result: "14년, 1년 여유",
              reason: "목록 조사를 자동화해 Y를 6년에서 4년으로 줄였다고 가정한다.",
            },
            {
              label: "Z가 더 짧다면",
              expression: "Z = 12",
              result: "14 − 12 = 2년 늦음",
              reason: "전환을 더 앞당기거나, 보관 의무를 지키면서 장기 보관하는 데이터와 필요한 보호 기간 X를 줄일 여지가 있는지 살핀다.",
            },
          ]}
          conclusion="X + Y가 Z를 얼마나 넘는지 확인한 뒤 조사와 전환에 필요한 Y를 줄일 방법부터 찾는다."
          caveats={["이 계산은 이미 주고받은 내용도 오래 보호해야 하는 기밀 데이터에 맞는다. 서명에서는 다음 절처럼 X의 뜻이 달라진다.", "가정에 따라 여유가 달라진다. X + Y를 줄이면 일정에 여유가 생기지만 안전성을 보장하지는 않는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            예를 들어 우리 시스템에 2030년 기한이 적용된다면 그해에서 Y년을 거슬러 시작 시점을 잡는다. <Link to="/cs/crypto/quantum-computing-and-cryptographic-risk#comparison">관련 글의 9절</Link>에 나오는 숫자를 연도로 환산해 Z에 대입하지 않는다.
          </p>
        </div>
      </section>

      <section id="order" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 통신 기록과 펌웨어 검증 키는 지켜야 할 기간이 다르다</h2>
        <ShortExplainer spec={SECTION_4} />
        <div className={PROSE}>
          <p className="leading-7">
            키 교환을 전환할 때 X는 통신 내용의 기밀을 유지할 기간이다. 오늘 오가는 기록도 그 기간 동안 보호해야 한다. 일찍 전환할수록 기존 방식으로 남기는 기록이 줄어든다. 미국 지침도 키 설정 단계를 서명보다 한 해 앞에 둔다.
          </p>
          <p className="leading-7">
            서명은 서명이 유효한지 확인하는 시점이 중요하다. 과거에 검증을 마친 서명과 달리, 기기에 내장된 검증 키는 새 펌웨어를 받을 때마다 다시 쓴다. 출하 뒤 키를 바꿀 수 없다면 신뢰해야 할 기간 X가 사실상 기기 수명과 같다.
          </p>
        </div>
        <CalculationWalkthrough
          title="펌웨어 검증 키의 X와 Y"
          question="2년 뒤 출하하고 15년 쓰는 기기라면 검증 키를 언제까지 준비해야 할까? Z는 15년으로 가정한다."
          scope="설계에서 출하까지 2년이 걸리고 기기 수명은 15년인 예다. 출하 뒤에는 검증 키를 현장에서 바꾸지 못한다고 가정한다."
          steps={[
            {
              label: "전환 기간 Y",
              expression: "설계에서 출하까지",
              result: "2년",
              reason: "지금 설계할 때 검증 키를 정해 출하할 기기에 넣는다.",
            },
            {
              label: "믿어야 하는 기간 X",
              expression: "출하 후 기기 수명",
              result: "15년",
              reason: "기기는 그동안 같은 키로 서명을 검증한다.",
            },
            {
              label: "판정",
              expression: "2 + 15 vs 15",
              result: "17 > 15, 2년 늦음",
              reason: "이 가정에서는 기기를 출하할 때부터 양자내성 서명을 확인할 수 있어야 한다.",
            },
          ]}
          conclusion="현장에서 갱신할 수 없는 검증 키는 기기 수명만큼 써야 한다. 이 예에서는 X + Y가 Z를 넘으므로 설계 단계부터 전환을 준비한다."
          caveats={["현장에서 갱신할 수 있는 키는 다음 교체까지의 기간을 따로 따진다.", "실제 방식을 정하려면 표준과 장치의 크기 제약을 함께 봐야 하므로 한 가지를 권하지 않는다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            통신은 오래 보호해야 하는 기록부터 살핀다. 기기에 내장한 검증 키는 현장에서 갱신할 수 있는지 먼저 확인한다. 어느 쪽이든 키의 위치와 용도를 적어 둔 목록이 있어야 순서를 정할 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
