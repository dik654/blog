import { REF_GATE } from "./viz/sections.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "Ye 등, IP-Adapter", href: "https://arxiv.org/abs/2308.06721", note: "초록 확인. 텍스트용과 이미지용 어텐션 층을 분리한 decoupled cross-attention으로 이미지 프롬프트를 넣고 텍스트 프롬프트와 함께 쓴다." },
  { label: "Zhang 등, ControlNet", href: "https://arxiv.org/abs/2302.05543", note: "초록 확인. 사전학습한 확산 모델에 공간 조건을 붙이고 에지·깊이·분할·사람 자세 등으로 시험한다." },
  { label: "Hu 등, Animate Anyone", href: "https://arxiv.org/abs/2311.17117", note: "초록 확인. ReferenceNet으로 외형 세부를 합치고 pose guider로 움직임을 이끈다." },
];

export default function SeparationGate() {
  return (
    <section id="separation-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">한 신호가 두 역할을 겸하고 있는지부터 확인한다</h2>
        <ShortExplainer spec={REF_GATE} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          결과가 안 나올 때 흔히 하는 실수는 엉뚱한 곳에서 원인을 찾는 것이다. 문구를 다듬고, 손잡이를 반대로 돌리고, 한 방향의 실험이 실패했다고 방법을 접는다. 세 경우 모두 한 신호가 두 가지 일을 하고 있지 않은지 먼저 묻지 않은 데서 시작한다.
        </p>
        <p className="leading-7">
          그리고 세 경우에 모두 통하는 절차가 하나 있다. 의심하는 신호를 완전히 꺼 보는 것이다. 참조 조건을 끄면 자세가 풀리는지, 정체성 주입을 끄면 후면 얼굴이 달라지는지가 쌍 비교 한 번으로 갈린다.
        </p>
        <p className="leading-7">
          실험을 설계할 때 지킬 것은 네 가지다. 한 번에 하나만 바꾸고, 시드를 여러 개 돌려 변동의 폭부터 알며, 격리 조건의 결과를 실제 구성의 한계로 읽지 않고, 반대 방향의 손잡이도 훑어 본 뒤에 결론을 낸다.
        </p>
        <p className="leading-7">
          다음 글은 다양성 쪽이다. 참조가 정체성을 공급한다면 그 참조는 어디서 얻는지, 모델을 설득해서 다양한 인물을 뽑을 수는 있는지를 다룬다. 해상도와 영역별 처리는{" "}
          <Link to="/cs/ai/roi-resolution-identity-budget">해상도 예산</Link>에서 다룬다.
        </p>
      </div>

      <h3 className="mt-10 mb-3 text-xl font-semibold">확인한 것과 확인하지 못한 것</h3>
      <div className={PROSE}>
        <p className="leading-7">
          아래 논문은 2026-12-24에 초록 페이지를 직접 열어 확인했다. 계산 장부의 인물 5명·시드 20개·각도 4개는 설명용 가정이며 측정한 값이 아니다.
        </p>
      </div>
      <ul className="my-4 space-y-2 pl-5 text-base leading-7">
        {SOURCES.map((s) => (
          <li key={s.href} className="list-disc">
            <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
            <span className="text-muted-foreground"> — {s.note}</span>
          </li>
        ))}
      </ul>
      <div className={PROSE}>
        <p className="leading-7">
          확인하지 못한 것도 있다. 논문은 초록만 읽은 터라 본문 실험은 인용하지 않았다. 참조 잠재가 자세를 얼마나 붙잡는지, 어텐션 주입이 정면 쪽으로 편향되는지, 정체성을 늦게 켜면 자세가 풀리는지, 관절 좌표가 앞뒤를 구분하지 못하는지는 공개 자료로 확인하지 못해 가설로 적었고, 직접 재는 방법을 설계로 남겼다. 세기와 구간의 구체적인 값은 모델 조합마다 달라서 싣지 않았다.
        </p>
      </div>
    </section>
  );
}
