import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FINETUNING_FUNNEL_SHORT } from "./viz/funnel.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 본문 대응: S(overview) → B(shapes) → 0(funnel). 숫자는 ../finetuning-data-sourcing.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 기록 12만 건, 그중 학습에 쓸 수 있는 건 몇 건일까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            동네 도서관 안내 서비스를 운영하는 중이라고 해 봅시다(설명하려고 지어낸 가정입니다). 이용자 질문과 그 답이 12만 건 쌓여 있어서, 이걸로 공개 모델을 안내 업무에 맞게 미세조정하고 싶습니다.
          </p>
          <p className="leading-7">
            12만 건을 그대로 파일로 만들어 학습시키면 곤란한 일이 줄줄이 따라옵니다. 해결이 안 된 상담의 틀린 답까지 정답으로 배우고, 한 채널에 남아 있던 전화번호를 외우고, 같은 안내 질문 수천 개가 자료 대부분을 차지하니까요.
          </p>
          <p className="leading-7">
            그래서 먼저 알아야 할 숫자는 가진 건수가 아니라 걸러 내고 남는 건수입니다. 이 사례에서는 12만 건이 사람 검수까지 지나고 나면 2,200건이 되고, 학습 자료의 크기는 그 2,200건입니다.
          </p>
          <p className="leading-7">
            자료를 어디서 모으고, 몇 건쯤 있어야 하고, 모은 것을 어떤 파일로 남기는지를 차례로 짚어 보겠습니다. 큰 모델로 자료를 만드는 길은 <Link to="/cs/ai/synthetic-training-data-recipes">다음 글</Link>에서 이어 가고, 중복·누출·개인정보를 거르는 방법은 <Link to="/cs/ai/training-data-quality-gates">자료 품질 글</Link>에 있습니다.
          </p>
          <p className="leading-7">
            무엇을 고칠지 정하는 일은 <Link to="/cs/ai/domain-finetuning">도메인 적응 지도</Link>가, 전체 프로젝트에서 이 일이 어디쯤인지는 <Link to="/cs/ai/model-adaptation-project-map">프로젝트 한 바퀴</Link>가 맡으므로 여기서는 고치기로 정했다는 데서 출발합니다.
          </p>
        </div>
        <ContentBoundary article="finetuning-data-sourcing" />
      </section>

      <section id="shapes" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 모으기 전에 파일 한 줄의 모양부터</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 원자료라도 무엇을 가르칠지에 따라 만들 파일이 달라집니다. 질문과 답의 말투를 가르치면 대화 한 건이 한 줄이고, 분류기라면 글 하나에 라벨 하나, 검색 모델이라면 질문과 정답 조각의 짝이 한 줄이 됩니다.
          </p>
          <p className="leading-7">
            한 줄의 모양이 정해지면 어떤 출처에서 무엇을 뽑아야 하는지, 사람이 어느 칸을 채워야 하는지도 같이 정해지니까 모으기 전에 이것부터 정합니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">가르칠 것</th>
                <th className="py-2 pr-3">한 줄의 모양</th>
                <th className="py-2">사람 손이 드는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">말투·형식·근거 달기(지시 튜닝)</td>
                <td className="py-2 pr-3">messages: system, user, assistant</td>
                <td className="py-2">assistant 답을 쓰거나 검수</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">도구 호출</td>
                <td className="py-2 pr-3">messages + tools + 호출 JSON</td>
                <td className="py-2">호출 정답 작성</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">분야 글의 문체(계속 사전학습)</td>
                <td className="py-2 pr-3">text 한 칸</td>
                <td className="py-2">정제와 중복 제거</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">선호(두 답 중 나은 것)</td>
                <td className="py-2 pr-3">prompt, chosen, rejected</td>
                <td className="py-2">비교 판정</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">검색 임베딩</td>
                <td className="py-2 pr-3">질문, 정답 조각, 선택으로 오답 조각</td>
                <td className="py-2">질문 작성이나 검수</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">분류기</td>
                <td className="py-2 pr-3">text, label</td>
                <td className="py-2">라벨 붙이기</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 사례는 맨 윗줄, 곧 대화 한 건이 한 줄인 형식을 씁니다. 필드 이름은 Hugging Face TRL 문서의 대화형 형식에서 가져왔고(TRL 1.20.0 문서, 2026-12-25 확인), 아래 줄은 지어낸 도서관 규칙으로 만든 가상 예입니다.
          </p>
        </div>
        <pre className={PRE}>{`{"messages":[
  {"role":"system","content":"주어진 조문만 근거로 답하고, 근거 조문을 [제N조]로 적는다."},
  {"role":"user","content":"조문:\\n[제5조] 대출 기간은 14일이며, 한 번 연장하면 7일이 늘어난다. 연체 도서가 있으면 연장할 수 없다.\\n\\n질문: 연장하면 최대 며칠 빌릴 수 있나요?"},
  {"role":"assistant","content":"14일에 7일을 더해 21일입니다. 다만 연체 도서가 있으면 연장할 수 없습니다. [제5조]"}]}
(실제 파일에서는 이 전체가 한 줄입니다. 읽기 쉽게 줄을 나눴습니다)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            출처나 날짜 같은 관리용 정보는 이 줄에 넣지 않고 id로 짝을 지은 다른 파일에 둡니다. 학습 도구가 모르는 열을 어떻게 다루는지는 도구와 판마다 다를 수 있어서, 학습에 들어가는 파일에는 문서가 정한 열만 남겨 두는 쪽이 안전합니다.
          </p>
          <p className="leading-7">
            이 한 줄이 학습 때 어떤 문자열로 바뀌고 어디에 손실이 걸리는지는 <Link to="/cs/ai/chat-format-and-loss-masking">채팅 형식과 손실 마스킹</Link>에서 다룹니다.
          </p>
        </div>
      </section>

      <section id="funnel" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 12만 건이 2,200건이 되기까지</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            기록 12만 건에서 사람이 합격시킨 자료까지 가는 길을 먼저 그림으로 보고, 거를 때마다 건수가 왜 그만큼 줄어드는지는 그 아래에서 따져 봅니다.
          </p>
        </div>
        <ShortExplainer spec={FINETUNING_FUNNEL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            순서에는 이유가 있습니다. 개인정보가 남은 채널은 중복을 지우기 전에 빼야 그 채널의 문장이 대표로 살아남지 않고, 평가셋은 학습용을 고르기 전에 떼어 놓아야 평가 질문이 학습으로 새어 들어가지 않습니다.
          </p>
          <p className="leading-7">
            해결 표시를 기준으로 삼은 것도 같은 까닭입니다. 기록에 있는 답은 상담사가 쓴 것일 뿐 정답으로 검증된 것이 아니라서, 이용자가 해결됐다고 표시했거나 검수자가 승인한 기록만 정답 후보로 쓰고 나머지는 어떤 질문이 많이 오는지 보는 데만 씁니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="깔때기 손계산 (가정)"
          question="기록 12만 건에서 학습에 쓰는 건수는 몇 건이고, 거를 때마다 몇 퍼센트가 남나?"
          scope="모든 건수는 설명용 가정입니다. 평가셋 200건은 학습 자료가 아니라 따로 두는 몫입니다."
          steps={[
            { label: "해결 표시가 있는 기록", expression: "41,000 ÷ 120,000", result: "34.2%", reason: "표시가 없는 답은 정답이라고 믿을 근거가 없습니다." },
            { label: "개인정보 잔존 채널 제외", expression: "33,000 ÷ 41,000", result: "80.5%", reason: "검수 표본에서 잔존이 많이 나온 채널 하나를 통째로 뺍니다." },
            { label: "근접 중복 제거", expression: "19,000 ÷ 33,000", result: "57.6%", reason: "같은 안내 질문이 반복되어 거의 절반이 겹칩니다." },
            { label: "평가셋을 먼저 뗌", expression: "19,000 − 200", result: "18,800건", reason: "학습용 후보에서 평가용 200건을 뺍니다." },
            { label: "의도 6종으로 층화 추출", expression: "18,800건 중 3,000건", result: "3,000건", reason: "사람이 읽을 수 있는 크기로 줄이되 의도마다 고르게 뽑습니다." },
            { label: "사람 검수 합격", expression: "2,200 ÷ 3,000", result: "73.3%", reason: "답이 틀렸거나 조문 밖 내용이 섞인 건을 뺍니다." },
            { label: "처음 12만 건 대비", expression: "2,200 ÷ 120,000", result: "약 1.8%", reason: "쓸 수 있는 자료의 크기입니다." },
          ]}
          conclusion="12만 건이 아니라 2,200건이 이 학습 자료의 크기입니다. 이 값이 7절의 건수 가늠과 8절의 학습 곡선에서 출발점이 됩니다."
          caveats={["합격률 73.3%는 뽑아서 읽은 3,000건에 대한 값입니다. 뽑지 않은 15,800건은 읽지 않았으니 그 안에 쓸 만한 것이 더 있어도 자료에 넣지 않았습니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 깔때기에서 가장 많이 줄이는 곳은 해결 표시와 중복 제거이고, 둘 다 기록의 성질(검증되지 않은 답, 반복되는 안내 질문)에서 나옵니다. 그래서 내 기록에서는 어느 거름이 가장 크게 줄이는지부터 재 보면 어디에 힘을 쏟을지가 보입니다.
          </p>
        </div>
      </section>
    </>
  );
}
