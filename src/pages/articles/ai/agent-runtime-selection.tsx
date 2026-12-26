import ShortExplainer from "@/components/viz/ShortExplainer";
import Comparison from "./agent-frameworks/Comparison";
import { RT_OVERVIEW } from "./agent-runtime-selection/viz/section-flows.shorts";
import {
  AgentRuntimeSelectionLocator,
  AgentRuntimeSelectionReturn,
} from "./shared/AgentRuntimePathLocator";

export default function AgentRuntimeSelectionArticle() {
  return (
    <article className="space-y-12">
      <AgentRuntimeSelectionLocator />
      <section id="overview" className="mb-16 scroll-mt-20">
        <h2 className="mb-6 text-2xl font-black leading-tight sm:text-3xl">무엇을 기준으로 Runtime을 고를까</h2>
        <div className="not-prose my-8">
          <ShortExplainer spec={RT_OVERVIEW} />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <strong>[A]</strong> Framework 비교표는 흔히 tool 수, memory, multi-agent 지원 여부에 check mark를 붙인다. 하지만 기능 이름이 같아도 보장하는 범위는 다르고 version에 따라 빠르게 바뀐다.
        </p>
        </div>
      </section>
      <Comparison />
      <AgentRuntimeSelectionReturn />
    </article>
  );
}
