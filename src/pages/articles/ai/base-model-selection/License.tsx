import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { MODEL_LICENSE_SHORT } from "./viz/license.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/** 본문 대응: 3(license-read) → 4(derivative). 조항 인용은 2026-12-25에 원문을 열어 읽은 것(확인 위치는 8절 출처). */
export default function License() {
  return (
    <>
      <section id="license-read" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 라이선스는 이름 대신 세 행동으로 읽는다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            "Apache냐 아니냐"만 보면 놓치는 것이 많습니다. 같은 회사의 모델도 세대에 따라 달라서, EXAONE 4.5는 비상업 전용이고 K-EXAONE 2.0은 Apache-2.0으로 저장소에 표시되어 있습니다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            원문에서 내가 하려는 행동이 어떻게 다뤄지는지를 찾아 적는 편이 낫고, 행동은 내 서비스 안에서 쓰기, 모델이나 그 위의 API를 남에게 제공하기, 모델의 출력으로 다른 모델 학습하기 셋입니다. 학습을 마친 어댑터도 대개 파생 모델이라 이 조건이 결과물에 그대로 따라옵니다.
          </p>
        </div>
        <ShortExplainer spec={MODEL_LICENSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 표는 2026-12-25에 모델 저장소 정보와 라이선스 원문에서 직접 확인한 예입니다. 어느 모델이 낫다는 뜻이 아니라 조건의 모양이 이렇게 제각각이라는 보기이고, 조항은 일부만 옮겼으니 쓰기 전에 전문을 읽어야 합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">조건의 모양</th>
                <th className="py-2 pr-3">확인한 예(2026-12-25)</th>
                <th className="py-2">읽은 자리</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">허용형</td>
                <td className="py-2 pr-3">저장소 정보의 license가 apache-2.0이고 게이트 없음: Gemma 4 12B 지시판, Qwen4 35B-A3B, K-EXAONE 2.0 750B, A.X-K2</td>
                <td className="py-2">모델 저장소 정보의 license 필드</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">비상업 전용</td>
                <td className="py-2 pr-3">EXAONE 4.5 33B: 모델, 파생 모델, 출력의 상업적 사용 금지</td>
                <td className="py-2">LICENSE 3.1항</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">규모 기준</td>
                <td className="py-2 pr-3">Llama 4: 월 사용자가 7억 명을 넘으면 Meta에 라이선스를 요청</td>
                <td className="py-2">LICENSE 2항</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">제3자 제공 기준</td>
                <td className="py-2 pr-3">Kanana 2: 자기 서비스는 허용, 제3자에게 API·클라우드 제공, 납품, 온디바이스 재판매는 별도 상업 라이선스</td>
                <td className="py-2">LICENSE 4.1·4.2항</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">이름·표시 의무</td>
                <td className="py-2 pr-3">Llama 4: 파생 AI 모델 이름이 "Llama"로 시작, "Built with Llama" 표시. Kanana 2: "Powered by Kanana" 표시, 파생 이름에 접두</td>
                <td className="py-2">LICENSE 1.b.i항, 3.1항</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            허용형 줄에는 확인법이 하나 숨어 있습니다. 저장소 정보를 조회했을 때 license가 apache-2.0처럼 나오면 이름 하나로 끝나지만, other로 나오면 LICENSE 파일을 열어야 합니다. 조회는 파이썬 몇 줄이면 됩니다.
          </p>
        </div>
        <pre className={PRE}>
{`import json, urllib.request
for mid in ["google/gemma-4-12B-it", "LGAI-EXAONE/EXAONE-4.5-33B"]:
    d = json.load(urllib.request.urlopen("https://huggingface.co/api/models/" + mid))
    c = d.get("cardData", {})
    print(mid, d["gated"], c.get("license"), c.get("license_name"), d["safetensors"]["total"])`}
        </pre>
        <pre className={PRE}>
{`# 출력(2026-12-25에 실제로 돌려 얻은 값)
google/gemma-4-12B-it False apache-2.0 None 11959730224
LGAI-EXAONE/EXAONE-4.5-33B False other exaone 34350097664`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            신호는 두 번째 줄의 other입니다. license_name이 exaone인 이 모델의 실제 조건은 저장소의 LICENSE 파일에 있고, 마지막 숫자는 저장된 매개변수의 총 개수라서 5절에서 장비에 올라가는지 계산할 때 씁니다.
          </p>
          <p className="leading-7">
            이 방법은 한계도 있습니다. 저장소 정보는 카드를 올린 쪽이 적은 값이라 원문과 어긋날 수 있고, other인 모델은 조건이 제각각이라 결국 읽는 수밖에 없습니다. 모델과 자료와 출력의 이용 조건을 넓게 읽는 법은 <Link to="/cs/ai/model-and-data-licensing">이용 조건 읽기</Link>로 이어집니다.
          </p>
        </div>
      </section>

      <section id="derivative" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 내 어댑터가 파생 모델인지는 정의 조항이 정한다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            EXAONE 4.5의 라이선스는 파생 모델을 "모델의 수정, 개선, 개작, 또는 파생 저작물"로 정의하고, 상업적 사용 금지를 모델과 파생 모델과 출력 모두에 겁니다(3.1항). LoRA로 학습한 어댑터는 모델의 개작이라 이 조건 아래에 놓이고, 같은 항이 모델과 출력으로 라이선서의 모델과 경쟁하는 모델을 만들거나 개선하는 것도 막으니, 큰 모델의 답으로 작은 모델을 가르치려는 계획은 두 군데에서 걸립니다.
          </p>
          <p className="leading-7">
            Llama 4의 라이선스는 다른 자리에서 걸립니다. Llama 자료의 출력으로 AI 모델을 만들거나 학습하거나 미세조정하거나 개선해 배포하거나 제공하면 그 모델의 이름이 "Llama"로 시작해야 해서, 쓰는 것은 자유로워 보여도 배포하는 순간 이름이 정해집니다.
          </p>
          <p className="leading-7">
            Kanana 2는 사용과 제공을 가릅니다. 4.2항은 자기 서비스를 개발하고 운영하는 데 쓰는 것을 상업 라이선스 없이 허용하지만, 4.1항은 제3자에게 API나 클라우드로 접근을 주거나 납품 솔루션에 넣거나 온디바이스에 넣어 재판매하는 경우 별도 상업 라이선스를 요구합니다.
          </p>
          <p className="leading-7">
            결국 실무의 질문은 이렇게 바뀝니다. 학습한 모델이 우리 팀 안에서만 도는지, 고객사에 납품되는지, API로 팔리는지에 따라 같은 라이선스가 허용이 되기도 하고 막히기도 하니, 사업 형태를 먼저 한 줄로 적어 두면 읽을 조항이 줄어듭니다.
          </p>
        </div>
        <pre className={PRE}>
{`# 이용 조건 메모 (model-license.md) — 가상 프로젝트의 한 줄 요약
후보: 가
읽은 날: 2026-12-25   원문: <LICENSE 주소>
내 서비스 안에서 쓰기: 허용 (조항 번호)
남에게 제공(API·납품): 별도 계약 필요 / 해당 없음
출력으로 다른 모델 학습: 금지 / 허용 / 정의 없음
파생 모델 정의에 어댑터 포함: 예 / 아니오
이름·표시 의무: 접두 "…" / 문구 "…" / 없음`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 메모는 후보마다 하나씩 쓰고 모델 판 번호와 함께 보관합니다. 법적 효력의 해석은 이 글의 범위가 아니고 법률 조언도 아니라서, 조항이 모호하면 라이선서에게 묻거나 전문가에게 확인해야 합니다. API 서비스의 출력으로 모델을 학습하는 경우에는 모델 라이선스 대신 서비스 약관이 걸리므로 약관의 해당 조항을 메모에 따로 적어야 하는데, 이 글은 약관은 열어 확인하지 않았습니다.
          </p>
        </div>
      </section>
    </>
  );
}
