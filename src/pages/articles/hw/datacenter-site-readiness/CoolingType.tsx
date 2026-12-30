import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import CoolingTypeViz from "./viz/CoolingTypeViz";
import AisleAirflowViz from "./viz/AisleAirflowViz";

export default function CoolingType() {
  return (
    <section id="cooling-type" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">같은 카드라도 바람을 버리는 곳이 다르다</h2>
      <CoolingTypeViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          가속기 카드를 식히는 방식은 크게 넷이다. 바람을 카드 뒤쪽 브래킷 밖으로 밀어내거나, 카드 주변으로
          흩뿌리거나, 카드에 물을 흘려 열을 밖으로 빼거나, 카드를 통째로 액체에 담근다. 어느 쪽을 고르느냐가 한
          섀시에 몇 장을 넣을 수 있는지를 정한다.
        </p>

        <p className="leading-7">
          뒤로 밀어내는 방식은 뜨거운 공기를 곧바로 섀시 밖으로 보낸다. 카드를 빽빽하게 붙여도 옆 카드가
          데워지지 않아 여러 장 구성에 맞지만, 좁은 통로로 바람을 밀어야 하니 소음이 크고 압력 손실도 크다.
        </p>

        <p className="leading-7">
          주변으로 흩뿌리는 방식은 조용하고 냉각 효율이 좋은 대신 뜨거운 공기가 섀시 안에 머문다. 카드를 두 장
          이상 붙여 꽂으면 안쪽 카드가 옆 카드의 배기를 다시 마셔 성능이 떨어지므로, 작업용 기기에는 맞아도 밀집
          구성에는 맞지 않는다.
        </p>

        <p className="leading-7">
          물을 쓰는 두 방식은 공기로는 감당할 수 없는 전력 구간에서 선택지가 된다. 서버만 바꿔서 되는 일은
          아니어서 분배 장치와 배관, 누수 감지 같은 전산실 설비가 함께 준비돼야 한다. 사실상 건물 쪽에서 내리는
          결정인 셈이다.
        </p>
      </div>

      <TermBreakdown
        title="네 가지 냉각 방식이 요구하는 것"
        description="카드만 고르는 일이 아니라 섀시와 전산실 조건을 함께 정하는 일이다."
        items={[
          {
            term: "후면 배기형 송풍",
            description: "카드 안쪽 통로로 바람을 밀어 브래킷 밖으로 내보낸다.",
            example: "여러 장을 붙여 꽂는 서버용 카드의 기본 방식이다.",
            boundary: "압력 손실이 커서 시끄럽고, 섀시 앞뒤로 기류가 확보돼야 제 성능이 난다.",
          },
          {
            term: "개방형 축류 팬",
            description: "카드 주변으로 바람을 흩뿌린다. 조용하고, 카드 한 장을 식히는 데는 효율적이다.",
            example: "작업용 기기의 소비자용 카드는 대부분 이 방식이다.",
            boundary: "배기가 섀시 안에 머물러 밀집 구성에서는 안쪽 카드가 과열된다.",
          },
          {
            term: "직접 액체 냉각",
            description: "카드에 냉각판을 붙여 액체로 열을 빼낸다. 공기로 못 버리는 전력을 처리한다.",
            example: "전력이 높은 모듈형 가속기에서는 표준에 가까워지고 있다.",
            boundary: "분배 장치·배관·누수 감지가 전산실에 있어야 한다. 서버만 바꿔서는 불가능하다.",
          },
          {
            term: "액침 냉각",
            description: "장비 전체를 비전도성 액체에 담근다. 팬이 사라져 소음과 공조 부하가 줄어든다.",
            example: "고밀도 구성에서 검토하는 방식이다.",
            boundary: "전용 탱크와 유지보수 절차가 필요하고, 부품 호환성과 보증 조건을 따로 확인해야 한다.",
          },
        ]}
      />

      <h3 id="airflow-direction" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        섀시의 공기 흐름과 랙 배치가 맞아야 한다
      </h3>
      <AisleAirflowViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          전산실은 보통 찬 통로와 더운 통로를 나눠 놓고, 서버는 앞에서 찬 공기를 마셔 뒤로 더운 공기를 내보낸다는
          전제로 설계된다. 방향이 다른 장비가 하나라도 섞이면 그 장비는 더운 통로의 공기를 마시고 주변 장비의 흡기
          온도까지 끌어올린다.
        </p>

        <p className="leading-7">
          확인할 것은 흡기와 배기 방향, 흡기 허용 온도 등급, 필요한 앞뒤 여유 공간이다. 여유 공간은 특히 케이블과
          문 때문에 도면보다 좁아지는 일이 많아 직접 재 봐야 한다.
        </p>

        <p className="leading-7">
          기류가 어긋나면 증상은 뚜렷하게 드러난다. 랙 상단 장비의 흡기 온도가 하단보다 눈에 띄게 높거나, 부하를
          올릴 때 특정 장비만 성능이 떨어지는 식이다. 랙 단위의 기류 설계와 경보 기준은{" "}
          <Link to="/cs/gpu/hw-power-cooling#cooling-path">전력과 냉각</Link>에서 다룬다.
        </p>
      </div>
    </section>
  );
}
