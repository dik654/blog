# 경력 사례와 연결하는 AI·인프라 학습 경로

검토일: 2026-12-01. 이 문서는 이번 보강의 범위와 근거를 다음 작업자에게 넘긴다. 공개 글 전체의 재검토 기록은 아니다. 개인 경력·보관된 실측값은 별도의 비공개 지원 자료에 유지한다.

## 읽는 순서와 글의 역할

현장 문제를 먼저 정하고, 평가할 결과를 고른 다음, 점수와 검색·학습의 원리를 이해한다. 이후 요청 하나의 지연과 서버 자원으로 범위를 넓힌다. 각 주제의 기존 정본을 유지하며 다음 일곱 글을 보강했다.

| 순서 | 글 | 이번에 보강한 질문 |
| --- | --- | --- |
| 1 | `ai/multi-agent-implementation#film-inspection` | 작업자 판단을 어떤 입력·기준·이력과 함께 수집하는가? |
| 2 | `ai/laya-system1-decision-model#candidate-probability` | 선택지 점수와 생성 토큰 top-k는 어떻게 다른가? 후보를 버리고 다시 정규화하면 무엇이 달라지는가? |
| 3 | `ai/embedding-model-fine-tuning#negative-mining` | 비슷한 정답을 오답으로 학습하지 않으려면 어떻게 검토하는가? |
| 4 | `ai/knowledge-graph-construction#rdf-ontology` | 관계의 의미를 추론하는 일과 필수 입력을 검사하는 일은 어떻게 다른가? |
| 5 | `ai/embedding-serving-contract#qdrant-search-quality` | ANN 손실·관련도·HTTP 지연을 어떻게 나누어 평가하고, 인코더와 색인을 어떻게 함께 되돌리는가? |
| 6 | `ai/inference-runtime-anatomy` | 디스크 읽기와 GPU 상주량, 텐서 할당과 allocator 예약은 왜 다른가? |
| 7 | `gpu/hw-power-cooling#power-limit-experiment` | 전력 제한을 낮춘 결과를 처리량·지연·에너지로 어떻게 해석하는가? |

평가의 분모는 기존 `ai/imbalanced-classification-evaluation`, 검색 파이프라인은 `ai/retrieval-ranking-funnel`, 시설과 인수 검증은 `gpu/datacenter-site-readiness`·`gpu/ai-infrastructure-commissioning-acceptance`로 연결한다. 별도 입문 글에 같은 정의를 복제하지 않는다.

## 근거와 수정 판단

- **편광필름**: [Nitto Denko 특허](https://patents.google.com/patent/WO2021206073A1/en)의 PVA 공정은 현장 질문을 만드는 근거다. 고객사의 실제 공정·작업 이력으로 전용하지 않는다. 작업자 선택에는 이물·흠집·결함 아님·판단 보류를 두고 원본, 좌표, 로트, 촬영 조건, 기준 판본, 최초 판단과 재검토를 보존하는 설계 예를 썼다.
- **선택지 점수**: [Transformers 생성 설정](https://huggingface.co/docs/transformers/main_classes/text_generation)의 토큰 top-k와 선택지 점수화를 구분했다. 0.6·0.3·0.1에서 마지막 후보를 제외해 다시 정규화한 0.667·0.333은 새 증거가 아니다. [확률 보정 연구](https://proceedings.mlr.press/v70/guo17a.html)를 따라 보정과 생성 다양성 설정을 구별한다.
- **결정 모델의 재순위 활용**: [System One models Are Not Better Rerankers](https://arxiv.org/abs/2610.32318), [SOARS](https://arxiv.org/abs/2611.32917), [Decision Models as Rerankers](https://arxiv.org/abs/2611.35121)는 학습과 평가 조건을 함께 읽는다. 서로 다른 과제의 결과를 하나의 우열로 합치지 않는다.
- **어려운 오답과 평가 분리**: [Sentence Transformers](https://www.sbert.net/docs/package_reference/util/hard_negatives.html)의 relative margin 예를 사용했다. 정답 0.80과 여유 5%에서 경계는 0.76이다. 후보 0.79는 제외하고 0.74는 남기는 규칙이며 실제 정답 여부는 원문으로 확인한다. [교차검증 문서](https://scikit-learn.org/stable/modules/cross_validation.html)에 맞춰 문서 계열·개정판·시간을 고려한다. 데이터 증가와 optimizer 갱신 횟수가 같이 늘면 데이터만의 효과로 해석하지 않는다.
- **Qdrant 검색과 배포**: [ANN recall 평가](https://qdrant.tech/documentation/tutorials-search-engineering/ann-recall/)와 [Query API](https://qdrant.tech/documentation/search/search/)를 따라 같은 벡터·필터·거리·반환 개수로 비교한다. 작은 collection의 exact scan과 indexed-only 누락을 설명한다. [별칭의 원자적 변경](https://qdrant.tech/documentation/manage-data/collections/#collection-aliases)은 인코더 배포까지 묶어 주지 않는다. [모델 이전 문서](https://qdrant.tech/documentation/tutorials-operations/embedding-model-migration/)를 근거로 인코더와 collection 세대를 함께 선택하고 복구하도록 설명했다.
- **요청 지연**: [k6의 열린 부하와 닫힌 부하](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/)를 구분한다. 목표·실제 시작·완료율과 [dropped iterations](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/)를 함께 기록한다. 단계별 p95는 서로 다른 요청에서 나올 수 있어 더해서 전체 p95로 쓰지 않는다.
- **그래프 검증**: [OWL domain/range](https://www.w3.org/TR/owl2-primer/#Domain_and_Range_Restrictions)는 타입 추론의 의미다. 필수 관계 누락은 [SHACL minCount](https://www.w3.org/TR/shacl/#MinCountConstraintComponent) 같은 입력 검증으로 다룬다. RDF 1.2는 [2026-11-16 Candidate Recommendation Draft](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261116/) 상태로 표기했다.
- **적재와 메모리**: [PyTorch 메모리 관리](https://docs.pytorch.org/docs/stable/notes/cuda.html#memory-management), [torch.load의 mmap](https://docs.pytorch.org/docs/stable/generated/torch.load.html), [vLLM sharded state](https://docs.vllm.ai/en/latest/examples/features/sharded_state/)를 대조했다. 파일 확장자나 TP 크기만으로 rank의 읽기 양을 확정하지 않는다. [vLLM 메모리 설정](https://docs.vllm.ai/en/stable/configuration/optimization/#gpu-memory-utilization)도 고정 예산 예시와 최신 확장 동작을 구분한다.
- **전력 제한**: [NVIDIA SMI](https://docs.nvidia.com/deploy/nvidia-smi/index.html)에 맞춰 요청 한도·적용 한도·기본 및 허용 범위를 확인한다. 같은 구간의 서버 평균 입력 전력과 정상 완료율로 계산한 가정 예는 500W ÷ (10건/초) = 50J/건, 400W ÷ (9건/초) ≈ 44.4J/건이다. GPU 보드 전력과 서버 입력을 섞지 않고 응답 지연 조건도 확인한다.

## 검수 기록

- 7개 글의 변경 범위에 대해 본문·공식 출처·가정 수치와 기존 개념 소유자를 대조했다.
- 복습: 새 앵커 9개를 기존 개념과 문제의 정답 체크리스트에 연결했다. 글마다 기초 6개·심화 4개를 유지했고 반복되는 문제를 구체적인 사례 문제로 교체했다.
- 데스크톱 1440px·모바일 390px 검사: 최종 배포 파일로 7개 경로 모두 통과. 화면 넘침·콘솔 오류 없음. 기동 도식은 모바일에서 세로로 배치하고 GPU 구간의 수치 범례를 막대 밖에 뒀다.
- 한국어: 새 세 구성요소의 독자용 문단은 오류·경고 0. 긴 URL·코드·기존 인용은 본문 어투 검사와 분리해 읽었다. 새로 길어진 문단을 의미 단위로 나눠 전역 prose 재검토 항목도 0이다.
- 최종 build·정적 검사 결과는 `docs/rewrite-status.md`의 같은 날짜 항목을 따른다. 공개 배포 이력은 이 변경 커밋의 GitHub Actions가 소유한다.
