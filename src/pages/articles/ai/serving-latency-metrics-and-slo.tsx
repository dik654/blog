import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./serving-latency-metrics-and-slo/codeRefs";
import { latencySourceTree } from "./serving-latency-metrics-and-slo/fileTree";
import ServingLatencyMetricsAndSloViz from "./serving-latency-metrics-and-slo/viz/ServingLatencyMetricsAndSloViz";
import LatencyPercentileHistogramViz from "./serving-latency-metrics-and-slo/viz/LatencyPercentileHistogramViz";
import SloWindowBudgetViz from "./serving-latency-metrics-and-slo/viz/SloWindowBudgetViz";
import TokenArrivalGapsViz from "./serving-latency-metrics-and-slo/viz/TokenArrivalGapsViz";
import E2eSplitViz from "./serving-latency-metrics-and-slo/viz/E2eSplitViz";
import P2pReversalViz from "./serving-latency-metrics-and-slo/viz/P2pReversalViz";
import PercentileDefinitionViz from "./serving-latency-metrics-and-slo/viz/PercentileDefinitionViz";
import EventMetricRulesViz from "./serving-latency-metrics-and-slo/viz/EventMetricRulesViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  OVERVIEW_SHORT,
  BLACKBOX_SHORT,
  CASE_SHORT,
  RECORD_SHORT,
  TERMS_SHORT,
  LOAD_SHORT,
  BENCH_SHORT,
  PROCEDURE_SHORT,
  LIMITS_SHORT,
} from "./serving-latency-metrics-and-slo/viz/sections.shorts";
import {
  ServingEngineMapReturn,
  ServingEngineSeriesLocator,
} from "./shared/ServingEngineSeriesLocator";

export default function Article() {
  const sidebar = useCodeSidebar();
  return <><ServingEngineSeriesLocator current="latency" /><div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 첫 응답을 기다리는 시간과 도중에 멈추는 시간</h2><ShortExplainer spec={OVERVIEW_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>"답변이 늦다"는 불만은 사실 두 장면을 뭉뚱그린 말이다. 질문을 보내 놓고 한참 화면이 비어 있을 때가 있고, 글자가 나오다가 중간에 끊길 때가 있는데, 전체 시간이 같더라도 처음에 오래 기다린 것인지 중간에 자꾸 끊긴 것인지부터 가려야 어디를 뒤질지 알 수 있다.</p><p>그래서 요청 하나가 도착한 기록을 작은 숫자로 직접 계산하는 데서 시작한다. 계산이 손에 익으면 요청 여러 개를 묶어 서비스가 약속을 지켰는지 따져 보고, 끝으로 측정 도구가 무엇을 세는지 코드로 확인한다.</p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 시각을 남기고, 간격을 계산하고, 약속과 견주는 네 자리</h2><ShortExplainer spec={BLACKBOX_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>측정기는 요청을 보낸 시각과 응답이 도착한 시각들을 같은 시계로 남기고, 계산기는 그 기록에서 첫 도착까지의 시간과 이후 간격을 구한다. 여러 요청의 값을 모은 다음에는 미리 정한 기간과 한도에 견줘 통과 여부를 가린다.</p><p>처음에는 이 네 자리를 나눠 두는 것만으로 충분하다. 값 하나로 모든 단계를 대신해 버리면 어느 기다림이 길어졌는지 나중에 다시 확인할 수 없기 때문이다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>보낸 시각과 받은 시각을 기록한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>한 요청의 기다림과 간격을 계산한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>정한 범위의 여러 요청을 집계한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>한도와 허용 실패 비율로 판정한다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 다섯 조각이 도착한 기록</h2><ShortExplainer spec={CASE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>요청을 보낸 순간을 0초로 두자. 응답 토큰 다섯 개가 한 번에 하나씩 1.000·1.040·1.085·1.285·1.327초에 도착하고, 뒤따르는 별도 이벤트는 없다고 가정한다. 장비로 잰 값이 아니라 설명용 가정이다. (가정)</p><p>처음 화면에 뭔가 보이기까지 1초가 걸린다. 그 뒤 네 간격은 40·45·200·42ms이고 합이 327ms라서 마지막 도착은 1.327초다. 중간에 200ms 멈춘 곳이 있었다는 사실은 전체 시간 하나만 봐서는 드러나지 않는다. (가정)</p></div></section>

<section id="inside-measurement" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 기록에 함께 남겨야 하는 것: 시계, 응답 개수, 집계 범위</h2><ShortExplainer spec={RECORD_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>시각만 남겨서는 부족하다. 어느 요청의 어느 수신 이벤트인지 구분되어야 하고, 한 이벤트에 토큰이 몇 개 묶여 왔는지도 같이 있어야 한다. 앞 사례는 이벤트마다 토큰이 하나씩이라 네 간격을 그대로 관측했다.</p><p>집계 기록에는 성공·실패, 입력과 출력 길이, 도구 버전, 측정 기간을 붙인다. 실패한 요청을 빼고 성공한 응답의 속도만 보여 주면 장애가 늘어난 서비스가 오히려 빨라 보일 수 있기 때문이다.</p><p>여러 요청을 묶을 때도 무엇을 한 표본으로 세는지 정해 둬야 한다. 요청마다 평균 하나씩 모은 분포와 모든 수신 간격을 모은 분포는 표본 개수도 다르고 긴 응답이 차지하는 비중도 다르다.</p></div></section>

<section id="why-observations" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 평균이 같으면 멈춘 순간도 같을까?</h2><TokenArrivalGapsViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>40·45·200·42ms를 평균하면 81.75ms인데, 네 간격이 모두 81.75ms인 기록도 평균은 똑같다. 앞 기록에서 읽는 사람이 느꼈을 200ms 멈춤을 찾으려면 간격을 하나씩 남겨 두어야 한다. (가정)</p><p>마지막 세 토큰이 한 묶음으로 왔다면 잴 수 있는 간격의 수부터 달라진다. 그러니 평균을 내기 전에 토큰 수와 수신 이벤트 수가 같은지 확인해야 한다. 서버 안에서 토큰이 만들어진 시각과 화면에서 받은 시각도 같은 측정이 아니다.</p><p>위 그림은 같은 327ms를 세 가지로 기록해 견준다. 실제 네 칸, 평균으로 펴 놓은 네 칸, 묶음으로 받아 두 칸만 남은 기록을 장면마다 넘겨 보자.</p></div></section>

<section id="latency-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 첫 도착, 각 간격, 마지막 도착의 이름</h2><ShortExplainer spec={TERMS_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>첫 토큰이 도착하기까지의 시간을 TTFT(Time to First Token)라고 한다. 이어지는 토큰 도착 사이의 간격은 ITL(Inter-Token Latency), 마지막 토큰까지 걸린 전체 시간은 E2E(End-to-End latency)다.</p><p>셋 모두 client가 요청을 보낸 시각을 기준으로 같은 시계에서 잰다. 서버가 요청을 받은 시각에서 출발하면 요청이 전달되는 구간이 빠지고, 응답을 한꺼번에 받는 방식에서는 첫 토큰이 언제 만들어졌는지 따로 알 수 없다.</p></div><TermBreakdown title="세 이름이 가리키는 구간" items={[{"term": "TTFT", "description": "client 전송부터 첫 토큰 수신까지의 시간이다. 사례에서는 1초다.", "boundary": "도구가 빈 응답 이벤트도 첫 이벤트로 세는지 확인해야 한다."}, {"term": "ITL", "description": "두 토큰의 관측된 도착 간격이다. 사례에서는 40·45·200·42ms다.", "boundary": "여러 토큰이 묶인 이벤트에서는 실제 토큰별 시각을 복원할 수 없다."}, {"term": "E2E", "description": "정한 종료 사건까지의 전체 경과 시간이다. 토큰 기준 사례에서는 1.327초다.", "boundary": "도구의 종료 사건이 마지막 usage 이벤트라면 마지막 토큰 시각과 다르다."}]} /></section>

<section id="metrics" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 1초에 327ms를 더하고, 네 간격으로 나누면</h2><E2eSplitViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>네 간격의 평균을 TPOT(Time per Output Token)라고 부른다. 이 사례에서는 327/4=81.75ms이고, 첫 토큰까지의 1초에 네 간격을 더하면 E2E=1+4×0.08175=1.327초다. (가정)</p></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>응답을 200토큰으로 늘리면 어떻게 될까. 첫 도착 1초에 이후 평균 50ms이면 간격이 199개라 10.95초이고, 평균을 30ms로 줄이면 6.97초, 첫 도착만 0.3초로 줄이면 10.25초가 된다. 응답이 길수록 뒤쪽 간격의 합이 전체를 좌우한다. (가정)</p><p>TTFT 하나에는 전송, 대기, 입력 처리, 첫 출력의 전달이 모두 섞여 있어서 대기열 때문인지 긴 입력 때문인지는 이 값만으로 가릴 수 없다. 원인을 찾으려면 <Link to="/cs/ai/vllm-serving#latency-accounting">같은 요청의 단계별 시각</Link>으로 돌아가야 한다.</p></div><ExplainedFormula
          question="한 요청의 E2E 지연은 어떤 항으로 정확히 나뉠까?"
          idea="첫 토큰까지의 시간과 그 뒤 토큰 사이 간격의 합으로 나누면, 두 항이 서로 다른 원인(대기·prefill 대 decode 단계)을 가리킨다."
          formula={String.raw`\mathrm{E2E}=\mathrm{TTFT}+\sum_{k=1}^{n-1}\mathrm{ITL}_k=\mathrm{TTFT}+(n-1)\cdot\mathrm{TPOT}`}
          annotatedFormula={String.raw`\mathrm{E2E}=\underbrace{\mathrm{TTFT}}_{\text{첫 내용이 도착할 때까지}}+\underbrace{\sum_{k=1}^{n-1}\mathrm{ITL}_k}_{\text{decode 간격 n−1 개의 합}},\qquad \underbrace{\mathrm{TPOT}=\frac{\mathrm{E2E}-\mathrm{TTFT}}{n-1}}_{\text{간격의 요청 단위 평균}}`}
          operations={[
            { expression: String.raw`\mathrm{TTFT}`, annotation: ["client 전송부터 첫 토큰 수신까지를 재서", "대기·prefill 병목을 한 값으로 요약한다"] },
            { expression: String.raw`\sum_{k=1}^{n-1}\mathrm{ITL}_k`, annotation: ["n−1개의 토큰 간격을 모두 더해", "decode 구간의 총 시간을 구성한다"] },
            { expression: String.raw`\mathrm{TPOT}=\frac{\mathrm{E2E}-\mathrm{TTFT}}{n-1}`, annotation: ["decode 총 시간을 간격 수로 나누면", "요청 하나의 평균 토큰 간격이 나온다"] },
          ]}
          terms={[
            { symbol: "n", name: "출력 토큰 수", description: "요청이 실제로 생성한 토큰 수다. 첫 토큰도 포함하므로 간격은 n−1개다." },
            { symbol: String.raw`\mathrm{ITL}_k`, name: "k번째 토큰 간격", description: "k번째와 k+1번째 토큰이 client에 도착한 시각의 차이다." },
            { symbol: String.raw`\mathrm{TPOT}`, name: "Time per Output Token", description: "간격들의 산술평균이며 vLLM은 output_len이 2 이상인 요청에서만 계산한다." },
          ]}
          assumptions={["n≥2에서 TPOT를 정의하고 같은 client 시계에서 토큰 도착을 잰다. n=1이면 간격이 없어 TPOT는 정의되지 않는다.", "이 항등식은 토큰별 도착 시각이 있고 E2E를 마지막 토큰 도착으로 정의할 때 성립한다. Chunk 이벤트와 뒤따르는 usage 이벤트로 재는 도구 값에는 그대로 적용하지 않는다."]}
          interpretation="E2E가 같아도 TTFT가 큰 요청과 TPOT가 큰 요청은 다른 병목을 가리킨다. 두 항을 항상 따로 보고해야 하고, 평균 TPOT가 같다고 해서 간격이 고르다는 뜻은 아니다."
        /></section>

<section id="throughput" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 서버 전체의 400토큰/s와 한 사람이 겪는 간격</h2><ShortExplainer spec={LOAD_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 60초 동안 120요청이 끝나고 출력 토큰 24000개를 받았다면 2요청/s, 400토큰/s다. 이렇게 단위 시간당 처리한 양을 throughput(처리량)이라고 하는데, 무엇을 세었는지와 어느 구간에서 쟀는지를 함께 적어야 한다. (가정)</p><p>한 번 계산할 때 요청마다 토큰을 하나씩 준다고 해 보자. 동시에 처리하는 요청을 늘리면 한 번에 나오는 토큰도 늘지만 그 계산이 길어질 수 있다. 아래 표는 요청 수가 늘수록 출력 간격이 길어진다고 가정한 예다. (가정)</p><table><thead><tr><th>동시에 처리하는 요청</th><th>각 사용자의 출력 간격</th><th>서버 전체 출력</th></tr></thead><tbody><tr><td>1개</td><td>20ms</td><td>50토큰/s</td></tr><tr><td>8개</td><td>28ms</td><td>약 286토큰/s</td></tr><tr><td>32개</td><td>50ms</td><td>640토큰/s</td></tr></tbody></table><p>서버 합계는 늘었는데 사용자마다 다음 토큰을 기다리는 시간도 함께 길어졌다. 이 표에서는 지연을 줄이면 처리량이 내려가고 처리량을 올리면 지연이 늘어난다(latency–throughput trade-off). 다만 장비나 구현을 개선하면 둘 다 좋아질 수도 있어서, 묶음을 키울수록 처리량이 항상 커진다는 법칙은 아니다.</p><p>요청이 들어오는 속도가 처리 능력에 가까워지면 대기도 늘 수 있다. <Link to="/cs/ai/llm-serving-ops#paper-little-law">Little의 법칙</Link>은 안정된 계의 평균 개수와 도착률·체류 시간을 이어 줄 뿐 90%에서 갑자기 나빠진다는 임계값을 알려 주지는 않으므로, 실제 입력 길이와 도착 분포로 부하를 올려 가며 재야 한다.</p><p>표는 가정이지만 현장 기록에서도 같은 구분이 필요하다. RTX PRO 6000 8장에 Kimi K2.5를 올리고 40K 토큰 문맥 요청 100개를 동시에 돌린 커뮤니티 기록은 서버 합계가 약 900토큰/s다. 요청 하나로 나누면 약 9토큰/s이고 간격으로는 약 111ms(계산)다. (현장 경험)</p></div><P2pReversalViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 기록에서 GPU끼리 직접 주고받는 P2P 경로를 켜면 합계는 약 600토큰/s, 요청당 약 6토큰/s로 내려간다. 그런데 요청 하나만 돌릴 때는 P2P를 켠 쪽이 65 대 44토큰/s로 빠르다. 동시 처리량에 좋은 설정과 한 사람의 속도에 좋은 설정이 서로 반대인 셈이다. (현장 경험)</p><p>K2.6을 32K 문맥에서 동시 64개로 잰 다른 기록은 합계 742토큰/s, 요청당 약 11.6토큰/s다. 추측 디코딩을 켜고 종료 토큰을 무시한 측정이라 실제 대화와는 다르다. 자주 인용되는 985와 5,816토큰/s도 입력을 포함한 합계여서 출력만 보면 281과 1,650이다. (현장 경험)</p><p>그래서 용량을 셈할 때는 합계의 최댓값 대신 요청별 속도 약속을 지키는 동시성에서 잰 합계를 쓴다. 코딩 에이전트처럼 요청별 하위 25% 속도가 20토큰/s 이상이어야 한다면 900토큰/s 기록은 기준에 못 미친다. 기준과 측정 절차는 <Link to="/cs/ai/agent-serving-slo-and-capacity">에이전트 서빙의 SLO와 용량</Link>에 정리돼 있다.</p></div><ExplainedFormula
          question="배치 크기 B에서 tokens/s와 ITL은 같은 양에서 어떻게 갈라질까?"
          idea="decode 한 단계의 시간 t(B)는 배치 안 모든 요청이 공유한다. 이 값을 요청 하나가 보면 ITL이고, 서버 전체가 보면 t(B)마다 B개 토큰을 내는 처리량이다."
          formula={String.raw`\mathrm{ITL}(B)=t(B),\qquad \mathrm{tokens/s}(B)=\frac{B}{t(B)},\qquad \mathrm{RPS}=\frac{N_{\text{done}}}{T}`}
          annotatedFormula={String.raw`\underbrace{\mathrm{ITL}(B)=t(B)}_{\text{요청 하나가 겪는 step 시간}},\qquad \underbrace{\mathrm{tokens/s}(B)=\frac{B}{t(B)}}_{\text{step 마다 B 개 token 을 내는 서버 처리량}},\qquad \underbrace{\mathrm{RPS}=\frac{N_{\text{done}}}{T}}_{\text{측정 시간 T 동안 완료한 요청 수}}`}
          operations={[
            { expression: String.raw`t(B)`, annotation: ["배치 B의 decode 한 단계 시간을 재서", "그 값을 모든 요청의 ITL로 삼는다"] },
            { expression: String.raw`\frac{B}{t(B)}`, annotation: ["단계당 토큰 수 B를 단계 시간으로 나누면", "서버 단위 출력 토큰 처리량이 나온다"] },
            { expression: String.raw`\frac{N_{\text{done}}}{T}`, annotation: ["완료 요청 수를 측정 시간으로 나누면", "요청 단위 처리량이 나온다"] },
          ]}
          terms={[
            { symbol: "B", name: "Decode 배치 크기", description: "한 단계에 함께 토큰을 내는 요청 수다." },
            { symbol: "t(B)", name: "단계 시간", description: "같은 조건에서 측정한 한 iteration의 시간이다. B에 따른 증가 모양은 별도로 측정한다." },
            { symbol: String.raw`N_{\text{done}}`, name: "완료 요청 수", description: "측정 구간 T 안에 마지막 토큰까지 받은 요청의 수다." },
          ]}
          assumptions={["각 실행 묶음에서 요청당 토큰 하나를 만들고 전송 지연과 중단 없이 같은 간격으로 관측하는 단순 모형이다. 실제 client 간격은 별도로 측정한다.", "t(B)가 B에 비례하지 않고 더디게 늘어나는 구간은 memory-bound인 동안뿐이며, 배치가 compute-bound로 넘어가면 tokens/s 증가가 멈춘다."]}
          interpretation="같은 측정 t(B)에서 요청당 간격과 서버 합산 처리량을 계산한다. 구현 개선으로 둘이 함께 좋아질 수도 있으므로 이 식 자체가 보편적인 상충 법칙은 아니다."
        /><ServingLatencyMetricsAndSloViz /></section>

<section id="distribution" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 같은 100개를 줄 세우면 느린 쪽이 보인다</h2><LatencyPercentileHistogramViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>5분 동안 들어온 요청 100개를 시간이 짧은 순서대로 세운다고 해 보자. 앞 사례의 TTFT 1초도 이 표본에 들어 있다. 위 그림은 100개 가정 표본을 쓰며, 50번째가 0.7초, 95번째가 1.45초, 99번째가 2.4초, 최대가 4초이고 평균은 0.9초다. (가정)</p><p>100개를 줄 세워 놓고 "아래에서 몇 %쯤 되는 자리"의 값을 읽은 것을 percentile이라고 부른다. 여기서는 p%에 해당하는 순위를 올림해서 그 자리의 값을 읽는 nearest-rank를 쓰는데, 이 정의에서 P95는 1.45초이고 적어도 95%가 이 값 이하다. 다만 동점이 있으면 정확히 95%라고 말할 수는 없다.</p></div><PercentileDefinitionViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>NumPy의 기본 선형 보간은 0부터 센 위치 0.95×99=94.05를 읽는데, 95번째 1.45초와 96번째 1.7초 사이의 5% 지점이라 1.4625초가 나온다. 두 값 모두 아래 1.5초 기준은 통과하지만 정의를 섞어 보고하면 비교가 어긋난다. (가정)</p><p>정의에 따른 차이가 늘 작은 것은 아니다. 20개 중 19개가 0초이고 마지막이 100초라면 nearest-rank P95는 0초인데 선형 보간은 5초다. 같은 표본에서 '1초 이하가 95%'라는 조건은 'nearest-rank로 읽은 P95가 1초 이하'라는 조건과 정확히 동치지만, 선형 보간으로 읽은 P95에서는 이 동치가 늘 성립하지는 않는다. (가정)</p><p>느린 끝부분을 tail latency라고 부른다. 긴 입력, 대기, 중단 뒤 재계산이 원인 후보이긴 해도 꼬리만 보고 단정할 수는 없어서, 입력 길이·대기 시간·중단 기록을 같은 요청 식별자로 묶어 확인한다.</p></div><ExplainedFormula
          question="정렬한 지연 표본에서 P95는 정확히 몇 번째 값일까?"
          idea="표본 N개를 오름차순으로 정렬한 뒤, 전체의 p%가 그 아래에 오도록 순위를 올림해서 고른다."
          formula={String.raw`P_p=x_{(\lceil p\cdot N/100\rceil)},\qquad x_{(1)}\le x_{(2)}\le\cdots\le x_{(N)}`}
          annotatedFormula={String.raw`P_p=\underbrace{x_{(\lceil p\cdot N/100\rceil)}}_{\text{정렬 표본에서 올림한 순위의 값}},\qquad \underbrace{x_{(1)}\le\cdots\le x_{(N)}}_{\text{오름차순 order statistics}}`}
          operations={[
            { expression: String.raw`\lceil p\cdot N/100\rceil`, annotation: ["p%에 해당하는 순위를 올림하면", "N=100, p=95일 때 95번째 순위가 정해진다"] },
            { expression: String.raw`x_{(\lceil p\cdot N/100\rceil)}`, annotation: ["그 순위의 정렬 표본을 읽으면", "P95 지연 값이 나온다"] },
          ]}
          terms={[
            { symbol: "N", name: "표본 수", description: "측정 window 안에서 완료된 요청(또는 ITL 간격)의 수다." },
            { symbol: String.raw`x_{(k)}`, name: "k번째 order statistic", description: "정렬한 표본의 k번째 값이다." },
            { symbol: "p", name: "Percentile", description: "p는 0 초과 100 이하의 원하는 누적 비율이다. Nearest-rank P50은 짝수 표본의 두 중앙값 평균과 다를 수 있다." },
          ]}
          assumptions={["N은 0보다 크고 p는 0 초과 100 이하인 nearest-rank 정의다. NumPy 기본 선형 보간은 다른 정의이며 그 차이의 크기는 인접 표본 사이 간격에 달려 있다.", "P99는 표본이 100개면 값 하나에 좌우된다. 꼬리 percentile일수록 window 안 표본 수가 충분해야 안정된다."]}
          interpretation="P95는 가장 느린 5%의 경계일 뿐 그 5%가 얼마나 느린지는 말하지 않는다. 최댓값이나 P99.9까지 함께 봐야 꼬리의 길이가 드러난다."
        /></section>

<section id="source-client-events" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 실제 수신 코드가 세는 것은 토큰이 아니라 이벤트다</h2><EventMetricRulesViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>다섯 토큰이 1개·1개·3개씩 묶여 1·1.040·1.327초에 도착했다고 하자. (가정)</p><p>vLLM v0.27.1의 chat 수신 경로는 choices 이벤트 사이의 시각 차이를 목록에 넣는데, 이 입력에서는 40·287ms 두 값이 남는다. 원래 네 토큰 간격은 관측할 수 없게 된다.</p><p>코드의 st는 client가 요청을 보내기 전의 시각이고 timestamp는 메시지를 읽은 시각이다. 이 버전에서는 choices만 있으면 content가 빈 첫 이벤트도 TTFT의 기준이 된다. 또 usage 메시지의 timestamp까지 most_recent_timestamp를 갱신하므로 마지막 내용 토큰의 시각과 latency의 끝이 달라질 수 있다.</p></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>NVIDIA의 GenAI-Perf 문서는 뒤 응답의 토큰 수로 나눈다. 위 묶음이라면 40ms와 287/3≈95.667ms가 나오는데, 묶음 안의 실제 생성 간격을 복원한 값은 아니니 주의해야 한다. 이 두 값을 단순 평균하면 약 67.833ms로, 토큰 수로 가중한 81.75ms와 어긋난다. (가정)</p></div><CodeViewButton label="고정 원문: 수신 이벤트와 시각 갱신" onClick={() => sidebar.open("client-events", codeRefs["client-events"])} /><div id="paper-genai-perf" className="mt-8 scroll-mt-20"><CitationBlock source="NVIDIA GenAI-Perf · Metrics" citeKey={1} href="https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/perf_analyzer/genai-perf/README.html#metrics"><q>divided by the number of generated tokens of the latter response</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>나눗셈에서 뒤 응답의 토큰 수가 3이므로 287ms를 3으로 나눈다. 2026-10-04에 확인한 이 문서에는 GenAI-Perf의 신규 개발 중단과 AIPerf 안내가 함께 있다. 여기서는 기존 결과표를 읽는 정의로 인용하며, 새 도구를 쓰더라도 그 버전의 집계 코드를 확인해야 한다.</p></div></div></section>

<section id="paper-vllm-bench" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 같은 기록을 실제 평균·처리량 코드에 넣어 보면</h2><ShortExplainer spec={BENCH_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>코드에 output_len=5, latency=1.327, ttft=1을 넣으면 TPOT=(1.327−1)/(5−1)=0.08175초다. 코드가 output_len&gt;1인 요청만 TPOT 표본에 넣는다는 조건도 봐 둘 만하다. 토큰이 하나뿐인 응답에는 토큰 사이 간격이 없기 때문이다. (가정)</p><p>앞의 묶음 수신에서도 토큰 수가 5로 확인되면 같은 TPOT가 나오지만 ITL 목록은 40·287ms로 남는다. 그러니 코드가 내놓는 두 목록을 같은 단위의 관측이라 보고 합쳐서는 안 된다.</p><p>마지막 토큰 뒤 1.350초에 usage 이벤트가 왔다면 이 chat 경로의 latency는 1.350초가 될 수 있고, 그때 계산되는 TPOT는 87.5ms로 토큰 기준 81.75ms와 달라진다. 7절의 토큰 시각 항등식과 도구가 고른 종료 사건을 구별해야 하는 이유다. (가정)</p><p>처리량 코드에 completed=120, dur_s=60, total_output=24000을 넣으면 2요청/s와 400토큰/s가 나온다. 조건을 만족한 요청만 세는 goodput은 따로 구하는 값이라서, 120개 중 90개만 설정한 지연 조건을 모두 만족했다면 request_goodput=90/60=1.5요청/s다. 단위도 토큰/s와 다르다. (가정)</p><p>고정한 코드의 goodput은 설정한 TTFT·TPOT·E2E 한도를 요청마다 함께 검사할 뿐, 5분 구간의 P95 약속을 자동으로 판정하는 기능은 아니다.</p></div><CodeViewButton label="고정 원문: 토큰 수와 TPOT·ITL 목록" onClick={() => sidebar.open("latency-metrics", codeRefs["latency-metrics"])} /><CodeViewButton label="고정 원문: 요청별 조건과 처리량" onClick={() => sidebar.open("throughput-goodput", codeRefs["throughput-goodput"])} /><CodeViewButton label="고정 원문: NumPy percentile 호출" onClick={() => sidebar.open("percentile-calculation", codeRefs["percentile-calculation"])} /><div id="source-bench-formula" className="mt-8 scroll-mt-20"><CitationBlock source="vLLM v0.27.1 · serve.py L608–611" citeKey={1} href="https://github.com/vllm-project/vllm/blob/6e448d0ea9bf3d88d898b65449ca6dc2aec170ac/vllm/benchmarks/serve.py#L608-L611"><q>tpot = latency_minus_ttft / (output_len - 1)</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>분자는 같은 backend가 남긴 latency−ttft, 분모는 확인된 output_len−1이라서, 기록의 뜻을 바꾸지 않은 채 5토큰 예제를 그대로 넣으면 된다. 전체 고정 파일과 버전·해시는 원문 패널의 저장된 source와 함께 보존했다.</p></div></div></section>

<section id="slo" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 하루 288구간 중 세 번째 실패부터 허용범위를 넘는다</h2><SloWindowBudgetViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>측정값을 SLI(Service-Level Indicator), 그 값에 거는 목표를 SLO(Service-Level Objective)라고 한다. 이 사례의 약속은 5분마다 nearest-rank P95 TTFT≤1.5초이고, 하루의 정해진 288구간 중 99% 이상이 통과하는 것이다. (가정)</p><p>9절의 구간은 P95=1.45초라 통과한다. 하루에 실패가 2개면 2/288≈0.6944%로 허용 1% 안이지만 3개면 3/288≈1.0417%로 넘고, 5개면 약 1.7361%까지 올라간다. 정수로 따지면 허용되는 실패는 floor(288×0.01)=2개까지다. (가정)</p><p>이 허용량을 error budget이라고 부른다. 실패율을 허용 실패율로 나눠 소진 속도를 추적하기도 하는데, 같은 평가 범위에서 2%가 실패했다면 1% 허용량의 2배를 쓴 셈이다. 구간 수 기준과 요청 수 기준을 섞으면 이 계산이 어긋난다. (가정)</p><p>구간에 요청이 1개 있든 10000개 있든 이 약속에서는 구간마다 한 표다. 전체 요청의 95%가 빠르다는 약속과 하루 구간의 99%가 통과한다는 약속은 집계 방식이 서로 다르다.</p></div><div id="paper-sre-slo" className="mt-8 scroll-mt-20"><CitationBlock source="Google SRE Ch.4 · Defining Objectives" citeKey={1} href="https://sre.google/sre-book/service-level-objectives/"><q>SLOs should specify how they’re measured and the conditions under which they’re valid.</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이 사례는 client 시계로 잰 값의 nearest-rank P95를 1.5초와 견준다. 5분씩 나눈 하루 288구간 중 99%가 이 비교를 통과해야 하며, SRE 책이 요구하는 측정 방식과 유효 조건을 구체적으로 정한 것이다.</p><p>SRE 책이 이 LLM 수치를 권장한 것은 아니고 서비스의 약속을 가정해서 정한 값이다. 100% 목표가 모든 배포를 논리적으로 불가능하게 만든다는 뜻도 아니다.</p></div></div></section>

<section id="slo-procedure" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">13. 관측이 빠진 구간은 통과로 세지 않는다</h2><ShortExplainer spec={PROCEDURE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>구간은 예를 들어 시작 포함·끝 제외인 5분 간격으로 미리 나눠 둔다. 어느 요청을 어느 구간에 넣을지와 최소 표본 수도 같이 정한다. 완료 시각을 기준으로 하면 아직 끝나지 않은 긴 요청이 다음 구간으로 밀리므로, 진행 중인 요청과 시간 초과는 따로 감시해야 한다.</p><p>하루 288구간을 보기로 했는데 10구간의 측정이 빠졌다면 나머지 278개가 모두 통과해도 하루 99% 달성을 바로 선언할 수 없다. 아래 절차는 관측 누락이 있으면 달성 미확인으로 남기는 이 글의 예시 정책이다. 누락을 실패로 치는 정책도 가능하지만 측정한 뒤에 유리하게 바꾸지는 않는다. (가정)</p><p>서비스가 원래 쉬는 시간을 빼려면 평가할 구간을 미리 정하고 바뀐 분모를 계약에 적어 둔다. 표본이 부족한 구간을 슬그머니 분자에서만 빼거나 통과로 더하면 실제 약속과 다른 비율이 나온다.</p></div><AlgorithmBlock title="정의가 고정된 구간 SLO 판정 (의사코드)" input={["사전에 정한 평가 구간 집합 E와 표본 포함 규칙", "p=95, θ=1.5초, β=0.01, 사전 최소 표본 수", "관측 누락은 달성 미확인으로 처리하는 예시 정책"]} steps={[{"code": "for w in E:", "note": "정한 대상 구간만 순회한다. 요청 완료·시간 초과·관측 상태를 함께 보존한다."}, {"code": "  if missing(w) or count(w) < N_min: unknown.add(w); continue", "note": "이 예에서는 표본 부족이나 누락을 통과로 바꾸지 않는다."}, {"code": "  x ← sort(samples(w)); k ← ceil(p*len(x)/100)", "note": "정렬 위치는 1부터 세고 프로그램의 0기반 배열에서는 k−1을 사용한다."}, {"code": "  if x[k-1] > θ: failed.add(w)", "note": "한 구간의 지연 기준을 판정한다."}, {"code": "budget ← floor(β * len(E))", "note": "사례에서는 floor(0.01×288)=2개다."}, {"code": "if count(failed) > budget: status ← violated", "note": "이미 확인된 실패만으로 넘었다면 누락 여부와 관계없이 위반이다."}, {"code": "else if count(unknown) > 0: status ← unconfirmed", "note": "이 예시 정책에서는 누락이 남아 있으면 달성을 확정하지 않는다."}, {"code": "else: status ← met", "note": "모든 대상 구간의 관측이 완전하고 실패가 한도 안일 때만 통과다."}]} output="판정·실패 수·관측 누락 수·고정 분모·남은 허용량" /></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">14. 지표 하나로 원인이나 용량이 정해지지는 않는다</h2><ShortExplainer spec={LIMITS_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>간격의 P99≤80ms를 정했다고 요청마다 모든 지연 조건을 만족한다는 뜻은 아니다. 출력이 긴 요청일수록 간격 표본을 많이 내놓아 분포를 끌고 가고, 한 요청이 여러 조건을 한꺼번에 만족했는지는 간격 분포만으로 알 수 없기 때문이다. 같은 입력·출력 길이와 도착 분포에서 조건을 통과한 요청 수를 직접 세어야 한다.</p><p>80ms 간격은 초당 12.5토큰으로 MLPerf DeepSeek-R1 Server 기준과 같은 값이다. 대화형 예시로는 쓸 만하지만 코딩 에이전트의 약속으로는 느리다. 독립 평가 AA-AgentPerf는 가장 낮은 등급에서도 요청별 하위 25% 속도 20토큰/s를 요구한다. 에이전트용 약속은 <Link to="/cs/ai/agent-serving-slo-and-capacity">에이전트 서빙의 SLO와 용량</Link>에서 다룬다.</p><p>메모리에 들어가는 최대 묶음과 지연 약속을 지키는 최대 부하는 다를 수 있고, 어느 쪽이 먼저 막히는지는 재 봐야 안다. <Link to="/cs/ai/llm-serving-capacity#capacity-admission">용량과 요청 수용</Link>을 정할 때는 메모리·지연·실패를 함께 확인한다.</p><p>평균이 좋아졌다고 꼬리까지 좋아졌다고 말할 수 없고, 꼬리가 나빠졌다고 평균까지 나빠졌다고 말할 수도 없다. 종료 사건, 실패 포함 규칙, percentile 방식, 수집 누락까지 같은 조건으로 맞춰야 수치 변화를 해석할 수 있다.</p></div><ContentBoundary article="serving-latency-metrics-and-slo" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">15. 표본과 분모를 바꾸면 결과는 어떻게 될까?</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            5토큰이 세 묶음으로 도착했다. 측정 목록의 간격 수가 반드시 4개일까? (답: 10절)
          </p><p>
            하루 288구간의 99% 통과가 약속인데 실패가 3개다. 허용범위 안일까? (답: 12절)
          </p><p>
            측정하지 못한 10구간을 지운 뒤 나머지가 모두 통과했다. 원래 약속의 달성을 선언해도 될까? (답: 13절)
          </p></div></section>
</div><ServingEngineMapReturn current="latency" /><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{vllm:latencySourceTree}} projectMetas={{vllm:{id:"vllm",label:"vLLM v0.27.1 · Python",badgeClass:"bg-blue-500/10 border-blue-500 text-blue-700"}}} /></>;
}
