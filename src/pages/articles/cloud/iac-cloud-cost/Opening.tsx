import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import NatBillViz from "./viz/NatBillViz";
import { IAC_FIVE_CELLS, IAC_INCIDENT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 iac-cloud-cost.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 장부를 잃은 도구가 운영 데이터베이스를 지운 날</h2>
        <ShortExplainer spec={IAC_INCIDENT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2026년 2월, 한 개발자가 새 컴퓨터에서 인프라를 코드로 관리하는 도구를 돌렸다. 도구가 무엇을 만들어 두었는지 적어 둔 장부 파일은 옛 노트북에 남아 있어서, 도구는 아무것도 없다고 믿었다. 그가 공개한 글에 따르면 일은 정리하던 중에 벌어졌는데, 옛 장부로 현재 장부를 덮어쓴 뒤 삭제 명령이 돈 것이다.
          </p>
          <p className="leading-7">
            운영 데이터베이스와 자동 백업이 함께 사라진 것이다. 클라우드 지원팀이 내부에 남은 사본을 찾아 정확히 24시간 뒤에 복구했지만, 그 복구 경로를 얻으려고 지원 등급을 올리면서 클라우드 비용이 약 10% 늘었다고 그는 적었다(경험담).
          </p>
          <p className="leading-7">
            코드는 하나도 바뀌지 않았는데 도구는 왜 있는 것을 없다고 보고, 없애도 되는 것으로 판단했을까? 클라우드를 코드로 굴릴 때 실제로 사고가 나는 곳은 도구가 쓰는 장부와 클라우드가 쓰는 청구 장부이고, 지금부터 그 둘을 따라가 본다.
          </p>
          <p className="leading-7">
            지표와 로그로 이상을 찾고 코드로 고쳐 다시 재는 큰 순환은{" "}
            <Link to="/cs/cloud/cloud-reliability-observability-iac#names">클라우드 신뢰성과 관측</Link>에서 다뤘다. 여기서는 그 순환을 실제로 돌릴 때 장부가 깨지는 자리와 청구서가 늦게 오는 자리를 들여다본다.
          </p>
          <p className="leading-7">
            우선은 도구가 실제 클라우드가 아니라 자기 장부를 본다는 것만 기억해 두면 된다. 그 장부와 청구서가 어디에 끼어 있는지는 요청이 지나는 길을 먼저 그려야 보인다.
          </p>
        </div>
        <ContentBoundary article="iac-cloud-cost" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 코드 한 줄이 청구서 한 줄이 되기까지, 다섯 칸</h2>
        <ShortExplainer spec={IAC_FIVE_CELLS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 길은 단순하다. 사람이 원하는 인프라를 코드로 적으면, 도구가 장부와 비교해 무엇을 바꿀지 정하고 클라우드에 요청한다. 만들어진 서버와 네트워크는 쓰이는 만큼 계량되고, 그 계량이 모여 청구서와 예산 알림이 되는 것이다.
          </p>
          <ol>
            <li>사람이 적은 코드</li>
            <li>도구가 가진 장부 파일</li>
            <li>클라우드에 보내는 생성·변경·삭제 요청</li>
            <li>실제로 돌아가는 서버와 네트워크 장비</li>
            <li>계량된 사용량과 그 뒤에 오는 청구서·알림</li>
          </ol>
          <p className="leading-7">
            시차는 이 길의 두 군데에서 생긴다. 도구는 코드와 장부를 비교할 뿐 실제 클라우드를 직접 대조하지 않으니 장부가 낡으면 판단도 낡고, 청구 쪽은 사용과 집계 사이에 몇 시간이 끼어 돈이 나가는 속도보다 알림이 늦게 온다.
          </p>
          <p className="leading-7">
            그래서 칸마다 두 가지를 묻게 된다. 이 칸의 기록이 실제와 어긋나면 무엇을 잘못 만들거나 지우는가, 그리고 이 칸에서 생긴 비용을 누가 언제 알게 되는가?
          </p>
          <p className="leading-7">
            큰 흐름은 이 정도면 충분하다. 이번에는 넷째 칸, 곧 사설망의 서버가 바깥으로 나가는 관문 하나에 숫자를 넣어 청구서가 어떻게 커지는지 세어 보자.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 무료인 줄 알았던 백업 10TB, 매달 604달러</h2>
        <NatBillViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            서울 리전의 사설망 서버들이 매달 10TB를 같은 리전 객체 저장소로 백업한다고 하자(가정). 같은 리전 안이라 보내는 요금은 0인데, 청구서에는 왜 이 백업 몫이 매달 600달러 넘게 찍힐까?
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사설망의 서버에는 바깥 주소가 없어서, 바깥으로 나가는 요청은 주소를 바꿔 주는 관문을 지난다. 가용 영역 세 곳에 관문을 하나씩 두면(가정) 관문은 켜 둔 시간만큼, 그리고 지나간 데이터 GB만큼 따로 돈을 받는다.
          </p>
          <p className="leading-7">
            같은 리전 저장소로 가는 데이터는 인터넷으로 나가지 않으니 보내는 요금이 붙지 않는다. 그런데 관문을 지나는 순간 처리 요금은 붙는다. 서울 단가로 10TB, 곧 10,240GB면 처리 요금만 604.16달러이고, 관문 세 개를 한 달 켜 둔 시간 요금 129.21달러가 더해진다.
          </p>
          <p className="leading-7">
            이 백업을 관문 대신 저장소로 바로 가는 길로 돌리면 처리 요금 604.16달러가 사라진다. 그 길은 같은 리전 객체 저장소와 키값 데이터베이스에만 열 수 있고 요금이 없는데, 관문은 다른 트래픽을 위해 남으므로 시간 요금 129.21달러는 그대로다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 관문을 지나는 백업 10TB"
          question="서울 리전에서 매달 10TB를 같은 리전 저장소로 백업할 때 관문 요금은 얼마이고, 직행 길로 돌리면 얼마가 남을까?"
          scope="관문 세 개(가용 영역마다 하나)와 그 관문을 지나는 백업 10TB만 센다. 1개월은 730시간, 1TB는 1,024GB로 둔다."
          steps={[
            {
              label: "백업량을 GB로",
              expression: "10TB × 1,024",
              result: "10,240GB",
              reason: "가격표는 GB 단위로 매기므로 TB를 GB로 바꾼다.",
            },
            {
              label: "관문 처리 요금",
              expression: "10,240GB × $0.059",
              result: "$604.16",
              reason: "서울 리전 관문은 지나간 GB마다 0.059달러를 받는다. 같은 리전 저장소로 가는 트래픽도 예외가 아니다.",
            },
            {
              label: "관문 시간 요금",
              expression: "3개 × 730시간 × $0.059",
              result: "$129.21",
              reason: "가용 영역마다 하나씩 둔 관문은 데이터가 없어도 켜 둔 시간만큼 낸다.",
            },
            {
              label: "한 달 관문 요금",
              expression: "$604.16 + $129.21",
              result: "$733.37",
              reason: "보내는 요금은 같은 리전 안이라 0이므로 이 백업이 만드는 요금은 관문 몫뿐이다.",
            },
            {
              label: "직행 길로 돌린 뒤",
              expression: "$733.37 − $604.16",
              result: "$129.21",
              reason: "처리 요금이 빠지고 다른 트래픽용으로 남긴 관문의 시간 요금만 남는다.",
            },
          ]}
          conclusion="같은 리전 저장소로 가는 10TB에서 관문 처리 요금 604.16달러가 매달, 1년이면 7,249.92달러가 나간다. 무료 직행 길 하나면 이 몫이 사라진다."
          caveats={[
            "10TB와 관문 세 개는 계산을 보이려고 정한 값이다(가정).",
            "단가는 클라우드 공개 가격표(2026-12-11 수신)의 서울 리전 값이며 요금은 바뀔 수 있다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 계산을 버지니아 리전 단가로 하면 처리 요금 460.80달러, 시간 요금 98.55달러가 나온다. 해외 글의 숫자를 그대로 옮기면 서울 청구서를 약 24% 낮게 잡는 셈이다.
          </p>
          <p className="leading-7">
            이제 손에 든 것은 둘인데, 보내는 요금이 0이어도 붙는 604.16달러와 같은 구성인데 리전마다 다른 단가다. 이 숫자와 첫 절의 장부 사고를 놓고 보면 칸마다 어떤 보호 장치를 두어야 할까?
          </p>
        </div>
      </section>
    </>
  );
}
