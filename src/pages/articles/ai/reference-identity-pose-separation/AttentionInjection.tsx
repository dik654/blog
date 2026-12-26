import { REF_ATTENTION } from "./viz/sections.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import AttentionScheduleViz from "./viz/AttentionScheduleViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function AttentionInjection() {
  return (
    <section id="attention-injection" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">정체성은 잠재가 아니라 어텐션으로 넣는다</h2>
        <ShortExplainer spec={REF_ATTENTION} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          다른 경로도 있다. IP-Adapter 논문은 텍스트용과 이미지용 어텐션 층을 따로 두는 분리 교차 어텐션(decoupled cross-attention)으로 이미지 프롬프트를 넣으며, 이미지 프롬프트를 텍스트 프롬프트와 함께 쓸 수 있다고 설명한다. 참조는 특징으로 바뀌어 어텐션에 들어간다.
        </p>
        <p className="leading-7">
          이 경로의 장점은 신호마다 맡는 층이 나뉜다는 것이다. 참조 픽셀을 출발점으로 쓰지 않으니 자세가 함께 끌려오는 정도가 줄어들 수 있고, 텍스트 조건은 그대로 남는다. 얼마나 줄어드는지는 이 글이 연 자료로 확인하지 못했다.
        </p>
        <p className="leading-7">
          이 방식에도 나름의 편향이 있을 수 있다. 어텐션으로 넣는 특징이 학습 데이터에 흔한 정면 얼굴에 치우쳐 있다면, 세기를 높일수록 정면 쪽으로 끌릴 수 있다. 가설이니 세기를 바꿔 가며 각도를 재서 확인한다.
        </p>
      </div>

      <h3 id="schedule-start" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        직접 재야 하는 것: 세기와 적용 구간
      </h3>
      <div className={PROSE}>
        <p className="leading-7">
          손잡이는 둘이다. 세기(얼마나 세게 넣나)와 적용 구간(디노이징의 어느 구간에 넣나)이다. 둘을 한 번에 바꾸면 기여를 가를 수 없으니, 한쪽을 고정하고 다른 쪽을 훑는 격자로 설계한다.
        </p>
        <p className="leading-7">
          구간을 훑을 때는 방향부터 정해야 한다. 디노이징 앞부분에서 큰 구조가 정해진다는 설명이 흔하지만, 이 글이 연 자료로는 확인하지 못해 가설로 둔다. 그 가설이 맞다면 정체성을 앞부분에만 거는 실험은 구조를 정하는 구간에 정체성을 얹는 셈이라 자세가 더 묶일 수 있고, 뒤에서 켜는 쪽이 자세를 푸는 방향일 수 있다.
        </p>
        <p className="leading-7">
          그러니 한 방향의 실험이 실패했다고 방법 전체를 접기 전에 반대 방향의 손잡이도 훑어야 한다. 앞부분에만 켜기와 뒷부분에만 켜기를 모두 돌리고, 두 지표(회전 각도와 정체성 유사도)를 같은 표에 둔다.
        </p>
      </div>
      <AttentionScheduleViz />
      <div className={PROSE}>
        <p className="leading-7">
          한 지표를 얻으면 다른 지표를 잃는 관계인지, 둘 다 좋아지는 영역이 있는지가 표에서 읽힌다. 늦게 켤수록 정체성이 약해지는지, 세기를 낮추는 편이 더 낫거나 같은 효과를 내는지도 이 표가 가려 준다. 결과는 모델 조합마다 달라서 값을 옮겨 쓸 수 없다.
        </p>
        <p className="leading-7">
          어텐션 주입의 구현과, 참조 이미지를 문맥에 이어 붙이는 다른 접근은 <Link to="/cs/ai/in-context-lora">In-Context LoRA</Link>가 다룬다. 여기서는 그 주입을 언제 어떻게 켜고 끄는지를 재는 설계만 다룬다.
        </p>
      </div>
    </section>
  );
}
