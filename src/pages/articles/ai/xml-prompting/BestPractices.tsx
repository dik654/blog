import ShortExplainer from "@/components/viz/ShortExplainer";
import { XMLP_CHOICE } from "./viz/XmlSections.shorts";
import { Link } from "react-router-dom";
import BestPracticesViz from "./viz/BestPracticesViz";
import BestPracticesDetailViz from "./viz/BestPracticesDetailViz";

export default function BestPractices() {
  return (
    <section id="best-practices" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        XML을 쓰기 전에 같은 task에서 다른 형식과 견준다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={XMLP_CHOICE} />
      </div>

      <div className="not-prose my-8">
        <BestPracticesViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          형식은 취향이 아니라 입력의 모양과 결과를 받는 쪽에 맞춰 고른다. 여러 source document와 example을 사람이 함께 읽으며 stable ID로 인용해야 한다면 XML-like tag가 경계를 잘 드러낸다.
        </p>
        <p>
          짧은 설명과 목록은 Markdown이나 plain text가 더 읽기 쉽다. program이 typed record를 받아야 한다면 JSON Schema나 provider의 native structured output이 대체로 더 단순하다.
        </p>
        <p>
          XML이 늘 정확하다거나 JSON이 늘 비싸다는 보편적인 순위는 없다.
        </p>
        <p>
          입력 delimiter와 output serialization이 같은 형식일 필요도 없다. 여러 문서는 XML tag로 나눠 model에 넣고 결과는 native JSON structured output으로 받아도 된다.
        </p>
        <p>
          prompt의 request contract는
          <Link to="/cs/ai/prompt-engineering"> prompt engineering 글</Link>에서, demonstration 고르기는
          <Link to="/cs/ai/prompt-few-shot"> few-shot 글</Link>에서 다룬다. 여기서 맡는 것은 그 contract를 XML로 옮기고 안전하게 받아 쓰는 부분이다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>같은 조건의 paired eval로 형식을 고른다</h3>
        <p>
          먼저 실제 production 분포에서 task set을 만든다. 정상 사례와 긴 문서, reserved character, 누락 evidence, injection 문구, malformed output, 경계값을 모두 넣는다.
        </p>
        <p>
          model snapshot과 system instruction, task 내용, decoding parameter, retry budget은 고정하고, delimiter나 output format만 Markdown, XML, JSON, native structured output으로 바꾼다.
        </p>
        <p>
          같은 input끼리 결과를 짝지어 비교해야 형식 말고 다른 차이가 줄어든다.
        </p>
        <p>
          평가는 task accuracy에서 끝나지 않는다. parse success와 schema compliance, domain·evidence violation, injection slice의 policy failure를 함께 적고, input/output token과 p50·p95 latency, retry rate도 같은 실험에서 잰다.
        </p>
        <p>
          XML tag 때문에 늘어나는 token 수는 prompt 구조와 tokenizer마다 다르다. 고정 비율을 가정하지 말고 실제 request에서 잰다.
        </p>
        <p>
          사람이 읽는 작업이라면 reviewer time과 오류를 찾는 데 걸린 시간도 쓸 만한 metric이다.
        </p>
      </div>

      <div className="not-prose my-8">
        <BestPracticesDetailViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>배포 기준과 rollback 조건은 미리 적어 둔다</h3>
        <p>
          새 형식은 “샘플 몇 개가 좋아 보였다”로는 부족하고 acceptance gate를 통과해야 한다. 이를테면 task quality는 기존보다 낮아지지 않아야 하고, parse failure와 semantic violation은 정한 상한 아래여야 한다.
        </p>
        <p>
          P95 latency와 token cost도 운영 예산 안에 들어와야 한다. 기준은 canary traffic에서 다시 확인하고, 어기면 이전 prompt와 parser, model version으로 되돌릴 수 있어야 한다.
        </p>
        <p>
          model이든 provider든 바뀌면 같은 regression suite를 다시 돌린다. 특정 Claude version에 권장된 XML pattern이 다른 model에도 같은 효과를 낸다고 가정할 수는 없다. tokenizer와 chat template, native structured output 기능이 달라지면 비용과 실패 양상도 함께 바뀐다.
        </p>
        <p>
          실패 사례를 prompt 문구로 덮기 전에 framing, parser, schema, domain, policy 가운데 어느 단계의 문제인지 가려야 다음 변경의 범위가 작게 유지된다.
        </p>

        <h3>배포 전에 모두 답할 수 있어야 하는 질문</h3>
        <ul>
          <li>
            Tag 이름이 instruction, untrusted data, example, output requirement의 실제 역할을 설명하며, 같은 역할에 일관되게 쓰였는가?
          </li>
          <li>
            dynamic text와 attribute는 library serializer를 거치고, 반복 record의 ID uniqueness와 citation reference를 validator가 확인하는가?
          </li>
          <li>
            output은 size/frame, hardened parse, allowlist/schema, domain/evidence, policy를 거친 뒤에만 downstream action으로 넘어가는가?
          </li>
          <li>
            DTD·external entity·network access를 끄고 size·depth·expansion·time limit과 parser version을 실제 공격 fixture로 검증했는가?
          </li>
          <li>
            XML과 다른 형식을 같은 task set에서 비교했고, model을 바꿀 때의 canary와 rollback 기준이 남아 있는가?
          </li>
        </ul>
        <p>
          이 질문에 다 답할 수 있다면 XML prompting을 태그 문법이 아니라 하나의 운영 계약으로 이해한 것이다. delimiter 설계에서 안전한 serialization, validator, regression evaluation까지 이어지는 계약이다.
        </p>
        <p>
          생성 단계의 문법 보장을 더 깊게 견주려면
          <Link to="/cs/ai/grammar-constrained-generation">
            {" "}grammar-constrained generation
          </Link>
          으로 이어 읽으면 된다.
        </p>
      </div>
    </section>
  );
}
