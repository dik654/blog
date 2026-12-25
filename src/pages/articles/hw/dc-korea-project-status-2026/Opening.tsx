import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { STATUS_SHORT } from "./viz/status.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(ladder). 숫자는 ../dc-korea-project-status-2026.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. &quot;착공했다&quot;는 기사 뒤에서 무엇을 더 확인해야 할까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            기준일은 2026년 12월 25일입니다. 이 한 달 사이에만 새만금은 건축허가를 받았고 동해는 착공식을 열었으며 수도권에서는 소형 센터 하나가 법정에서 공방 중이라는 기사가 나왔는데, 세 기사의 제목은 모두 비슷하게 읽힙니다.
          </p>
          <p className="leading-7">
            그래서 일반론보다 장면 몇 개를 따라갑니다. 누가 어디서 무엇을 발표했고, 어디서 막혔거나 아직 확인되지 않았으며, 어떤 결정이 내려졌고, 돈이 얼마나 걸렸는지를 공개 보도자료와 사업자 자료, 보도에서 직접 연 것만으로 적었습니다.
          </p>
          <p className="leading-7">
            사업자가 한 말은 &quot;누가 주장&quot;으로, 기사로만 본 값은 &quot;보도 기준&quot;으로 표시하고, 특정 기업의 내부 사정이나 속셈은 짐작하지 않습니다. 문 여섯으로 사업이 막히는 이유는 <Link to="/cs/gpu/dc-ai-build-korea-map">큰 그림 글</Link>이, 평가 서류는 <Link to="/cs/gpu/dc-grid-impact-assessment-korea">전력계통영향평가 글</Link>이 다루니 여기서는 되풀이하지 않습니다.
          </p>
        </div>
        <ShortExplainer spec={STATUS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림은 새만금 사업 하나가 2026년에 지난 서류를 날짜순으로 놓은 것입니다. 앞의 네 칸은 날짜가 있지만 전기와 가동 칸은 자료에 적힌 것이 없어 비어 있고, 이 빈칸이 곧 기사만 읽어서는 알 수 없는 부분입니다.
          </p>
          <p className="leading-7">
            먼저 울산, 해남, 새만금, 동해에서 날짜와 숫자가 어떻게 놓이는지 보고(3~6절), 이어서 멈춘 사업과 수도권, 2027년에 걸린 날짜를 봅니다(7~9절).
          </p>
        </div>
        <ContentBoundary article="dc-korea-project-status-2026" />
      </section>

      <section id="ladder" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 같은 날짜가 서로 다른 사건일 때</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            사업 하나의 기사는 발표, 협약, 허가, 착공식, 준공, 가동 가운데 서로 다른 날을 제목으로 삼습니다. 상태를 읽는 방법은 <Link to="/cs/gpu/dc-ai-build-korea-map#read-status">큰 그림 글의 6절</Link>에 있고, 여기서는 그 방법을 사례마다 적용해서 어느 칸이 확인되었는지 표시합니다.
          </p>
          <p className="leading-7">
            표시는 세 가지로, 정부나 지자체의 보도자료는 공식 발표, 회사가 자기 사업을 설명한 자료는 사업자 주장, 신문이나 방송에서만 본 값은 보도 기준이라고 적습니다. 같은 숫자라도 누가 말했는지에 따라 무게가 다르니까요.
          </p>
          <p className="leading-7">
            MW도 조심해서 읽습니다. 사업자 자료는 대개 이 MW가 한전에서 받는 전기 전체(수전 용량)인지 서버가 쓰는 몫(IT 부하)인지 밝히지 않아서, 구분이 적히지 않은 숫자는 합치거나 서로 견주지 않습니다.
          </p>
        </div>
      </section>
    </>
  );
}
