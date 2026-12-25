import { Link } from "react-router-dom";
import AttentionScheduleViz from "./viz/AttentionScheduleViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function AttentionInjection() {
  return (
    <section id="attention-injection" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">정체성을 잠재가 아니라 어텐션으로 넣습니다</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          다른 경로가 있습니다. IP-Adapter 논문은 텍스트용과 이미지용 어텐션 층을 따로 두는 분리 교차 어텐션(decoupled cross-attention)으로 이미지 프롬프트를 넣고, 이미지 프롬프트가 텍스트 프롬프트와 함께 쓸 수 있다고 설명합니다. 참조는 특징으로 변환되어 어텐션에 들어갑니다.
        </p>
        <p className="leading-7">
          이 경로의 장점은 신호가 맡는 층이 분리된다는 점입니다. 참조 픽셀을 출발점으로 쓰지 않으니 자세가 함께 끌려오는 정도가 줄어들 수 있고, 텍스트 조건은 그대로 남습니다. 줄어드는 정도는 이 글이 연 자료로는 확인하지 못했습니다.
        </p>
        <p className="leading-7">
          이 방식에도 자기 편향이 있을 수 있습니다. 어텐션으로 넣는 특징이 학습 데이터에서 흔한 정면 얼굴에 치우쳐 있으면 세기를 높일수록 정면 쪽으로 끌릴 수 있습니다. 가설이므로 세기를 바꿔 가며 각도를 재 확인합니다.
        </p>
      </div>

      <h3 id="schedule-start" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        직접 재야 하는 것: 세기와 적용 구간
      </h3>
      <div className={PROSE}>
        <p className="leading-7">
          손잡이는 둘입니다. 세기(얼마나 세게 넣나)와 적용 구간(디노이징 중 어느 구간에 넣나)입니다. 둘을 한 번에 바꾸면 기여를 가를 수 없으므로 한쪽을 고정하고 다른 쪽을 훑는 격자로 설계합니다.
        </p>
        <p className="leading-7">
          구간을 훑을 때 방향을 먼저 정해야 합니다. 디노이징 앞부분에서 큰 구조가 정해진다는 설명이 흔하지만 이 글이 연 자료로는 확인하지 못해 가설로 둡니다. 그렇다면 정체성을 앞부분에만 거는 실험은 구조를 정하는 구간에 정체성을 얹는 셈이라 자세가 더 묶일 수 있고, 뒤에서 켜는 쪽이 자세를 푸는 방향일 수 있습니다.
        </p>
        <p className="leading-7">
          그래서 한 방향의 실험이 실패했다고 방법 전체를 접기 전에 반대 방향 손잡이도 훑어야 합니다. 앞부분에만 켜기와 뒷부분에만 켜기를 모두 돌리고, 두 지표(회전 각도와 정체성 유사도)를 같은 표에 둡니다.
        </p>
      </div>
      <AttentionScheduleViz />
      <div className={PROSE}>
        <p className="leading-7">
          두 지표가 한쪽을 얻고 다른 쪽을 잃는 관계인지, 둘 다 좋아지는 영역이 있는지가 표에서 읽힙니다. 늦게 켤수록 정체성이 약해지는지, 세기를 낮추는 쪽이 더 낫거나 같은 효과를 내는지도 이 표가 가려 줍니다. 결과는 모델 조합마다 달라서 값을 옮겨 쓸 수 없습니다.
        </p>
        <p className="leading-7">
          어텐션 주입의 구현과 참조 이미지를 문맥에 이어 붙이는 다른 접근은 <Link to="/cs/ai/in-context-lora">In-Context LoRA</Link>가 다룹니다. 이 절은 그 주입을 언제 어떻게 켜고 끄는지를 재는 설계만 다룹니다.
        </p>
      </div>
    </section>
  );
}
