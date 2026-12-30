import { LORA_KINDS, LORA_PICK } from "./viz/sections.shorts";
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
        <ShortExplainer spec={IMAGE_CAPTION_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            도자기 컵 하나를 이미지 생성 모델에게 가르치려고 책상 위에서 사진 스무 장을 찍었다고 해 보자(설명하려고 지어낸 가정 사례다). 책상도 창가 빛도 같으니 컵을 어디에 놓고 찍었든 사진마다 배경이 똑같다. 학습을 마친 뒤 바닷가에 놓인 컵을 그려 달라고 했더니, 컵은 제대로 나오는데 발밑에는 여전히 나무 책상이 깔려 있다.
          </p>
          <p className="leading-7">
            모델은 사진에서 컵만 골라 배우지 못하고 찍힌 것을 가리지 않고 한꺼번에 배운다. 그래서 컵과 책상이 늘 함께 나오면 둘이 한 덩어리로 묶이고, 컵을 부르는 순간 책상까지 따라온다. 막는 길은 두 갈래인데, 하나는 사진을 고를 때 배경을 다양하게 맞추는 것이고, 다른 하나는 사진마다 붙이는 설명 글인 캡션에 책상을 적어 두는 것이다.
          </p>
          <p className="leading-7">
            어댑터를 어느 층에 붙이는지, 메모리가 얼마나 드는지는 <Link to="/cs/ai/image-video-lora-architecture">이미지·영상 LoRA의 구조</Link>와 <Link to="/cs/ai/multi-component-finetuning-vram">학습 때 올라가는 부품</Link> 글에서 다뤘고, LoRA 자체의 수식은 <Link to="/cs/ai/lora-finetuning">LoRA 글</Link>에서 살펴볼 수 있다. 여기서는 사진을 몇 장 모아 어떻게 고르고, 캡션에 무엇을 적으며, 학습 결과를 어떤 그림으로 확인하는지를 같은 컵 사례의 숫자로 따라간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            도구와 문서는 2026-12-25에 직접 열어 본 것만 쓴다. diffusers는 PyPI 최신이 0.43.0이었고 kohya-ss sd-scripts는 v0.13.1(2026-11-23)이었으며, ostris ai-toolkit은 릴리스 번호가 없어 main 문서를 따랐다. 옵션 이름은 자주 바뀌니 따라 하기 전에 쓰는 판의 문서를 한 번 더 확인하자.
          </p>
        </div>
        <ContentBoundary article="image-lora-dataset-and-captions" />
      </section>

      <section id="kinds" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 몇 장이면 되나: 물건은 3~5장이 출발점, 화풍은 정해진 값이 없다</h2>
        <ShortExplainer spec={LORA_KINDS} />
        <div className={PROSE}>
          <p className="leading-7">
            필요한 장수는 가르치려는 것이 물건이나 사람 하나인지, 여러 그림에 걸친 화풍인지에 따라 다르다. 물건 하나는 사진 몇 장이면 이름과 연결된다는 데서 이 방식이 출발했다. 반면 화풍처럼 여러 대상에서 공통점을 뽑아내야 하는 경우에는, 열어 본 안내문 어디에도 권장 장수가 적혀 있지 않았다.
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
                <td className="py-2">둘 다 대상당 사진 3~5장을 입력으로 든다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">화풍</td>
                <td className="py-2 pr-3">kohya, ai-toolkit, diffusers 안내문</td>
                <td className="py-2">권장 장수를 적어 둔 곳을 찾지 못했다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">개념(자세·소품 등)</td>
                <td className="py-2 pr-3">같은 안내문</td>
                <td className="py-2">마찬가지로 찾지 못했다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3~5장이면 된다는 말에는 짝이 되는 문제가 따라붙는다. 컵 사진만으로 학습하면 모델이 컵 일반을 이 컵으로 바꿔 버리는 쏠림(원 논문의 표현으로는 언어 표류)이 생겨서, 그냥 컵이라고만 적어도 내 컵이 나온다. 논문은 기반 모델이 같은 부류를 직접 그린 그림을 함께 학습시켜 이를 막았고, 이 장치를 사전 보존 손실이라고 불렀다.
          </p>
          <p className="leading-7">
            도구에도 같은 장치가 들어 있다. diffusers 학습 스크립트에는 <code>--with_prior_preservation</code>, <code>--class_data_dir</code>, <code>--num_class_images</code>(기본값 100) 옵션이 있고, kohya는 정규화 이미지를 뜻하는 <code>is_reg</code> 표시를 둔다. kohya 안내문은 특정 캐릭터 하나만 나오면 되는 LoRA라면 정규화 이미지를 쓰지 않아도 된다고 적었다.
          </p>
          <p className="leading-7">
            그러면 화풍은 몇 장이 필요할까? 커뮤니티에 도는 수십~수백 장이라는 값은 1차 자료로 확인하지 못했으니 쓰지 않는다. 대신 앞선 글에서 다룬 학습 곡선을 이미지에 그대로 가져온다. 같은 설정으로 10장, 20장, 40장을 따로 학습해 같은 검증 격자(7절)로 비교하면, 내 화풍에서 몇 장까지가 값어치를 하는지 바로 드러난다. 자료 건수를 정하는 일반 절차는 <Link to="/cs/ai/finetuning-data-sourcing#curve">학습 곡선 절</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="pick" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 후보 40장을 20장으로: 해상도, 중복, 글자, 그리고 배경 쏠림</h2>
        <ShortExplainer spec={LORA_PICK} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            컵 후보 사진이 40장 있다고 하자. 많이 모았다고 좋은 것은 아니라서 학습에 넣기 전에 네 번 거른다. 앞의 세 번은 눈으로도 할 수 있는 기계적인 검사이고, 마지막이 배경 쏠림이다.
          </p>
          <p className="leading-7">
            해상도부터 숫자로 정한다. ai-toolkit 안내문은 이미지를 키우지 않고 줄여서만 묶음에 넣는다고 하며(자를 필요도 없다고 한다), kohya 설정에는 지정한 해상도 이하의 원본을 건너뛰는 <code>skip_image_resolution</code> 옵션이 있다. 작은 사진은 학습 해상도에서 흐릿하게 쓰이므로 짧은 변이 768 아래인 것은 빼기로 하고(이 문턱은 설계 판단이다), 아래 몇 줄로 목록을 뽑는다.
          </p>
        </div>
        <pre className={PRE}>{`from pathlib import Path
from PIL import Image

for p in sorted(Path("mug_raw").glob("*.[jp][pn]g")):
    w, h = Image.open(p).size
    if min(w, h) < 768:
        print(p.name, w, h, "too small")

(예상 형태) 014.jpg 640 480 too small      # 이런 줄이 후보마다 한 줄씩 나온다`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            근접 중복은 사진이 수십 장 정도라면 눈으로 넘겨 보는 편이 가장 빠르다. 같은 컵을 같은 각도로 연달아 찍은 사진은 한 장만 남긴다. 상표나 워터마크, 글자가 찍힌 사진도 빼야 하는데, 그 글자까지 배우기 때문이다. 이렇게 40장에서 해상도 미달 6장, 근접 중복 5장, 글자가 찍힌 3장이 빠져 26장이 남았다고 가정한다.
          </p>
          <p className="leading-7">
            이제 남은 26장의 배경을 센다. 사진 옆에 배경 이름을 한 칸 적어 두고 세면 된다. 같은 책상에서 찍은 사진이 14장으로 절반을 넘는다면 그것이 책상이 따라오는 원인이다. 한 배경이 전체의 40%를 넘지 않게 하자는 것은 이 글의 설계 판단일 뿐, 안내문에서 가져온 값이 아니다.
          </p>
        </div>
        <BackgroundShareViz />
        <CalculationWalkthrough
          title="배경 쏠림 손계산 (가정)"
          question="책상 사진을 몇 장까지 남기면 책상이 전체의 40% 이하가 될까?"
          scope="남은 26장 가운데 책상 14장, 흰 벽 5장, 야외 4장, 선반 3장으로 가정한다. 책상이 아닌 사진 12장은 그대로 두고 책상 사진만 줄인다."
          steps={[
            { label: "거르고 남은 장수", expression: "40 - 6 - 5 - 3", result: "26장", reason: "해상도, 근접 중복, 글자가 찍힌 사진을 차례로 뺀 결과다." },
            { label: "책상 아닌 사진", expression: "26 - 14", result: "12장", reason: "이쪽은 손대지 않고 책상 쪽만 줄인다." },
            { label: "지금의 책상 비율", expression: "14 ÷ 26", result: "53.8%", reason: "40%를 크게 넘으니 쏠려 있다." },
            { label: "책상 장수 x의 조건", expression: "x ÷ (12 + x) ≤ 0.4", result: "x ≤ 8", reason: "정리하면 0.6x ≤ 4.8이므로 x는 8장까지다." },
            { label: "남기는 총 장수", expression: "12 + 8", result: "20장", reason: "책상 사진 14장 가운데 6장을 빼면 책상 비율은 8 ÷ 20 = 40%가 된다." },
          ]}
          conclusion="책상 사진을 14장에서 8장으로 줄이면 책상 비율이 53.8%에서 40%로 내려가고, 학습에 쓸 사진은 20장이 된다. 이 20장이 이 글 나머지에서 계속 쓰는 컵 자료다."
          caveats={["40%는 설계 판단이지 안내문의 권장 값이 아니다. 뺀 6장이 아깝다면 책상이 아닌 배경에서 새로 찍어 채워도 같은 효과가 난다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            배경만 봐서는 모자란다. 조명(아침 창가 빛만 있지 않은지), 각도(늘 정면은 아닌지), 컵과 카메라의 거리도 같은 방식으로 한 칸씩 적어 쏠림을 보면 캡션에 무엇을 적어야 할지가 거의 정해진다. 쏠림이 남은 요소가 곧 캡션에 써야 할 목록이기 때문이다.
          </p>
        </div>
      </section>
    </>
  );
}
