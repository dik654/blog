import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import TimeoutRetryViz from "./viz/TimeoutRetryViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VC_SIGN } from "./viz/sectionHeads.shorts";

const BACKENDS = [
  {
    title: "Local keystore",
    action: "풀어 둔(복호화한) secret key를 process memory의 cache에서 찾아 RA에 직접 서명한다.",
    boundary: "Wallet file·password·memory·host 접근 권한",
  },
  {
    title: "Derived wallet",
    action: "Mnemonic(복구 문구)과 derivation path(파생 경로)로 만든 key 묶음을 같은 Sign interface로 쓴다.",
    boundary: "Seed custody·derivation path·backup 복구",
  },
  {
    title: "Web3Signer",
    action: "Prysm의 요청을 구조를 갖춘 JSON으로 바꿔 remote signer에 보내고 signature를 받는다.",
    boundary: "Signer policy·인증·network·timeout·공용 history",
  },
] as const;

export default function KeyManagement({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="key-management" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        Keymanager의 몫은 받은 signing root에 서명하는 데까지
      </h2>
      <ShortExplainer spec={VC_SIGN} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          V37의 attestation data가 정해지면 Prysm은 target epoch의 attester
          domain(서명의 용도를 구분하는 값)을 얻고, data와 domain을 hash해 RA를
          만든다.
        </p>
        <p>
          Sign request에는 V37의 public key, RA, domain, 원래 attestation
          data, slot 100이 함께 담기는데, remote signer가 object type을 가려내고
          자체 정책을 적용할 때도 이 문맥이 필요하기 때문이다.
        </p>
        <p>
          다만{" "}
          <strong>
            공통 keymanager interface가 보장하는 것은 public key 조회와 Sign
            호출까지다.
          </strong>{" "}
          Local 구현의 <code>Sign</code>은 public key가 cache에 있는지 확인한 뒤{" "}
          <code>req.SigningRoot</code>에 곧바로 서명한다. 그것만으로는 duty가
          맞는지, RA가 double vote(같은 target에 두 번 다르게 투표)인지 다시 따지지
          않으며, 그 책임은 호출한 쪽과 slashing protection 경로에 남는다.
        </p>
      </div>

      <div className="not-prose my-6 grid min-w-0 gap-4 md:grid-cols-3">
        {BACKENDS.map((backend, index) => (
          <article key={backend.title} className="min-w-0 border border-border p-4">
            <p className="font-mono text-[10px] font-bold text-primary">
              0{index + 1}
            </p>
            <h3 className="mt-2 text-sm font-bold">{backend.title}</h3>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {backend.action}
            </p>
            <p className="mt-3 border-t border-border pt-3 text-xs leading-5">
              <strong>지켜야 할 경계</strong> · {backend.boundary}
            </p>
          </article>
        ))}
      </div>

      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() =>
            onCodeRef("keymanager-contract", codeRefs["keymanager-contract"])
          }
        />
        <CodeViewButton
          onClick={() => onCodeRef("local-sign", codeRefs["local-sign"])}
        />
        <CodeViewButton
          onClick={() => onCodeRef("remote-sign", codeRefs["remote-sign"])}
        />
        <span className="self-center text-xs text-muted-foreground">
          공통 interface와 local·remote 서명 구현 원문
        </span>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Remote signer를 쓸 때 얻는 것과 새로 생기는 것</h3>
        <p>
          Secret key를 validator host 바깥에 두므로 host가 침해되는 문제와 key를
          보관하는 문제를 떼어 놓을 수 있다. Prysm의 Web3Signer adapter는
          SignRequest를 object type에 맞는 JSON으로 바꾸고 genesis validators root를
          담아 remote endpoint에 보내며, remote signer는 이 구조를 보고 block과
          attestation을 구별할 수 있다.
        </p>
        <p>
          하지만 adapter가 호출됐다는 사실만으로 remote signer의 slashing
          protection이 켜져 있다고 말할 수는 없다. 인증 실패, 드물게 아주 길어지는
          network 지연(tail latency), 응답을 잃은 뒤 실제로 서명됐는지 알 수 없는
          timeout도 새로 생긴다.
        </p>
        <p>
          여러 Prysm client가 같은 key를 함께 쓴다면 signer
          쪽의 공용 history나 확실한 single-writer fencing(한 곳만 서명하도록
          나머지를 막는 장치)이 필요하다.
        </p>

        <h3>Timeout 뒤에 root를 바꿔 다시 보내면 왜 위험할까?</h3>
      </div>

      <TimeoutRetryViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          RA 요청의 응답만 잃었더라도 remote signer에는 σA가 남아 있을 수 있다.
          이때 같은 duty를 두고 다른 head로 만든 RB를 보내면 signature가 두 개
          생길 수 있다.
        </p>
        <p>
          다시 보내도 안전한 경우는 stable request digest(요청을
          식별하는 고정 요약값)로 같은 root의 기존 결과를 조회하거나, signer가 같은
          root의 재요청을 idempotent하게(몇 번 받아도 결과가 같게) 처리할 때뿐이다.
          “응답을 못 받았다”는 “서명하지 않았다”는 증거가 아니다.
        </p>
        <aside className="not-prose mt-5 border-l-2 border-amber-500/60 bg-amber-500/5 p-4 text-sm leading-6">
          <strong>여기까지 정해진 것:</strong> V37·slot 100·attester domain·RA에
          묶인 σA가 생겼다. 이 signature가 local history와 충돌하지 않는지, network로
          제출됐는지는 아직 정해지지 않았다.
        </aside>
      </div>
    </section>
  );
}
