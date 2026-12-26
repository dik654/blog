import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FORCING_SHORT } from "./viz/forcing.shorts";
import { GAMEENGINE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(forcing) → 7(game-engine). 숫자는 ../interactive-video-world-models.tsx 머리 주석의 공유 숫자. */
export default function Streaming() {
  return (
    <>
      <section id="forcing" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 차례로 내는 것과 확산을 섞는 방법은 학습 때 보는 과거로 갈린다</h2>
        <ShortExplainer spec={FORCING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            4절의 잡음 섞기는 하나의 처방일 뿐이다. 더 근본적으로 묻자면, 영상을 프레임 단위로 이어 만드는 확산 모델은 학습 때 과거 프레임으로 무엇을 보게 하느냐에 따라 세 갈래로 나뉜다.
          </p>
          <p className="leading-7">
            교사 강제는 학습 때 과거에 깨끗한 진짜 프레임을 준다. 쓸 때 과거는 모델이 만든 프레임이라 입력 분포가 달라져 뒤로 갈수록 뭉개지고, 이는 언어 모델에서 같은 문제가 생기는 구조와 같다.
          </p>
          <p className="leading-7">
            프레임별 잡음 방식(2024-07, 초록만 확인)은 학습 때 프레임마다 서로 다른 세기의 잡음을 넣은 진짜 프레임을 준다. 모델은 과거가 조금 더러운 입력에 익숙해져 학습한 길이보다 길게 돌려도 버티지만, 과거 자체는 여전히 진짜 프레임이다.
          </p>
          <p className="leading-7">
            자기 강제(2025-06)는 학습 중에 모델이 실제로 한 프레임씩 만들어 이어 가고, 그 자기 프레임을 과거로 쓴다. KV 캐시를 쓰며 굴리기 때문에 쓸 때와 같은 과정이 학습에 들어오고, 손실도 프레임별이 아니라 만든 영상 전체가 진짜 분포와 맞는지에 건다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">학습 때 과거</th>
                <th className="py-2 pr-3">쓸 때 과거</th>
                <th className="py-2">남는 문제</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">교사 강제</td>
                <td className="py-2 pr-3">깨끗한 진짜 프레임</td>
                <td className="py-2 pr-3">자기 프레임</td>
                <td className="py-2">입력이 달라 뭉개짐</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">프레임별 잡음</td>
                <td className="py-2 pr-3">프레임마다 다른 잡음이 낀 진짜 프레임</td>
                <td className="py-2 pr-3">약한 잡음을 낀 자기 프레임</td>
                <td className="py-2">과거가 여전히 진짜</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">자기 강제</td>
                <td className="py-2 pr-3">자기가 만든 프레임</td>
                <td className="py-2 pr-3">자기 프레임</td>
                <td className="py-2">굴리며 배우는 학습 비용</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            자기 강제의 학습 비용은 작지 않다. 매 학습 스텝에서 프레임을 차례로 굴려야 하므로 병렬로 한꺼번에 계산하는 학습보다 느리고, 논문은 몇 스텝만 쓰는 확산 모델과 기울기를 일부만 전하는 방법으로 그 비용을 누른다(초록 확인).
          </p>
          <p className="leading-7">
            논문 초록은 이 방식으로 GPU 한 장에서 1초 미만의 지연으로 실시간 스트리밍 생성을 한다고 주장한다. 프레임률과 GPU 종류는 초록에 없어서 적지 않는다. 오래 굴리기 위해 오래된 캐시를 버리는 굴러가는 KV 캐시도 함께 소개한다.
          </p>
          <p className="leading-7">
            또 다른 길은 이미 잘 배운 양방향 영상 모델을 교사로 두고 앞만 보는 학생을 증류하는 것이다(2024-12, 본문 일부만 확인). 교사가 양방향이라 학생의 누적 오차를 눌러 주고 잡음 제거 횟수도 크게 줄인다. 구체 수치는 이 글이 원문을 끝까지 열지 못해 쓰지 않는다.
          </p>
          <p className="leading-7">
            캐시를 어떻게 굴리고 몇 번으로 줄이는지는 다음 글의 주제다. 기억 길이와 비용의 관계는 <Link to="/cs/ai/diffusion-transformer-architecture#runtime-boundary">NFE와 런타임 경계</Link> 절의 계산과 이어서 읽으면 이해하기 쉽다.
          </p>
        </div>
      </section>

      <section id="game-engine" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 게임 엔진을 흉내 낸 모델들이 보인 것은 가능성과 기억의 한계다</h2>
        <ShortExplainer spec={GAMEENGINE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지금까지의 사례를 한 줄로 묶으면, 규칙이 단순하고 데이터가 많은 게임 한 종류에서는 신경망이 몇 분 동안 화면을 이어 내고 사람이 짧은 클립에서 구분하기 어렵다는 것이다. 이것이 가능성이다.
          </p>
          <p className="leading-7">
            한계는 두 겹으로 나온다. 하나는 과거를 몇 초만 본다는 것이고, 다른 하나는 게임 하나에 맞춘 학습이라는 것이다. 게임 규칙을 배웠다기보다 화면 통계를 배웠을 가능성도 열려 있어서, 규칙을 어겨도 그럴듯한 화면이 나오는지는 별도로 검사해야 한다.
          </p>
          <p className="leading-7">
            2024-10에 공개된 오픈 가중치 모델(5억 매개변수)은 키보드와 마우스 입력으로 초당 20장을 낸다고 소개했고, 만든 쪽이 스스로 기억을 약 3초라고 밝혔다(소개 글 확인). 이 사례도 같은 모양의 한계를 보인다.
          </p>
          <p className="leading-7">
            이 모델들을 읽을 때 안정과 기억을 구분하지 않으면 오해가 생긴다. 화면이 안 무너지는 것은 안정이고, 떠났다 돌아온 곳이 전과 같은 것은 기억이다. 뒤 절에서 이 구분이 최신 모델의 평가에도 그대로 쓰인다.
          </p>
        </div>
      </section>
    </>
  );
}
