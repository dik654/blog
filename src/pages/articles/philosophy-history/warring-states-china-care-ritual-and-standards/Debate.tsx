import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import DebateNetworkViz from "./viz/DebateNetworkViz";
import { NEED_SHORT, NAMES_SHORT, MECHANISM_SHORT } from "./viz/sections.shorts";

export default function Debate() {
  return (
    <>
      <section id="picture" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 서로 비판하고 빌려 쓴 논쟁망</h2>
        <DebateNetworkViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            묵가는 유가의 두꺼운 장례와 음악을 비용 낭비라고 비판했고, 맹자와 순자는 묵가를 비롯한 경쟁 사상을 반박했다. 한비자는 앞선 행정 사상을 묶으면서도 유가와 도가의 언어를 새 방식으로 가져다 썼다.
          </p>
          <p className="leading-8">
            후대의 ‘유가·도가·묵가·법가’ 분류는 여러 저자와 편집층, 논쟁이 얽힌 것을 나중에 정리한 이름이다. 당시 사람이 모두 네 학교 가운데 하나의 회원이었다고 상상하는 순간 문헌이 서로 교차하고 변해 간 모습은 사라진다.
          </p>
        </div>
        <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          ‘백가쟁명’은 서로 닿지 않는 상자 목록이 아니라 비판과 차용이 오간 마당이었다.
        </p>
      </section>
      <section id="need" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 겸애는 누구나 똑같이 좋아하라는 말일까?</h2>
        <div className="mb-8"><ShortExplainer spec={NEED_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            묵가의 겸애는 가까운 사람에게 품는 감정을 없애라는 말이라기보다, 다른 집과 나라를 해쳐 자기 편만 이롭게 하는 차별적 행동을 겨눈 비판이다. 공격 전쟁을 줄이고 유능한 사람을 쓰며 생활에 보탬이 되는 정책인지 재는 기준으로 쓰인다.
          </p>
          <p className="leading-8">
            그렇다고 긴장이 없는 것은 아니어서, 묵가의 정치는 위계적 통일과 상동(윗사람의 판단에 뜻을 같이함)도 강조한다. 널리 이롭게 하겠다는 목표만으로는 누가 이익을 계산하고 반대 의견을 어디까지 허용할지까지 저절로 정해지지 않는다.
          </p>
        </div>
        <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          정책이 미치는 범위와 마음속 감정은 따로 물어야 한다.
        </p>
      </section>
      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 겸애, 의례 수양, 행정 표준</h2>
        <div className="mb-8"><ShortExplainer spec={NAMES_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            묵가의 겸애는 자기 집단의 이익 때문에 다른 사람을 해치지 말고 서로의 이익을 함께 헤아리라는 원리다. 의례 수양은 유가의 접근으로, 형식과 역할을 되풀이해 욕망과 판단을 길들이려 한다.
          </p>
          <p className="leading-8">
            행정 표준은 법가 계열의 장치다. 관리의 말과 성과, 직책과 상벌을 공개된 기준에 맞춰 군주의 명령이 조직 끝까지 닿게 하는데, 이를 현대의 법치와 같은 뜻으로 곧장 옮길 수는 없다.
          </p>
        </div>
        <TermBreakdown
          title="전국시대 논쟁의 세 기준"
          items={[{"term": "겸애", "description": "자기 집단만 이롭게 하려고 다른 집단을 해치지 말고 서로의 이익을 함께 헤아리라는 묵가의 원리다.", "example": "공격 전쟁과 지나친 의례에 드는 비용을 구제로 돌릴지 묻는다.", "boundary": "모든 사람에게 같은 감정을 느끼라는 단순한 명령은 아니다."}, {"term": "의례 수양", "description": "되풀이하는 형식과 교육으로 관계와 욕망을 조정하는 유가의 접근이다.", "example": "배분 절차와 관리의 태도가 신뢰를 만드는지 본다.", "boundary": "지금의 모든 위계와 관습을 옳다고 인정하는 것은 아니다."}, {"term": "행정 표준", "description": "직책·보고·성과·상벌을 명시해 조직을 통제하는 fa 계열의 장치다.", "example": "구제 40이 실제로 전달됐는지 책임자를 기준에 맞춰 따진다.", "boundary": "군주를 법 아래에 두는 현대 법치와 같은 뜻은 아니다."}]}
        />
        <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          도덕이 미치는 범위, 사람을 기르는 형식, 관리를 묶는 장치는 서로 다른 것이다.
        </p>
      </section>
      <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 결과와 행동과 권력, 세 장부의 검사</h2>
        <div className="mb-8"><ShortExplainer spec={MECHANISM_SHORT} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            먼저 결과를 본다. 구제 40이 실제 곡물과 의료로 전달됐는지, 군비를 줄인 일이 방어 실패로 이어졌는지 공격 억제로 이어졌는지 확인한다. 관리가 기준을 속이지는 않았는지, 의례가 공동체의 신뢰를 쌓았는지 권력 과시에 그쳤는지도 따로 살핀다.
          </p>
          <p className="leading-8">
            한 철의 결과로 학파 전체를 판정할 수는 없다. 가뭄·전쟁·운송 조건과 반대 사례를 함께 놓고, 같은 기준이 되풀이해서 어떤 행동을 낳는지 따라가야 한다.
          </p>
        </div>
        <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          좋은 목적이 집행 과정에서 뒤집히는 지점은 이렇게 장부를 나눠야 드러난다.
        </p>
      </section>
    </>
  );
}
