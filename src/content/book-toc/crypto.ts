import type { CategoryBook } from "./types";

export const CRYPTO_BOOK: CategoryBook = {
  category: "crypto",
  chapterNumbering: "book",
  title: "서비스와 문서에서 만나는 암호학",
  description: "계약서에 서명했을 때 생기는 기록부터 읽는다. 설명서에서 낯선 기호가 나오면 표와 그림에서 뜻을 찾고, 계산을 맡긴 뒤에는 실행한 프로그램과 받은 결과를 확인한다.",
  goals: [
    { goal: "서류를 주고받을 때 쓰는 키와 표준을 알고 싶다", volume: "services" },
    { goal: "수학 기호와 자료형을 구분하고 싶다", volume: "notation" },
    { goal: "프로그램 이름과 실행 결과를 함께 읽고 싶다", volume: "products" },
  ],
  volumes: [
    {
      id: "services",
      title: "서비스에서 만나는 키와 문서",
      question: "요청을 보낸 사람과 받은 사람은 무엇을 확인할까?",
      howToRead: [
        "계약서 한 건을 보내고 받은 사무실을 떠올려 보자. 두 사람이 가진 자료와 서비스 자체에 남은 기록을 따로 적는다.",
        "새 표준의 이름을 마주치면 어느 제품의 어느 설정에 그 이름이 나오는지 찾는다.",
      ],
      guides: [{ kind: "article", route: "crypto/pqc-migration-timelines-and-inventory", label: "서비스에서 쓰는 키와 인증서를 어디부터 조사할까?" }],
      parts: [
        {
          id: "key-use",
          title: "키와 기록의 용도",
          summary: "서명할 사람과 문서를 받을 사람, 자료를 나누어 관리할 팀을 확인한다.",
          chapters: [
            {
              id: "key-roles",
              title: "보낸 사람과 받는 사람",
              summary: "계약서에 서명하는 일과 수신자에게 문서를 보내는 일을 구분한다.",
              opening: "big-picture",
              source: { kind: "list", main: ["crypto-primitives", "diffie-hellman", "elgamal"] },
            },
            {
              id: "record-id",
              title: "식별값과 문서 관리",
              summary: "요청마다 새로 정하는 값과 같은 파일에 다시 붙는 값을 구분한다.",
              source: { kind: "list", main: ["csprng", "hash-theory", "poseidon-hash"] },
            },
            {
              id: "team-data",
              title: "여러 팀이 맡은 자료",
              summary: "자료의 소유자와 계산 결과를 받는 사람이 다른 사례를 살핀다.",
              source: { kind: "list", main: ["mpc", "shamir-secret-sharing", "paillier-cryptosystem"] },
            },
          ],
        },
        {
          id: "adoption",
          title: "표준과 서비스 설정",
          summary: "표준 문서에 나온 이름을 서비스 설정과 인증서 목록에서 찾는다.",
          chapters: [
            {
              id: "standards",
              title: "표준 문서와 자산 목록",
              summary: "문서가 다루는 시기와 제품을 확인하고 자산 목록에서 담당 팀을 찾는다.",
              source: { kind: "list", main: ["quantum-computing-and-cryptographic-risk", "pqc-standards-map-and-families", "pqc-migration-timelines-and-inventory"] },
            },
            {
              id: "interfaces",
              title: "키와 서명에 관한 문서",
              summary: "사용 설명서에서 키에 관한 부분과 서명에 관한 부분을 나눈다.",
              source: { kind: "list", main: ["ml-kem-and-noisy-equations", "post-quantum-signatures", "pq-certificates-and-signature-size"] },
            },
            {
              id: "links",
              title: "통신 기록의 종류",
              summary: "연결 기록과 장비 명세를 구분해 읽는다.",
              source: { kind: "list", main: ["hybrid-key-exchange-tls-ssh", "quantum-key-distribution", "qkd-distance-nodes-and-device-attacks"] },
            },
          ],
        },
      ],
    },
    {
      id: "notation",
      title: "수와 식을 읽는 데 필요한 용어",
      question: "문서에서 읽은 기호는 어느 대상을 가리킬까?",
      howToRead: [
        "같은 숫자가 문서마다 다르게 쓰일 수 있다. 이 책에서는 표기 옆에 붙은 단위와 자료형부터 읽는다.",
        "도표에서 점이 뜻하는 것과 식에서 문자가 맡은 역할을 구별하면서 필요한 용어를 찾는다.",
      ],
      guides: [{ kind: "article", route: "crypto/lagrange", label: "표에 주어진 세 점으로 식을 어떻게 찾을까?" }],
      parts: [
        {
          id: "values",
          title: "수의 표현",
          summary: "문서에서 값 하나에 붙는 범위와 단위, 자료형을 구분한다.",
          chapters: [
            {
              id: "range",
              title: "값의 범위와 표기",
              summary: "숫자 옆의 기호와 프로그램에서 그 값을 담는 자료형을 살핀다.",
              opening: "big-picture",
              source: { kind: "list", main: ["finite-field-theory", "crt", "field-arithmetic"] },
            },
            {
              id: "elements",
              title: "한 값의 구성",
              summary: "기호 하나가 가리키는 값과 그 값을 적는 데 필요한 칸을 구분한다.",
              source: { kind: "list", main: ["extension-field-theory", "extension-fields", "binary-field-proving"] },
            },
            {
              id: "sizes",
              title: "곱셈을 다루는 글",
              summary: "같은 연산 기호가 쓰인 자료에서 어떤 항목을 비교하는지 알아본다.",
              source: { kind: "list", main: ["karatsuba", "sparse-multiplication", "frobenius-optimization"] },
            },
          ],
        },
        {
          id: "symbols",
          title: "그림과 식의 기호",
          summary: "표와 그래프, 프로그램 설명에 쓰인 기호의 뜻을 찾는다.",
          chapters: [
            {
              id: "tables",
              title: "다항식과 표",
              summary: "같은 자료를 식으로 표현한 쪽과 표로 정리한 쪽을 구별한다.",
              source: { kind: "list", main: ["lagrange", "fft", "reed-solomon"] },
            },
            {
              id: "objects",
              title: "기호와 그림의 대상",
              summary: "글에 나온 기호의 이름을 도표에서 찾고 용어가 쓰인 문맥을 확인한다.",
              source: { kind: "list", main: ["elliptic-curves", "pairing", "discrete-log"] },
            },
            {
              id: "statements",
              title: "주장과 확인 자료",
              summary: "질문에 담긴 주장과 그 답을 확인하기 위한 기록을 나눠 읽는다.",
              source: { kind: "list", main: ["zk-theory", "polycommit", "fri"] },
            },
          ],
        },
      ],
    },
    {
      id: "products",
      title: "증명 프로그램과 실행 기록",
      question: "계산 결과를 보낸 쪽과 받은 쪽의 기록은 어떻게 다를까?",
      howToRead: [
        "작업 요청서에 적힌 계산과 완료 보고서에 적힌 결과를 나란히 놓는다.",
        "프로그램 이름을 찾았다면 어느 쪽에서 실행했는지, 실행 기록에는 무엇이 남았는지도 확인한다.",
      ],
      guides: [{ kind: "article", route: "crypto/prover-memory-and-verifier-cost", label: "계산하는 쪽과 결과를 확인하는 쪽은 각각 무엇을 기록할까?" }],
      parts: [
        {
          id: "proof-software",
          title: "증명 시스템의 구성",
          summary: "프로그램이 확인할 조건을 어디에 기록하고 어느 도구로 읽는지 찾는다.",
          chapters: [
            {
              id: "conditions",
              title: "조건과 결과",
              summary: "요청한 계산과 결과에 붙은 확인 자료를 구분한다.",
              opening: "big-picture",
              source: { kind: "list", main: ["snark-overview", "constraint-systems", "groth16"] },
            },
            {
              id: "systems",
              title: "설계와 구현 이름",
              summary: "설계 문서에 적힌 이름과 프로그램 목록에 나온 이름을 연결한다.",
              source: { kind: "list", main: ["plonk", "hyperplonk", "halo2"] },
            },
            {
              id: "components",
              title: "소프트웨어 구성",
              summary: "설명서와 라이브러리 목록에서 같은 작업이 어떻게 나뉘는지 읽는다.",
              source: { kind: "list", main: ["stark-theory", "libiop", "plonky3"] },
            },
          ],
        },
        {
          id: "runs",
          title: "응용과 실행 환경",
          summary: "한 번의 실행에서 남긴 보고서와 여러 실행을 비교한 표를 읽는다.",
          chapters: [
            {
              id: "reports",
              title: "결과를 읽는 사례",
              summary: "한 값의 범위와 연속된 작업의 기록, 조회 결과를 나눠 살핀다.",
              source: { kind: "list", main: ["bulletproofs", "nova", "proofofsql"] },
            },
            {
              id: "workload",
              title: "작업 요청과 자원 기록",
              summary: "개발자가 맡긴 작업과 실행 중 기록한 자원 사용량을 대조한다.",
              source: { kind: "list", main: ["circom", "scroll-zkevm", "prover-memory-and-verifier-cost"] },
            },
            {
              id: "environments",
              title: "가상 머신에서 실행한 프로그램",
              summary: "세 실행 환경의 문서에서 입력과 출력 기록의 이름을 확인한다.",
              source: { kind: "list", main: ["sp1", "risc0", "jolt"] },
            },
          ],
        },
      ],
    },
  ],
};
