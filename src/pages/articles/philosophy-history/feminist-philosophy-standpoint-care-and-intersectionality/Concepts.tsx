import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MECHANISM_SHORT, NAMES_SHORT, NEED_SHORT, PICTURE_SHORT } from "./viz/sections.shorts";

export default function Concepts() {
  return (
    <>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 권리 요구에서 넓어진 철학의 범위</h2>
        <div className="mb-8"><ShortExplainer spec={PICTURE_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            울스턴크래프트와 여성 참정권 운동의 권리 비판, 여성은 사회적으로 만들어진다고 본 보부아르, 1960~70년대 해방 운동에서 터져 나온 몸·노동·가족의 물음은 저마다 다른 조건에서 나왔다. 인종과 성별을 따로 떼어 보는 분석은 흑인·유색인 여성의 사상과 활동이 오래전부터 비판해 왔다.
          </p>
          <p className="leading-8">
            그 뒤 페미니즘 철학은 윤리·인식론·과학철학은 물론 형이상학과 언어·정치철학 안으로도 들어가 기존 개념을 고쳤다. 분석·대륙·프래그머티즘·탈식민 전통을 가로질렀는데, 각 흐름 안에서도 본질주의와 보편화를 둘러싼 논쟁이 끝나지 않고 이어진다.
          </p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          역사를 한 번의 물결이나 하나의 여성 범주로 정리할 수 없는 이유가 여기에 있다.
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 주변 위치라고 저절로 더 참인 것은 아니다</h2>
        <div className="mb-8"><ShortExplainer spec={NEED_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            경영진의 눈에 띄지 않는 비공식 업무와 차별은 당사자가 먼저 알아챌 수 있다. 사회적 위치에 따라 떠올리는 물음과 손에 닿는 자료가 달라지기 때문에, 기존 연구의 사각지대를 찾으려면 여러 관점이 필요하다.
          </p>
          <p className="leading-8">
            그렇다고 억압을 겪었다는 사실만으로 모든 판단이 참이 되지는 않는다. 내면화된 편견도 있고 집단 안의 차이와 서로 부딪치는 증거도 있어서 검토를 건너뛸 수 없다. 관점의 차이는 출발점이며, 공개된 비판과 자료를 거치면서 지식을 더 단단하게 만드는 절차가 뒤따라야 한다.
          </p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          배제된 경험의 가치를 인정하는 일과 그것을 검증할 책임은 함께 간다.
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 입장 인식론·돌봄 윤리·교차성, 세 이름</h2>
        <div className="mb-8"><ShortExplainer spec={NAMES_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            입장 인식론은 지식을 만드는 사람의 사회적 위치에 따라 눈에 들어오는 문제와 모르고 지나가는 부분이 달라진다고 본다. 주변화된 위치에서 출발한 비판적 탐구가 권력의 사각지대를 드러낼 수 있다는 것이다. 돌봄 윤리는 의존과 관계, 구체적 필요에 응답하는 일을 도덕의 중심 문제로 놓는다.
          </p>
          <p className="leading-8">
            교차성은 인종·성별·계급 같은 권력 관계가 따로따로 더해지기보다 서로를 바꾸면서 특정한 경험과 제도적 누락을 만든다고 보는 분석 도구다. 세 개념은 여성의 경험이 하나라고 가정하지 못하도록 서로를 제한한다.
          </p>
        </div>
        <TermBreakdown
          title="페미니즘 철학의 세 분석 도구"
          items={[
            { term: "입장 인식론", description: "사회적 위치가 질문·자료·사각지대를 바꾸며 비판적 탐구의 출발점이 될 수 있다는 접근이다.", example: "평가자보다 심사받는 사람이 비공식 돌봄 노동과 배제 절차를 먼저 볼 수 있다.", boundary: "주변화된 사람의 모든 믿음이 자동으로 참이라는 주장은 아니다." },
            { term: "돌봄 윤리", description: "의존·관계·구체적 필요에 응답하고 삶을 유지하는 일을 도덕 판단의 중심에 두는 접근이다.", example: "휴가와 멘토링을 개인 비용이 아니라 조직 유지 노동으로 본다.", boundary: "여성은 본래 돌봄에 더 적합하다는 성 역할 주장이 아니다." },
            { term: "교차성", description: "여러 권력 관계가 서로를 바꾸며 단일 축으로 설명되지 않는 경험과 제도 누락을 만든다는 분석이다.", example: "흑인 여성의 차별이 흑인 남성이나 백인 여성 비교만으로 사라지는 문제를 본다.", boundary: "정체성 항목을 단순히 더해 개인 점수를 만드는 방법은 아니다." },
          ]}
        />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          누가 아는가, 무엇이 삶을 유지하는가, 권력은 어떻게 겹치는가를 나눠 묻는 셈이다.
        </p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 장부에 빠진 노동·교차 집단·결정 권한 넣기</h2>
        <div className="mb-8"><ShortExplainer spec={MECHANISM_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            100명 사례를 조사 설계로 바꾸려면 먼저 후보가 되기 전의 흐름, 곧 채용과 부서 배치, 돌봄 휴가와 평가 기회를 적는다. 그다음 여성 40명을 한 덩어리로 묶지 않고 인종·장애·직무처럼 관련 있는 교차 집단마다 결과와 인터뷰를 확인한다.
          </p>
          <p className="leading-8">
            마지막에는 눈에 보이지 않는 멘토링과 감정 노동을 누가 떠맡았는지, 평가 기준과 이의 절차를 누가 정했는지를 본다. 숫자 차이를 개인의 자신감 교육으로만 메우려 해서는 안 된다. 시간 배분·보상·권한 구조를 바꾼 뒤 결과를 다시 재야 한다.
          </p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          승진율 두 개에서 시작한 물음이 여기서 조사와 수정의 절차가 된다.
        </p>
      </section>
    </>
  );
}
