import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXPORT_SHORT } from "./viz/export.shorts";
import { AX_CHOOSE_SHORT, AX_FILES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const ADAPTER_DIR = `legal-qa-lora-v2/
├── adapter_config.json          # r, lora_alpha, target_modules, base_model_name_or_path
├── adapter_model.safetensors    # A, B 행렬들 (아래 견적으로 약 26MiB)
├── tokenizer.json 등            # 학습 때 쓴 토크나이저 파일(저장해 두었다면)
└── chat_template.jinja          # 채팅 템플릿 (토크나이저와 함께 저장했다면)`;

/** 본문 대응: 1(overview) → 2(choose) → 3(adapter-files). 점수와 문항 수는 설명용 가정이고, 크기는 본문에서 손으로 계산한 값이다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 학습 직후엔 78점이었는데 서버에서는 74.5점이다</h2>
        <ShortExplainer spec={EXPORT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            근거 문단을 보고 답하는 문답 LoRA를 학습시키고 시험 200문항으로 쟀더니 156문항을 맞혔다(78.0퍼센트, 설명용으로 구성한 가정 사례다). 그런데 같은 시험을 서빙에 올린 모델로 다시 풀자 149문항, 74.5퍼센트가 나왔고 합격선은 75퍼센트였다.
          </p>
          <p className="leading-7">
            학습 코드는 그대로이니 어디선가 모델이 달라진 것이다. 후보는 어댑터를 기반 가중치에 더할 때, GGUF로 바꿔 비트 수를 줄일 때, 서빙 엔진이 채팅 템플릿을 다르게 입힐 때, 생성 설정이 다를 때다. 하나일 수도 여럿일 수도 있어서 지점마다 같은 시험을 다시 풀어 보는 것 말고는 범인을 가릴 방법이 없다.
          </p>
          <p className="leading-7">
            어댑터가 서버에 올라가는 길은 두 갈래다. 하나는 합쳐 한 모델로 만든 뒤 변환하는 길이고, 다른 하나는 기반 모델에 어댑터를 얹은 채로 올리는 길인데, 두 길 모두 끝에서 같은 평가셋을 다시 푸는 것으로 닫힌다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            어댑터가 무엇이고 왜 합쳐도 같은 결과가 나오는지는 <Link to="/cs/ai/lora-training-and-release#practice">LoRA 학습·배포</Link>가, 한 엔진에 어댑터 수천 개를 올릴 때의 내부 구조는 <Link to="/cs/ai/multi-adapter-serving">여러 어댑터 서빙</Link>이 다룬다. 여기서는 그 사이에서 실제로 치는 명령과 열어 볼 파일을 순서대로 보고, 합격 기준을 세우는 일은 <Link to="/cs/ai/finetune-evaluation-and-acceptance">앞 글</Link>에 맡긴다.
          </p>
        </div>
        <ContentBoundary article="adapter-export-and-serving" />
      </section>

      <section id="choose" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 합칠까, 얹어 둘까</h2>
        <ShortExplainer spec={AX_CHOOSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            먼저 정할 것은 어댑터를 모델에 영영 더해 버릴지 따로 들고 갈지다. PEFT 문서(2026-12-25 확인)는 합친 모델이 어댑터 구조를 잃는다고 분명히 적는다. 합치면 일반 모델이 되어 어댑터를 떼거나 끄거나 여러 개를 동시에 올릴 수 없고, 모델 전체를 다시 저장하니 파일이 훨씬 커지지만, 추론은 조금 더 빠를 수 있다는 것이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3"> </th>
                <th className="py-2 pr-3">합쳐서 한 모델로</th>
                <th className="py-2">기반에 어댑터를 얹은 채로</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3 font-semibold">어울리는 경우</td>
                <td className="py-2 pr-3">어댑터가 한두 개, 작은 장비에 올릴 때, 다른 엔진으로 옮길 때</td>
                <td className="py-2">과제나 고객마다 어댑터가 있고 자주 바뀔 때</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3 font-semibold">저장</td>
                <td className="py-2 pr-3">어댑터마다 모델 한 벌(8B면 16비트로 약 16GB)</td>
                <td className="py-2">기반 한 벌 + 어댑터마다 수십 MB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3 font-semibold">되돌리기</td>
                <td className="py-2 pr-3">이전 모델 파일을 다시 올린다</td>
                <td className="py-2">어댑터 이름이나 경로만 바꾼다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3 font-semibold">미리 확인할 것</td>
                <td className="py-2 pr-3">병합 순서(아래 4절)와 병합 뒤 재평가</td>
                <td className="py-2">엔진이 내 어댑터의 랭크와 대상 모듈을 지원하는지</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            8B 모델의 16GB는 매개변수 80억 개에 개당 2바이트(16비트)를 곱한 견적이다. vLLM 문서는 어댑터를 요청마다 골라 쓸 수 있고 오버헤드가 작다고 적는데 이것은 문서의 주장일 뿐이라, 내 어댑터와 내 트래픽에서 지연이 어떤지는 직접 재야 한다. 망설여진다면 얹어 두는 쪽으로 먼저 올려 보는 편이 낫다. 합치는 일은 나중에 해도 되지만 합친 모델을 다시 어댑터로 되돌릴 수는 없다.
          </p>
        </div>
      </section>

      <section id="adapter-files" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 학습이 남긴 폴더를 열어 보면</h2>
        <ShortExplainer spec={AX_FILES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PEFT가 저장한 어댑터 폴더의 중심은 설정 파일과 가중치 파일 두 개다. 설정 파일에는 최소한 어떤 모듈에 붙었는지와 방법 이름이 들어가고, 랭크와 기반 모델 이름까지 적어 두기를 PEFT 문서가 권한다. 변환 도구가 이 폴더를 그대로 읽으므로 학습할 때 쓴 설정이 폴더 안에 남아 있는지부터 확인한다.
          </p>
        </div>
        <pre className={PRE}>{ADAPTER_DIR}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 폴더의 크기는 손으로 셀 수 있다. 가상의 8B급 모델(층 32개, 은닉 4,096, 키·값 투영 출력 1,024)에 랭크 16으로 q, k, v, o 투영을 붙였다고 하면 어댑터 한 모듈은 A(16×입력)와 B(출력×16) 두 행렬이라 q는 16×4,096 + 4,096×16 = 131,072개, k와 v는 각각 16×4,096 + 1,024×16 = 81,920개, o는 131,072개다.
          </p>
          <p className="leading-7">
            한 층에 425,984개이고 32층이면 13,631,488개, 16비트(2바이트)로 약 27.3MB, 곧 26MiB다. 기반 16GB의 0.2퍼센트도 안 되는 파일이 학습 결과의 전부라서 어댑터는 버전별로 쌓아 두어도 부담이 작고, 그만큼 기반 모델의 판을 함께 적어 두는 일이 중요해진다.
          </p>
          <p className="leading-7">
            채팅 템플릿은 토크나이저 쪽 파일에 들어 있다(앞 글에서 확인한 transformers 문서의 chat_template.jinja). 학습 때 쓴 템플릿을 서빙 쪽에도 똑같이 가져가는 것이 뒤에서 중요한 점검이 되니, 어댑터와 함께 토크나이저를 저장하는 습관을 들인다. 템플릿이 만드는 문자열을 풀어 읽는 법은 <Link to="/cs/ai/chat-format-and-loss-masking#template">채팅 템플릿 글</Link>에서 보였다.
          </p>
        </div>
      </section>
    </>
  );
}
