import ShortExplainer from "@/components/viz/ShortExplainer";
import { AX_ENGINE_SHORT, AX_VERIFY_SHORT } from "./viz/sections.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

const VLLM_CMD = `# 기반 하나에 어댑터를 이름으로 등록해 띄운다
vllm serve <기반 모델 ID> \\
    --enable-lora \\
    --lora-modules legal-qa-v2=/models/legal-qa-lora-v2 \\
    --max-lora-rank 16

# 요청의 model 자리에 어댑터 이름을 쓴다
curl http://localhost:8000/v1/completions \\
    -H "Content-Type: application/json" \\
    -d '{"model": "legal-qa-v2", "prompt": "...", "max_tokens": 64, "temperature": 0}'`;

const VLLM_MODELS = `curl localhost:8000/v1/models | jq .
# 문서의 예시 모양: data 목록에 기반 모델 id와 어댑터 이름(sql-lora)이 나란히 나온다
# { "data": [ {"id": "<기반 모델 ID>", ...}, {"id": "legal-qa-v2", ...} ] }`;

const VLLM_RUNTIME = `export VLLM_ALLOW_RUNTIME_LORA_UPDATING=True      # 서버를 띄우기 전에

curl -X POST http://localhost:8000/v1/load_lora_adapter -H "Content-Type: application/json" \\
    -d '{"lora_name": "legal-qa-v3", "lora_path": "/models/legal-qa-lora-v3"}'

curl -X POST http://localhost:8000/v1/unload_lora_adapter -H "Content-Type: application/json" \\
    -d '{"lora_name": "legal-qa-v3"}'`;

const LLAMA_CMD = `# 가) 병합해 양자화한 파일 하나
llama-server -m legal-qa-v2-Q4_K_M.gguf

# 나) 기반 GGUF에 어댑터 GGUF를 얹기 (켜지 않은 채로 시작해서 나중에 켠다)
llama-server -m base-Q4_K_M.gguf --lora legal-qa-lora-v2.gguf --lora-init-without-apply

# 어댑터 목록 보기 / 배율 정하기 (id는 목록에서 확인)
curl http://localhost:9931/lora-adapters
curl -X POST http://localhost:9931/lora-adapters -H "Content-Type: application/json" \\
    -d '[{"id": 0, "scale": 1.0}]'`;

const TEMPLATE_CHECK = `# llama-server: 같은 대화를 서버의 템플릿으로 문자열로만 바꿔 본다 (추론하지 않는다)
curl http://localhost:9931/apply-template -H "Content-Type: application/json" \\
    -d '{"messages": [{"role": "system", "content": "..."}, {"role": "user", "content": "..."}]}'
# 응답의 prompt 필드가 학습 쪽 문자열과 글자 하나까지 같아야 한다`;

/**
 * 본문 대응: 6(engines) → 7(verify).
 * 명령·옵션·엔드포인트는 vLLM main의 docs/features/lora.md와 llama.cpp master의 tools/server/README.md(2026-12-25)를 열어 확인한 형태이고, 이 서버에서 실행하지 않았다.
 * 점수와 문항 수는 설명용 가정이며 짝 비교의 확률은 이항 분포로 직접 계산했다(엇갈린 14문항에서 4 대 10 → 0.180).
 */
export default function Serve() {
  return (
    <>
      <section id="engines" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 엔진에 올리고 이름으로 부른다</h2>
        <ShortExplainer spec={AX_ENGINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            어댑터를 얹은 채로 서빙한다면 vLLM이 가장 직접적인 길이다. 문서(main 브랜치, 2026-12-25 확인)의 방식대로 --enable-lora를 켜고 --lora-modules에 이름=경로를 적으면, 어댑터가 요청의 model 자리에 쓸 수 있는 이름이 된다. 문서는 기반 모델 요청과 어댑터 요청이 한 서버에서 나란히 처리되며, 동시에 올릴 어댑터 수(max_loras)를 충분히 크게 잡아야 한다고 설명한다.
          </p>
        </div>
        <pre className={PRE}>{VLLM_CMD}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            --max-lora-rank는 서버가 받아들일 어댑터 랭크의 상한이라, 문서는 쓰려는 어댑터 중 가장 큰 랭크에 맞추고 필요 이상으로 크게 잡지 말라고 안내한다(랭크 16, 32, 64라면 64). 랭크 16 어댑터만 쓰는 이 사례에서는 16이면 충분하다. 상한보다 큰 랭크의 어댑터는 올릴 수 없으니, 다른 랭크로 학습한 어댑터를 나중에 추가할 계획이라면 그에 맞춰 올려 둔다.
          </p>
          <p className="leading-7">
            떴는지는 모델 목록으로 확인한다. 문서의 예시 출력에는 기반 모델 ID와 어댑터 이름이 같은 목록에 나란히 나오며, 내 어댑터 이름이 이 목록에 없으면 요청의 model에 쓴 이름이 기반 모델로 가거나 오류가 난다.
          </p>
        </div>
        <pre className={PRE}>{VLLM_MODELS}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            서버를 띄운 채로 어댑터를 바꿔 끼우는 길도 있다. 환경 변수 VLLM_ALLOW_RUNTIME_LORA_UPDATING을 True로 두고 띄우면 load_lora_adapter와 unload_lora_adapter 엔드포인트로 어댑터를 추가하고 뺄 수 있고, 같은 이름의 어댑터를 새 가중치로 교체하려면 load_inplace를 true로 준다.
          </p>
          <p className="leading-7">
            다만 문서가 경고 상자에서 이 기능은 보안 위험이 있어 격리된 완전 신뢰 환경이 아니면 운영에 쓰지 말라고 적었으니, 운영 서버에는 이름에 판을 넣은 어댑터를 시작할 때 등록해 두는 쪽이 낫다.
          </p>
        </div>
        <pre className={PRE}>{VLLM_RUNTIME}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            llama.cpp의 서버는 둘 중 어느 쪽이든 된다. 병합해 양자화한 GGUF 하나를 -m으로 주면 평범한 모델이고, 기반 GGUF에 --lora로 어댑터 GGUF를 얹으면 배율 1로 적용된다. --lora-init-without-apply를 주면 일단 꺼 두었다가 /lora-adapters로 켠다.
          </p>
          <p className="leading-7">
            요청마다 lora 필드에 id와 배율을 줄 수도 있는데, 서버 문서는 어댑터 구성이 다른 요청은 한 배치로 묶이지 않아 성능이 떨어질 수 있다고 적는다.
          </p>
          <p className="leading-7">
            양자화한 기반 위에 어댑터를 얹었을 때 품질이 병합본과 같은지는 이번에 열어 본 문서에 설명이 없었다. 두 방식 모두 평가셋으로 직접 재서 정한다. 서버 기본 포트는 이 판의 문서에서 9931인데 기본값은 바뀔 수 있으니 명령을 옮기기 전에 쓰는 판의 --help로 확인한다.
          </p>
        </div>
        <pre className={PRE}>{LLAMA_CMD}</pre>
      </section>

      <section id="verify" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 올린 다음에 확인할 네 가지</h2>
        <ShortExplainer spec={AX_VERIFY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            서버가 떴다는 것과 학습 때의 모델이 올라왔다는 것은 다른 이야기다. 아래 네 가지를 순서대로 보면 1절의 74.5점이 어디서 나왔는지 대부분 좁혀진다. 첫째는 템플릿으로, 학습 쪽과 서빙 쪽이 같은 대화를 같은 문자열로 바꾸는지 글자 단위로 비교한다.
          </p>
        </div>
        <pre className={PRE}>{TEMPLATE_CHECK}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            llama-server에는 추론 없이 템플릿만 적용해 문자열을 돌려주는 apply-template 엔드포인트가 있어서 비교가 쉽다.
          </p>
          <p className="leading-7">
            서버 문서는 /v1/chat/completions가 지원하는 채팅 템플릿을 가진 모델에서 가장 잘 동작하고 기본으로는 ChatML 템플릿을 쓴다고 적는다. 변환한 파일에 내 템플릿이 실리지 않았다면 학습 때와 다른 틀이 조용히 입혀질 수 있으니 문자열을 직접 뽑아 본다.
          </p>
          <p className="leading-7">
            vLLM에서는 같은 확인을 서버가 읽는 모델 폴더의 chat_template 파일과 학습 쪽 파일의 해시를 견주는 식으로 한다(서버 쪽 템플릿을 문자열로 보여 주는 엔드포인트는 이번에 확인하지 못했다).
          </p>
          <p className="leading-7">
            둘째는 멈추는지다. 템플릿의 끝 표지가 학습과 서빙에서 같은지는 <Link to="/cs/ai/chat-format-and-loss-masking#mistakes">채팅 템플릿 글의 실수 표</Link>에서 다뤘고, 서빙에서는 평가 문항을 풀 때 응답이 정지 표지에서 끝났는지 길이 상한에 걸렸는지를 센다. llama.cpp의 /completion 응답에는 stop_type(eos, limit, word)이 있는데, 200문항 중 limit의 수가 0에 가깝지 않으면 멈추는 법이 서빙에서 어긋난 것이다.
          </p>
          <p className="leading-7">
            셋째가 핵심으로, 평가셋을 서빙하는 모양 그대로 다시 풀어 지점별 점수를 나란히 놓는 일이다. 합격 기준은 학습 전에 정해 둔 것을 그대로 쓰고(앞 글), 아래 표의 점수는 모두 설명용 가정이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">잰 지점</th>
                <th className="py-2 pr-3">맞힌 문항 / 200</th>
                <th className="py-2 pr-3">점수</th>
                <th className="py-2">합격선 75퍼센트(150문항)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">학습 직후 어댑터</td><td className="py-2 pr-3">156</td><td className="py-2 pr-3">78.0</td><td className="py-2">넘음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">병합한 16비트</td><td className="py-2 pr-3">155</td><td className="py-2 pr-3">77.5</td><td className="py-2">넘음</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">Q4_K_M으로 서빙</td><td className="py-2 pr-3">149</td><td className="py-2 pr-3">74.5</td><td className="py-2">1문항 모자람</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            병합에서 1문항, 양자화에서 6문항이 빠졌으니 범인은 양자화로 좁혀지고, 같은 문항을 두 모델이 풀었으니 짝 비교로 판정한다. 병합본만 맞힌 문항이 10개, Q4_K_M만 맞힌 문항이 4개라면(차이 6문항) 엇갈린 14문항에서 4 대 10의 양측 확률은 0.180이라 5퍼센트 선을 넘지 못한다. 그렇다고 합격은 아니다. 합격선은 학습 전에 정한 규칙이라 74.5는 불합격이고, 기준을 지금 와서 낮추지 않는다.
          </p>
          <p className="leading-7">
            먼저 비트 수를 한 칸 올린 Q5_K_M 파일을 만들어 같은 시험을 다시 풀고(예를 들어 153문항이면 76.5로 합격), 파일이 커지는 값을 장비 한도와 견준다. 그래도 점수가 모자란데 올려야 하는 사정이 있다면 합격선 자체를 다시 정하는 회의를 열고 그 결과를 기준 문서에 남긴다. 어느 쪽이든 판정이 서빙할 모양의 파일에 붙어 있다는 점이 핵심이다.
          </p>
          <p className="leading-7">
            넷째는 생성 설정을 같게 맞추는 일이다. 학습 직후 평가에서 temperature 0이었는데 서버 기본값이 0.8이면 점수가 달라지고(llama.cpp 서버 문서의 /props 예시 응답에는 0.8이 나온다), 최대 생성 길이와 정지 문자열도 마찬가지다. 평가를 돌릴 때 쓴 설정을 기록해 두고 서빙 요청에 같은 값을 명시한다. 앞 글의 <Link to="/cs/ai/finetune-evaluation-and-acceptance#serving">서빙할 모양으로 다시 재야 하는 이유</Link>를 이 네 가지로 풀어 쓴 셈이다.
          </p>
        </div>
      </section>
    </>
  );
}
