import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import PrysmSszLocator, { PrysmSszMapReturn } from "./PrysmSszLocator";
import PrysmSszFlowViz from "./viz/PrysmSszFlowViz";
import OffsetCheckViz from "./viz/OffsetCheckViz";
import MerkleBuildViz from "./viz/MerkleBuildViz";
import FieldProofViz from "./viz/FieldProofViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, IMPLEMENTATION, SCHEMA, SCOPE, QUIZ_HEAD, SOURCE_HEAD } from "./viz/sectionHeads.shorts";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 inline-flex border border-primary/40 px-1.5 py-0.5 font-mono text-[9px] font-black text-primary">{children}</span>
);

const wireParts = [
  ["slot", "8 B", "01 00 00 00 00 00 00 00"],
  ["validators offset", "4 B", "10 00 00 00"],
  ["epoch", "4 B", "03 00 00 00"],
  ["validator 10", "8 B", "0a 00 00 00 00 00 00 00"],
  ["validator 20", "8 B", "14 00 00 00 00 00 00 00"],
] as const;

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">이 글이 답할 질문</p>
          <h2 className="mt-2 break-keep text-3xl font-bold">
            Prysm이 받은 값 하나는 어떻게 전송 바이트와 검증할 수 있는 Root가 될까?
          </h2>
        </div>
        <PrysmSszFlowViz />
        <p className="text-lg leading-8">
          <Label>A</Label>두 계산은 SSZ schema(자료의 서식)에서 함께 출발한다. Serialization(직렬화)은 type이 정해진 값을 표준 바이트 줄(canonical bytes)로 바꾸고, hash-tree-root는 field마다 만든 32-byte 조각(chunk)을 Merkle tree에 놓아 값을 요약한 commitment를 만드는데, 그 tree에서 field가 놓인 자리는 generalized index라는 번호로 가리킨다.
        </p>
        <p>
          바이트, root, proof는 서로 이어져 있어도 같은 결과는 아니다. 전송 바이트(wire bytes) 32개를 그대로 SHA-256에 넣은 값은 container root가 아니고, Merkle proof가 맞는다고 해서 그 root가 canonical chain의 finalized state라는 뜻이 되지도 않는다. 여기서는 <Link to="/cs/blockchain/prysm#overview">Prysm 전체 구조</Link>에 나오는 consensus object 가운데 바이트와 root가 같은 값을 가리키는 부분만 떼어 한 사례로 따라간다.
        </p>
        <ContentBoundary article="prysm-ssz" />
        <PrysmSszLocator />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">끝까지 함께 갈 설명용 DemoRecord</h2>
        <ShortExplainer spec={CASE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3" aria-label="설명용 SSZ container의 field와 값">
          {[
            ["field 0", "slot : uint64", "1"],
            ["field 1", "validators : List[uint64,4]", "[10, 20]"],
            ["field 2", "epoch : uint32", "3"],
          ].map(([index, type, value]) => (
            <div key={index} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{index}</span>
              <strong className="mt-1 block break-keep text-xs">{type}</strong>
              <code className="mt-2 block break-all text-[11px] text-muted-foreground">value = {value}</code>
            </div>
          ))}
        </div>
        <p>
          DemoRecord는 계산을 작게 보려고 만든 설명용 type이지 실제 Ethereum protocol object가 아니다. 그래도 적용하는 규칙은 고정한 SSZ 규격 그대로여서 정수의 little-endian 표기, 가변 field의 offset, list의 최대 길이(limit), 32-byte 묶기(packing), 길이 섞기(mix-in-length), container의 Merkleization을 모두 실제와 같이 계산한다.
        </p>
      </section>

      <section id="schema" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Schema가 정하는 두 자리: 바이트와 Tree</h2>
        <ShortExplainer spec={SCHEMA} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
          <div className="min-w-0 bg-background p-4">
            <span className="text-[10px] font-bold text-muted-foreground">Serialization이 읽는 정보</span>
            <strong className="mt-1 block text-sm">순서 · 고정 폭 · Dynamic 여부</strong>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">slot 8 B 뒤에 validators 내용이 아니라 4-byte offset을 쓰고 epoch 4 B를 이어 붙인다.</p>
          </div>
          <div className="min-w-0 bg-background p-4">
            <span className="text-[10px] font-bold text-muted-foreground">Merkleization이 읽는 정보</span>
            <strong className="mt-1 block text-sm">Type kind · Field 순서 · Limit</strong>
            <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">세 field root를 순서대로 leaf에 놓고 validators의 capacity 4와 실제 길이 2를 모두 반영한다.</p>
          </div>
        </div>
        <p>
          전송되는 내용(payload)에는 <code>List[uint64,4]</code>라는 type 이름이 들어 있지 않다. 그래서 보내는 쪽과 받는 쪽이 같은 fork의 schema를 미리 나눠 가져야만 offset 16 뒤의 16 bytes를 uint64 두 개로 읽을 수 있고, 같은 바이트를 다른 schema로 읽으면 다른 값이 되거나 decode(바이트를 값으로 되돌리기)가 실패한다.
        </p>
      </section>

      <section id="encode-decode" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">고정 부분 16 Bytes 뒤에 List 내용 16 Bytes</h2>
        <OffsetCheckViz />
        <ExplainedFormula
          question="validators는 어디서 시작하고 전체 wire는 몇 바이트일까?"
          idea="고정 부분(fixed part)에는 slot 값, validators의 4-byte offset, epoch 값이 들어가고, 가변 부분(variable part)에는 uint64 두 개가 이어진다."
          formula={String.raw`o_v=8+4+4=16\ \mathrm B,\qquad |wire|=16+2\times8=32\ \mathrm B`}
          annotatedFormula={String.raw`o_v=\underbrace{8}_{slot}+\underbrace{4}_{offset}+\underbrace{4}_{epoch}=16\ \mathrm B,\quad |wire|=\underbrace{16}_{fixed}+\underbrace{2\times8}_{validators}=32\ \mathrm B`}
          operations={[
            { expression: String.raw`8+4+4`, annotation: ["slot uint64는 8 bytes", "가변 field 자리에는 4-byte offset", "epoch uint32는 4 bytes"] },
            { expression: String.raw`2\times8`, annotation: ["validators 실제 원소는 2개", "uint64 한 개는 8 bytes", "variable part는 16 bytes"] },
          ]}
          terms={[
            { symbol: "o_v", name: "validators offset", description: "Container 시작에서 validators 내용의 첫 byte까지의 거리다." },
            { symbol: "wire", name: "Serialized bytes", description: "고정 부분과 가변 부분을 field 순서대로 합친 표준 표현(canonical encoding)이다." },
          ]}
          assumptions={["Field 순서는 slot, validators, epoch다.", "Offset은 uint32 little-endian이고 container 시작을 기준으로 센다.", "List 원소는 uint64 두 개이며 limit 4를 넘지 않는다."]}
          interpretation="Offset 16은 10 00 00 00으로 적힌다. 전체 wire는 32 bytes이고, offset은 list의 길이를 뜻하지 않는다."
        />
        <div className="not-prose grid grid-cols-5 gap-px bg-border p-px" aria-label="DemoRecord의 실제 32-byte wire layout">
          {wireParts.map(([label, width, bytes]) => (
            <div key={label} className="min-w-0 bg-background px-1.5 py-3 sm:px-3">
              <span className="block break-keep text-[8px] font-bold text-muted-foreground sm:text-[10px]">{label} · {width}</span>
              <code className="mt-2 block overflow-hidden text-ellipsis whitespace-nowrap text-[8px] text-primary sm:text-[10px]">{bytes}</code>
            </div>
          ))}
        </div>
        <p>
          Decoder(바이트를 읽는 쪽)는 첫 offset이 고정 부분의 길이 16과 정확히 같고 payload 끝 32를 넘지 않는지부터 본다. 이어서 validators 구간(slice)의 길이 16이 uint64 폭 8의 배수인지, 원소 수 2가 limit 4 이하인지 확인한 뒤에야 메모리를 잡는다. 반대로 offset 12는 고정 부분을 침범하고, offset 40은 payload 범위를 넘고, 길이 10인 구간은 원소 폭에 맞지 않으므로 셋 다 거부해야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("ssz-offset", codeRefs["ssz-offset"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1이 고정한 methodical-ssz의 실제 offset 읽기·쓰기</span>
        </div>
      </section>

      <section id="merkleize" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">List 길이와 field 순서까지 담는 Root</h2>
        <MerkleBuildViz />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4" aria-label="DemoRecord의 Merkle leaf 네 개">
          {[
            ["gindex 4", "slot root", "01…00"],
            ["gindex 5", "validators root", "9647…c266"],
            ["gindex 6", "epoch root", "03…00"],
            ["gindex 7", "zero leaf", "00…00"],
          ].map(([index, name, value]) => (
            <div key={index} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{index}</span>
              <strong className="mt-1 block break-keep text-xs">{name}</strong>
              <code className="mt-2 block break-all text-[10px] text-muted-foreground">{value}</code>
            </div>
          ))}
        </div>
        <ExplainedFormula
          question="Validators list의 root는 세 field container의 최종 root에 어떻게 이어질까?"
          idea="uint64 두 개를 data chunk 하나에 묶고 실제 길이 2를 섞은 뒤, 그렇게 얻은 list root를 slot·epoch root와 함께 폭 4인 container tree에 놓는다."
          formula={String.raw`r_v=H(c_v\|\ell_2),\qquad r=H\!\left(H(r_s\|r_v)\|H(r_e\|z)\right)`}
          annotatedFormula={String.raw`r_v=H(\underbrace{c_v}_{10,20\ packed}\|\underbrace{\ell_2}_{length\ 2}),\quad r=H\!\left(\underbrace{H(r_s\|r_v)}_{fields\ 0,1}\|\underbrace{H(r_e\|z)}_{field\ 2,zero}\right)`}
          operations={[
            { expression: String.raw`H(c_v\|\ell_2)`, annotation: ["10과 20을 little-endian으로 32-byte chunk 하나에 묶음", "길이 2를 32-byte chunk에 기록", "두 chunk를 hash해 list root 9647…c266"] },
            { expression: String.raw`H(H(r_s\|r_v)\|H(r_e\|z))`, annotation: ["Field 3개를 폭 4 tree에 배치", "빈 네 번째 leaf는 zero", "최종 root 9dfd…32cc"] },
          ]}
          terms={[
            { symbol: "c_v", name: "Validators data chunk", description: "uint64 10과 20을 이어 쓰고 남는 자리를 zero로 채운 32 bytes다." },
            { symbol: String.raw`\ell_2`, name: "Length chunk", description: "실제 원소 수 2를 uint64 little-endian으로 적은 32 bytes다." },
            { symbol: "z", name: "Zero leaf", description: "세 field를 폭 4인 완전 이진 트리에 놓을 때 비는 네 번째 leaf다." },
          ]}
          assumptions={["Hash 함수는 SSZ가 정한 SHA-256이다.", "Field root의 왼쪽·오른쪽 순서를 지킨다.", "Validators type의 limit은 4이고 실제 길이는 2다."]}
          interpretation="Wire bytes를 통째로 hash하지 않는다. 먼저 field마다 type에 맞는 root를 만들고, 그 값을 container의 field 순서대로 Merkleize한다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("ssz-list-root", codeRefs["ssz-list-root"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1의 composite 원소 list root와 mix-in-length 구현(예제의 uint64 list는 원소를 chunk에 묶어 넣는다)</span>
        </div>
      </section>

      <section id="multiproof" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Gindex 5와 sibling 두 개로 보이는 validators</h2>
        <FieldProofViz />
        <ExplainedFormula
          question="세 field 가운데 두 번째인 validators의 generalized index와 proof 크기는 얼마일까?"
          idea="Container의 field 셋은 그다음 2의 거듭제곱인 폭 4에 놓이므로, root 번호 1에 폭 4를 곱하고 0부터 센 field 위치 1을 더한다."
          formula={String.raw`g=1\times4+1=5=101_2,\qquad |P|=2\times32=64\ \mathrm B`}
          annotatedFormula={String.raw`g=\underbrace{1}_{root}\times\underbrace{4}_{tree\ width}+\underbrace{1}_{field\ position}=5=101_2,\quad |P|=\underbrace{2}_{depth}\times\underbrace{32}_{sibling\ hash}=64\ \mathrm B`}
          operations={[
            { expression: String.raw`1\times4+1`, annotation: ["Container field 수 3을 폭 4로 올림", "validators는 0-based field position 1", "gindex 5"] },
            { expression: String.raw`101_2`, annotation: ["선두 1을 제외한 path 01", "Root에서 left 다음 right", "validators leaf에 도착"] },
            { expression: String.raw`2\times32`, annotation: ["Sibling slot root 32 bytes", "Sibling right subtree root 32 bytes", "합계 64 bytes"] },
          ]}
          terms={[
            { symbol: "g", name: "Generalized index", description: "Root에서 그 칸까지의 길을 2진수 자릿수에 담은 양의 정수다." },
            { symbol: "P", name: "Single proof", description: "증명할 칸의 root에서 신뢰하는 root까지 다시 계산할 때 필요한 sibling(옆 칸) hash 목록이다." },
          ]}
          assumptions={["Verifier(확인하는 쪽)는 DemoRecord schema와 신뢰할 root를 이미 알고 있다.", "증명 대상은 validators field의 root 전체다.", "Proof 크기 계산에는 대상 값과 metadata overhead를 넣지 않는다."]}
          interpretation="Verifier는 validators root와 slot root로 왼쪽 subtree를 만든 다음, 오른쪽 subtree root를 붙여 9dfd…32cc가 나오는지 확인한다."
        />
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton onClick={() => sidebar.open("ssz-gindex", codeRefs["ssz-gindex"])} />
          <span className="text-xs text-muted-foreground">Prysm v7.3.1 SSZ query에서 field path를 gindex로 바꾸는 실제 계산</span>
        </div>
        <p>
          여러 field를 한꺼번에 증명할 때는 field별 proof(single proof)를 그대로 이어 붙이지 않는다. 증명할 칸들에서 root로 올라가는 길을 합치고, 다른 대상 칸으로부터 계산해 낼 수 있는 sibling은 뺀다. 다만 proof를 읽는 쪽(parser)은 같은 대상이 두 번 들어온 경우, 조상 칸과 자손 칸이 함께 대상이 되어 겹치는 경우, 필요한 helper(계산에 쓸 hash)가 빠졌거나 남는 node가 있는 경우를 거부해야 한다.
        </p>
      </section>

      <section id="implementation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">규격, 코드 생성기, Prysm 실행 코드</h2>
        <ShortExplainer spec={IMPLEMENTATION} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["Protocol", "consensus-specs v1.6.1", "Type·encoding·Merkleization 규칙의 기준 문서"],
            ["Generated methods", "methodical-ssz 932cc738", "Marshal·Unmarshal·HashTreeRoot 생성"],
            ["Prysm runtime", "Prysm v7.3.1", "List root·SSZ query·proof 계산과 protocol에서의 사용"],
          ].map(([layer, version, role]) => (
            <div key={layer} className="min-w-0 bg-background p-4">
              <span className="text-[10px] font-bold text-muted-foreground">{layer}</span>
              <strong className="mt-1 block break-keep text-xs">{version}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{role}</p>
            </div>
          ))}
        </div>
        <p>
          Prysm v7.3.1의 <code>go.mod</code>는 methodical-ssz commit <code>932cc738</code>을 고정해 둔다. 그러니 예전에 쓰던 <code>fastssz</code>나 Prysm 내부의 보조 함수만 보고 지금 생성되는 method의 offset·decode 동작을 단정해서는 안 되고, 규격과 생성기 dependency, Prysm 실행 코드의 판을 release 기록 하나에 함께 적어 두어야 한다.
        </p>
      </section>

      <section id="failure-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">SSZ를 통과한 뒤에도 남는 Consensus 검증</h2>
        <ShortExplainer spec={SCOPE} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["Decode", "Bytes → typed value", "Schema·offset·limit"],
            ["Root", "Value → commitment", "Type·field order·length"],
            ["Proof", "Field ∈ supplied root", "gindex·sibling·trusted root"],
            ["Consensus", "Root가 chain에서 유효", "Signature·transition·fork choice"],
          ].map(([step, meaning, guard]) => (
            <div key={step} className="min-w-0 bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">{step}</span>
              <strong className="mt-1 block break-keep text-xs">{meaning}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{guard}</p>
            </div>
          ))}
        </div>
        <p>
          형식이 틀린 offset이나 limit 초과는 SSZ decode 단계에서 걸러진다. 제대로 decode된 object라도 signature가 틀리거나 state transition의 전제 조건을 어기는 문제는 그다음 계층에서 판정한다. 공격자가 준 임의 root에 대한 proof가 수학적으로 맞더라도 그 root를 믿을 consensus 근거가 없으면 chain의 사실로 받아들일 수 없다.
        </p>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인한 규격과 release의 범위</h2>
        <ShortExplainer spec={SOURCE_HEAD} />
        <CitationBlock citeKey={1} source="Ethereum consensus-specs v1.6.1 @ 5fa6edcc" href="https://github.com/ethereum/consensus-specs/blob/5fa6edcca8ab4cf548653e6680b17b9d3e04d225/ssz/simple-serialize.md">
          <p><Label>O</Label>SSZ type, serialization, Merkleization, mix-in-length와 generalized index 규칙을 확인했다.</p>
          <p><strong>범위:</strong> Stable specification에 있는 표현·commitment 규칙이다. Prysm 내부 cache나 처리량은 정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={2} source="Ethereum SSZ Merkle proof formats v1.6.1 @ 5fa6edcc" href="https://github.com/ethereum/consensus-specs/blob/5fa6edcca8ab4cf548653e6680b17b9d3e04d225/ssz/merkle-proofs.md">
          <p><Label>O</Label>Generalized index, helper index와 single·multiproof 형식을 확인했다.</p>
          <p><strong>범위:</strong> 주어진 root에 포함됨을 증명하는 형식이며, 그 root가 chain에서 믿을 만한 값인지는 정하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={3} type="code" source="OffchainLabs Prysm v7.3.1 @ 96d418cd" href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db">
          <p><Label>O</Label><code>encoding/ssz</code>의 list root, generalized-index query와 proof 구현, 그리고 <code>go.mod</code>의 methodical-ssz dependency를 확인했다.</p>
          <p><strong>범위:</strong> 이 release의 source와 dependency에 한한다. 다른 release의 package 구조로 넓혀 말하지 않는다.</p>
        </CitationBlock>
        <CitationBlock citeKey={4} type="code" source="methodical-ssz @ 932cc738" href="https://github.com/OffchainLabs/methodical-ssz/tree/932cc7380128">
          <p><Label>O</Label>생성된 marshal·unmarshal method가 쓰는 uint32 little-endian offset과 길이 제한이 있는 collection template을 확인했다.</p>
          <p><strong>범위:</strong> Prysm v7.3.1이 고정한 generator snapshot이다. 대상 환경의 allocation이나 bytes/s는 측정하지 않았다.</p>
        </CitationBlock>
        <p><Label>M</Label>DemoRecord의 32-byte wire와 SHA-256 root <code>9dfd6779b1e33a1a16a8cc4ed8094d0ef5529b63c45bffc39afe8d79410832cc</code>는 따로 계산한 값이다. Prysm production object의 처리량·메모리·지연은 측정하지 않았다.</p>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">확인 질문</h2>
        <ShortExplainer spec={QUIZ_HEAD} />
        <ol className="space-y-3 pl-5 text-sm leading-6">
          <li>Offset 16이 list 길이 16이라는 뜻이 아닌 까닭은 무엇일까? <strong>(답: offset은 container 시작에서 가변 내용이 시작되는 위치이고, 길이는 다음 offset이나 payload 끝과 원소 폭으로 계산하기 때문이다.)</strong></li>
          <li>Validators [10,20]이 data chunk 하나에 들어가는데도 길이 chunk가 왜 필요할까? <strong>(답: List는 capacity 4와 실제 길이 2가 따로여서, zero로 채운 data가 같아도 실제 길이가 다르면 구분해야 하기 때문이다.)</strong></li>
          <li>Field가 3개인 container에서 validators의 gindex는 왜 5일까? <strong>(답: field tree의 폭을 4로 올리고, root 1×4에 0부터 센 field 위치 1을 더하기 때문이다.)</strong></li>
          <li>Proof가 root와 맞아도 canonical chain의 field라고 단정할 수 없는 까닭은 무엇일까? <strong>(답: proof는 주어진 root 안에 들어 있다는 것만 증명하고, 그 root의 signature·transition·fork-choice·finality는 별도의 consensus 근거가 정하기 때문이다.)</strong></li>
        </ol>
      </section>

      <PrysmSszMapReturn />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ prysm: prysmTree }}
        projectMetas={{
          prysm: { id: "prysm", label: "Prysm v7.3.1 · Go", badgeClass: "bg-violet-500/10 border-violet-500 text-violet-700" },
        }}
      />
    </article>
  );
}
