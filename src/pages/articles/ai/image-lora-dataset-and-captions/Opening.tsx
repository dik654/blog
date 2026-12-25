import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IMAGE_CAPTION_SHORT } from "./viz/caption.shorts";
import BackgroundShareViz from "./viz/BackgroundShareViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(kinds) → 0(pick). 숫자는 ../image-lora-dataset-and-captions.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 컵 사진 20장으로 가르쳤더니 어떤 그림에도 책상이 나왔다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            도자기 컵 하나를 이미지 생성 모델에게 가르치려고 책상 위에서 사진을 스무 장 찍었다고 해 봅시다(설명하려고 지어낸 가정 사례입니다). 같은 책상, 같은 창가 빛이라 컵이 어디에 놓여도 사진마다 배경이 똑같습니다. 학습을 마치고 바닷가에 놓인 컵을 그려 달라고 했더니 컵은 제대로 나오는데 발밑에는 여전히 나무 책상이 깔려 있습니다.
          </p>
          <p className="leading-7">
            모델은 사진에서 컵만 골라 배우지 못하고 찍힌 것을 가리지 않고 한꺼번에 배우기 때문에, 컵과 책상이 늘 같이 나오면 둘이 한 덩어리로 묶여서 컵을 부르는 순간 책상이 따라옵니다. 막는 길은 두 갈래라서, 사진을 고를 때 배경을 다양하게 맞추고 사진마다 붙이는 설명 글인 캡션에 책상을 적어 둡니다.
          </p>
          <p className="leading-7">
            어댑터를 어느 층에 붙이는지와 메모리가 얼마나 드는지는 <Link to="/cs/ai/image-video-lora-architecture">이미지·영상 LoRA의 구조</Link>와 <Link to="/cs/ai/multi-component-finetuning-vram">학습 때 올라가는 부품</Link> 글이 다뤘고, LoRA 자체의 수식은 <Link to="/cs/ai/lora-finetuning">LoRA 글</Link>이 정본입니다. 여기서는 사진을 몇 장 모아 어떻게 고르고, 캡션에 무엇을 적고, 학습 결과를 어떤 그림으로 확인하는지를 같은 컵 사례의 숫자로 따라갑니다.
          </p>
        </div>
        <ShortExplainer spec={IMAGE_CAPTION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구와 문서는 2026-12-25에 직접 열어 본 것만 씁니다. diffusers는 PyPI 최신이 0.43.0이었고, kohya-ss sd-scripts는 v0.13.1(2026-11-23)이었으며, ostris ai-toolkit은 릴리스 번호 없이 main 문서를 따랐습니다. 옵션 이름은 자주 바뀌므로 따라 하기 전에 쓰는 판의 문서를 한 번 더 확인하세요.
          </p>
        </div>
        <ContentBoundary article="image-lora-dataset-and-captions" />
      </section>

      <section id="kinds" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 몇 장이면 되나: 물건은 3~5장이 출발점이고 화풍은 정해진 값이 없다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            가르치려는 것이 하나의 물건이나 사람인지, 여러 그림에 걸친 화풍인지에 따라 필요한 장수가 다릅니다. 물건 하나는 사진 몇 장이면 이름과 연결된다는 것이 이 방식의 출발점이었고, 화풍처럼 공통점을 여러 대상에서 뽑아내야 하는 경우는 열어 본 안내문 어디에도 권장 장수가 적혀 있지 않았습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">가르칠 것</th>
                <th className="py-2 pr-3">열어 본 근거</th>
                <th className="py-2">장수에 대해 확인한 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">특정 물건·인물(주제)</td>
                <td className="py-2 pr-3">DreamBooth 원 논문, diffusers 예제 안내</td>
                <td className="py-2">둘 다 대상당 사진 3~5장을 입력으로 말함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">화풍</td>
                <td className="py-2 pr-3">kohya, ai-toolkit, diffusers 안내문</td>
                <td className="py-2">권장 장수를 적어 둔 곳을 찾지 못함</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">개념(자세·소품 등)</td>
                <td className="py-2 pr-3">같은 안내문</td>
                <td className="py-2">마찬가지로 찾지 못함</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3~5장이면 된다는 말에는 짝이 되는 문제가 있습니다. 컵 사진만으로 학습하면 모델이 컵 일반을 이 컵으로 바꿔 버리는 쏠림(원 논문은 언어 표류라 부릅니다)이 생겨서, 컵이라고만 적어도 내 컵이 나옵니다. 논문은 기반 모델이 같은 부류로 직접 그린 그림을 함께 학습시켜 이를 막았고, 이를 사전 보존 손실이라 불렀습니다.
          </p>
          <p className="leading-7">
            도구에도 같은 장치가 있습니다. diffusers 학습 스크립트에는 <code>--with_prior_preservation</code>, <code>--class_data_dir</code>, <code>--num_class_images</code>(기본값 100) 옵션이 있고, kohya는 정규화 이미지를 뜻하는 <code>is_reg</code> 표시를 둡니다. kohya 안내문은 특정 캐릭터 하나만 나오면 되는 LoRA에서는 정규화 이미지를 쓰지 않아도 된다고 적었습니다.
          </p>
          <p className="leading-7">
            그러면 화풍은 몇 장일까요. 커뮤니티에서 도는 수십~수백 장이라는 값은 1차 자료로 확인하지 못했으므로 쓰지 않겠습니다. 대신 앞선 글에서 다룬 학습 곡선을 이미지에 그대로 씁니다. 같은 설정으로 10장, 20장, 40장을 각각 학습하고 같은 검증 격자(6절)로 비교하면 내 화풍에서 어디까지가 값어치 있는 장수인지가 직접 나옵니다. 자료 건수를 정하는 일반 절차는 <Link to="/cs/ai/finetuning-data-sourcing#curve">학습 곡선 절</Link>을 보세요.
          </p>
        </div>
      </section>

      <section id="pick" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 후보 40장을 20장으로 줄이기: 해상도, 중복, 글자, 그리고 배경 쏠림</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            컵 후보 사진이 40장 있다고 합시다. 많이 모았다고 좋은 것이 아니라서 학습에 넣기 전에 네 번 걸러 냅니다. 앞의 세 번은 눈으로도 되는 기계적인 검사이고, 마지막 하나가 배경 쏠림입니다.
          </p>
          <p className="leading-7">
            해상도부터 숫자로 잡습니다. ai-toolkit 안내문은 이미지를 키우지 않고 줄여서만 묶음에 넣는다고 하고(자를 필요도 없다고 합니다), kohya 설정에는 지정한 해상도 이하의 원본을 건너뛰는 <code>skip_image_resolution</code> 옵션이 있는데, 작은 사진은 학습 해상도에서 흐릿하게 쓰이니 짧은 변이 768 아래인 것은 빼기로 하고(이 문턱은 설계 판단입니다) 아래 몇 줄로 목록을 뽑습니다.
          </p>
        </div>
        <pre className={PRE}>{`from pathlib import Path
from PIL import Image

for p in sorted(Path("mug_raw").glob("*.[jp][pn]g")):
    w, h = Image.open(p).size
    if min(w, h) < 768:
        print(p.name, w, h, "too small")

(예상 형태) 014.jpg 640 480 too small      # 이런 줄이 후보마다 한 줄씩 나옵니다`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            근접 중복은 사진 수십 장이면 눈으로 넘겨 보는 것이 가장 빠릅니다. 같은 컵을 같은 각도로 연달아 찍은 사진은 한 장만 남기고, 상표나 워터마크나 글자가 찍힌 것은 그 글자까지 배우므로 뺍니다. 이렇게 40장에서 해상도 미달 6장, 근접 중복 5장, 글자가 찍힌 3장이 빠져 26장이 남았다고 가정합니다.
          </p>
          <p className="leading-7">
            이제 남은 26장의 배경을 세어 봅니다. 사진 옆에 배경 이름을 한 칸 적어 두고 세면 되고, 같은 책상에서 찍은 사진이 14장으로 절반을 넘는다면 그것이 책상이 따라오는 원인입니다. 한 배경이 전체의 40%를 넘지 않게 하자는 것은 이 글의 설계 판단일 뿐 안내문에서 가져온 값이 아닙니다.
          </p>
        </div>
        <BackgroundShareViz />
        <CalculationWalkthrough
          title="배경 쏠림 손계산 (가정)"
          question="책상 사진을 몇 장까지 남기면 책상이 전체의 40% 이하인가?"
          scope="남은 26장 중 책상 14장, 흰 벽 5장, 야외 4장, 선반 3장으로 가정합니다. 책상 아닌 사진 12장은 그대로 두고 책상 사진만 줄입니다."
          steps={[
            { label: "거르고 남은 장수", expression: "40 - 6 - 5 - 3", result: "26장", reason: "해상도, 근접 중복, 글자가 찍힌 사진을 차례로 뺍니다." },
            { label: "책상 아닌 사진", expression: "26 - 14", result: "12장", reason: "이쪽은 건드리지 않고 책상 쪽만 줄입니다." },
            { label: "지금의 책상 비율", expression: "14 ÷ 26", result: "53.8%", reason: "40%를 크게 넘으므로 쏠림이 있습니다." },
            { label: "책상 장수 x의 조건", expression: "x ÷ (12 + x) ≤ 0.4", result: "x ≤ 8", reason: "정리하면 0.6x ≤ 4.8이라 x는 8장까지입니다." },
            { label: "남기는 총 장수", expression: "12 + 8", result: "20장", reason: "책상 사진 14장 중 6장을 빼고, 책상 비율은 8 ÷ 20 = 40%입니다." },
          ]}
          conclusion="책상 사진을 14장에서 8장으로 줄이면 책상 비율이 53.8%에서 40%로 내려가고 학습에 쓸 사진은 20장이 됩니다. 이 20장이 이 글의 나머지에서 쓰는 컵 자료입니다."
          caveats={["40%는 설계 판단이고 안내문의 권장 값이 아닙니다. 뺀 6장이 아까우면 책상이 아닌 배경에서 새로 찍어 채우는 쪽이 같은 효과를 냅니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            배경만 보면 안 됩니다. 조명(아침 창가 빛만 있지는 않은지), 각도(항상 정면은 아닌지), 컵과 카메라의 거리도 같은 방식으로 한 칸씩 적어 쏠림을 보면, 캡션에 무엇을 적어야 하는지가 거의 정해집니다. 쏠림이 남은 요소가 곧 캡션에 써야 할 목록이기 때문입니다.
          </p>
        </div>
      </section>
    </>
  );
}
