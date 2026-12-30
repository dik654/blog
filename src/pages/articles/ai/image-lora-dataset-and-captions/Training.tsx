import ShortExplainer from "@/components/viz/ShortExplainer";
import { LORA_STEPS, LORA_TERMS, LORA_SOURCES } from "./viz/sections.shorts";
import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import GridViz from "./viz/GridViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "diffusers 예제 안내: DreamBooth FLUX 학습(README_flux.md)", href: "https://github.com/huggingface/diffusers/blob/main/examples/dreambooth/README_flux.md", note: "원문을 내려받아 읽었다. 대상당 3~5장, 500스텝 예, 검증 옵션, 글 인코더 둘과 토큰 한도 77~512" },
  { label: "diffusers 학습 스크립트(train_dreambooth_lora_flux.py)", href: "https://github.com/huggingface/diffusers/blob/main/examples/dreambooth/train_dreambooth_lora_flux.py", note: "소스에서 사전 보존 옵션, num_class_images 기본 100, caption_column, 갱신 스텝 계산식을 확인했다" },
  { label: "DreamBooth 원 논문(arXiv 2208.12242)", href: "https://arxiv.org/abs/2208.12242", note: "본문(ar5iv)에서 대상당 3~5장, 언어 표류, 사전 보존 손실을 읽었다" },
  { label: "kohya-ss sd-scripts 학습 안내(train_README-ja.md)", href: "https://github.com/kohya-ss/sd-scripts/blob/main/docs/train_README-ja.md", note: "일본어 원문을 읽었다. 캡션 방식과 식별어 방식의 차이, 정규화 이미지, 스텝 정의, 토큰 한도" },
  { label: "kohya-ss sd-scripts 데이터셋 설정(config_README-en.md)", href: "https://github.com/kohya-ss/sd-scripts/blob/main/docs/config_README-en.md", note: "shuffle_caption, keep_tokens, num_repeats, caption_extension, skip_image_resolution, is_reg 옵션과 TOML 예" },
  { label: "ostris ai-toolkit README", href: "https://github.com/ostris/ai-toolkit", note: "자료 폴더 규칙(같은 이름의 .txt, [trigger] 치환, jpg·jpeg·png)과, 자르거나 키우지 않고 묶음으로 나누는 방식을 확인했다. 권장 장수는 없었다" },
  { label: "CreativeML Open RAIL++-M License (stable-diffusion-xl-base-1.0의 LICENSE.md)", href: "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0/blob/main/LICENSE.md", note: "원문을 내려받아 Derivatives, Distribution, 출력 권리, 사용 제한(Attachment A) 조항을 읽었다" },
  { label: "Hugging Face 모델 정보(API): FLUX.1-dev, FLUX.1-schnell, Qwen-Image, SDXL", href: "https://huggingface.co/api/models/black-forest-labs/FLUX.1-dev", note: "2026-12-25의 라이선스 표기만 읽었다. FLUX.1-dev의 LICENSE 본문은 로그인이 필요해 열지 못했다" },
];

/** 본문 대응: 3(steps) → 4(grid) → 5(terms) → 6(sources-check) → review. 숫자는 ../image-lora-dataset-and-captions.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Training() {
  return (
    <>
      <section id="steps" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 20장은 몇 스텝이 되나: 반복, 배치, 에폭</h2>
        <ShortExplainer spec={LORA_STEPS} />
        <div className={PROSE}>
          <p className="leading-7">
            스텝은 가중치를 한 번 고치는 단위다. kohya 안내문은 학습 계산 한 번을 1스텝이라고 부르며, 배치 크기에 스텝 수를 곱하면 학습에 쓰인 데이터 건수가 된다고 설명한다. diffusers 스크립트는 <code>--max_train_steps</code>를 갱신 횟수로 센다. 소스를 보면 에폭당 갱신 수를 데이터로더 길이를 <code>gradient_accumulation_steps</code>로 나눈 올림값으로 계산한다.
          </p>
          <p className="leading-7">
            diffusers 예제는 개 사진 3~5장에 <code>--max_train_steps=500</code>, 배치 1, 누적 4를 쓴다. 이 숫자가 컵에도 맞는다는 보장은 없으므로, 사진 한 장이 몇 번 노출되는지로 환산해 내 값과 비교한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="장당 노출 횟수 손계산"
          question="문서 예제(5장, 500스텝)와 컵 20장 설정은 사진 한 장을 각각 몇 번 볼까?"
          scope="문서 예제는 사진 5장, 배치 1, 누적 4, 500스텝이고, 컵 설정은 20장, 반복 10, 배치 2, 8에폭이라고 가정했다."
          steps={[
            { label: "예제의 한 갱신에 쓰는 사진 수", expression: "1 × 4", result: "4장", reason: "배치 1을 4번 모아 한 번 갱신한다." },
            { label: "예제가 본 사진 수", expression: "500 × 4", result: "2,000장", reason: "갱신 500번에 4장씩이다." },
            { label: "예제의 장당 노출", expression: "2,000 ÷ 5", result: "400번", reason: "5장을 돌려 가며 본 셈이다." },
            { label: "컵 설정의 에폭당 스텝", expression: "20 × 10 ÷ 2", result: "100스텝", reason: "반복 10이면 한 에폭이 200장 분량이고, 이를 배치 2로 나눈다." },
            { label: "컵 설정의 전체 스텝", expression: "100 × 8", result: "800스텝", reason: "8에폭을 돌린다." },
            { label: "컵 설정의 장당 노출", expression: "800 × 2 ÷ 20", result: "80번", reason: "800스텝 동안 2장씩 본 것을 20장으로 나눈다." },
          ]}
          conclusion="5장짜리 예제는 사진 한 장을 400번 보는데, 컵 20장 설정은 80번 본다. 스텝이 똑같이 500~800이어도 장수가 다르면 과학습의 정도가 달라진다. 그러니 스텝만 적지 말고 장수와 장당 노출을 함께 기록해 둔다."
          caveats={["문서 예제의 500스텝은 개 사진 예제의 값일 뿐이며, 컵이나 화풍에 쓰라는 권장이 아니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            diffusers 예제는 <code>--instance_prompt</code> 하나를 모든 사진에 붙이는 식별어 방식이 기본이라는 점도 눈여겨보자. 사진마다 다른 캡션을 쓰려면 스크립트가 받는 <code>--caption_column</code>으로 데이터셋의 캡션 열을 지정한다. 아래는 문서의 개 예제 명령에서 이 사례와 관련된 줄만 남긴 예상 형태다.
          </p>
        </div>
        <pre className={PRE}>{`accelerate launch train_dreambooth_lora_flux.py \\
  --instance_data_dir=mug_set \\
  --instance_prompt="a photo of sks mug" \\
  --max_train_steps=800 \\
  --validation_prompt="a photo of sks mug on a beach" \\
  --validation_epochs=25 \\
  --seed="0"                       # 검증 그림을 같은 시드로 뽑기 위해`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 명령은 실행해 확인한 것이 아니라 문서의 명령을 줄여 쓴 것이다. 모델 지정, 해상도, 옵티마이저 같은 나머지 옵션은 문서의 전체 명령을 따른다.
          </p>
        </div>
      </section>

      <section id="grid" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 검증 격자: 같은 문장, 같은 시드로 시점마다 뽑아 나란히 보기</h2>
        <GridViz />
        <div className={PROSE}>
          <p className="leading-7">
            학습이 잘됐는지는 손실 곡선이 아니라 그림으로 판단한다. 문장 네 개를 고르고 학습 중간마다(예: 400, 800, 1,200스텝) 체크포인트를 저장해 둔다. 시드를 고정한 채 같은 문장으로 뽑은 그림을 표처럼 늘어놓으면 바뀐 것은 체크포인트뿐이라 전후 차이가 눈에 보인다.
          </p>
          <p className="leading-7">
            diffusers 예제의 <code>--validation_prompt</code>와 <code>--validation_epochs</code>가 이 일을 학습 도중에 대신 해 주며, 문서는 학습이 제대로 가는지 눈으로 확인하는 용도라고 설명한다.
          </p>
          <p className="leading-7">
            문장을 고르는 요령은 무엇을 읽어 낼지에서 나온다. 학습 때 본 구도의 문장으로는 컵이 보존되는지를, 배경을 바꾼 문장으로는 4절의 캡션이 제 일을 했는지를, 이름이 빠진 문장으로는 컵이 아무 때나 새어 나오는지(원 논문이 말한 언어 표류)를 본다. 시드를 세 개 쓰면 4문장, 4시점, 3시드로 그림이 48장이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 표의 칸은 읽는 법을 보이려고 지어낸 값이며 실제 결과가 아니다. 읽는 순서는 두 가지로 정해 두는 편이 좋다. 먼저 800스텝 열처럼 컵과 문장 따르기가 함께 좋은 지점을 찾는다. 그다음 뒤쪽 열에서 책상이 돌아오거나 이름 없는 문장에 컵이 나오기 시작하는 지점을 찾아 그 직전을 고른다. 주제를 더 닮게 하는 방향과 문장을 따르게 하는 방향은 서로 반대로 움직이므로 한 열에서 둘을 함께 봐야 한다.
          </p>
          <p className="leading-7">
            2절의 장수 곡선을 그릴 때 쓰는 것도 이 격자다. 10장, 20장, 40장으로 따로 학습한 체크포인트 셋을 같은 문장과 같은 시드로 뽑아 나란히 놓고, 컵이 닮는 정도와 책상이 사라지는 정도가 몇 장부터 더 늘지 않는지 본다. 합격 기준을 정하고 기준선과 비교하는 일반 절차라면 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격 글</Link>에 정리되어 있다.
          </p>
        </div>
      </section>

      <section id="terms" data-article-main data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 이용 조건: 기반 모델, LoRA, 그 출력, 그리고 사진 쪽</h2>
        <ShortExplainer spec={LORA_TERMS} />
        <div className={PROSE}>
          <p className="leading-7">
            법률 조언이 아니라 어디를 읽어야 하는지 짚는 절이다. 조건은 기반 모델의 라이선스, 그 모델로 만든 LoRA와 출력, 학습에 쓴 사진까지 세 군데에 붙는다. 앞의 둘은 라이선스 원문으로 확인했고, 사진 쪽은 원문을 열지 못한 부분을 그대로 밝힌다.
          </p>
          <p className="leading-7">
            SDXL 기반 모델의 LICENSE는 CreativeML Open RAIL++-M(2023-07-26)이며 원문을 내려받아 읽었다. 파생(Derivatives of the Model)의 정의에는 모델의 수정과 모델을 바탕으로 한 작업이 들어 있지만 어댑터를 따로 부르지는 않는다. 그래서 내 LoRA가 여기에 드는지는 읽는 사람이 판단해야 한다.
          </p>
          <p className="leading-7">
            모델이나 파생을 남에게 배포할 때는(서비스로 호스팅해 제공하는 것도 배포의 정의에 들어 있다) 라이선스 첨부 A(Attachment A)의 사용 제한을 이용 계약에 강제 조항으로 넣어야 한다. 라이선서는 출력에 권리를 주장하지 않지만 출력과 그 뒤의 쓰임은 만든 사람의 책임이며, 출력도 사용 제한을 어길 수 없다고 적혀 있다.
          </p>
          <p className="leading-7">
            사용 제한에는 개인을 해칠 수 있는 개인 식별 정보를 만들어 퍼뜨리거나 명예를 훼손하는 일이 들어 있다. 특정인의 얼굴로 LoRA를 만든다면 사진 쪽 질문과 겹치는 대목이다.
          </p>
          <p className="leading-7">
            다른 모델은 모델 카드의 표기만 읽었다. 2026-12-25의 Hugging Face 정보를 보면 FLUX.1-dev에는 비상업 전용 라이선스 이름(flux-1-dev-non-commercial-license)이 붙어 있고 약관에 동의해야 내려받는(gated) 모델이었으며, FLUX.1-schnell과 Qwen-Image는 Apache-2.0으로 표기되어 있었다.
          </p>
          <p className="leading-7">
            FLUX.1-dev의 LICENSE 본문은 로그인이 필요해 열지 못했다. <Link to="/cs/ai/model-and-data-licensing#model-output">이용 조건 글</Link>은 같은 계열인 FLUX [dev] 비상업 라이선스 v2.0(flux2 저장소 파일)의 출력 조항을 읽고 정리한 것이다. 그 내용이 FLUX.1-dev에도 그대로 적용되는지는 본문을 열어 확인해야 한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사진 쪽에서는 누가 찍거나 그렸고 학습에 써도 된다고 허락한 범위가 있는지, 사진에 사람의 얼굴이나 남의 작품, 상표가 들어 있는지, 화풍 자료라면 그 작가의 이용 조건이 학습까지 포함하는지를 묻는다.
          </p>
          <p className="leading-7">
            저작권법과 초상·개인정보 관련 조문은 이번에 원문을 열지 못해 기준을 쓰지 않았다. 개인정보에 관해 열어 본 안내와 열리지 않은 부분은 <Link to="/cs/ai/model-and-data-licensing#privacy">이용 조건 글의 7절</Link>에 정리되어 있다.
          </p>
          <p className="leading-7">
            답은 사진마다 한 줄로 남긴다. 아래는 가상 사진 한 장의 기록이다. 지워 달라는 요청이 오면 어느 사진과 어느 체크포인트를 다시 만들어야 하는지 이 기록으로 찾는다.
          </p>
        </div>
        <pre className={PRE}>{`{"file":"001.jpg","source":"own-photo","shot_by":"me","date":"2026-12-02","people_in_frame":false,
 "third_party_marks":false,"caption_by":"vlm+human","base_model":"(모델 이름과 판)",
 "base_license":"(모델 카드 표기와 읽은 조항 번호)","checked":"2026-12-25"}
(실제 파일에서는 이 전체가 한 줄이다. 읽기 쉽게 줄을 나눴다)`}</pre>
      </section>

      <section id="sources-check" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={LORA_SOURCES} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 원문을 직접 열어 읽었다. 컵 사진 40장·20장, 배경 14장 같은 숫자와 호출 단가, 격자 칸의 값은 설명하려고 만든 가정이며 이 서버에서 학습을 돌려 얻은 값이 아니다. 명령과 설정은 문서에서 가져온 예상 형태이고, 캡션 방식 2와 3의 차이도 안내문의 논리에서 나온 예상이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 남아 있다. 화풍과 개념 LoRA에 필요한 장수는 안내문에서 찾지 못했고 커뮤니티의 값은 쓰지 않았다. 화풍 LoRA에서 화풍 자체를 캡션에 쓰지 않는다는 규칙은 안내문이 직접 말하지 않은 해석이다. FLUX.1-dev의 LICENSE 본문, 모델별 캡션 문체(태그형인지 문장형인지)의 권장, 저작권·초상·개인정보 조문은 열지 못했다. 여기 적은 내용은 법률 조언이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            26장 가운데 책상이 14장일 때 책상을 40% 이하로 줄이려면 몇 장을 남겨야 할까? (답: 8장, 총 20장, 3절)
          </p>
          <p className="leading-7">
            캡션 방식 1(이름만)로 학습한 컵을 바닷가 문장으로 그리면 무엇이 따라올까? (답: 책상과 빛과 각도가 이름에 묶여 따라옴, 4절)
          </p>
          <p className="leading-7">
            20장, 반복 10, 배치 2, 8에폭이면 총 스텝과 장당 노출은 얼마일까? (답: 800스텝, 80번, 6절)
          </p>
          <p className="leading-7">
            초벌 캡션 300장의 호출비와 검수 시간은 각각 얼마일까? (답: 약 $0.417와 150분, 5절)
          </p>
          <p className="leading-7">
            1,200스텝 열에서 이름 없는 문장에 내 컵이 나온다면 무엇을 의심하고 어느 체크포인트를 고를까? (답: 과학습, 800스텝, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
