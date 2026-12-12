# CI/CD 파이프라인을 실제로 운영하면서 생기는 일: 빌드·테스트·아티팩트·공급망 (리서치 노트)

작성일: 2026-12-11
용도: DevOps 운영 블로그 글의 리서치 원자료. 도구 사용법이 아니라 운영하면서 겪는 일과 판단 근거를 모았다.

## 읽는 법

- 항목마다 **현장에서는 → 왜 → 숫자/근거 → 출처** 순서로 적었다.
- 출처 표시
  - 표시 없음: 원문을 직접 열어 읽고 확인한 내용
  - **[검색 요약]**: 원문 본문은 열지 못했고 검색 결과 요약으로만 본 내용. 글에 옮기기 전에 원문을 다시 확인해야 한다.
  - **[경험담]**: Hacker News 같은 커뮤니티 댓글. 한 사람의 경험이고 통계가 아니다.
- 용어 풀이
  - **CI(지속적 통합)**: 커밋할 때마다 자동으로 빌드하고 테스트하는 것.
  - **CD(지속적 배포/전달)**: 통과한 결과물을 자동으로 배포 환경까지 보내는 것.
  - **러너(runner)**: CI 작업(job)을 실제로 실행하는 기계. 호스티드 러너는 CI 업체가 빌려주는 기계, 셀프호스티드 러너는 직접 운영하는 기계.
  - **아티팩트(artifact)**: 빌드 결과물. 컨테이너 이미지, jar, 앱 번들 등.
  - **공급망(supply chain)**: 내 코드가 빌드·배포되기까지 거치는 남의 코드·도구·서비스 전부. 의존 패키지, CI 액션, 베이스 이미지, 레지스트리가 다 들어간다.

---

## 1. 러너 운영

### 1-1. 호스티드 러너는 "매번 새 기계"다. 이게 장점이자 비용이다

- **현장에서는**: GitHub Actions 호스티드 러너에서는 작업마다 새 VM이 뜬다고 보고 파이프라인을 짠다. 그래서 캐시를 따로 복원하는 단계가 꼭 들어간다.
- **왜**: 깨끗한 기계에서 시작하니 이전 작업이 남긴 찌꺼기 때문에 결과가 달라질 일이 없다. 대신 로컬 캐시(Docker 레이어, 패키지 캐시)도 매번 사라진다. 그러면 "빠른 빌드"는 외부 캐시를 얼마나 잘 설계했느냐에 달린다(2장 참고).
- **숫자/근거**
  - 표준 Linux x64 러너: 공개 저장소 4 CPU / 16GB RAM / SSD 14GB, 비공개 저장소 2 CPU / 8GB RAM / SSD 14GB. 같은 러너도 **비공개 저장소에서는 절반 사양**이다.
  - 1 CPU짜리 `ubuntu-slim`은 전용 VM이 아니라 공유 VM 위의 새 컨테이너에서 돈다. 격리 수준이 다르다.
- **출처**: GitHub Docs, GitHub-hosted runners reference

### 1-2. 디스크 14GB는 생각보다 빨리 찬다

- **현장에서는**: Docker 이미지를 여러 개 빌드하거나 Android·ML 빌드를 하면 `No space left on device`로 실패한다. 그러면 작업 첫 단계에서 러너에 미리 깔린 Android SDK, .NET, 툴 캐시를 지우는 스텝을 넣는다. Rust 프로젝트도 CI 스크립트에 `free-disk-space-linux.sh`를 둔다.
- **왜**: 호스티드 러너 이미지에는 여러 언어 도구가 미리 깔려 있어서 실제로 쓸 수 있는 빈 공간이 생각보다 적다. 디스크를 늘리는 옵션은 표준 러너에 없다. 용량이 필요하면 지우거나 더 큰 러너를 돈 내고 쓰는 수밖에 없다.
- **숫자/근거** [README·스크립트 원문 확인 2026-12-11]
  - `jlumbroso/free-disk-space` README: 옵션을 모두 켜면 일반 Ubuntu 러너에서 "up to 31 GB"를 "about 3 minutes"에 비운다. 가장 오래 걸리는 건 `apt`로 패키지를 지우는 단계다. `ubuntu-20.04.4` 러너 기준 항목별로는 Android 14GiB, .NET 2.7GiB, 기타 대형 패키지 5.3GiB, 툴 캐시 5.9GiB, 스왑 4.0GiB였다.
  - 같은 README는 스왑 삭제를 기본값에서 뺐다. 디스크가 부족한 작업은 메모리도 부족한 경우가 많은데, 스왑을 지우면 작업이 오류 메시지 없이 메모리 부족으로 죽기 때문이다(원인 찾는 데 "a couple of days"가 걸렸다는 이슈 #12 인용). 디스크를 비우는 조치가 다른 자원 문제를 만든다는 예다.
  - `easimon/maximize-build-space` README: 기본 설정으로 약 7~8GB를 더 확보하고, 소프트웨어를 지우면 60GB 넘게도 만들 수 있지만 대량 삭제에는 "minutes"가 걸린다고 적는다.
  - rust-lang `src/ci/scripts/free-disk-space-linux.sh`: 목표를 약 50GB로 잡는다. 지우기 전에 먼저 **안 쓰는 블록 디바이스(예: AWS의 임시 NVMe)가 있으면 그걸 마운트하고 바로 종료**한다. 주석 그대로 "to avoid wasting time removing disk space". 지우는 시간도 빌드 시간이라는 트레이드오프를 스크립트가 직접 다룬다.
  - [수정 기록] 이전 판의 "Android 약 11~12GB, .NET 약 1.7GB, 최대 34GB, 4~5분"은 검색 요약이었다. README 원문 수치(위)로 바꿨다. 이미지 버전마다 수치가 다르니 `df -h`로 앞뒤를 재야 하고, inode가 바닥나는 경우도 따로 있다(`df -i`).
- **출처**: GitHub Docs(SSD 14GB); github.com/jlumbroso/free-disk-space README; github.com/easimon/maximize-build-space README; github.com/rust-lang/rust `src/ci/scripts/free-disk-space-linux.sh`

### 1-3. 셀프호스티드 러너는 "깨끗하다는 보장이 없다"

- **현장에서는**: 셀프호스티드 러너를 오래 켜 두면 이전 작업이 남긴 파일, 전역으로 설치한 패키지, 안 지운 Docker 이미지와 볼륨, 떠 있는 프로세스가 다음 작업에 영향을 준다. 그래서 작업이 끝날 때마다 러너를 버리는 **에페메럴(ephemeral, 1회용) 러너**로 옮겨 간다.
- **왜**: GitHub 문서는 셀프호스티드 러너가 "작업마다 깨끗한 인스턴스일 필요가 없다"고 적는다. 장점처럼 쓰여 있지만, 뒤집으면 깨끗함을 보장하지 않는다는 뜻이다. OS와 소프트웨어 업데이트도 운영자 책임이다. GitHub가 자동으로 업데이트해 주는 건 러너 애플리케이션뿐이다.
- **숫자/근거**: 보안 가이드는 셀프호스티드 러너가 "워크플로의 신뢰할 수 없는 코드에 의해 지속적으로 오염될 수 있다"고 경고한다. 명령줄 인자로 넘긴 시크릿은 같은 러너의 다른 작업에서 `ps x -w` 같은 명령으로 보일 수 있다. 에페메럴/JIT(just-in-time, 작업 하나만 받도록 그때그때 등록하는) 러너가 위험을 줄이지만 "러너가 작업 하나만 실행한다는 보장은 없다"고 문서가 직접 말한다.
- **출처**: GitHub Docs, Self-hosted runners 개념 문서; GitHub Docs, Security hardening for GitHub Actions

### 1-4. 공개 저장소에 셀프호스티드 러너를 붙이면 안 된다

- **현장에서는**: 오픈소스 저장소에서는 셀프호스티드 러너를 쓰지 않는다. 쓰더라도 fork PR에서는 돌지 않게 막는다.
- **왜**: 아무나 PR을 열 수 있고, PR 코드는 테스트라는 명목으로 러너에서 실행된다. 결국 외부인이 내 기계에서 임의 코드를 실행하는 셈이다. 사내망에 붙은 러너라면 사내망 진입점이 된다.
- **숫자/근거**: GitHub 보안 가이드 원문은 셀프호스티드 러너를 공개 저장소에 "거의 절대 쓰면 안 된다(should almost never be used)"고 적고 있다.
- **출처**: GitHub Docs, Security hardening for GitHub Actions

### 1-5. 에페메럴 러너를 쿠버네티스로: ARC

- **현장에서는**: 셀프호스티드를 하되 1회용으로 쓰려면 Actions Runner Controller(ARC, 쿠버네티스 위에서 러너 파드를 띄웠다 지우는 오퍼레이터)를 쓴다. 작업이 들어오면 파드를 띄우고 끝나면 지운다.
- **왜**: 깨끗한 환경, 수요에 맞춘 증감, 큰 사양 선택을 한 번에 얻는다. 대신 Docker-in-Docker 권한, 이미지 풀 시간, 노드 디스크 같은 쿠버네티스 운영 부담이 따라온다.
- **숫자/근거**: ARC는 리스너 파드가 "Job Available" 메시지를 기다린다. 러너는 JIT 설정 토큰으로 등록하고, 작업이 성공하면 EphemeralRunner 컨트롤러가 러너를 지운다. 0대에서 늘어나는지(scale from zero)는 해당 문서에 나와 있지 않았다.
- **국내 사례** [검색 요약]: 한 국내 개발자 블로그(velog)는 TeamCity에서 GitHub Actions로 옮기면서 ARC를 시도했다가 실패하고 결국 VM 러너로 돌아갔다고 적었다. 원문은 이번에도 열지 못했다(URL 미상, 웹 검색 한도 소진).
- **국내 사례 (원문 확인)**: 당근 SRE팀은 ARC로 사내 셀프호스티드 러너를 운영하는데, 가장 자주 받은 문의가 "GitHub Action이 Queued 상태로 실행되지 않아요"였다고 적었다. ARC 기본 메트릭으로는 대기 중인 작업 수·대기 시간·어떤 작업이 어느 러너 파드에서 도는지를 알 수 없었다. 그래서 `workflow_job` 웹훅으로 대기열을 직접 집계하는 exporter를 만들었다(자세한 내용은 8-1).
- **출처**: GitHub Docs, Actions Runner Controller 개념 문서; 당근 테크 블로그(2026-11-17)

### 1-6. 동시 실행 한도와 대기열

- **현장에서는**: 팀이 커지면 "CI가 느리다"는 불만의 상당수가 실행 시간이 아니라 **대기 시간**에서 나온다. 특히 macOS 작업이 그렇다.
- **왜**: 플랜마다 동시 작업 수가 정해져 있고, macOS 한도는 따로 훨씬 낮다. 수요가 몰리면 macOS 작업은 시작이 늦어진다고 문서에 적혀 있다.
- **숫자/근거** (GitHub 호스티드 표준 러너)

  | 플랜 | 전체 동시 작업 | macOS 동시 작업 |
  |---|---|---|
  | Free | 20 | 5 |
  | Pro | 40 | 5 |
  | Team | 60 | 5 |
  | Enterprise | 500 | 50 |

  - 작업당 최대 실행 시간: 호스티드 6시간, 셀프호스티드 5일. 셀프호스티드 작업은 대기열에서 24시간이 지나면 자동 취소된다. 워크플로 실행 전체는 대기·승인 시간까지 합쳐 35일이 상한이다.
- **출처**: GitHub Docs, Actions limits

### 1-7. 공유 IP 문제: 호스티드 CI는 "남과 같은 IP"를 쓴다

- **현장에서는**: 외부 레지스트리나 API가 IP 기준으로 요청 수를 제한하면 호스티드 CI는 다른 고객과 같은 한도를 나눠 쓴다. 내 빌드는 몇 번 안 했는데 429(요청 과다)를 맞는다.
- **왜**: CI 업체의 러너 풀은 공용 IP 대역을 쓴다. Docker 공식 문서도 서드파티 CI가 IP나 /64 서브넷을 여러 사용자와 공유할 수 있어서 인증된 pull도 남용 방지 제한에 걸릴 수 있다고 적는다.
- **[경험담]**: HN 사용자 benmmurphy는 AWS CodeBuild에서 공인 IP가 빌드 사이에 재사용되는 것 같다며 Docker Hub 한도에 걸렸다고 썼다.
- **CI 업체가 대신 협상한 경우**: CircleCI 현재 문서는 Docker와 제휴해서 "Since November 1st 2020, Docker Hub rate limits do not affect your image pulls through CircleCI, except in rare cases"라고 적는다. 그래도 "앞으로 적용될 수 있다"며 Docker Hub 인증을 넣으라고 권한다. 업체 간 계약에 기대는 것이라 내 통제 밖이라는 점은 같다.
- [수정 기록 2026-12-11] 이전 판의 "CircleCI도 공유 IP 풀을 쓰니 인증된 pull을 강하게 권했다"는 검색 요약이었다. 원문을 열어 보니 문서의 논리는 "공유 IP 때문"이 아니라 "제휴로 한도 면제, 다만 예외와 향후 변경 대비로 인증 권장"이어서 위처럼 고쳤다. 2020년 당시 CircleCI 지원 문서 원문은 404여서 확인하지 못했다.
- **출처**: Docker Docs, Docker Hub usage/pulls; HN item 24979463; CircleCI Docs, Using Docker authenticated pulls(private-images)

### 1-8. GPU/ARM 빌드

- **현장에서는**: ARM 이미지는 x86 러너에서 QEMU 에뮬레이션으로 만들던 것을 네이티브 ARM 러너로 옮기는 추세다. GPU가 필요한 테스트는 따로 떼어 GPU 러너나 셀프호스티드에서만 돌린다.
- **왜**: 에뮬레이션 빌드는 느리다. Docker 문서는 "Emulation with QEMU can be much slower than native builds, especially for compute-heavy tasks like compilation and compression or decompression"이라고 적고, 가능하면 네이티브 노드나 교차 컴파일을 쓰라고 권한다(배수 같은 정량 수치는 공식 문서에 없음). 비용 쪽으로는 GitHub가 arm64 호스티드 러너를 x64 Linux·Windows 러너보다 37% 싸게 매겼다고 발표했다(2024-06). GPU 러너는 비싸고 한도가 따로 걸려 있어서 모든 PR에 붙이면 대기열이 막힌다.
- **숫자/근거**: GitHub는 Linux arm64(`ubuntu-24.04-arm` 등)와 Windows arm64 표준 러너를 제공한다. 사양은 x64와 같다(공개 4CPU/16GB, 비공개 2CPU/8GB). GPU 러너는 Team·Enterprise Cloud 플랜의 larger runner로만 있고 동시 실행 한도는 100이다.
- **출처**: GitHub Docs, GitHub-hosted runners reference; GitHub Docs, Actions limits; Docker Docs, Multi-platform builds; GitHub Blog, "Arm64 on GitHub Actions" (2024-06-03)

---

## 2. 빌드 속도

### 2-1. 빌드 시간은 생산성에 실제로 영향을 준다 (작게 줄여도)

- **현장에서는**: "빌드 몇 초 줄여서 뭐 하냐"는 반론이 늘 나온다. Google의 통제 실험은 몇 초짜리 개선도 측정 가능한 효과를 냈다고 보고했다.
- **왜**: 개발자는 실제 빌드 시간이 아니라 **예상** 빌드 시간을 보고 대기 중에 할 일을 고른다. 오래 걸릴 것 같으면 점심을 먹으러 가고, 짧을 것 같으면 코드 리뷰를 잠깐 본다. 그래서 "빠름"만큼 "예측 가능함"도 중요하다.
- **숫자/근거** (Jaspan & Green, IEEE Software 2023, "Developer Productivity for Humans Part 4"의 DX 뉴스레터 요약)
  - 개발자 15%는 업그레이드한 빌드 머신을 쓰고 85%는 기존 머신을 그대로 쓰는 블라인드 실험이었다. 중앙값 개발자가 빌드당 **몇 초** 아낀 정도였다.
  - 처음 두 달은 로그상 행동 변화가 없었다. 3개월 차에 실험군이 주당 빌드를 약 1회 더 돌렸고, 코드를 주당 약 24줄 더 제출했다.
  - 작은·중간 크기 변경에서 실험군의 활동 코딩 시간이 11%, 벽시계 시간이 14% 빨랐다.
  - 저자들의 결론: "더 빠르게 못 하겠으면 적어도 더 예측 가능하게 하라."
  - 설문 결과는 DX 요약 원문에 "slightly higher self-reported productivity, velocity, and satisfaction with build tools"로만 나온다. 이전 판에 적었던 "만족도 5% 상승"은 요약에도, Google Research 논문 페이지 초록에도 없어서 확인하지 못했다(논문 본문은 IEEE 유료). 글에는 "약간 높았다" 수준으로만 쓴다.
  - **빌드 실패가 얼마나 흔한가 (Seo 외, ICSE 2014, Google)** [PDF 본문 확인 2026-12-11]: 9개월간 2,660만 건의 빌드를 분석했다. C++ 개발자는 하루 평균 10.1번, Java 개발자는 6.98번 빌드했고, 그중 **37.4%(C++)와 29.7%(Java)가 실패**했다. 빌드 오류를 고치는 데 걸린 시간의 중앙값은 **C++ 5분, Java 12분**이었고 오류 종류에 따라 한 자릿수 배 차이가 났다. 가장 흔한 오류는 컴포넌트 간 의존성 문제였다. 개발자 로컬·사내 빌드 기준이라 CI 실패율과 같지는 않지만, "빌드는 원래 자주 깨지고, 고치는 데 분 단위가 든다"는 기준선이 된다.
- **출처**: DX Newsletter, "Build times and developer productivity"(논문 요약); Google Research 논문 페이지(Jaspan & Green, IEEE Software 40권 25~29쪽, 2023; 초록만); Seo, Sadowski, Elbaum, Aftandilian, Bowdidge, "Programmers' Build Errors: A Case Study (at Google)", ICSE 2014(PDF 본문)

### 2-2. 캐시 키 설계: lock 파일 해시를 키로

- **현장에서는**: `key: ${{ runner.os }}-npm-${{ hashFiles('**/package-lock.json') }}`처럼 lock 파일 해시를 키에 넣는다. `restore-keys`에는 접두사만(`${{ runner.os }}-npm-`) 넣어 "정확히 맞는 캐시가 없으면 가장 최근 것이라도" 쓰게 한다.
- **왜**: GitHub 캐시는 **불변**이다. 같은 키로 다시 저장하면 덮어쓰지 않는다. 키에 해시를 안 넣고 `npm-cache`처럼 고정 문자열을 쓰면 처음 만든 캐시가 영원히 그대로 남는다. 의존성은 바뀌는데 캐시는 안 바뀌어서 매번 설치 시간이 다시 든다. 반대로 키를 너무 잘게 쪼개면(커밋 SHA 포함 등) 적중률이 0이 된다.
- **숫자/근거**
  - 찾는 순서: 정확한 key → key 접두사 → `restore-keys` 순서대로. 현재 브랜치에서 못 찾으면 기본 브랜치에서 같은 순서로 다시 찾는다. 접두사가 여러 개 맞으면 **가장 최근에 만든 것**을 돌려준다.
  - "기존 캐시의 내용은 바꿀 수 없다. 바꾸려면 새 키로 새 캐시를 만들어라."
- **출처**: GitHub Docs, Dependency caching reference

### 2-3. 캐시 무효화 실수 유형

- **현장에서는** 자주 보는 실수
  1. **`node_modules`를 통째로 캐시하고 `npm ci`를 쓴다**: `npm ci`는 시작할 때 `node_modules`를 지운다. 복원한 캐시를 바로 지우는 셈이다. 캐시할 대상은 `~/.npm` 같은 패키지 다운로드 캐시다.
  2. **restore-keys 폴백으로 오래된 캐시가 섞인다**: 접두사가 맞는 "가장 최근" 캐시가 복원되니 의존성이 바뀐 직후에는 낡은 캐시 위에 설치가 돈다. 대부분 문제없지만, 빌드 도구가 캐시 안의 산출물을 신뢰하면 "CI에서만 나는 버그"가 된다.
  3. **브랜치 경계를 모른다**: 기능 브랜치는 기본 브랜치의 캐시를 읽을 수 있지만 형제 브랜치의 캐시는 못 읽는다. 기능 브랜치 첫 실행이 항상 느린 이유가 이것이다. 기본 브랜치에서 주기적으로 캐시를 데워 두는 작업을 따로 두는 팀이 있다.
  4. **7일 만료와 10GB 상한**: 7일 넘게 안 쓴 캐시는 지워지고, 10GB를 넘으면 마지막 접근이 오래된 것부터 지워진다. 커밋이 뜸한 저장소에서는 월요일 첫 빌드가 늘 느리다.
- **왜**: 캐시는 "있으면 빠르고 없으면 느린" 장치여야 한다. 그런데 키 설계가 틀리면 "있어도 안 쓰이거나" "있어서 틀린 결과가 나오는" 장치가 된다.
- **숫자/근거**: `npm ci`는 lock 파일이 필요하고, `package.json`과 lock 파일이 다르면 에러로 멈추며, `node_modules`를 먼저 지운다(npm 공식 문서). 캐시 상한은 저장소당 기본 10GB이고, 업로드 분당 200회·다운로드 분당 1,500회 제한이 있다.
- **출처**: npm Docs, `npm ci`; GitHub Docs, Dependency caching reference; GitHub Docs, Actions limits

### 2-4. 캐시는 보안 경계이기도 하다 (캐시 포이즈닝)

- **현장에서는**: 릴리스 빌드 워크플로에서는 Actions 캐시를 쓰지 않거나, 캐시를 쓰는 워크플로와 신뢰할 수 없는 코드를 실행하는 워크플로를 분리한다.
- **왜**: 캐시 접근 범위는 브랜치 단위로만 갈린다. 기본 브랜치 맥락에서 코드를 실행할 수 있는 워크플로라면 어느 것이든 캐시를 써 넣을 수 있고, 릴리스 워크플로가 그 캐시를 복원하면 오염된 파일이 결과물에 들어간다. 받아 쓰는 쪽에서는 이걸 알아채기 매우 어렵다.
- **숫자/근거**
  - Adnan Khan(2024)은 키와 버전 값이 클라이언트 쪽에서 계산되니 공격자가 임의로 정할 수 있다고 지적했다. 10GB 상한의 LRU 축출을 이용해 정상 엔트리를 밀어내고 바꿔치기하는 기법도 설명했다. 그의 결론은 "캐시를 쓰는 GitHub Actions 릴리스 빌드는 SLSA L3로 볼 수 없다"였다. 2025년 갱신 메모에 따르면 GitHub는 작업이 끝난 뒤의 캐시 쓰기를 막았다. 그래서 이제는 빌드 도중에 오염시켜야 한다.
  - 실제 사례: 2024년 12월 Ultralytics(YOLO 파이썬 패키지)가 뚫렸다. `pull_request_target` 트리거와 브랜치 이름을 이용한 셸 주입이 시작점이었고, pip 캐시 오염이 의심된다(저자는 정황 추론이라고 밝힘). 결국 Trusted Publishing으로 PyPI에 채굴 코드가 든 버전(8.3.41, 8.3.42)이 **정상 증명(attestation)을 단 채로** 올라갔다. 같은 계열 버그가 2024년 8월 보고·수정됐다가 이후 릴리스에서 다시 들어간 것이었다.
- **GitHub 문서의 경고**: 캐시 경로에 토큰 같은 민감 정보를 넣지 말라. 읽기 권한만 있으면 PR을 열어 캐시 내용을 읽을 수 있다.
- **출처**: adnanthekhan.com, "The Monsters in Your Build Cache"(2024-05); blog.yossarian.net, Ultralytics 분석(2024-12); GitHub Docs, Dependency caching reference

### 2-5. Docker 레이어 캐시: 왜 `COPY package.json`을 먼저 하나

- **현장에서는**
  ```dockerfile
  COPY package.json package-lock.json ./
  RUN npm ci
  COPY . .
  RUN npm run build
  ```
  의존성 목록만 먼저 복사해 설치하고, 소스는 그다음에 복사한다.
- **왜**: Docker는 레이어 하나가 바뀌면 **그 뒤의 레이어를 모두** 다시 만든다. 결과가 같아도 다시 돈다. `COPY . .`를 먼저 하면 소스 한 줄만 고쳐도 의존성 설치(보통 가장 오래 걸리는 단계)가 매번 다시 돈다. 매니페스트만 먼저 복사하면 의존성이 안 바뀐 커밋에서는 설치 레이어가 캐시에서 나온다.
- **숫자/근거**: Docker 문서 원문은 "레이어가 바뀌면 그 뒤의 모든 레이어도 영향을 받는다", "다르게 빌드할 게 없어도 다시 실행돼야 한다"고 적고 있다. 최적화 가이드는 비싼 단계를 앞에, 자주 바뀌는 단계를 뒤에 두라고 하면서 매니페스트를 먼저 복사하는 예를 든다.
- **같이 하는 것**
  - `.dockerignore`: `node_modules`, 로그, 빌드 산출물을 빌드 컨텍스트에서 뺀다. 컨텍스트에 로그 파일이 들어가면 `COPY . .` 레이어가 매번 무효화된다.
  - 캐시 마운트(`RUN --mount=type=cache,target=/root/.npm`): 레이어 캐시가 깨져도 패키지 다운로드 캐시는 남는다. apt는 `sharing=locked` 옵션이 필요하다.
- **출처**: Docker Docs, Build cache; Docker Docs, Optimize cache usage

### 2-6. 에페메럴 러너에서는 Docker 캐시가 기본적으로 0이다

- **현장에서는**: 호스티드나 에페메럴 러너에서 `docker build`를 그냥 돌리면 매번 처음부터 빌드한다. 그래서 `--cache-to`/`--cache-from`으로 레지스트리나 GHA 캐시 백엔드에 캐시를 밀어 두고 당겨 온다. 중간 스테이지까지 캐시하려면 `mode=max`를 쓴다.
- **왜**: BuildKit 캐시는 빌더 안에 산다. 빌더가 러너와 함께 사라지니 캐시도 같이 사라진다. Docker 문서도 외부 캐시는 "빌더가 대개 1회용이고 빌드 분(minute)이 귀한 CI/CD에서 특히 유용하다"고 적는다.
- **트레이드오프**: 외부 캐시를 내려받는 시간이 다시 빌드하는 시간보다 길면 손해다. 캐시가 커질수록(특히 `mode=max`) 이 손익분기를 다시 재야 한다(정량 근거는 찾지 못함).
  - (2026-12-11 3차 보강) 일반 손익분기 공식은 여전히 공개 자료가 없다. 대신 "복원이 생각보다 느리다"는 공개 측정은 찾았다.
    - actions/cache 이슈 #139(2020-01): 같은 760MB `node_modules`를 Semaphore CI 캐시는 **6초**, GitHub Actions `actions/cache@v1`은 **28초**에 복원했다고 사용자가 보고했다. 여러 날 여러 빌드에서 반복됐다고 적었다. [경험담] 공개 저장소가 아니라 재현 저장소는 없다. — https://github.com/actions/cache/issues/139
    - actions/cache 이슈 #1115(2023-02): macOS 러너에서 CocoaPods Specs 캐시 복원이 **2시간 넘게** 걸린 실행을 재현 저장소와 함께 올렸다. 댓글에서는 원인을 압축 해제 성능으로 봤고(`gtar`로 바꿔도 runner에서 `real 4m13s`), 파일 수가 많은 `node_modules`에서 특히 나쁘다는 보고와 "느린 게 아니라 멈춘다"는 보고가 이어졌다. [경험담] — https://github.com/actions/cache/issues/1115
    - 왜 이런가: 캐시 복원 시간은 바이트 수만이 아니라 **파일 개수(압축 해제·파일 생성 비용)**와 러너 OS의 tar 성능에 좌우된다. 그래서 "용량이 작으니 이득"이라는 계산이 파일이 많은 디렉터리에서는 틀린다. 공식 문서가 `node_modules` 대신 패키지 매니저 캐시 디렉터리를 캐시하라고 권하는 것도 같은 맥락으로 읽을 수 있다.
    - 안전장치: actions/cache `tips-and-workarounds.md`는 캐시가 1GB(32비트)·2GB(64비트) 조각으로 내려받아지며 조각 다운로드가 멈춰 작업이 영원히 걸리는 일이 있어 `v3.0.8`부터 **조각 다운로드 타임아웃(기본 10분, `SEGMENT_DOWNLOAD_TIMEOUT_MINS`)**을 넣었다고 적는다. 타임아웃이 나면 캐시 미스로 진행한다. 즉 "캐시가 다시 빌드보다 느린" 최악의 경우에도 상한을 두라는 설계다. — https://github.com/actions/cache/blob/main/tips-and-workarounds.md
    - 현장에서 손익분기를 재는 방법: 캐시 적중 실행과 미스 실행의 단계별 시간을 나란히 기록해 비교하는 것뿐이다. 공개된 일반 수치는 없다.
  - (2026-12-11 4차 보강) **[종결: 일반 수치는 구조적으로 존재하지 않음]**
    - 왜 공개된 일반 수치가 없나: 손익분기는 ① 캐시 크기와 **파일 개수**, ② 러너와 캐시 저장소 사이 대역폭(러너 위치·시간대에 따라 바뀜), ③ 압축·해제 도구 성능(위 #1115의 OS별 차이), ④ 캐시가 없을 때의 재빌드 시간, ⑤ 적중률의 함수다. ①④⑤는 프로젝트마다, ②③은 실행 환경마다 다르다. 그래서 공식 문서는 "외부 캐시가 CI에서 특히 유용하다"는 정성 서술에서 멈추고, 업체가 단일 숫자를 내면 오히려 틀린 일반화가 된다. 찾을 수 없는 게 아니라 하나의 값으로 정의되지 않는 양이다.
    - [대체 지표] 이 노트가 권하는 계산식 (해석, 공개 출처 없음 — 위 5개 변수를 그대로 식으로 옮긴 것): 캐시 1회당 기대 이득 = 적중률 × (재빌드 시간 − 복원 시간) − 저장 시간 ÷ (저장 1회가 쓰이는 실행 수). 복원 시간은 "크기 ÷ 대역폭"이 아니라 실측값을 넣어야 한다. 위 #139의 같은 760MB가 6초와 28초로 4배 넘게 갈렸고(제공자 차이), #1115는 파일 개수 때문에 시간 단위까지 늘었다. 그래서 식의 각 항은 자기 CI의 적중 실행·미스 실행 로그에서 뽑는다.
    - [대체 지표] 실측 상한: actions/cache 조각 다운로드 타임아웃 기본 10분(위 tips 문서). 복원이 이보다 오래 걸리면 도구가 캐시 미스로 처리하므로, "재빌드 시간 < 10분인 작업에서 그 캐시가 10분 가까이 걸린다면 이미 손해"라는 판정선으로 쓸 수 있다. 한계: GitHub Actions 한 도구의 기본값이고 다른 CI에는 해당하지 않는다.
- **출처**: Docker Docs, Optimize cache usage

### 2-7. 멀티스테이지 빌드와 이미지 크기

- **현장에서는**: 빌드 도구가 든 스테이지와 실행용 스테이지를 나눠 실행 이미지에는 결과물과 런타임 의존성만 담는다.
- **왜**: 이미지가 작으면 레지스트리 저장 비용, 배포할 때 노드가 이미지를 당기는 시간, 파드가 뜨는 시간이 모두 준다. 공격 표면(쓸데없이 들어간 도구)도 준다.
- **숫자/근거 (국내 사례)**: 토스는 SSR 서버 이미지에 런타임 의존성만 담도록 Yarn PnP API로 자체 번들링 도구를 만들었다. Next.js의 `output: 'standalone'`과 비슷한 방식이다. 이미지가 **4GB에서 약 200MB로(약 20배)** 줄었고, 쿠버네티스 파드 초기화 시간도 줄었다고 한다.
- **출처**: toss.tech, "200여개 서비스 모노레포의 파이프라인 최적화"; 영어 번역본 dev.to

### 2-8. 모노레포: 바뀐 것만, 독립된 환경에서, 병렬로

- **현장에서는**: 모노레포는 바뀐 서비스만 골라 빌드한다. 고른 빌드들은 **서로 다른 기계에서** 병렬로 돌린다.
- **왜**: 한 기계에서 병렬 수만 늘리면 CPU와 메모리를 나눠 쓰니 순차 실행과 비슷해지고, 오히려 느려지기도 한다. 토스 글 원문: "한정된 CPU와 Memory를 쓰는 환경에서, 병렬의 숫자를 늘리면 오히려 더 느려지게 됩니다."
- **숫자/근거 (토스)**
  - 200개 넘는 서비스, 50~60명 개발자, 하루 60건 넘는 PR 병합, 저장소 40GB 이상.
  - 서비스 2개 × 환경 3개(dev/staging/live) = 배포 6개. 순차로 약 30분 걸리던 것이 CircleCI Dynamic Configuration으로 작업을 따로 띄우니 약 6분(트리거 1분 + 병렬 빌드 5분)이 됐다.
  - **체크아웃만 36분**이 걸리던 문제는 저장소를 미리 복제해 둔 Docker 이미지를 매일 아침 7시에 ECR에 구워 두는 방식으로 풀었다. 변경분만 받으니 **22초**가 됐다. 히스토리는 얕은 클론(50, 1,000 커밋)으로 유지하는데, 1,000 커밋이면 변경 계산에 충분하다고 한다.
  - 변경된 서비스를 어떻게 판별하는지는 글에 자세히 나오지 않는다.
- **추가 국내 사례**: 토스 사내 도구 TUBA는 공통 모듈이 바뀌면 22개 서비스를 전부 다시 빌드해야 했다. 메모리 부족으로 빌드가 실패하자 한 번에 하나씩 빌드하도록 제한했고, 전체 빌드가 **2시간 15분**까지 늘었다. 원인은 Next 12와 Module Federation, SSG 조합의 빌드 시간과 메모리 사용량이었다. 쓰는 Next 인터페이스만 다시 구현한 `next-polyfill`로 바꿔 빌드 시간을 **약 86%** 줄였다. 교훈은 프레임워크 선택 자체가 CI 비용이라는 것이다.
- **CircleCI 고객 사례의 토스 수치**: Jenkins에서는 테스트 병렬화가 어려웠고 복잡한 작업은 2~3시간이 걸렸다. 테스트·배포 15~20분이 약 2분으로 줄었다고 한다. 업체가 쓴 고객 사례라 홍보 성격이 있다.
- **출처**: toss.tech, monorepo-pipeline; toss.tech, frontent-package-migration; CircleCI case study "Toss"

---

## 3. 테스트

### 3-1. flaky test는 얼마나 흔한가

- **용어**: flaky test(불안정 테스트)는 코드가 똑같은데 통과하기도 하고 실패하기도 하는 테스트다.
- **현장에서는**: 큰 조직일수록 flaky를 "없애야 할 것"이 아니라 "늘 있는 것"으로 보고 관리 체계를 만든다.
- **숫자/근거**
  - **Google (2016, John Micco)** [원문 확인 2026-12-11]: "across our entire corpus of tests, we see a continual rate of about 1.5% of all test runs reporting a \"flaky\" result", "Almost 16% of our tests have some level of flakiness associated with them!", "about 84% of the transitions we observe from pass to fail involve a flaky test!" — 테스트 실행의 약 **1.5%**가 flaky 결과, 테스트의 약 **16%**(7개 중 1개 이상)에 flakiness가 있고, **통과→실패로 바뀐 전환의 84%가 flaky 테스트**였다. 이유: 새로 생기는 flaky 비율과 고치는 비율이 비슷해서(원문 "insertion rate is about the same as the fix rate") 0으로 수렴하지 않는다. 흔히 같이 인용되는 "테스트 약 420만 개"는 이 글에 없다(다른 글 또는 2차 인용 출처). https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
  - **Google 테스트 크기별** (Trunk 글이 인용한 Google 블로그 수치, 2차 인용): 작은 테스트 0.5%, 중간 1.6%, **큰 테스트 14%**가 flaky였다. 테스트가 클수록(프로세스·네트워크·UI가 많이 엮일수록) 급격히 나빠진다.
  - **Microsoft (Lam 외, ISSTA 2019)** [PDF 본문 확인 2026-12-11]: 서로 다른 flaky 테스트의 **수는 적어도** 실패한 빌드 중 flaky 때문인 비율은 **상당하다**. 사내 빌드 시스템(CloudBuild)의 5개 프로젝트를 한 달 동안 본 결과, 개별 테스트 케이스의 **4.6%**가 flaky였다. flaky 테스트 실패가 하나 이상 낀 빌드 비율은 프로젝트별로 **14%·52%·30%·17%·24%**였다. 52%인 프로젝트(ProjB)는 flaky 테스트 개수가 오히려 다른 프로젝트보다 훨씬 적었다. 또 flaky 테스트를 로컬에서 100번씩 돌려 보니 **86%는 CI 파이프라인에서만 flaky**했다. "로컬에선 안 깨지는데요"가 흔한 이유다.
  - 같은 논문은 Google 수치를 John Micco 기조연설에서 인용한다: "1.5% of all test runs in Google's CI pipeline are flaky, and almost 16% of 4.2 million individual tests fail independently of changes". 3-1 첫 항목의 "420만 개"는 이 기조연설 인용이 출처다(2016 블로그 본문에는 없음).
  - **Microsoft (Lam 외, ICSE 2020, 대형 사내 프로젝트 6개)** [PDF 본문 확인 2026-12-11]: 원인 1위는 **비동기 호출(Async Wait)**이었다. flaky 테스트 수와 빌드 피해는 비례하지 않았다. ProjD는 flaky 테스트가 1,453개(절반 넘게 미수정)였는데 30일 동안 빌드의 **0.4%**만 영향을 받았고, ProjE는 176개뿐인데 빌드의 **35.7%**가 영향을 받았다. 같은 코드·설정으로 500번 돌려도 flaky 실패를 재현한 비율은 프로젝트별 **25~43%**에 그쳤다. 개발자가 "고쳤다"고 한 flaky 테스트 중 일부는 실험해 보니 실패 빈도가 줄지 않았다. 저자들이 만든 FaTB는 비동기 대기 테스트의 실행 시간을 최대 78% 줄였다.
- **출처**: testing.googleblog.com(2016-05 본문 확인, 2017-04 본문 미확인); dev.to, Trunk "20.2M CI jobs" 분석 글; Microsoft Research 논문 PDF 2건(LamETAL19RootFinder.pdf, LamETAL20FaTB.pdf)

### 3-2. 왜 "가끔"이 "항상"이 되나: 확률 계산

- **현장에서는**: 테스트 하나하나는 거의 안 깨지는데 PR은 자주 빨간불이 된다.
- **왜**: 개별 flaky 확률이 작아도 개수가 많으면 곱해진다. 테스트 1,000개가 각각 0.1% 확률로 flaky하면 PR 한 번에 적어도 하나가 깨질 확률은 1 − 0.999^1000 ≈ **63%**다.
- **숫자/근거**: Trunk 글의 계산(위 공식으로 직접 검산함).
- **출처**: dev.to, Trunk "What we learned from analyzing 20.2 million CI jobs"

### 3-3. 재시도로 덮으면 생기는 일

- **현장에서는**: 처음에는 "실패하면 한 번 더" 재시도를 건다. 몇 달 지나면 재시도해도 안 풀리는 수준까지 flaky가 쌓인다.
- **왜**
  1. 재시도는 신호를 지운다. 진짜 버그가 "5번 중 4번 통과"하는 형태로 나타나도 재시도가 덮는다.
  2. 개발자가 "다시 돌리기" 버튼에 길들면 새 flaky가 생겨도 아무도 모른다.
  3. 같은 테스트를 두 번, 세 번 돌리니 CI 시간과 비용이 는다.
- **숫자/근거와 경험담**
  - Google 팀의 댓글 답변: Google의 재실행 메커니즘은 **flaky로 표시된 테스트**나 사용자가 직접 요청한 경우에만 쓴다. 모든 실패를 재시도하지 않는다. 같은 답변에서 "flaky 테스트가 실제 버그를 가린 횟수는 정확히 세지 않는다"고도 했다.
  - [경험담] HN idunno246: "한번 rebuild 누르는 데 익숙해지면 그냥 늘 rebuild를 누르고, 그게 새 flake인지도 모른다."
  - [경험담] HN slavik81: "최악은 어떤 테스트가 실제로는 틀렸는데 비결정성 덕분에 통과하고 있었던 것."
  - Google 엔지니어 Jeff의 댓글(2017): 안정적이던 테스트가 flaky해진 경우 약 **6분의 1**은 원인이 프로덕션 코드의 버그였다. flaky를 무시하면 버그 6개 중 1개를 놓친다는 뜻이다.
- **출처**: testing.googleblog.com 2016·2017 글의 댓글; HN item 19060748

### 3-4. 격리(quarantine) 정책: Slack의 사례

- **현장에서는**: flaky로 판정된 테스트는 PR을 막지 않게 빼고, 담당 팀에 티켓을 자동으로 보낸다. 빼더라도 결과는 계속 수집한다.
- **왜**: 개발자는 자기 PR을 병합하고 싶어 하지, 상관없는 flaky를 조사하고 싶어 하지 않는다. Slack 글 원문: "developers want to merge the PR they are working on and not investigate an unrelated flaky test." 주인 없는 테스트는 결국 아무도 고치지 않는다.
- **숫자/근거 (Slack 모바일, 2020~2021)**
  - 개발자 120명 이상, 주당 PR 550건 이상, Android 테스트 16,000개 이상, iOS 11,000개 이상.
  - 도입 전 main 브랜치 안정성은 약 20%. 실패의 57%가 테스트 작업 실패였다. 실패 하나를 사람이 분류하는 데 약 **28분**이 들었다.
  - V1(결과 필터링)은 문제가 있었다. 이력이 짧은 새 테스트가 flaky로 오판되어 진짜 실패가 main에 새어 들어갔다. 백엔드가 죽으면 CI가 멈췄다.
  - V2(실행 자체를 끄는 suppression): 실패한 테스트마다 Jira 티켓을 만들거나 찾고, 코드에서 테스트를 비활성화하는 PR을 자동으로 만들어 머지 큐로 병합한다. 담당 팀 매핑으로 티켓을 배정한다.
  - 결과: main 안정성 19.82%(2020-07) → **96%**(2021-02), 테스트 작업 실패 56.76% → 3.85%, 절약 시간 약 553시간.
- **반론 [경험담]**: HN SpicyLemonZest: "대부분 조직에는 실패하는 테스트를 지워서 고치는 것을 막는 강한 규범이 있다." 격리는 "지우기"가 아니라 "주인에게 넘기기"여야 받아들여진다.
- **실무 정리**: 모든 flaky를 고치는 건 비현실적이다. 가장 많은 PR을 막는 것부터 고치고, 나머지는 격리해 계속 보이게 둔다. 격리된 테스트 수가 줄어드는지 추적한다(Trunk 글).
- **출처**: slack.engineering, "Handling Flaky Tests at Scale: Auto Detection & Suppression"; dev.to Trunk 글; HN item 19060748

### 3-5. flaky의 진짜 원인들 (현장 목록)

- **현장에서는** 다음 순서로 의심한다.
  1. **시간과 타임아웃**: "평소엔 안 걸리는 타임아웃이 있는 테스트는 비결정적이다"(HN Buge). "모든 타임아웃은 변장한 경쟁 조건이다"(HN skybrian). Google의 Jeff도 flakiness의 큰 부분을 절대적·상대적 타이밍 문제로 봤다.
  2. **비동기 호출**: Microsoft 연구에서 원인 1위.
  3. **테스트 사이 공유 상태**: DB를 안 비운 경우, /tmp 파일, 전역 상태(HN raverbashing, Google 블로그 댓글의 Peter Bindels).
  4. **시간대와 날짜**: "UTC 기준 주차와 로컬 시간대 주차가 달랐다"(HN deathanatos). 연말 주차나 서머타임 경계에서만 깨진다.
  5. **UI/E2E 테스트**: Google 답변 중 "UI 테스트 쪽으로 다소 치우쳐 있다", WebDriver 테스트가 더 flaky하다는 댓글들.
  6. **자원 부족한 CI 기계**: "과부하 걸린 VM 위의 IE9은 운수 나쁜 날이 있다"(HN nitwit005). 러너 사양을 낮추면 flaky가 늘 수 있다는 뜻이다(1-1의 공개/비공개 사양 차이와 이어짐).
- **출처**: HN item 14146841, 19060748; Microsoft Research(ICSE 2020); testing.googleblog.com 댓글

### 3-6. 통합 테스트 환경: 공유 테스트 DB를 버리는 이유

- **현장에서는**: 공용 테스트 DB 하나를 모든 파이프라인이 같이 쓰던 구조에서, 작업마다 컨테이너로 DB를 새로 띄우는 구조(Testcontainers 등)로 옮긴다. H2 같은 인메모리 대체물 대신 운영과 같은 엔진을 쓴다.
- **왜**
  - 공유 DB는 파이프라인이 병렬로 돌 때 서로의 데이터를 건드려 flaky를 만든다.
  - 인메모리 대체물은 운영 DB의 기능을 다 갖추지 않았다. H2에서 통과한 쿼리가 Postgres에서 깨지면 피드백이 운영 직전까지 늦어진다.
- **숫자/근거**: Testcontainers 가이드는 각 파이프라인이 "격리된 서비스 세트"로 돌고 테스트가 끝나면 컨테이너를 자동으로 정리한다고 적는다.
- **연결되는 운영 문제**: 컨테이너 기반 통합 테스트는 Docker Hub pull을 늘린다(5-1 참고). 정리되지 않은 컨테이너와 볼륨은 셀프호스티드 러너의 디스크를 채운다(1-3 참고).
- **출처**: testcontainers.com, Introducing Testcontainers

### 3-7. 병렬화와 샤딩

- **용어**: 샤딩(sharding)은 테스트 묶음을 여러 기계에 나눠 동시에 돌리는 것이다.
- **현장에서는**: 테스트 실행 시간 기록을 바탕으로 기계마다 시간이 비슷하게 걸리도록 나눈다. 파일 개수로 똑같이 나누면 제일 느린 샤드가 전체 시간을 정한다.
- **왜**: 병렬 작업의 완료 시간은 가장 늦게 끝나는 샤드가 정한다. 샤딩을 하면 테스트 순서가 바뀌고 다른 테스트와 같이 돌게 되므로, 숨어 있던 순서 의존성과 공유 상태 버그가 드러나기도 한다.
- **숫자/근거**: CircleCI의 토스 사례는 병렬 처리와 테스트 분할(test splitting)로 수백 개의 Docker 작업을 동시에 돌렸다고 한다. 토스인컴 E2E 자동화는 4시간 넘던 검증을 55분, 병렬로는 20분까지 줄였다고 한다[검색 요약 — 2026-12-11 재시도에서도 원문 URL을 찾지 못함. 글에 쓰지 말 것]. 샤드 분배 알고리즘을 비교한 정량 근거는 이번에 찾지 못했다.
  - (2026-12-11 3차 보강) 같은 테스트 묶음에서 세 방식(시간 기반·라운드로빈·파일 수)을 나란히 잰 독립 벤치마크는 여전히 찾지 못했다. 대신 "패키지 단위 분할 → 실행 시간 기반 분할"로 바꾼 전후 수치는 있다.
    - Pinterest Android CI(InfoQ 2025-12-19 정리): 이전에는 Firebase Test Lab에서 테스트를 패키지 이름으로 나눠 "가장 느린 샤드가 빌드 전체를 붙잡았다". 과거 실행 시간 데이터로 테스트를 예상 시간순으로 정렬하고 min-heap으로 가장 덜 찬 샤드에 탐욕적으로 배정하도록 바꿨다. 시간 데이터 서비스가 죽으면 **라운드로빈으로 대체**한다. 결과는 Android 전체 CI 빌드 시간 **36% 이상 감소**, 가장 빠른 샤드와 가장 느린 샤드의 차이가 "수백 초에서 수십 초"로 줄었고, 가장 느린 샤드 시간은 약 **55%** 줄었으며, 빌드당 피드백 시간이 약 **9분** 줄었다. 샤드 수와 전후 절대 시간은 기사에 없다. — https://www.infoq.com/news/2025/12/pinterest-ci-build-reduction (Pinterest 원문은 Medium `pinterest-engineering` 블로그. 3·4차에는 Medium이 403이라 InfoQ 정리로만 확인했다. **5차 보강에서 원문을 열어 보니 이 요약의 비교 기준이 틀렸다** — 36%·55%는 "패키지 분할 → 시간 기반"이 아니라 "정렬한 개수 기준 라운드로빈 → 시간 기반" 비교다. 아래 5차 보강 참고)
    - 왜 효과가 나는가: 병렬 작업의 완료 시간은 가장 늦은 샤드가 정한다. 패키지·파일 수로 나누면 테스트 길이 편차가 그대로 샤드 편차가 된다. 시간 기반 분할은 그 편차를 직접 줄이는 방식이라 "가장 느린 샤드"가 가장 크게 줄었다.
    - 같은 InfoQ 기사의 Shopify 수치(약 45분→11분, 샤드 편차 5% 이내)는 Shopify 원문이 아니라 3자 블로그를 인용한 것이라 **쓰지 말 것**.
    - 도구 문서들이 공통으로 적는 대체 규칙: 시간 기록이 없으면 Depot은 파일 크기 기준, pytest 계열 rstest는 개수 균등 분할로 떨어진다(콜드 스타트). 새 파일·오래된 시간 기록·flaky 재실행으로 부풀려진 기록이 분할을 틀어지게 하는 이유다. — https://depot.dev/docs/ci/how-to-guides/split-tests , https://python-rstest.readthedocs.io/en/stable/guides/sharding/ (검색 결과 요약으로 확인, 본문은 열지 않음 [검색 요약])
  - (2026-12-11 4차 보강) **[종결: 같은 조건 비교 벤치마크는 공개되지 않음]**
    - 왜 없나: 샤드 분배의 효과는 테스트 시간 분포(긴 테스트 몇 개가 있는지)와 샤드 수에 좌우되는데, 이 분포는 저장소마다 다르다. 비교를 공개할 동기가 있는 쪽은 테스트 분할 기능을 파는 CI 업체뿐이라, 독립 기관이 같은 묶음에 세 방식을 돌려 공개할 이유가 약하다. 그래서 공개된 것은 한 회사의 전후 수치(Pinterest)와 업체 문서뿐이다.
    - [대체 지표] 이론 상한 (해석, 스케줄링 교과서의 일반 결과 — 이번에 원문을 열지는 않음): 샤드 N개의 완료 시간은 `max(전체 테스트 시간 ÷ N, 가장 긴 테스트 하나의 시간)`보다 짧아질 수 없다. Pinterest가 쓴 "예상 시간이 긴 순으로 정렬 → 가장 덜 찬 샤드에 배정"은 스케줄링 이론에서 LPT(Longest Processing Time first)라 부르는 방식이다. Graham(1969)이 이 방식의 완료 시간이 최적의 4/3배를 넘지 않음을 보였다고 알려져 있다. 그래서 시간 기반 분할의 효과는 "최적에 가깝다"로 쓸 수 있지만, 파일 수 분할은 이런 보장이 없다. 한계: 이론은 예측 시간이 정확하다고 가정한다. 실제로는 기록이 낡았거나 flaky 재실행으로 부풀려지면(위 도구 문서) 보장이 깨진다.
    - [대체 지표] 실측: Pinterest 전후 수치(위, InfoQ 정리)를 유일한 공개 실측으로 쓴다. 자기 저장소에서 비교하려면 같은 커밋에서 분할 방식만 바꿔 가장 느린 샤드 시간과 샤드 간 편차를 나란히 기록한다.
  - (2026-12-11 5차 보강, 브라우저 열람) **Pinterest 원문 확인(A)** — Pinterest Engineering, "Slashing CI Wait Times: How Pinterest Cut Android Testing Build Times by 36%+"(Medium, 페이지 표기 2025-11-10) — https://medium.com/pinterest-engineering/slashing-ci-wait-times-how-pinterest-cut-android-testing-build-times-by-36-feb6ff121d91 . 사용자 요청으로 사용자 브라우저에서 읽기 전용으로 열었다.
    - **비교 기준 정정**: 원문은 세 단계를 거쳤다. ① Firebase Test Lab(FTL)에서 패키지 단위 분할, ② 자체 플랫폼 MVP(2024-12)에서 "uniform round-robin split by test count", ③ 실행 시간 기반 분할. 36%·55%는 ②의 정렬판과 ③을 **같은 시점에 나란히 돌린** 비교다: "we ran two builds in parallel … Compared with sorted count-based sharding, runtime-aware sharding reduced the slowest shard from 863s to 392s (−54.6%), lowered average shard time from 400.1s to 303s (−24.3%), and cut total build time by about nine minutes (−36%)." 위 InfoQ 요약의 "패키지 이름으로 나누던 것 → 시간 기반" 연결은 틀렸다. 왜 중요한가: 패키지 분할보다 이미 나은 개수 기준 분할 대비로도 36%가 나왔다는 뜻이라, 시간 기반 분할의 효과를 과대평가한 것이 아니라 오히려 기준선이 더 강했다.
    - **원문 안의 세 측정은 조건이 다르다**(한 숫자로 섞지 말 것): (a) 첫 시험 실행 — 라운드로빈 가장 느린 샤드 522초·가장 빠른 샤드 246초(차이 276초) → 시간 기반 p90 지표로 차이 28초(5.6분 대 5.1분), "CI 피드백 약 9분 → 약 5.5분". (b) 요약(TL;DR) — 가장 빠른·느린 샤드 차이 "597 seconds to just 130 seconds". (c) 위의 병렬 비교 863→392초. 그리고 ②의 개수 기준 분할 시절 "across 17 shards we saw P90 runtimes from roughly 8.8 to 13 minutes".
    - **왜 개수 기준이 실패했나(원문)**: 샤드 하나 안에서 에뮬레이터 여러 대가 병렬로 돈다. 6개 테스트 예에서 개수로 나누면 한 샤드가 10분(6+4분이 한 에뮬레이터에 몰림), 다른 샤드가 4분이 되고, 시간순 정렬 뒤 라운드로빈으로 나눠도 8분 대 10분으로 여전히 한쪽이 빌드를 붙잡는다. 그래서 단위를 "테스트 개수"가 아니라 "벽시계 시간"으로 바꿨다.
    - **알고리즘과 이유(원문)**: 평균 실행 시간 내림차순 정렬 + 테스트별 고정 준비 비용을 더하고, min-heap으로 가장 먼저 끝날 에뮬레이터에 배정한다. 원문이 직접 "This is the classic Longest Processing Time (LPT) rule for identical machines: it isn't guaranteed to be optimal"이라 적고, 최적해는 "NP-hard and impractical at our scale", LPT는 O(N log N + N log M)이라 커밋마다 돌릴 만큼 빠르다고 했다. 위 4차의 Graham 4/3 보장은 원문에 없다(교과서 결과로 남김).
    - **대체 규칙(원문)**: "During Metro outages, the sharding mechanism automatically falls back to a round‑robin algorithm"(시간 데이터 시스템 장애 시 라운드로빈), "When a test has no historical data, assume the worst case — for example, assign it the maximum expected runtime"(새 테스트는 최악값 가정), "prefer averages to p90s because flakiness inflates tail metrics and misbalances shards"(flaky 재시도가 꼬리 지표를 부풀리므로 계획에는 평균). 위 도구 문서의 콜드 스타트 규칙(파일 크기·개수 균등, [검색 요약])과 달리 이쪽은 원문 근거가 있다.
    - **외부 테스트 플랫폼을 떠난 이유(원문)**: FTL은 실행마다 준비 시간 5~6분이 들어 빌드 시간의 50% 넘게 차지했고, 2023년 초부터 인프라 불안정으로 "one to two times per week"·"three to four hours of downtime" 동안 모든 머지가 멈췄다. 7절의 "CI가 멈추면 배포도 멈춘다"와 같은 구조다.
    - 여전히 B인 것: 독립 기관이 같은 묶음에 세 방식을 돌린 비교는 없다. 다만 (c)는 같은 시점 병렬 실행이라, 한 회사 안에서 "개수 기준 대 시간 기반" 두 방식의 같은 조건 비교로는 쓸 수 있다.
- **출처**: CircleCI case study "Toss"; toss.tech 검색 결과 [검색 요약]

---

## 4. 아티팩트와 재현성

### 4-1. Build once, deploy many: 한 번 빌드한 것을 승격한다

- **현장에서는**: dev, staging, prod마다 따로 빌드하지 않는다. 한 번 빌드한 이미지(같은 digest)를 환경마다 설정만 바꿔 **승격(promote)**한다.
- **왜**: 환경마다 다시 빌드하면 그 사이에 의존성 해석, 베이스 이미지, 빌드 도구 버전이 달라질 수 있다. 그러면 "staging에서 검증한 것"과 "prod에 나간 것"이 다른 바이너리가 되고, staging 테스트는 prod를 보증하지 못한다. 12-Factor는 빌드·릴리스·실행 단계를 엄격히 나누라고 한다. 릴리스는 "추가만 되는 원장이고 만든 뒤엔 바꿀 수 없다", 모든 릴리스에는 고유 ID가 있어야 한다.
- **토스 사례와의 차이**: 토스 모노레포 글은 서비스 × 환경(dev/staging/live)별로 빌드를 따로 돌린다. 프론트엔드는 환경 변수가 번들에 박히는 경우가 많아서 환경별 빌드가 흔하다. 이 경우 승격 모델의 보증이 약해진다는 점을 알고 선택해야 한다(토스 글에 이유는 나오지 않음, 추론).
- **출처**: 12factor.net, Build, release, run; toss.tech, monorepo-pipeline

### 4-2. `latest` 금지, digest 고정

- **현장에서는**: 배포 매니페스트에 `image: app:latest`를 쓰지 않는다. 의미 있는 버전 태그와 함께, 가능하면 `image@sha256:...` digest로 고정한다.
- **왜**: 태그는 다른 이미지로 옮겨 붙을 수 있지만 digest는 이미지 내용의 해시라 바뀌지 않는다. 쿠버네티스 문서의 설명: 태그를 쓰면 레지스트리 쪽 태그가 바뀌었을 때 **같은 Deployment 안에 옛 코드와 새 코드 파드가 섞일 수 있다**. 노드마다 언제 이미지를 당겼는지가 다르기 때문이다. `latest`는 지금 무엇이 돌고 있는지 추적하기 어렵고 롤백도 어렵다.
- **숫자/근거**: 쿠버네티스 문서 원문: "You should avoid using the `:latest` tag when deploying containers in production as it is harder to track which version of the image is running and more difficult to roll back properly."
  - `imagePullPolicy`를 생략했을 때 기본값은 이미지 참조 모양에 따라 정해진다(문서 "Default image pull policy" 절, 2026-12-11 확인). digest를 쓰면 `IfNotPresent`, 태그가 `:latest`이면 `Always`, 태그를 생략하면 `Always`, `:latest`가 아닌 태그면 `IfNotPresent`다. `IfNotPresent`는 노드에 같은 이름의 이미지가 있으면 다시 당기지 않는다.
  - 함정: 이 값은 객체를 **처음 만들 때 한 번** 정해지고, 나중에 태그를 바꿔도 따라 바뀌지 않는다. 문서 예시대로, `:latest`가 아닌 태그로 만든 Deployment를 나중에 `:latest`로 바꿔도 pull 정책은 `Always`로 바뀌지 않는다. 그러면 노드마다 캐시에 남은 옛 `latest`를 그대로 쓴다. 위의 "옛 코드와 새 코드 파드가 섞이는" 문제가 생기는 경로다.
  - [수정 기록 2026-12-11] 이전 판은 "pull 정책을 명시하지 않으면 워크로드 객체의 기본값은 `IfNotPresent`"라고만 적었다. 원문 확인 결과 태그 모양에 따라 기본값이 다르므로 위처럼 고쳤다.
- **출처**: Kubernetes Docs, Images(kubernetes/website 저장소의 `content/en/docs/concepts/containers/images.md` 원문으로 확인)

### 4-3. lock 파일과 `npm ci`

- **현장에서는**: CI에서는 `npm install` 대신 `npm ci`를 쓴다(다른 생태계도 같은 원리로 `--frozen-lockfile` 류를 쓴다).
- **왜**: `npm install`은 범위 지정(`^1.2.0`)에 맞는 새 버전을 받아 lock 파일을 고칠 수 있다. 그러면 같은 커밋도 빌드한 날에 따라 결과가 달라진다. `npm ci`는 lock 파일이 없으면 실패하고, `package.json`과 lock이 다르면 에러로 멈추고, 매니페스트를 절대 수정하지 않는다. "개발자가 lock 파일 갱신을 빠뜨렸다"는 사실이 CI에서 바로 드러난다.
- **left-pad와의 연결**: 2016년 left-pad 사고 때 `left-pad`와 똑같은 기능의 1.0.0이 10분 만에 다시 올라왔다. 그래도 `0.0.3`을 정확히 요구하던 의존 체인(babel, atom 등)은 계속 깨졌다. 버전 고정은 재현성을 주지만, 고정한 그 버전이 사라지면 대체재가 있어도 못 쓴다. 그래서 고정과 미러(5-4)를 같이 한다.
- **출처**: npm Docs, `npm ci`; npm Blog, "kik, left-pad, and npm"

### 4-4. 아티팩트 보관 비용과 정리 정책

- **현장에서는**: CI 아티팩트와 로그는 보관 기간을 줄이고, 레지스트리 이미지는 "배포된 적 있는 것 + 최근 N개"만 남기는 정리 규칙을 둔다.
- **왜**: PR마다 이미지와 테스트 리포트가 쌓이면 저장 비용이 선형으로 는다. 반대로 너무 빨리 지우면 사고 조사나 롤백 때 필요한 이미지가 없다. 그래서 "운영에 나간 digest는 오래, 나머지는 짧게"로 나눈다.
- **숫자/근거**: GitHub Actions의 아티팩트·로그 기본 보관 기간은 **90일**이다. 공개 저장소는 1~90일, 비공개 저장소는 1~400일로 바꿀 수 있다. 워크플로 실행을 지우면 그 실행의 아티팩트도 지워진다.
  - **단가 (GitHub Actions 과금 문서, 2026-12-11 확인)**: 포함량을 넘는 저장 공간은 아티팩트(GitHub Packages와 공유) **GB당 월 $0.25**, Actions 캐시 **GB당 월 $0.07**이다. 포함량은 아티팩트가 플랜별로 Free 500MB, Pro 1GB, Team 2GB, Enterprise Cloud 50GB이고, 캐시는 저장소당 10GB다.
  - **함정: 지워도 이번 달 요금은 안 줄어든다.** 저장 요금은 GB-시간 단위로 매시간 쌓인다. 문서 예시대로 10GB를 10일 두고 11일째 지우면 그달 청구는 2,400 GB-시간이다. 지우면 앞으로의 과금만 멈춘다. 그래서 정리 정책은 사후 청소가 아니라 처음부터 보관 기간(`retention-days`)으로 걸어 두는 쪽이 싸다.
  - 레지스트리(ECR·GHCR 등)별 정리 기능과 비용은 이번에 확인하지 않았다. 국내 사례로 하이퍼커넥트는 직접 만든 빌드 캐시를 EFS에 두면서 7일간 접근 없는 파일을 저렴한 IA 클래스로 옮겨 정리 작업 없이 비용을 줄였다(8-1).
- **보안 관점**: 로그에 시크릿이 찍혔다면(6-1) 보관 기간이 곧 노출 기간이다.
- **출처**: GitHub Docs, 조직의 아티팩트·로그 보관 기간 설정; GitHub Docs, Workflow artifacts 개념; GitHub Docs, GitHub Actions billing; 하이퍼커넥트 테크 블로그 "모두의 Github Actions 3편"

---

## 5. 공급망과 외부 의존

### 5-1. Docker Hub pull rate limit

- **현장에서는**: CI에서 Docker Hub를 익명으로 당기지 않는다. 인증하거나, 사내 레지스트리 또는 pull-through 캐시(처음 요청 때 외부에서 받아 저장해 두고 다음부터 직접 주는 프록시)를 앞에 둔다.
- **왜**: 익명 pull은 **IP 기준**으로 제한된다. 호스티드 CI는 IP를 공유하니 남의 사용량까지 같이 센다(1-7). 한도에 걸리면 HTTP 429로 빌드가 실패한다. 코드 문제가 아니라 외부 의존 때문에 배포가 막히는 것이다.
- **숫자/근거** (현재 Docker 문서)
  - 6시간당 익명 100회(IPv4 주소 또는 IPv6 /64 단위), 개인 인증 200회, Pro/Team/Business는 공정 사용 범위 안에서 무제한.
  - 멀티아키텍처 이미지는 **아키텍처마다 1회**로 센다. HEAD 요청으로 한도를 확인하는 것은 세지 않고 GET은 센다. 현재 문서는 "Version checks do not count towards pull rate limits"라고 적는다.
- **정책 변천 (공식 원문 기준, 2026-12-11 확인)**
  | 시점 | 익명 | 무료/개인 인증 | 유료 | 세는 방법 |
  |---|---|---|---|---|
  | 2020-11-02 시행 (Docker 블로그 2020-10-30) | 6시간당 100회 | 6시간당 200회 | Pro·Team 면제 | manifest GET 최대 2회를 pull 1회로 봄. 멀티아키 이미지는 manifest 요청 2번이 1회 pull. HEAD는 안 셈 |
  | 2024-12 문서 개정 (아카이브 2024-12-15) | 시간당 10회 (IP당) | 시간당 40회 | 무제한 + 월 pull 할당(Pro 25K·Team 100K·Business 1M) | "버전 확인과 그 결과 다운로드"를 pull로 정의, **버전 확인은 사용량 과금에 안 셈**, 멀티아키는 아키텍처마다 1회 |
  | 2025-02 연기 발표 | 시간당 10회 | 시간당 100회로 상향 | — | 시행일을 2025-03-01 → 2025-04-01로 미룸 |
  | 2025 철회 (Docker 블로그, 게시일 2025-02-21 표시) | **6시간당 100회 유지** | **6시간당 200회 유지** | 2025-04-01부터 유료 무제한(공정 사용) | pull 사용량 과금은 전면 취소, 저장 공간 과금은 무기한 연기 |
  - 2020년 시행은 단계적이었다. 11월 2일 오전 9~10시(태평양 시간)에 한 시간 동안 한도를 걸어 보고, 그 뒤 6시간당 5,000회부터 몇 주에 걸쳐 최종치(100/200)까지 내렸다.
  - 이 Docker 블로그 글은 게시일이 2025-02-21로 찍혀 있지만 본문은 "We did not enforce the Docker Hub rate limit changes previously scheduled for April 1, 2025"라고 과거형으로 적는다. 4월 이후 갱신된 글로 보인다. 같은 글에서 Docker는 앞으로의 한도 변경은 "at least 6 months in advance" 공지하겠다고 했다. 시간당 10회 계획은 시행되지 않았지만, 2024-12~2025-03 사이에 쓰인 글·답변에는 이 숫자가 "현재 한도"로 남아 있으니 인용할 때 날짜를 확인해야 한다.
- **2020년 당시 [경험담]**: 2020년 11월 제한이 처음 시행될 때 HN에서는 "이미 최신 이미지가 있어도 pull로 센다"(physicsguy), "새 버전 확인만 해도 센다는 게 정신 나간 일"(franga2000)이라는 불만이 나왔다. 계산도 나왔다: "6시간 100회면 3분에 한 번꼴"(barumi). 미러 구축은 "보기보다 어렵다"(jacques_chester)는 댓글도 있었다. 2020년 정의는 "manifest URL에 대한 GET"을 pull로 셌으니, 이미 받은 이미지라도 `docker pull`이 manifest를 GET하면 세졌다. "버전 확인은 안 센다"는 문구는 2024-06 아카이브 문서에는 없고 2024-12-15 아카이브 문서부터 보인다. **정책이 그 사이에 바뀐 것**이 맞다. 글을 쓸 때 날짜를 명시해야 한다.
- **우회책의 한계** [원문 확인]: GitLab은 2020-10-30 블로그에서 "For Shared Runners on GitLab.com we utilize Google's Docker Hub images mirror"라서 GitLab.com 공유 러너 작업은 영향이 없다고 공지했다. Google 문서는 mirror.gcr.io가 "frequently-accessed" 이미지만 캐시하고, 거기서 받는 pull은 Docker Hub 한도에 안 세지만 "there is no guarantee that a particular image will remain cached for an extended period of time"이라고 적는다. 자주 안 쓰는 이미지는 결국 Docker Hub로 간다.
- **출처**: Docker Docs, Docker Hub usage/pulls(현재 및 웹 아카이브 2024-06·2024-12·2025-04 사본); Docker Docs, download-rate-limit(웹 아카이브 2020-11 사본); Docker 블로그, "What you need to know about upcoming Docker Hub rate limiting"(2020-10-30, 웹 아카이브 사본); Docker 블로그, "Revisiting Docker Hub Policies: Prioritizing Developer Experience"(2025-02-21); The Register, 2025-02-22(연기·수치 조정 보도); HN item 24979463; GitLab 블로그, "Mitigating the impact of Docker Hub pull requests limits"(2020-10-30); Google Cloud Docs, Pull cached Docker Hub images

### 5-2. 패키지 레지스트리는 영원하지 않다: left-pad (2016)

- **현장에서는**: 빌드가 공용 레지스트리에 실시간으로 의존하면, 남이 패키지를 내리는 것만으로 내 빌드가 깨진다고 보고 대비한다.
- **경과**: 패키지 이름 분쟁 끝에 작성자가 `left-pad`를 포함한 패키지 273개를 내렸다(2016-03-22 오후 2:30경, 태평양 시간). npm에는 분당 수백 건의 실패가 쏟아졌다. npm은 백업에서 원래 `0.0.3`을 복구했고, 장애는 **2.5시간** 이어졌다. 이후 npm은 다른 패키지를 깨뜨리는 unpublish를 어렵게 만들고, 버려진 이름에는 자리 표시용 패키지를 두는 정책을 도입했다.
- **교훈**: 11줄짜리 함수도 공급망이다. 버전 고정만으로는 부족하고, 내가 쓰는 버전을 내가 통제하는 저장소에 보관해야 한다.
- **출처**: npm Blog, "kik, left-pad, and npm"

### 5-3. 메인테이너 탈취: event-stream (2018)

- **현장에서는**: 새 의존성을 추가할 때만 보는 게 아니라, **기존 의존성의 소유자가 바뀌거나 새 하위 의존성이 추가되는 것**도 감시한다.
- **경과**: 공격자는 사회공학으로 `event-stream`의 관리 권한을 넘겨받았다. 3.3.6 버전(2018-09-09)에 `flatmap-stream` 0.1.1을 의존성으로 추가했고, 2018-11-26에 발견됐다. 페이로드는 비트코인 지갑 Copay의 **릴리스 빌드 스크립트**에서만 동작해 100 BTC 또는 1,000 BCH 이상 지갑의 키를 훔치도록 만들어졌다. 다른 환경에서는 아무 일도 하지 않았다.
- **왜 탐지가 어려웠나**: 페이로드는 AES로 암호화되어 **테스트 픽스처처럼 보이는 파일**에 숨어 있었다. 복호화 키는 그 모듈을 불러오는 패키지의 npm `description`이었다. 그래서 목표 패키지 안에서만 풀렸다. 이 "테스트 파일에 숨긴 페이로드" 패턴은 2024년 xz-utils에서도 다시 나온다.
- **출처**: npm Blog, "Details about the event-stream incident"

### 5-4. 빌드 과정 자체를 노린 공격: xz-utils (2024, CVE-2024-3094)

- **현장에서는**: "git 저장소 소스"와 "배포된 릴리스 tarball(압축 소스 묶음)"이 같다고 가정하지 않는다. 가능하면 저장소에서 직접 빌드하거나 둘을 대조한다.
- **경과**: xz 5.6.0과 5.6.1에 백도어가 들어갔다. 난독화된 스크립트가 **릴리스 tarball에만** 있는 `m4/build-to-host.m4`에 들어 있어서 git 저장소에는 보이지 않았다. 이 스크립트가 `configure` 끝에서 실행되어, 저장소에 커밋된 **테스트용 바이너리 파일 두 개**(`bad-3-corrupt_lzma2.xz`, `good-large_compressed.lzma`)에서 페이로드를 꺼내 liblzma 빌드를 바꿨다. 주입 조건도 까다로웠다. x86-64 Linux, glibc, GCC와 GNU ld, 그리고 **Debian이나 RPM 패키지 빌드 중**일 때만 동작했다.
- **발견 경위**: Andres Freund가 sshd 로그인의 CPU 사용과 valgrind 오류를 이상하게 여겨 추적했다. 그의 측정에서 SSH 접속 시도가 백도어 전 약 0.3초에서 약 0.8초로 늘어 있었다. 성능 이상 하나가 공급망 사고를 잡은 셈이다.
- **CI 운영 교훈**: 테스트 픽스처 바이너리는 리뷰에서 아무도 안 본다. 빌드 스크립트가 테스트 디렉터리의 파일을 읽는 것은 이상 신호다. 배포판 패키지 빌드 환경에서만 동작하는 코드는 개발자 CI에서 재현되지 않는다.
- **출처**: oss-security 메일링 리스트, Andres Freund 보고(2024-03-29)

### 5-5. CI 액션 탈취: tj-actions/changed-files (2025, CVE-2025-30066)

- **현장에서는**: GitHub Actions의 서드파티 액션은 `@v45` 같은 태그가 아니라 **전체 커밋 SHA**로 고정한다. 주석으로 버전을 남기고(`uses: owner/action@<sha> # v45.0.7`), 고정값 갱신은 Dependabot이나 Renovate PR로 받는다.
- **왜**: 태그는 움직일 수 있다. 공격자는 이 액션의 여러 버전 태그를 **악성 커밋 하나로 다시 가리키게** 바꿨다. `@v44`로 쓴 저장소는 코드를 한 줄도 안 바꿨는데 다음 실행부터 악성 코드를 돌렸다. 커밋 SHA는 내용의 해시라 옮길 수 없다.
- **경과와 숫자**
  - 2025-03-14~15에 활성화됐고 45.0.7 이하가 영향받았다. 수정 버전은 46.0.1이다. 이 액션을 쓰는 저장소는 2만 3천 개가 넘었다.
  - 악성 코드는 파이썬 스크립트를 받아 Runner Worker 프로세스 **메모리를 긁어 시크릿을 찾고**, base64로 인코딩해 **Actions 로그에 출력**했다. 로그가 공개된 저장소에서는 시크릿이 그대로 공개됐다. base64로 감싼 탓에 자동 마스킹(6-1)도 통하지 않았다.
  - 탐지는 StepSecurity의 Harden-Runner가 `gist.githubusercontent.com`으로 나가는 예상 밖 아웃바운드 연결을 잡아내며 이뤄졌다. 러너의 **송신 트래픽 감시**가 실제로 사고를 잡은 사례다.
- **[경험담] (HN 298개 댓글 스레드)**
  - werrett: "안전한 건 커밋 해시뿐이다." 침해된 액션을 계속 쓰는 건 "공격자가 오늘 밤 다시 안 돌아오길 바라는 것"이다.
  - arianvanp: 액션은 Composite일 수 있고 **다른 액션을 다시 부를 수 있다**. 내 워크플로에서 SHA로 고정해도 그 액션 내부의 `uses:`가 태그면 뚫린다(전이 의존성).
  - 0rzech: 고정값 갱신을 봇에 맡기면 결국 같은 공격에 노출된다. 봇이 악성 SHA로 갱신 PR을 올리고 사람이 대충 승인하면 끝이다.
  - frenchtoast8: 로그가 공개된 워크플로에서만 악용 가능했다. 사내 비공개 저장소는 이 노출을 피했다.
  - arionmiles: 조직 단위로 허용 액션 목록을 둘 수 있다.
- **GitHub 문서의 현재 권고**: SHA 고정은 백도어 위험을 줄인다. SHA를 고를 때는 **fork가 아니라 원래 저장소의 커밋인지 확인하라**고 적는다. 2026년 12월 기준 보안 문서는 "The best measure is to lock your workflow dependencies with a lockfile"이라고 하고, 이 방식이 "the strongest protection available, and supersedes SHA pinning for repositories that adopt it"라고 적는다.
- **워크플로 의존성 lockfile (GitHub Docs "Workflow dependency lockfiles", 2026-12-11 확인)**
  - 파일은 저장소의 `.github/workflows/actions.lock`이다. 손으로 고치지 않고 GitHub CLI 확장 `gh actions-lock`으로 만든다. 워크플로를 하나씩 또는 한꺼번에 편입할 수 있다.
  - 내용은 두 부분이다. `workflows`는 편입된 워크플로마다 쓰는 액션 목록이고, `dependencies`는 참조마다 `ref`(해석 출발점인 태그·브랜치), `commit`(실제로 돌 커밋), `owner_id`·`repo_id`(출처 저장소의 숫자 ID)를 기록한다. 같은 저장소 안의 **전이 액션 의존성**까지 덮는다. 5-5의 arianvanp 지적(Composite 액션 안의 태그 참조)을 겨냥한 설계다.
  - 실행 시점에 숫자 ID로 "이름 뒤의 저장소가 잠글 때와 같은지" 확인한다. 잠긴 커밋은 기록된 브랜치나 태그에서 도달 가능해야 하고, **fork에만 있는 커밋이나 그 브랜치·태그에서 더 이상 도달할 수 없는 커밋은 실행 때 거부**된다. 위 "SHA가 fork의 것이 아닌지 확인하라"는 권고를 사람이 아니라 실행기가 검사하는 셈이다.
  - 한계: 재사용 워크플로 호출(`jobs.<job_id>.uses`)은 고정하지 않으니 전체 SHA로 따로 고정해야 한다. 입력 파라미터, 시크릿, 러너 이미지 같은 다른 빌드 입력은 통제하지 않는다. 재사용 워크플로는 호출하는 쪽이 아니라 정의된 저장소의 lockfile이 덮는다.
  - lockfile을 쓰는 저장소는 워크플로 파일에 SHA를 박을 필요가 없고, 편입된 워크플로에 대해서는 "Require actions to be pinned to a full-length commit SHA" 정책도 충족한 것으로 본다.
  - 문서에는 출시 시점, 프리뷰/정식 여부, 플랜별·GHES 제공 여부가 적혀 있지 않다. 글에 쓸 때는 "2026-12 기준 문서에 있음"으로만 쓴다.
- **출처**: GitHub Advisory GHSA-mrrh-fwg8-r2c3; HN item 43367987; GitHub Docs, Security hardening; GitHub Docs, Workflow dependency lockfiles(https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles)

### 5-6. CI 도구 업체 자체가 뚫리는 경우: Codecov (2021), CircleCI (2023)

- **Codecov Bash Uploader (2021)**
  - 현장에서는: CI에서 `curl ... | bash`로 받는 스크립트는 체크섬을 검증하거나, 버전이 고정된 사본을 쓴다.
  - 왜: Codecov의 Docker 이미지 생성 과정에 실수가 있어 자격 증명이 새어 나갔고, 공격자가 업로더 스크립트에 **CI 환경 변수와 git remote를 외부로 보내는 한 줄**을 넣었다. 2021-01-31부터 04-01까지 간헐적으로 108번의 창이 열려 있었다. 한 고객이 GitHub에 있는 체크섬과 다운로드한 스크립트가 다르다는 것을 알아채며 발견됐다. Codecov는 체크섬 검증을 했다면 영향이 없었을 수 있다고 안내했다.
  - 교훈: CI의 환경 변수는 그 단계에서 실행되는 모든 코드에 보인다. 커버리지 업로드 같은 "부가" 단계에 배포 자격 증명이 보일 이유가 없다.
- **CircleCI (2022-12~2023-01)**
  - 경과: 직원 노트북의 악성코드가 2FA를 거친 SSO **세션 쿠키**를 훔쳤다. 공격자는 운영 접근 토큰을 만들 수 있는 권한을 타고 들어가 고객 환경 변수, 토큰, 키를 빼냈다. 저장 시 암호화돼 있었지만 **실행 중인 프로세스에서 암호화 키를 추출**했다.
  - CircleCI의 권고: 모든 시크릿 교체, "가능한 곳은 OIDC 토큰을 써서 장기 자격 증명을 CircleCI에 저장하지 말 것", IP 범위 제한, 민감한 작업은 셀프호스티드 러너로.
  - 교훈: CI에 저장한 시크릿의 안전은 **CI 업체의 보안 수준**에 묶인다. 시크릿을 아예 저장하지 않는 OIDC(6-3)가 근본 대책으로 꼽히는 이유다. 사고가 나면 "무엇을 교체해야 하는지 목록"이 있어야 몇 시간 안에 대응할 수 있다.
- **출처**: about.codecov.io, Security update; circleci.com, Jan 4 2023 incident report

### 5-7. 미러·프록시 레지스트리

- **현장에서는**: npm, PyPI, Maven, Docker Hub 앞에 사내 프록시 레지스트리를 둔다(Artifactory, Nexus, 클라우드 레지스트리의 pull-through cache, GitLab Dependency Proxy 등). 2020년 Docker Hub 제한 직후 GitLab은 Dependency Proxy를 무료 등급으로 옮긴다고 발표했다(HN 제목으로만 확인).
- **왜**
  1. 외부 레지스트리 장애나 rate limit을 흡수한다(5-1).
  2. 패키지가 지워져도 내 사본이 남는다(5-2).
  3. "어떤 패키지가 어디서 들어왔는지" 감사 지점이 생긴다.
- **[경험담]**: HN franga2000은 베이스 이미지를 사내 레지스트리(GitLab)에 두고 CI 서버에 pull 캐시를 둔다고 했다. jacques_chester는 미러가 "보기보다 어렵다"고 했다. 미러도 운영 대상이고, 미러가 죽으면 모든 빌드가 같이 죽는다.
- **트레이드오프**: 프록시는 장애 지점을 외부에서 내부로 옮길 뿐 없애지는 않는다. 프록시의 디스크, 인증서, 상류 인증 정보 만료가 새로운 사고 원인이 된다(정량 근거 없음, 운영 상식 수준).
- **출처**: HN item 24979463, 24985779(제목)

### 5-8. SBOM과 서명(cosign)

- **용어**: SBOM(Software Bill of Materials)은 결과물에 들어간 구성 요소 목록이다. cosign은 Sigstore 프로젝트의 컨테이너 서명 도구다.
- **현장에서는**: 이미지를 **digest 기준으로** 서명하고, 배포 단계(어드미션 컨트롤러 등)에서 "우리 CI의 어떤 워크플로가 서명했는지"까지 검증한다. 키를 관리하지 않으려고 OIDC 기반 키리스(keyless, 짧게 쓰고 버리는 키로 서명하고 신원은 OIDC 토큰으로 증명) 서명을 쓴다.
- **왜**: 태그에 서명하면 태그가 옮겨 갔을 때 의미가 없다. 서명 검증에서 "누가"를 확인하지 않으면 아무 서명이나 통과한다.
- **한계 (사례로 확인됨)**: Ultralytics 사고(2-4)에서 악성 버전은 **정상 Trusted Publishing 증명을 단 채로** PyPI에 올라갔다. 서명과 출처 증명은 "이 CI가 만들었다"를 보증할 뿐, "이 CI가 오염되지 않았다"까지 보증하지는 못한다. Adnan Khan이 지적한 "캐시를 쓰는 릴리스 빌드는 SLSA L3가 아니다"도 같은 맥락이다.
- **숫자/근거**: Sigstore 문서는 Google, GitHub, Microsoft OIDC로 인증해 단명 키로 서명할 수 있다고 적는다. 예시는 digest 참조(`@sha256:`)를 쓴다. 검증 플래그(`--certificate-identity` 등)는 해당 페이지에 없어서 이번에 확인하지 못했다.
- **출처**: docs.sigstore.dev, Signing containers; blog.yossarian.net; adnanthekhan.com

---

## 6. CI 비밀값(시크릿)

### 6-1. 로그에 시크릿이 찍히는 경로

- **현장에서는**: "GitHub가 마스킹해 주니까 괜찮다"고 믿지 않는다. 시크릿은 JSON 덩어리 하나에 몰아 넣지 않고 값마다 따로 등록한다. 시크릿에서 파생된 값(서명한 JWT, base64 인코딩한 값)도 따로 마스킹 등록한다.
- **왜**: 마스킹은 **문자열이 정확히 일치할 때만** 동작한다. 변형되면 못 잡는다.
- **숫자/근거 (GitHub 문서)**
  - "시크릿 값이 변형되는 방법이 여러 가지라 자동 마스킹은 보장되지 않는다."
  - JSON, XML, YAML 덩어리로 시크릿을 감싸지 말고 개별 시크릿을 만들라. 덩어리 안의 일부 값이 찍히면 못 가린다.
  - 시크릿에서 만든 값(예: 서명한 JWT)도 "정식으로 시크릿으로 등록"해야 한다. 인코딩과 변환에도 똑같이 적용된다.
- **실제 사례**: tj-actions 사고에서 악성 코드는 시크릿을 **base64로 두 번 인코딩해** 로그에 찍었다. 마스킹을 우회하고 공개 로그로 유출한 것이다(5-5).
- **찍히는 흔한 경로 (운영 경험 정리, 개별 출처 없음)**: 디버그 모드(`set -x`)로 명령 전체 출력, 실패한 HTTP 요청이 헤더를 덤프할 때, `env` 출력, 오류 메시지에 연결 문자열 포함, 테스트 리포트 아티팩트에 설정 파일이 같이 업로드될 때.
- **출처**: GitHub Docs, Security hardening; GitHub Advisory GHSA-mrrh-fwg8-r2c3

### 6-2. fork PR과 `pull_request_target`

- **현장에서는**: fork에서 온 PR의 코드를 시크릿이 있는 맥락에서 실행하지 않는다. `pull_request_target`은 PR에 라벨을 다는 일처럼 **PR 코드를 체크아웃하지 않는** 작업에만 쓴다.
- **왜**: `pull_request` 트리거는 fork PR에서 시크릿을 주지 않고 읽기 전용 토큰으로 돈다. `pull_request_target`은 **대상 저장소 권한**으로 돌아서 시크릿과 쓰기 토큰을 가진다. 여기서 PR 코드를 체크아웃해 `npm install`이나 테스트를 돌리면, 공격자가 PR에 넣은 `postinstall` 스크립트나 테스트 코드가 그 권한으로 실행된다.
- **숫자/근거 (GitHub Security Lab)**
  - "`pull_request_target`으로 트리거된 워크플로는 대상 저장소에 쓰기 권한이 있다." 시크릿에도 접근한다.
  - 시크릿을 안 건드려도 읽기·쓰기 토큰이 메모리에 있고, `actions/checkout`의 `persist-credentials` 기본값이 `true`라서 이후 단계의 어떤 코드든 **디스크에서 토큰을 읽을 수 있다**.
  - 권장 구조: 권한 없는 `pull_request` 워크플로가 빌드하고 결과를 아티팩트로 남긴다 → 권한 있는 `workflow_run` 워크플로가 댓글 달기 같은 쓰기만 한다. 이때 아티팩트도 신뢰할 수 없는 데이터로 다룬다.
  - "safe to test" 라벨 방식은 승인 **후에** 공격자가 새 커밋을 푸시하는 경쟁 조건이 있어서 임시방편일 뿐이다.
  - 수정한 뒤에도 열려 있는 PR은 옛 워크플로로 돌 수 있으니 닫거나 rebase한다.
- **실제 사례**: Ultralytics(2024-12)는 `pull_request_target` + 브랜치 이름에 넣은 셸 명령 치환(`${{ github.head_ref }}`가 따옴표 없이 셸에 들어감)으로 뚫렸다.
- **스크립트 주입 방어**: 문서 권고는 `${{ }}` 표현식을 셸 스크립트에 직접 넣지 말고 **중간 환경 변수**로 넘기는 것이다.
- **출처**: GitHub Security Lab, "Preventing pwn requests"; GitHub Docs, Security hardening; blog.yossarian.net

### 6-3. OIDC로 장기 키 없애기

- **현장에서는**: CI에 `AWS_ACCESS_KEY_ID` 같은 장기 키를 저장하지 않는다. CI가 작업마다 발급받는 OIDC 토큰을 클라우드가 신뢰하도록 설정해 단명 자격 증명을 받는다.
- **왜**: 저장된 키는 CI 업체 침해(CircleCI), 액션 침해(tj-actions), 로그 유출로 언제든 새어 나갈 수 있다. 새어 나가면 교체하기 전까지 계속 유효하다. OIDC 자격 증명은 **그 작업 하나에서만 유효하고 자동으로 만료**된다. 교체 작업 자체가 없어진다.
- **함정**
  - **신뢰 조건이 느슨하면 소용없다**: `sub` 클레임(예: `repo:org/repo:environment:prod`)으로 저장소, 브랜치, 환경을 좁히지 않으면 조건에 맞는 아무 워크플로나 클라우드 권한을 얻는다. 흔한 실수는 와일드카드로 조직 전체를 허용하는 것이다.
  - **subject 형식 변경** [OIDC reference 원문 확인 2026-12-11]: **2026-07-15 이후 만든 저장소**는 소유자 ID와 저장소 ID가 들어간 불변(immutable) 기본 subject 형식을 쓴다. 형식은 `repo:OWNER@OWNER-ID/REPO@REPO-ID:ref:refs/heads/BRANCH`이고, 문서 예시는 `repo:octo-org@123456/octo-repo@456789:ref:refs/heads/main`(이전 형식은 `repo:octo-org/octo-repo:ref:refs/heads/main`)이다.
    - 왜 바꿨나: 이름만 들어간 subject는 저장소를 지우고 같은 이름으로 다시 만들거나 이름이 넘어가면 같은 신뢰 조건을 통과할 수 있다. 숫자 ID를 넣으면 이름이 같아도 다른 저장소는 걸러진다(문서의 "immutable"이라는 이름에서 읽히는 의도, 문서에 이 설명 문장은 없음).
    - 영향 범위: 2026-07-15 이전 저장소는 opt-in 하지 않으면 이전 형식을 유지한다. opt-in은 조직 또는 저장소 단위로 OIDC 설정 UI나 REST API로 한다. **2026-07-15 이후 이름을 바꾸거나 이전(transfer)한 저장소도 새 형식으로 바뀐다.** 오래된 저장소라도 이름을 바꾼 날부터 클라우드 쪽 신뢰 정책이 안 맞을 수 있다는 뜻이다. "새 저장소에서만, 또는 이름 바꾼 저장소에서만 OIDC가 안 된다"면 이걸 먼저 의심한다.
    - GitHub Enterprise Server는 이번 변경에 포함되지 않는다.
  - 커스텀 속성 클레임은 관리자가 켜고 저장소에 값이 있어야 나타난다.
- **출처**: GitHub Docs, OpenID Connect 개념 문서; CircleCI incident report; GitHub Docs, OpenID Connect reference "Immutable subject claims" 절(https://docs.github.com/en/actions/reference/security/oidc)

### 6-4. 권한 최소화: `GITHUB_TOKEN`

- **현장에서는**: 조직 기본값을 읽기 전용으로 두고, 필요한 작업에서만 `permissions:` 블록으로 올린다.
- **왜**: 침해된 액션이나 주입된 코드가 할 수 있는 일은 그 작업의 토큰 권한까지다. 쓰기 토큰이 있으면 저장소에 커밋하고, 태그를 옮기고, 릴리스를 올릴 수 있다. 읽기 토큰이면 피해가 훨씬 작다.
- **숫자/근거**: GitHub 문서는 "`GITHUB_TOKEN`에 필요한 최소 권한만 주도록 하라"고 하고, 저장소 contents 기본값은 읽기 전용으로 두라고 권한다.
- **출처**: GitHub Docs, Security hardening

---

## 7. CI 자체가 장애 지점일 때

### 7-1. CI가 죽으면 배포도 죽는다

- **현장에서는**: 배포를 CI 워크플로로만 트리거하는 팀은 GitHub Actions나 GitLab.com이 죽으면 핫픽스도 못 낸다. 그래서 CI 밖에서 돌릴 수 있는 **긴급 배포 경로(break-glass)**를 문서로 만들고 정기적으로 연습한다.
- **왜**: CI가 배포 경로의 단일 장애 지점(SPOF)이 된다. 장애 시간은 우리가 통제할 수 없다.
- **숫자/근거**
  - GitHub 월간 가용성 보고서는 2025-08~2026-10 사이 매달 2~10건의 사고를 보고했다. 2026년 4월 보고서에 Actions 관련 사고가 두 건 있다. 4/23에는 데이터센터 DNS 문제로 약 1시간 27분 동안 워크플로 상태 갱신이 늦어지고 **배포가 일시적으로 막혔다**. 4/27에는 검색 계층이 약 6시간 30분 동안 포화돼 Actions를 포함한 의존 서비스가 간헐적으로 실패했다. 원인은 60만 개 넘는 IP에서 온 익명 스크래핑 트래픽이었다.
  - [경험담] 2026-08-06 Actions 장애(githubstatus 기준 "역대 두 번째로 긴 major outage"라는 HN 제목): 댓글 체감 시간은 "거의 4시간", "3시간 기다림", "5~8시간"으로 엇갈렸다. 한 댓글은 "그 달 6번째 사고"라고 적었다. peterldowns: "배포를 못 하는 건 엄청난 운영 리스크다." jubilanti: "깨진 링크 하나 고치는 빌드를 3시간째 기다린다." Arubis: "GitHub Actions가 핵심 경로에 도그푸딩하지 말아야 할 이유가 되어 간다."
  - **2026-08-06 장애의 공식 기록** (GitHub 가용성 보고서 2026년 8월, 2026-09-09 게시, 원문 확인 2026-12-11): 15:22 UTC 시작, 보고서 머리글 기준 지속 10시간 42분(영향 요약에는 "approximately 9 hours"로 적혀 서로 다르다). 최소 74개 조직에서 워크플로가 시작되지 않거나, 중간에 실패하거나, 대기열에 묶였고 Copilot 코딩 에이전트·Pages·Dependabot까지 번졌다. 원인은 배포 내용물이 아니라 **배포 과정**이었다(롤백해서 내용물이 무고함을 확인). 롤아웃 중 파드 교체로 한 사이트의 용량이 줄면서 나머지가 과부하됐고, 서비스 메시 사이드카가 스로틀링·재시작하며 캐시·DNS·API 오류가 났다. 여기에 잠재 버그가 겹쳐 러너가 취소된 작업을 집어 재시도하면서 적체가 커졌다. 일부 셀프호스티드 러너는 수동 복구가 필요했고 일부 이벤트는 다시 트리거해야 했다. 후속 조치에 "ARC 러너 자동 복구"가 들어 있다. HN 체감 시간("거의 4시간"~"5~8시간")이 엇갈린 건 조직마다 영향 시간이 달랐기 때문으로 보인다.
  - 같은 달 8/26에도 Actions 실행 시작 장애가 있었다(15:11 UTC부터 약 2시간 50분, 386개 조직 영향, 정점에서 분당 실행 시작의 5분의 1 이상이 실패·지연). 공유 DB가 이미 한계 근처일 때 이벤트가 몰렸고, 자동 서킷 브레이커가 없었다. 셀프호스티드 러너를 써도 **작업 배정은 GitHub 쪽 서비스**라서 이런 장애는 피할 수 없다는 점이 중요하다.
  - GitLab.com 2017-01-31 장애: 약 18시간 다운, 약 6시간치 DB 데이터 유실. 백업 5종이 모두 제대로 동작하지 않았다(pg_dump 버전 불일치로 S3가 비어 있었고, 실패 알림 메일은 DMARC 때문에 거부됐다). CI 장애 사례로 직접 연결되지는 않지만, 호스티드 CI 플랫폼도 이런 사고를 낸다는 근거다.
- **출처**: GitHub 가용성 보고서 목록과 2026년 4월·8월 보고서; HN item 49198302, 49203184; GitLab postmortem(2017-02-10)

### 7-2. break-glass 경로를 어떻게 만드나 (경험담 위주)

- **현장에서는**
  1. **CI는 수동 절차를 자동화한 것이어야 한다**: [경험담] rozenmd: "CI는 원래 있던 수동 절차를 자동화한 것이어야 한다. 바로 이런 때를 위해서." major505: "수동 배포 워크플로를 정해 두고 **정기적으로 테스트하라**."
  2. 배포 스크립트를 CI YAML 안에 인라인으로 쓰지 않고 저장소 안의 스크립트(`./deploy.sh`)로 둔다. CI는 그 스크립트를 부를 뿐이다. 그래야 사람이 노트북이나 배스천(bastion, 운영망 진입용 중계 서버)에서 같은 스크립트를 돌릴 수 있다. HN에서 Jenkinsfile Runner처럼 파이프라인을 CI 밖에서 돌리는 도구도 언급됐다.
  3. 긴급용 자격 증명은 평소에 안 쓰는 별도 경로(비밀번호 관리자, 승인 절차가 있는 금고)에 두고, 쓰면 알림이 가고 사후 교체한다. [경험담] plonk: "자격 증명은 비밀번호 관리자에 둘 수 있다."
  4. 이미 빌드된 아티팩트(digest)를 재배포하는 경로와 새로 빌드해야 하는 경로를 구분한다. 롤백은 레지스트리와 클러스터만 살아 있으면 CI 없이 할 수 있어야 한다. 4-1의 build once 원칙이 여기서 효과를 낸다.
  5. 보조 CI(self-hosted GitLab, Woodpecker 등)로 옮겨 탈 수 있게 해 둔다. [경험담] random_savv: 일부 액션을 자체 호스팅 Woodpecker로 옮겼다. yoyohello13: GitLab을 자체 호스팅하는데 "싸진 않지만 한 번도 안 죽었다." Waterluvian: 전환 방법을 위키 페이지로 써 두겠다.
- **왜**: break-glass는 안 쓸 때 썩는다. 자격 증명이 만료되고, 스크립트가 CI 전용 환경 변수에 의존하게 되고, 아는 사람이 퇴사한다. 정기 연습이 없으면 장애 당일에 처음 써 보게 된다.
- **반대 리스크**: break-glass는 CI가 강제하는 검사(테스트, 서명, 승인)를 우회하는 길이다. 남용하면 공급망 통제가 무력해진다. 사용 기록과 사후 검토가 필수다(정량 근거 없음).
- **출처**: HN item 31579862, 49198302

---

## 8. 국내 사례 정리

| 회사 | 내용 | 숫자 | 출처 상태 |
|---|---|---|---|
| 토스 (프론트엔드 모노레포) | 서비스 × 환경별 독립 작업 병렬화, 저장소를 미리 구운 일일 베이스 이미지, SSR standalone 이미지 | 배포 6개 30분→약 6분, 체크아웃 36분→22초, 이미지 4GB→약 200MB | 원문 확인 |
| 토스 (TUBA 사내 도구) | 메모리 부족으로 직렬화된 빌드, Next 제거(next-polyfill) | 2시간 15분, 빌드 시간 약 86% 감소 | 원문 확인 |
| 토스 (CircleCI 사례) | Jenkins에서는 병렬 테스트가 어려웠고, 동시성·테스트 분할 도입 | 15~20분→약 2분, 하루 배포 최대 70회 | 업체 고객 사례 |
| 토스 (토스닥터) | 실패를 자동 진단하고 recoverable 여부를 판정, 검증 스텝에서는 유사 매칭 금지 | 1,375개 리그레션 케이스 3주 만에 자동화, 거짓 성공이 5스텝 연쇄된 사례 | 원문 확인 |
| 뱅크샐러드 (모바일) | 주간 릴리스 트레인, GitHub Actions를 트리거로 쓰고 자체 Mac에서 빌드·테스트, 점진 배포 약 5% | "모바일 앱은 새 버전을 배포하면 되돌릴 수 없다" → 롤백 대신 배포 중단 + 핫픽스 | 원문 확인 |
| 우아한형제들 (라이더스 모바일, 2018) | Jenkins를 Docker로 정의, Release 대신 Debug 빌드를 배포한 실수를 계기로 CI/CD 도입 | 배포 1회당 apk 5개·주소 3곳 | 원문 확인(오래된 글) |
| 쿠팡 (모바일 앱 CI/CD 2.0) (5차) | Mac mini 물리 팜 → AWS EC2(macOS 포함), Git 레퍼런스 리포, 피처 브랜치 커밋마다 정적 분석, 병렬화, 처리량 기반 오토스케일링 | 하루 3천 건+ 빌드, 빌드 45%↓, 정적 분석 77%↓, 최대 대기 1시간→15분 미만, AWS 비용 16%↓ | 원문 확인(5차, 브라우저 열람) |
| 토스 (Slash 22 빌드·배포 발표) (5차) | 모노레포 partial clone, CI 베이스 이미지에 저장소 미리 복제, zero-install, 서비스별 Docker 레이어 최소화 | 알파 배포 하루 150회+, 클론 7초·빌드 배포 1분 20초 안 | [발표] 영상 자동 자막(5차) |
| 네이버 (D2, 2011) (5차) | 빌드 단계에서 금칙어·설정 중복·미선언 태그·환경 간 설정 참조를 검사해 빌드를 실패시키는 Maven 플러그인 | 수치 없음(사례 4건) | 원문 확인(5차, 브라우저 열람) |

- **토스닥터에서 CI로 옮길 만한 판단**: 검증(`then`) 단계에서 "비슷한 요소"를 눌러 통과시키면 **거짓 성공**이 된다. 실제로 5개 스텝이 연쇄로 거짓 성공한 적이 있어서 검증 스텝에서는 유사 매칭을 금지했다고 한다. 자동 복구나 재시도를 넣을 때 "통과시키는 방향"의 관용은 검증 단계에서 빼야 한다는 교훈이다. flaky 재시도(3-3)와 같은 구조의 문제다.
- **뱅크샐러드에서 CI로 옮길 만한 판단**: 되돌릴 수 없는 배포(모바일 스토어)에서는 롤백 대신 점진 배포와 중단 능력이 안전장치다. 서버 쪽 build once(4-1)와 대비되는 사례로 쓸 수 있다.
- **찾지 못한 것 (2026-12-11 재시도 후)**: 카카오, LY(라인), 쿠팡, 네이버 D2, 무신사의 CI 빌드 시간 단축기는 이번에도 원문을 찾지 못했다. 각 블로그의 RSS·사이트맵·태그 페이지를 열어 봤지만 최근 글 목록에 해당 주제가 없었고(카카오 태그 페이지는 클라이언트 렌더링이라 목록이 비어 보임), 웹 검색 한도가 소진돼 과거 글은 찾지 못했다. 당근·29CM·하이퍼커넥트·우아한형제들 글은 찾아서 8-1에 추가했다.
  - (2026-12-11 3차 보강) 무신사·LINE(현 LY) 글은 찾았다(8-2). 쿠팡은 "Improving the CI/CD pipeline for mobile app development"(Medium, 2022-07)를 찾았으나 Medium이 403이라 본문을 열지 못했다(검색 결과 요약상 물리 장비→EC2 이전, 서비스별 오토스케일링 그룹). 네이버 D2는 웹 검색 3회로도 해당 글이 나오지 않았다.
  - (2026-12-11 4차 보강) **네이버 D2·쿠팡은 [종결: 이 환경에서 읽을 수 있는 공개 원문 없음]**
    - 네이버 D2: d2.naver.com은 글 목록과 본문을 스크립트로 불러오는 페이지이고, 이번에는 WebFetch 자체가 거부됐다("unable to fetch from d2.naver.com"). `site:d2.naver.com` 한정 웹 검색(배포·장애·롤백·모니터링)은 결과 0건이었다. 검색 색인에 본문이 잘 잡히지 않는 구조라 검색으로도 찾기 어렵다. NAVER ENGINEERING DAY는 네이버 보도자료상 "사내 개발 행사"로 2016년부터 열렸고 내부 개발자 대상 행사다(navercorp.com 보도자료 seq=29305·29508·30041, 검색 결과 요약으로 확인 [검색 요약]). 발표 자료가 정적 문서로 따로 공개되는 경로는 찾지 못했다. 그래서 네이버의 CI·배포 수치는 공개 경로로 확인할 수 없다.
    - 쿠팡: 엔지니어링 블로그가 Medium에 있어 이 환경에서 403이고, 국내 재게시처(theteams.kr 쿠팡 페이지)도 403이었다. 국내 언론 검색("쿠팡 엔지니어 인터뷰 배포 횟수 CI/CD")에는 채용 공고 요건(쿠버네티스·도커 기반 CI/CD, Terraform 배포 자동화)만 나왔다. 회사가 배포 빈도·빌드 시간을 보도자료로 내지 않는 구조라 언론에도 수치가 없다.
    - [대체 지표] 국내 대형 서비스의 CI 수치는 이 절의 토스·하이퍼커넥트·당근·29CM·우아한형제들·무신사·LINE 원문으로 대신한다. 쿠팡 모바일 CI 글은 제목·날짜(2022-07)만 확인된 상태로 두고 본문 수치는 인용하지 않는다.
    - → (2026-12-11 5차 보강) 위 종결 중 쿠팡·네이버 D2는 **A로 바뀌었다**. 403·접속 거부는 이 작업 환경의 자동 수집기 문제였고, 사용자 요청으로 사용자 브라우저에서 읽기 전용으로 열자 두 곳 모두 본문이 읽혔다. "공개 원문이 없다"가 아니라 "자동 수집기로는 못 읽는다"였던 것이다. 아래 8-3.

### 8-3. 쿠팡·네이버 D2·토스 발표 (2026-12-11 5차 보강, 브라우저 열람)

#### 쿠팡: 물리 Mac 팜을 클라우드로 옮긴 모바일 CI/CD 2.0

- 출처: 쿠팡 엔지니어링, "쿠팡 이커머스 앱의 CI/CD 파이프라인을 개선하다"(한국어판, Medium 페이지 표기 2022-08-04, "본 포스트는 영문으로도 제공") — https://medium.com/coupang-engineering/%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%95%B1-ci-cd-%ED%8C%8C%EC%9D%B4%ED%94%84%EB%9D%BC%EC%9D%B8-%EA%B0%9C%EC%84%A0%ED%95%98%EA%B8%B0-baee27b944f5 . 3차의 "2022-07"은 영문판 검색 결과 요약 값이라 [검색 요약]으로 남긴다. 한국어판 페이지 바이라인에는 "Aug 4, 2022"가 찍혀 있다.
- 출발점: "매일 3천건 이상의 빌드를 수행하고 매주 신규 버전의 앱을 릴리스". 초기(2020) 파이프라인은 Mac mini 물리 서버 위에서, 개인 포크의 피처 브랜치 → 수동 QA → PR → RC 브랜치 병합 순서였고 체크아웃·컴파일·정적 분석·유닛 테스트·자동화 테스트를 "수동으로 시작"해야 했다.
- 문제로 든 것과 이유: 코드가 커서 다운로드에 시간이 낭비됨, 고정된 물리 머신이라 자동 확장 불가, 보안 정책 강화로 "오피스의 네트워크 환경과 프로덕션 환경을 엄격히 분리", 원격 근무 전환으로 물리 머신 현장 점검이 어려워짐.
- 해결 6가지: ① 빌드 머신마다 미러 Git 저장소를 두는 **Git 레퍼런스 리포지토리**(전체를 매번 받지 않으려고), ② PR 때가 아니라 서버 쪽 피처 브랜치 커밋마다 도는 멀티 브랜치 파이프라인에서 **정적 분석을 앞당김**(코드 프리즈 직전에 blocker가 몰리던 문제), ③ 의존성 없는 작업 병렬화, ④ 2020년 출시된 macOS EC2로 2021년 Android·iOS 파이프라인 전체를 AWS 프로덕션 존으로 이전, ⑤ 빌드 에이전트 모니터링(CPU·IOPS·남은 디스크·네트워크 지연, 온라인/오프라인 노드 수, 유휴 실행자 수, 작업·대기열별 소요 시간, 대기열 크기, 작업 실패율, HTTP 2xx/4xx/5xx 비율), ⑥ 오토스케일링.
- 스케일 판단 규칙(원문): "처리량 = 처리된 작업의 개수 / 시간의 단위", "처리량이 임계치보다 낮으면 CI 시스템이 병목 상태에 이르러 스케일 아웃이 필요"하다고 해석하고, 근무 지역별 시간대와 근무 시간이 겹치는 엔지니어 수 증감도 고려했다. 패밀리 서비스는 배포 환경을 공유하되 "서비스들 간의 상호 작용을 줄이기 위해 각 서비스 별 분리된 오토 스케일링 그룹"을 쓴다.
- 결과("CI/CD 2.0 출시 한달 후 대시보드" 기준): 18개 풀스택 팀 협업 소요 시간 5% 절약, 빌드 타임 45% 감소, 정적 코드 분석 시간 77% 감소, CI 잡 최대 대기시간 1시간 → 15분 미만, 신규 빌드 에이전트 추가 시간 2시간 절약, 오토스케일링으로 AWS 비용 16% 감소, "9x 트래픽 지원 가능".
- 남은 것(원문): "macOS 빌드 에이전트의 경우 기술적 어려움으로 인해 수동으로 스케일링" — iOS 오토스케일링은 PoC 중. 왜 쓸모 있나: 1-5·1-6(러너 확장과 대기열)을 읽을 때, macOS 러너는 리눅스 러너처럼 탄력적으로 늘리기 어렵다는 국내 실례가 된다.
- 한계: 절대 빌드 시간·대기열 길이 같은 전후 원값은 없고 비율만 있다. 측정 기간이 출시 한 달 뒤 한 시점이다.

#### 네이버 D2: 운영 배포 뒤에야 터지던 실수를 빌드에서 막기 (2011)

- 출처: 네이버 D2, "maven-precheck-plugin, 배포 시 장애를 감지하는 방법"(2011-12-23) — https://d2.naver.com/helloworld/1241
- 계기가 된 사례 4건(원문): 사내 개발 서버를 참조하는 이미지, 테스트하려고 바꿔 둔 개발 DB·API 주소가 그대로 운영 배포, 선언부 없이 복사된 커스텀 태그가 페이지 소스에 노출, WebWork 패키지 이름이 겹쳐 잘 안 쓰던 기존 페이지가 500. 공통점은 "운영 서버에 배포한 후에야 문제가 발견"됐고 "문제를 알고 있는 개발자가 사전에 확인하는 것을 제외하면 마땅한 재발 방지 대책 또한 없다"는 것.
- 해결: 빌드 단계에서 ① 금칙어 정규식(`http://(svn|local|dev|test)` 등), ② 같은 이름 패키지 중복(뒤에 선언된 것만 유효해 **런타임 예외조차 나지 않는** 경우), ③ 선언되지 않은 커스텀 태그, ④ real 설정이 dev/test 설정의 IP를 참조하는지 교차 검사를 해서 `BuildFailureException`으로 빌드를 멈춘다. 배포 시스템의 빌드 단계에 넣으면 "배포 자체를 실행할 수 없는 상태가 되므로 문제가 있는 코드의 운영 서버 배포를 기계적으로 막을 수 있다".
- 왜 쓸모 있나: "운영 배포 전에 기계적으로 막는 빌드 게이트"의 이른 국내 사례다. 운영 환경 ACL이 개발 DB 접근을 막고 있으면 스테이징에서 잡히지만 그렇지 않으면 발견까지 오래 걸린다고 적어, 게이트가 네트워크 격리의 보완책임을 보여 준다. 한계: 2011년 글이고 수치가 없다. 저자 스스로 "모든 실수를 찾아내는 마법의 도구는 아니다"라고 적었다.

#### 토스 Slash 22: 하루 150회 넘는 배포에서 빌드 1분의 무게 [발표]

- 출처: 토스 SLASH 22 DevOps 생산성 발표 영상(YouTube `2IE68SDTYvI`)의 자동 자막. 글·슬라이드가 아니라 자막이므로 [발표]로 표시하고, 자막 오인식이 의심되는 숫자는 따로 적는다.
- 배포 빈도: "알파에 배포를 매일 150회 이상", 라이브 배포 "35회 이상"(02:00 전후). 그래서 "빌드 시간을 1분 아낄 때마다 매일 2시간 30분 이상을 아낄 수" 있다고 계산했다(빌드 3분 × 150회 = 하루 7.5시간).
- 클론을 줄인 방법과 이유: 모노레포 커밋이 2만 3천 개. 얕은 클론(shallow clone)은 커밋 이력이 잘려 "파일 수정 사항을 분석해서 필요한 서비스만을 배포"하는 방식이 깨지므로 쓰지 않았다. 대신 partial clone(`--filter=blob:none`)으로 커밋은 전부 받고 파일은 체크아웃에 필요한 것만 받는다(자막의 git 버전 표기는 오인식 의심). CI 베이스 이미지에 저장소를 미리 복제해 두어 매일 바뀐 파일만 받게 했다.
- 의존성·이미지: Yarn Berry zero-install로 클론만 하면 의존성 설치가 거의 끝나게 했고(node_modules는 파일 수가 많아 I/O가 길고 캐시가 안 됐다), 병목이던 이미지 업로드·노드 pull 네트워크 시간을 줄이려고 서비스마다 달라지는 Docker 레이어를 최소화했다(같은 해시 레이어는 레지스트리·노드에 캐시되기 때문).
- 최종 상태(15:18–15:26): "ci에 레포지토리 클론은 7초 안에", "빌드 배포 과정은 1분 20초 안에". 개선 전 수치는 자막에서 앞뒤가 맞지 않아(복제 10초 + 서버 실행 60초인데 "합쳐 2분이 훌쩍 넘었다") 인용하지 않는다.
- 2-8의 토스 블로그 수치(체크아웃 36분 → 22초)와는 출처·시점이 다르다(블로그 글 대 2022 발표). 두 값을 하나로 섞지 않는다.
- **얕은 클론을 두고 토스의 두 출처가 엇갈린다**: 2-8의 블로그 글은 히스토리를 얕은 클론(50, 1,000 커밋)으로 유지하고 "1,000 커밋이면 변경 계산에 충분하다"고 적었고, 이 발표는 얕은 클론이 변경 파일 분석을 깨뜨려 쓰지 않았다고 말한다. 깊이를 충분히 주면 되는지, 아예 쓰지 말아야 하는지는 변경 계산의 기준 커밋이 얼마나 멀리 있는지에 달렸다 **(해석)**. 그래서 9절 9번("얕은 클론")에 단서를 달았다.

### 8-2. 국내 사례 3차 보강 (2026-12-11 3차 보강, 원문 확인)

- **무신사 Retail Platform QA, "Retail Platform QA 자동화 여정"(2026-09-03)** — https://techblog.musinsa.com/retail-platform-qa-%EC%9E%90%EB%8F%99%ED%99%94-%EC%97%AC%EC%A0%95-027ceba7fd6d (무신사 기술 블로그 RSS 본문으로 열람)
  - 수치: 매주 정기 배포 전 회귀 테스트가 "하루 꼬박" 걸리던 것을 "자동화된 범위 기준으로 30분"으로 줄였다. 커버리지가 다 찬 상태는 아니라고 스스로 밝혔다.
  - 판단과 이유:
    - 스모크와 회귀를 분리했다. "모든 테스트를 매번 돌리면 너무 느리기" 때문이다.
    - Playwright 워커 단위 병렬 실행에서 worker-scoped fixture로 **워커당 로그인 1회**만 하고 세션을 공유했다. 테스트마다 Okta 로그인을 반복하면 전체 시간이 늘기 때문이다. 병렬화할 때 공유 준비 비용을 워커 단위로 묶는 패턴이다(3-7).
    - Slack 봇으로 개발자·PM이 직접 테스트를 돌리게 했다. "배포 병목이 QA 한 명에서 팀 전체로 분산"됐다고 적었다.
  - 한계로 적은 것: UI 테스트는 "본질적으로 불안정"해 Playwright auto-wait·retry로 "어느 정도 해소했지만 완벽히 없애기는 어렵다", 그래서 실패 알림이 오면 재현 여부부터 확인하는 문화를 심었다. flaky 재시도(3-3)와 같은 결론이다. Socket Mode 봇은 6시간마다 GitHub Actions로 재시작하는데, 재시작 직전 명령은 유실될 수 있는 구조적 한계가 남았다고 적었다.
- **LINE(현 LY), "PIPE: 더 나은 개발자 경험을 제공하기 위한 CI/CD"(2022-05-03)** — https://engineering.linecorp.com/ko/blog/pipe-ci-cd-with-runtime/
  - 만든 이유: 기존 솔루션들이 "통합돼 있지 않았고, 개발자들에게 열려 있지 않았기" 때문이다. 기본 브랜치에 변경이 생기면 린트·단위 테스트 뒤 스테이지 환경까지 배포한다.
  - 설계 선택과 이유: Tekton(완전 자동화와 선언적 파이프라인 정의라는 두 기준), GitHub Actions 문법 차용(개발자가 이미 익숙해 자체 DSL보다 낫다), 빌드 노드와 개발자 워크로드 노드 분리(빌드가 CPU·메모리를 많이 써서 다른 워크로드에 영향을 주지 않게), 물리 장비 사용(가상 장비 노드에서 non-ready·장애가 잦았던 경험).
  - 배포 시간·사용 팀 수 같은 운영 수치는 글에 없다.

### 8-1. 국내 사례 추가 (2026-12-11 원문 확인)

#### 하이퍼커넥트: 같은 머신을 쓰면서도 매번 지우던 캐시 (React Native iOS 빌드, 2022-01)

- **현장에서는**: Android 빌드는 약 1분 30초인데 iOS 빌드는 약 7분이 걸렸다. EC2 Mac 인스턴스를 늘 같은 머신으로 썼지만, 빌드할 때마다 저장소를 지우고 다시 clone해서 CocoaPods 의존성(pod)을 매번 새로 설치하고 있었다. `Podfile.lock`의 SHA-256 해시를 폴더 이름으로 삼아 빌드 산출물(DerivedData) 캐시를 머신에 남기고, 해시가 같으면 재사용, 다르면 옛 캐시를 지우고 새로 만들었다.
- **왜**: GitHub Enterprise(서버판)를 써서 `actions/cache`를 쓸 수 없었다. 그래서 2-2와 같은 "lock 파일 해시 = 캐시 키" 원리를 직접 구현했다. Staging과 Production 캐시를 따로 둔 것도 판단이다. Staging은 QA가 자주 확인해서 `Podfile.lock`이 자주 바뀌지만 Production은 덜 바뀌기 때문이다.
- **숫자**: 7분 → 1분 30초, 약 4.5배.
- **출처**: 하이퍼커넥트 테크 블로그, "React Native에서 iOS 빌드 퍼포먼스 최적화"(2022-01-17) — https://hyperconnect.github.io/2022/01/17/rn-ios-build-optimization.html

#### 하이퍼커넥트: 셀프호스티드 러너용 공유 빌드 캐시를 직접 만들기 (2021-12)

- **현장에서는**: Jenkins에서 GitHub Actions(Enterprise)로 옮기면서 AWS 위 셀프호스티드 러너에 EFS(AWS 관리형 NFS)를 마운트해 빌드 캐시 저장소로 썼다. 사내 캐시 액션은 경로·접두어·lock 파일 해시를 받아 작업 끝에 압축해 저장하고, 다음 실행 때 같은 키 또는 **접두어가 같은 가장 최신 캐시**를 복원한다(`actions/cache`의 `restore-keys` 흉내). 저장·복원 로직은 각각 약 60줄의 TypeScript였다.
- **왜**: `actions/cache`는 GHES에서 지원되지 않았다(액션 코드에 GHES면 경고 후 건너뛰는 분기가 있다). 이슈 답변은 "셀프호스티드는 같은 머신에서 캐시를 공유하라"였지만, 작업을 컨테이너에서 돌리면 작업이 끝날 때 캐시가 전부 사라진다. 1-3의 에페메럴 원칙을 지키면 2-6처럼 로컬 캐시가 0이 되는 문제를 외부 공유 스토리지로 푼 사례다.
- **숫자**: EFS 표준 클래스는 도쿄 리전 기준 GB당 월 $0.36이라 1TB를 쓰면 연 $4,320이었다. 쓰지 않는 캐시를 골라 지우는 건 어렵기 때문에, 7일간 접근이 없으면 IA(Infrequent Access) 클래스(GB당 월 $0.0272, 표준의 7%)로 옮기는 수명 주기 정책을 걸었다. 의존성이 바뀌어 한 번 안 쓰이기 시작한 캐시는 다시 쓰일 가능성이 낮다는 판단이다. 결과적으로 "용량 절감을 위한 행동을 아무것도 안 해도 되는 상태"가 됐다고 적었다. (단가는 2021년 글 기준)
- **출처**: 하이퍼커넥트 테크 블로그, "모두의 Github Actions (feat. Github Enterprise) 3편 - Build Cache"(2021-12-21) — https://hyperconnect.github.io/2021/12/21/github-actions-for-everyone-3.html

#### 하이퍼커넥트: 기계를 키워도 안 빨라진 빌드 (TypeScript 백오피스, 2020-12)

- **현장에서는**: 백오피스 배포 시간이 20분에 수렴하자 소스맵·Sentry 연결을 빼고, 최소화(minify) 병렬 프로세스를 늘리고, 빌드 머신을 4코어에서 8코어로 올렸다. 효과는 "미미"했다. `speed-measure-webpack-plugin`으로 플러그인별 시간을 재 보니 CRA 템플릿의 타입 검사 플러그인(`fork-ts-checker-webpack-plugin`)이 대부분을 먹고 있었다. 이걸 끄고 `tsc`로 타입 검사를 하게 바꿨다.
- **왜**: 그 플러그인의 증분 컴파일은 빌드마다 변경·의존 파일을 다시 파악하는 전처리 비용이 들고, 프로젝트가 커질수록 그 비용이 "안 바뀐 파일을 다시 컴파일하지 않아 아끼는 시간"보다 커져 오히려 느려졌다. `tsc`는 `.tsbuildinfo` 파일에 상태를 남겨 그 비용을 줄인다. 하드웨어를 키우기 전에 **단계별 시간을 먼저 재야 한다**는 교훈이다.
- **숫자**: 플러그인을 끄자 15분을 웃돌던 빌드가 2분대로 줄었다. 글은 전체로 "빌드 퍼포먼스 8배 이상 향상"이라고 적었다.
- **출처**: 하이퍼커넥트 테크 블로그, "TypeScript 빌드 최적화"(2020-12-14) — https://hyperconnect.github.io/2020/12/14/typescript-build-optimization.html

#### 당근: ARC 러너의 "Queued" 문의를 데이터로 답하기 (2026-11)

- **현장에서는**: 당근 SRE팀 딜리버리 파트는 쿠버네티스 위 ARC로 전사 셀프호스티드 러너를 운영한다. 가장 자주 받은 문의는 "GitHub Action이 Queued 상태로 실행되지 않아요"였다. ARC 기본 메트릭으로는 러너를 기다리는 작업 수와 대기 시간, 어떤 작업이 어느 러너 파드에서 도는지를 알 수 없어서, GitHub 상태 페이지 공지를 기다리거나 추측해야 했다. 그래서 exporter를 세 부분으로 만들었다. (1) EphemeralRunner와 러너 파드 이름이 같다는 점을 이용해 파드에 저장소·작업 이름을 붙이는 Collector, (2) 조직 `workflow_job` 웹훅으로 대기 작업을 세는 Webhook, (3) 웹훅 상태를 S3에 스냅샷으로 남기는 StateStore. 인터넷에 노출된 Webhook에는 S3 권한을 주지 않으려고 저장은 사내망 StateStore에만 맡겼다.
- **왜**: 웹훅은 ARC 리스너를 거치지 않고 GitHub에서 직접 오므로, 리스너가 고장 나도 대기열은 보인다. 1-6의 "CI가 느리다는 불만의 상당수는 대기 시간"을 관측 가능하게 만든 것이다. 일정 시간 이상 기다리는 작업 수가 임계치를 넘거나 러너 수가 `maxRunners`의 90%에 닿으면 알림을 보낸다.
- **숫자 (운영 중 장애)**: 어느 날 "오래 기다리는 작업 72개" 알림이 울렸지만 실제로는 몇 시간 전에 끝난 작업이었다. 진행 중 작업·완료 표시(tombstone)·중복 제거용 ID·스냅샷 복원 유효기간을 기본 6시간짜리 TTL 하나로 관리하다 보니 스냅샷이 8MiB 상한에 닿아 저장이 멈췄고, 메모리 한도 0.2GB를 넘은 파드가 OOMKilled된 뒤 **2시간 44분 전 스냅샷에서 작업 상태 16,097개**를 복원했다. 그중 진행 중 작업은 175개뿐이었다. TTL을 데이터별로 나누자(진행 중 6시간, tombstone 1시간(현재 3시간), 중복 제거 10분, 스냅샷 복원 유효 10분) 스냅샷이 8MiB에서 약 0.66MiB로 줄었다. CI를 관측하는 도구도 그 자체로 운영 대상이라는 사례다.
- **출처**: 당근 테크 블로그(Medium), "GitHub Actions 모니터링의 빈칸: Exporter로 ARC Runner 관측하기"(2026-11-17) — https://medium.com/daangn/github-actions-%EB%AA%A8%EB%8B%88%ED%84%B0%EB%A7%81%EC%9D%98-%EB%B9%88%EC%B9%B8-exporter%EB%A1%9C-arc-runner-%EA%B4%80%EC%B8%A1%ED%95%98%EA%B8%B0-cbe1a46a9e71 (Medium RSS 피드 본문으로 읽음)

#### 29CM: 린트를 캐시했더니 린트가 무뎌졌다 (iOS 증분 빌드, 2025-01)

- **현장에서는**: 모듈화를 진행하면서 Xcode 빌드 단계의 SwiftLint가 증분 빌드마다 모든 모듈을 다시 검사해 시간을 먹었다. Run Script의 "Based on dependency analysis" 옵션과 입력 파일 목록(xcfilelist)을 이용해 master 대비 바뀐 파일이 있는 모듈에서만 SwiftLint가 돌게 했다. 그랬더니 경고·오류 발견에 시차가 생겨 master에 머지된 뒤 다른 개발자가 경고를 발견하거나, 가끔은 컴파일을 깨는 린트 오류 때문에 급히 고치는 PR을 올려야 했다. 결국 GitHub Actions에 danger-swift로 **변경 파일만 검사하는 린트 CI**를 따로 붙여 메웠다.
- **왜**: 로컬 캐시는 속도를 주지만 검사의 "항상성"을 깬다. 글은 이 현상이 일상화되면서 "팀 차원에서 린트에 대한 민감도가 점점 줄어드는 현상"이 생겼다고 적었다. 빠른 로컬 경로와 빠짐없는 CI 경로를 나눠 맡긴 구조다.
- **숫자**: SwiftLint 순수 소요가 M1~M3 Pro 맥북 기준 15~30초에서 1~2초로 줄었다.
- **출처**: 29CM 테크 블로그(Medium), "SwiftLint 캐싱을 통한 Incremental Build 최적화하기"(2025-01-22) — https://medium.com/29cm/swiftlint-%EC%BA%90%EC%8B%B1%EC%9D%84-%ED%86%B5%ED%95%9C-incremental-build-%EC%B5%9C%EC%A0%81%ED%99%94%ED%95%98%EA%B8%B0-c68c8fe7ae96 (Medium RSS 피드 본문으로 읽음)

#### 우아한형제들: 켜져만 있던 린트를 다시 일하게 (ESLint → oxlint, 2026-12)

- **현장에서는**: 프로젝트 3개를 묶은 모노레포에서 ESLint 전체 검사가 2분 넘게 걸려 자주 돌리기 어려웠다. 켜진 규칙 280개를 실제 설정 계산으로 세어 보니 225개는 위반이 한 건도 없었다. 규칙을 "린트만·린트+AI 룰·AI 룰로 이동·포매터·삭제"로 나누고(160·27·17·6·70개), oxlint로 옮겼다. 기존 위반은 기록 파일에 남겨 두고 **새 위반만 커밋 훅과 CI에서 막는** 방식으로 error 승격을 했다.
- **왜**: `warn`으로 둔 규칙은 커밋을 막지 못해 위반이 줄지 않고 쌓였다. 느린 검사는 자주 안 돌리게 되고, 안 막는 검사는 무시된다. 3-3의 "재시도로 덮기"와 같은 구조로, 검사가 신호를 잃는 경로다. ESLint 자체를 병렬화해 보는 것으로는 부족했다. 파일 4,549개 기준 스레드 1개 59.3초, 4개 52.0초, `auto` 79.1초로 오히려 느려졌다.
- **숫자**: ESLint는 2분 넘게 걸리고 메모리를 5GB 넘게 썼다. oxlint 전환 후 30초 남짓(그중 oxlint 자체 규칙은 1초 남짓), 지금은 모든 프로젝트 검사가 20초 남짓이다. error 규칙 182개에 남은 기존 위반은 18건이다.
- **출처**: 우아한형제들 기술블로그, "켜져만 있던 린트가 다시 일하게 되기까지: ESLint에서 oxlint로"(2026-12-01) — https://techblog.woowahan.com/28843/

- **8-1에서 CI로 옮길 공통 판단**: 캐시 키는 lock 파일 해시(하이퍼커넥트 두 사례)로, 캐시 정리는 사람이 아니라 수명 주기 정책으로(하이퍼커넥트 EFS), 하드웨어 증설 전에 단계별 계측부터(하이퍼커넥트 TypeScript), 로컬 캐시로 생긴 검사 공백은 CI가 메운다(29CM), 느리거나 안 막는 검사는 결국 무시된다(우아한형제들), 대기열은 관측해야 답할 수 있다(당근).

---

## 9. 해보지 않으면 모르는 것 (25개)

1. **같은 러너 이름이라도 비공개 저장소에서는 사양이 절반이다.** GitHub 표준 Linux 러너는 공개 저장소 4CPU/16GB, 비공개 2CPU/8GB다. 오픈소스에서 재 본 빌드 시간은 사내 저장소로 옮기면 그대로 안 나온다. 메모리 부족 같은 새 실패도 생긴다.
2. **같은 키로 다시 저장해도 캐시는 갱신되지 않는다.** GitHub 캐시는 불변이다. 키에 lock 파일 해시를 안 넣으면 처음 캐시가 7일 만료 전까지 계속 쓰인다. 저장소가 활발하면 영원히 남는다.
3. **`npm ci`와 `node_modules` 캐시는 상극이다.** `npm ci`는 시작할 때 `node_modules`를 지운다. 캐시할 대상은 `~/.npm`이다.
4. **기능 브랜치의 첫 빌드는 늘 느리다.** 캐시는 현재 브랜치와 기본 브랜치에서만 읽힌다. 형제 브랜치의 캐시는 못 쓴다.
5. **월요일 아침 첫 빌드가 느린 데는 이유가 있다.** 7일 동안 안 쓴 캐시는 지워진다. 10GB를 넘으면 오래 안 쓴 것부터 지워져서, 큰 캐시를 여러 개 만들면 서로를 밀어낸다.
6. **Dockerfile에서 `COPY . .` 한 줄의 위치가 빌드 시간을 몇 배로 바꾼다.** 레이어 하나가 바뀌면 그 뒤 레이어가 모두 다시 돈다. `.dockerignore`에 로그나 빌드 산출물이 빠져 있으면 매니페스트를 먼저 복사해도 소스 레이어가 매번 깨진다.
7. **에페메럴 러너에서 Docker 레이어 캐시는 기본 0이다.** BuildKit 캐시는 빌더 안에 살기 때문에 러너와 함께 사라진다. 외부 캐시(`--cache-to/--cache-from`)를 따로 설정해야 한다.
8. **한 기계에서 병렬 수를 늘리면 더 느려질 수 있다.** CPU와 메모리를 나눠 쓰면 순차와 비슷해진다(토스). 병렬화는 "다른 기계로 나누기"여야 효과가 난다.
9. **모노레포는 체크아웃 자체가 병목이 된다.** 토스는 체크아웃에 36분이 걸렸다. 빌드 최적화보다 git clone 최적화(미리 구운 이미지, 얕은 클론)가 먼저인 경우가 있다. (2026-12-11 5차 보강) 단, 변경 파일 분석으로 배포 대상을 고르는 저장소에서는 얕은 클론이 그 분석을 깨뜨릴 수 있다. 토스 Slash 22 발표는 그래서 partial clone(`--filter=blob:none`)을 택했다(8-3 [발표]).
10. **flaky는 개수가 아니라 곱셈이다.** 0.1%짜리 테스트 1,000개면 PR의 약 63%가 적어도 한 번 깨진다. 테스트를 추가할수록 CI 신뢰도가 떨어지는 구조다.
11. **큰 테스트일수록 flaky 비율이 급격히 오른다.** Google 수치(2차 인용)로 작은 테스트 0.5%, 큰 테스트 14%다. E2E를 늘리면 flaky 관리 비용이 비례 이상으로 는다.
12. **"고쳤다"는 flaky 수정의 일부는 실제로 안 고쳐져 있다.** Microsoft 연구에서 개발자가 고쳤다고 한 테스트 일부가 실패 빈도를 줄이지 못했다. 수정 후 반복 실행으로 확인하지 않으면 모른다.
13. **flaky의 일부는 진짜 버그다.** Google 엔지니어 댓글에 따르면 안정적이던 테스트가 flaky해진 경우 약 6분의 1은 프로덕션 코드 버그였다. 일괄 재시도는 이걸 같이 지운다.
14. **결과만 숨기는 격리는 새 테스트의 진짜 실패까지 숨긴다.** Slack V1은 이력이 짧은 새 테스트를 flaky로 오판해 진짜 실패가 main에 들어갔다. 테스트를 끄고 담당 팀에 티켓을 보내는 V2로 바꿔서야 main 안정성 96%가 나왔다.
15. **`latest` 태그는 한 Deployment 안에 옛 코드와 새 코드를 섞을 수 있다.** 노드마다 이미지를 당긴 시점이 다르기 때문이다. digest로 고정하면 같은 코드가 돈다는 보장이 생긴다.
16. **Docker Hub 한도는 내 사용량이 아니라 IP의 사용량이다.** 호스티드 CI는 IP를 공유하니 내가 거의 안 당겨도 429를 맞는다. 멀티아키텍처 이미지는 아키텍처 수만큼 센다.
17. **rate limit 정책은 바뀐다.** 2020년에는 이미 받은 이미지 확인도 센다는 불만이 있었지만 현재 문서는 버전 확인을 세지 않는다. "버전 확인은 안 센다" 문구는 2024-12 문서 개정부터 보이고, 그때 발표된 시간당 10회 한도는 2025년에 철회됐다(5-1). 블로그에 수치를 쓸 때는 날짜를 같이 적어야 한다.
18. **태그로 고정한 액션은 고정이 아니다.** tj-actions 사고에서 공격자는 기존 버전 태그를 악성 커밋으로 옮겼다. 내 저장소에서 아무것도 안 바꿨는데 다음 실행부터 악성 코드가 돌았다.
19. **SHA로 고정해도 액션 안의 액션은 고정되지 않는다.** Composite 액션이 내부에서 다른 액션을 태그로 부르면 거기서 뚫린다(HN arianvanp). GitHub 문서가 전이 의존성까지 기록하는 lockfile을 SHA 고정보다 강한 대책으로 소개하는 이유다.
20. **시크릿 마스킹은 정확히 같은 문자열만 가린다.** base64로 바꾸거나 JSON 일부만 찍히면 그대로 노출된다. tj-actions 악성 코드는 이중 base64로 마스킹을 우회했다.
21. **`actions/checkout`은 기본으로 토큰을 디스크에 남긴다.** `persist-credentials` 기본값이 `true`라서 이후 단계의 모든 코드가 저장소 토큰을 읽을 수 있다. `npm install`의 postinstall 스크립트도 포함이다.
22. **"safe to test" 라벨은 경쟁 조건이 있다.** 승인한 뒤 공격자가 새 커밋을 푸시하면 승인되지 않은 코드가 권한 있는 맥락에서 돈다.
23. **캐시는 보안 경계다.** 기본 브랜치에서 신뢰할 수 없는 코드를 돌리는 워크플로가 하나라도 있으면 같은 저장소의 릴리스 빌드 캐시가 오염될 수 있다. 오염된 결과물은 정상 서명과 증명을 단 채로 배포된다(Ultralytics).
24. **OIDC 신뢰 정책은 저장소를 새로 만들면 깨질 수 있다.** 2026-07-15 이후 만든 저장소는 ID가 들어간 새 subject 형식을 쓴다. 예전 형식으로 쓴 클라우드 신뢰 정책이 맞지 않는다.
25. **공급망 공격은 "릴리스 빌드에서만" 동작하게 만들어진다.** event-stream은 Copay의 릴리스 빌드 스크립트에서만, xz-utils는 Debian/RPM 패키지 빌드 중일 때만 동작했다. 개발자 PC나 PR CI에서는 아무 일도 안 일어나니 테스트로는 못 잡는다. 둘 다 페이로드를 **테스트 파일**에 숨겼다.
26. **공급망 사고는 성능 이상과 네트워크 이상으로 잡힌다.** xz는 SSH 로그인이 0.3초에서 0.8초로 느려진 것, tj-actions는 러너에서 gist로 나간 예상 밖 연결로 잡혔다. 러너의 송신 트래픽을 감시하는 것이 실제 탐지 수단이다.
27. **CI 업체가 뚫리면 CI에 저장한 모든 시크릿이 대상이다.** CircleCI는 저장 시 암호화했지만 실행 중인 프로세스에서 키를 빼냈다. "어떤 시크릿을 어디에 저장했는지" 목록이 없으면 교체에 며칠이 걸린다.
28. **CI 장애 날에는 핫픽스도 못 낸다.** 배포가 CI 워크플로에만 묶여 있으면 그렇다. 수동 배포 경로는 정기적으로 연습하지 않으면 자격 증명 만료나 CI 전용 환경 변수 의존 때문에 장애 당일에 동작하지 않는다.
29. **빌드 몇 초 단축도 효과가 있지만 몇 달 뒤에 나타난다.** Google 실험에서 행동 변화는 3개월 차에야 로그에 나타났다. 한 달 만에 효과를 측정하면 "효과 없음"으로 잘못 결론 낸다.
30. **빌드 시간은 "예측 가능성"이 속도만큼 중요하다.** 개발자는 예상 시간을 보고 딴 일을 고른다. 들쭉날쭉한 빌드는 평균이 같아도 생산성을 더 깎는다.

---

## 10. 확인 결과 (2026-12-11 보강)

이전 판의 "확인하지 못한 것"과 본문 [검색 요약]을 항목별로 다시 확인했다. 각 항목의 "왜 필요한가"는 그대로 두고 결과만 붙였다.

- **Google 2016 flaky 원문 본문**: [확인됨: testing.googleblog.com 2016-05 본문 — 페이지 HTML을 직접 받아 본문에서 1.5%·16%·84% 문장 확인. 4.2M은 이 글에 없음 — 본문에 쓰지 말거나 별도 출처 필요]. 크기별 수치(0.5/1.6/14%)는 Trunk 글이 인용한 것이다.
  - 추가: "420만 개"의 출처는 Micco 기조연설이다. Microsoft ISSTA 2019 논문이 "almost 16% of 4.2 million individual tests"로 인용한다(3-1).
- **Microsoft flaky 연구의 구체적 비율** (이유: "flaky 수는 적어도 빌드 피해는 크다"를 숫자로 보이려고): [확인됨: 두 논문 PDF 본문 — ISSTA 2019는 개별 테스트의 4.6%가 flaky, flaky 실패가 낀 빌드 14~52%, 86%가 CI에서만 flaky. ICSE 2020은 ProjD 0.4% vs ProjE 35.7%, 500회 재실행 재현율 25~43%] 3-1에 반영.
- **Google 빌드 지연 논문 원문** (이유: 빌드 속도 개선의 효과 근거): [일부 확인됨: Google Research 논문 페이지(초록·서지)와 DX 요약. 논문 본문은 IEEE 유료라 열지 못함] "만족도 5% 상승"은 [공개 자료 없음: DX 요약 원문·논문 초록에 없음, 요약에는 "slightly higher"만 있음] → 본문에서 삭제하고 "약간 높았다"로 고침. 2014년 빌드 오류 연구는 [확인됨: ICSE 2014 PDF 본문 — 2,660만 빌드·9개월, 실패율 C++ 37.4%·Java 29.7%, 수정 중앙값 C++ 5분·Java 12분] 2-1에 반영.
- **GitHub Actions lockfile 기능** (이유: SHA 고정의 다음 단계가 무엇인지): [확인됨: GitHub Docs "Workflow dependency lockfiles" — `.github/workflows/actions.lock`, `gh actions-lock`, owner_id·repo_id 검증, fork 커밋 거부, 재사용 워크플로 미포함] 5-5에 반영. 출시 시점·프리뷰 여부·GHES 제공은 [공개 자료 없음: 해당 문서와 보안 문서에 날짜·상태 표기 없음, changelog는 검색 한도 소진으로 못 찾음].
- **OIDC subject 형식 변경(2026-07-15)** (이유: 새 저장소에서만 OIDC가 깨지는 원인): [확인됨: GitHub Docs OIDC reference "Immutable subject claims" — 형식·예시·opt-in 방법·이름 변경/이전 시 전환·GHES 제외] 6-3에 반영. 이름 변경·이전도 전환 조건이라는 점을 새로 추가.
- **쿠버네티스 `latest` 태그일 때의 imagePullPolicy 기본값** (이유: `latest` 금지의 기술적 근거): [확인됨: kubernetes.io Images 문서 "Default image pull policy" 절 — `:latest`·태그 생략은 `Always`, 그 외 태그·digest는 `IfNotPresent`, 생성 시 한 번만 정해짐] 4-2의 잘못된 일반화를 고침.
- **Docker 에뮬레이션(QEMU) 대비 네이티브 ARM 빌드의 속도 차이** (이유: 네이티브 ARM 러너로 옮길 근거): [일부 확인됨: Docker Docs Multi-platform builds의 "can be much slower" 정성 서술, GitHub 블로그의 arm64 러너 37% 저렴] 배수 같은 정량 비교는 [공개 자료 없음: 공식 문서에 없음, 3자 벤치마크는 검색 한도 소진으로 못 찾음].
- **외부 캐시를 내려받는 시간과 다시 빌드하는 시간의 손익분기** (이유: 캐시가 오히려 느려지는 지점): [공개 자료 없음: 공식 문서에 기준 수치 없음, 검색 한도 소진] → (2026-12-11 3차 보강) 일반 공식은 여전히 없음. [확인됨: actions/cache 이슈 #139(760MB 6초 vs 28초)·#1115(macOS 2시간+), tips 문서의 조각 다운로드 타임아웃 기본 10분] 2-6에 반영. 대신 하이퍼커넥트 TypeScript 사례가 "증분 처리의 전처리 비용이 아끼는 시간보다 커지면 더 느려진다"는 같은 구조를 원문으로 보여 준다(8-1).
- **샤딩 알고리즘 비교 수치** (이유: 시간 기반 분할의 효과): [공개 자료 없음: 검색 한도 소진으로 추가 탐색 못 함]. → (2026-12-11 3차 보강) [일부 확인: Pinterest 패키지 분할→시간 기반 분할 전후 36%·최느린 샤드 55% 감소(InfoQ 정리), 3-7에 반영] → (5차 정정) 원문 기준 비교 대상은 패키지 분할이 아니라 정렬한 개수 기준 라운드로빈 세 방식을 같은 조건에서 비교한 독립 벤치마크는 여전히 [공개 자료 없음: 웹 검색 1회, 결과는 도구 문서·업체 글뿐].
- **국내 기업 CI/CD 개선기** (이유: 국내 현장 수치): [확인됨: 하이퍼커넥트 3편, 당근 1편, 29CM 1편, 우아한형제들 1편 — 8-1] (2026-12-11 3차 보강: 무신사 QA 자동화·LINE PIPE는 [확인됨] 8-2, 쿠팡 모바일 CI 글은 Medium 403으로 본문 미확인, 네이버 D2는 웹 검색 3회로 못 찾음) → (5차) 쿠팡·D2 모두 브라우저 열람으로 확인(8-3) 카카오·LY(라인)·쿠팡·네이버 D2·무신사는 [공개 자료 없음: 각 블로그 RSS·사이트맵·태그 페이지를 열었으나 최근 글에 해당 주제 없음, 카카오 태그 페이지는 클라이언트 렌더링으로 빈 목록, 과거 글은 웹 검색 한도 소진으로 찾지 못함]. 토스인컴 E2E(4시간→55분/20분)와 velog ARC 실패기, Smilegate Devcamp 글은 [공개 자료 없음: URL 미상, toss.tech RSS(최근 20개)에 없음, 슬러그 추정 접근은 404] 본문 [검색 요약] 표시 유지.
- **GeekNews와 Reddit r/devops의 댓글** (이유: 커뮤니티 경험담이 HN에 치우침): [공개 자료 없음: GeekNews RSS(최근 20개)에 관련 토론 없음. 사이트 검색·HN Algolia 검색은 웹 검색 한도 소진 상태에서 검색 엔진 우회로 볼 수 있어 쓰지 않음. Reddit은 봇 차단으로 시도 안 함].
- **2026-08-06 GitHub Actions 장애의 공식 원인과 시간** (이유: CI가 SPOF라는 근거): [확인됨: GitHub 가용성 보고서 2026년 8월 — 15:22 UTC 시작, 10시간 42분(요약에는 약 9시간), 74개 이상 조직, 배포 중 용량 감소→메시 사이드카 과부하+취소 작업 재시도 버그] 7-1에 반영. 같은 달 8/26 장애도 추가.
- **Docker Hub 정책 변경 시점** (이유: 2020년 불만과 현재 문서가 다른 이유): [확인됨: Docker 블로그 2020-10-30(웹 아카이브), Docker Docs 아카이브 2020-11·2024-06·2024-12-15·2025-04, Docker 블로그 2025-02-21, The Register 2025-02-22] "버전 확인은 안 센다"는 2024-06 아카이브에는 없고 2024-12-15 아카이브부터 있음. 2025년 시간당 10회 계획은 철회됨. 5-1에 표로 반영.
- **GitLab 2020-10-30 블로그(Google 미러)** (이유: 미러 우회책의 한계): [확인됨: about.gitlab.com 블로그 원문, Google Cloud Docs "Pull cached Docker Hub images"] 이전 판의 "Google은 미러에 어떤 이미지가 있는지 보장하지 않는다"는 Google 문서의 "no guarantee that a particular image will remain cached"로 출처를 바로잡음.
- **CircleCI 공유 IP·인증 권고** (이유: 호스티드 CI의 공유 IP 문제): [일부 확인됨: CircleCI 현재 문서는 Docker와의 제휴로 한도 면제, 인증은 대비용 권장] "공유 IP 풀 때문"이라는 이전 서술은 원문과 달라 고침(1-7). 2020년 지원 문서는 [공개 자료 없음: 404].
- **Rust 등의 디스크 정리 스크립트와 정리 액션 README 수치** (이유: 디스크 확보의 비용): [확인됨: jlumbroso/free-disk-space·easimon/maximize-build-space README, rust-lang 스크립트 원문] 이전 판 수치(11~12GB·1.7GB·34GB·4~5분)를 원문 수치(14GiB·2.7GiB·31GiB·약 3분)로 고침(1-2). runner-cleaner는 저장소 위치를 몰라 확인하지 않음.
- **아티팩트·레지스트리 보관 비용의 단가** (이유: 보관 정책의 비용 근거): [확인됨: GitHub Docs Actions 과금 — 아티팩트 GB당 월 $0.25, 캐시 GB당 월 $0.07, GB-시간 누적 과금] 4-4에 반영. 레지스트리(ECR 등) 단가는 [공개 자료 없음: 이번에 열지 않음].

- **(2026-12-11 4차 보강) 남은 공백 종결**
  - 캐시 손익분기 일반 수치 — [종결(B): 크기·파일 수·대역폭·압축 도구·재빌드 시간·적중률의 함수라 단일 값으로 정의되지 않음] 2-6에 계산식과 [대체 지표](#139 실측, 조각 타임아웃 10분 판정선).
  - 샤딩 세 방식 독립 벤치마크 — [종결(B): 테스트 시간 분포가 저장소마다 달라 공개 동기가 업체에만 있음] 3-7에 이론 하한·LPT 보장과 Pinterest 실측을 [대체 지표]로.
  - 네이버 D2·쿠팡 CI 글 — [종결(B): D2 접속 거부·도메인 한정 검색 0건, 쿠팡 Medium·재게시처 403] 8절.
  - GeekNews — [일부 확인(A)] 온콜 보상 토론 댓글을 04 파일 4-9에 [경험담]으로. CI 주제 토론은 이번에 찾지 않았다.

- **(2026-12-11 5차 보강, 브라우저 열람) B → A로 바꾼 것**: 사용자 요청으로 사용자 브라우저(읽기 전용)에서 연 페이지와 유튜브 자막으로 4차 종결 항목을 다시 봤다. 웹 검색은 쓰지 않았다.
  - 쿠팡 모바일 CI 글 — [확인됨(A): 한국어판 원문] 8-3. "Medium 403으로 본문 미확인"은 자동 수집기 한계였다.
  - 네이버 D2 — [확인됨(A): maven-precheck-plugin(2011)] 8-3. "D2는 공개 경로로 확인할 수 없다"는 틀렸다. CI 빌드 시간 단축기는 여전히 없다.
  - Pinterest 원문 — [확인됨(A)] 3-7. **정정**: 36%·55%의 비교 기준은 패키지 분할이 아니라 정렬한 개수 기준 라운드로빈이다.
  - 토스 빌드·배포 — [발표(A): Slash 22 영상 자동 자막] 8-3. 얕은 클론을 두고 토스 블로그와 발표가 엇갈린다는 점을 9절 9번에 단서로 달았다.
  - 여전히 B: 캐시 손익분기 일반 수치, 독립 기관의 샤딩 세 방식 비교(Pinterest 원문의 병렬 실행 비교는 한 회사 안의 두 방식 비교다).
  - 커뮤니티: 방침을 "봇 차단·로그인 벽 우회 안 함"에서 "사용자 요청 시 사용자 브라우저에서 읽기 전용 열람"으로 바꿨다. 다만 이번 열람 묶음의 Reddit·블라인드 글은 데이터센터 운영 주제라 이 파일에는 쓴 것이 없다. CI 주제 커뮤니티 근거는 여전히 HN·GeekNews뿐이다.

## 11. 출처 목록

### 직접 열어 읽은 원자료 (공식 문서·사후 분석·논문 페이지)

- GitHub Docs, Security hardening for GitHub Actions — https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
- GitHub Docs, OpenID Connect — https://docs.github.com/en/actions/concepts/security/openid-connect
- GitHub Docs, Actions limits — https://docs.github.com/en/actions/reference/limits
- GitHub Docs, Self-hosted runners — https://docs.github.com/en/actions/concepts/runners/self-hosted-runners
- GitHub Docs, GitHub-hosted runners reference — https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- GitHub Docs, Actions Runner Controller — https://docs.github.com/en/actions/concepts/runners/actions-runner-controller
- GitHub Docs, Dependency caching reference — https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
- GitHub Docs, Workflow artifacts — https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts
- GitHub Docs, 아티팩트·로그 보관 기간 설정 — https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization
- GitHub Security Lab, Preventing pwn requests — https://securitylab.github.com/resources/github-actions-preventing-pwn-requests/
- GitHub Advisory GHSA-mrrh-fwg8-r2c3 (tj-actions/changed-files) — https://github.com/advisories/GHSA-mrrh-fwg8-r2c3
- GitHub 가용성 보고서 목록 — https://blog.github.com/tag/github-availability-report/
- GitHub 가용성 보고서 2026년 4월 — https://blog.github.com/news-insights/company-news/github-availability-report-april-2026/
- Docker Docs, Docker Hub pull usage and limits — https://docs.docker.com/docker-hub/usage/pulls/
- Docker Docs, Build cache — https://docs.docker.com/build/cache/
- Docker Docs, Optimize cache usage — https://docs.docker.com/build/cache/optimize/
- Kubernetes Docs, Images — https://kubernetes.io/docs/concepts/containers/images/
- npm Docs, npm ci — https://docs.npmjs.com/cli/v10/commands/npm-ci
- npm Blog, kik, left-pad, and npm — https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm
- npm Blog, Details about the event-stream incident — https://blog.npmjs.org/post/180565383195/details-about-the-event-stream-incident
- Andres Freund, xz backdoor 보고 (oss-security) — https://www.openwall.com/lists/oss-security/2024/03/29/4
- Codecov, Security update (2021) — https://about.codecov.io/security-update/
- CircleCI, Jan 4 2023 incident report — https://circleci.com/blog/jan-4-2023-incident-report/
- GitLab, Postmortem of database outage of January 31 (2017) — https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/
- Adnan Khan, The Monsters in Your Build Cache (2024) — https://adnanthekhan.com/2024/05/06/the-monsters-in-your-build-cache-github-actions-cache-poisoning/
- William Woodruff, Ultralytics 분석 (2024) — https://blog.yossarian.net/2024/12/06/zizmor-ultralytics-injection
- Slack Engineering, Handling Flaky Tests at Scale — https://slack.engineering/handling-flaky-tests-at-scale-auto-detection-suppression/
- Microsoft Research, Root Causing Flaky Tests in a Large-Scale Industrial Setting (ISSTA 2019) — https://www.microsoft.com/en-us/research/publication/root-causing-flaky-tests-in-a-large-scale-industrial-setting/
- Microsoft Research, A Study on the Lifecycle of Flaky Tests (ICSE 2020) — https://www.microsoft.com/en-us/research/?p=671544
- DX Newsletter, Build times and developer productivity (Jaspan & Green 논문 요약) — https://newsletter.getdx.com/p/build-times-and-developer-productivity
- The Twelve-Factor App, Build, release, run — https://12factor.net/build-release-run
- Testcontainers, Introducing Testcontainers — https://testcontainers.com/guides/introducing-testcontainers/
- Sigstore Docs, Signing containers — https://docs.sigstore.dev/cosign/signing/signing_with_containers/
- Google Testing Blog, Flaky Tests at Google and How We Mitigate Them (2016, 본문 확인 2026-12-11) — https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
- Google Testing Blog, Where do our flaky tests come from? (2017, 본문 미확인·댓글만) — https://testing.googleblog.com/2017/04/where-do-our-flaky-tests-come-from.html

- GitHub Docs, Workflow dependency lockfiles — https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles
- GitHub Docs, OpenID Connect reference (Immutable subject claims) — https://docs.github.com/en/actions/reference/security/oidc
- GitHub Docs, GitHub Actions billing — https://docs.github.com/en/billing/concepts/product-billing/github-actions
- GitHub 가용성 보고서 2026년 8월 — https://blog.github.com/news-insights/company-news/github-availability-report-august-2026/
- GitHub Blog, Arm64 on GitHub Actions (2024-06-03) — https://blog.github.com/news-insights/product-news/arm64-on-github-actions-powering-faster-more-efficient-build-systems/
- Docker Docs, Multi-platform builds — https://docs.docker.com/build/building/multi-platform/
- Docker Blog, What you need to know about upcoming Docker Hub rate limiting (2020-10-30, 원 URL은 현재 문서로 리다이렉트되어 웹 아카이브 사본으로 읽음) — https://www.docker.com/blog/what-you-need-to-know-about-upcoming-docker-hub-rate-limiting/
- Docker Docs, download-rate-limit / usage/pulls 과거 사본(웹 아카이브 2020-11, 2024-06, 2024-12-15, 2025-04) — https://docs.docker.com/docker-hub/download-rate-limit/ , https://docs.docker.com/docker-hub/usage/pulls/
- Docker Blog, Revisiting Docker Hub Policies: Prioritizing Developer Experience (2025-02-21) — https://www.docker.com/blog/revisiting-docker-hub-policies-prioritizing-developer-experience/
- The Register, Docker delays Hub pull limits by a month (2025-02-22) — https://www.theregister.com/2025/02/22/docker_hub_pull_limits/
- GitLab Blog, Mitigating the impact of Docker Hub pull requests limits (2020-10-30) — https://about.gitlab.com/blog/mitigating-the-impact-of-docker-hub-pull-requests-limits/
- Google Cloud Docs, Pull cached Docker Hub images — https://cloud.google.com/artifact-registry/docs/pull-cached-dockerhub-images
- CircleCI Docs, Using Docker authenticated pulls — https://circleci.com/docs/guides/execute/private-images/
- Kubernetes 문서 원문(Images, Default image pull policy 절) — https://github.com/kubernetes/website/blob/main/content/en/docs/concepts/containers/images.md
- jlumbroso/free-disk-space README — https://github.com/jlumbroso/free-disk-space
- easimon/maximize-build-space README — https://github.com/easimon/maximize-build-space
- rust-lang/rust free-disk-space-linux.sh — https://github.com/rust-lang/rust/blob/main/src/ci/scripts/free-disk-space-linux.sh
- Lam 외, Root Causing Flaky Tests in a Large-Scale Industrial Setting (ISSTA 2019) PDF — https://www.microsoft.com/en-us/research/wp-content/uploads/2019/11/LamETAL19RootFinder.pdf
- Lam 외, A Study on the Lifecycle of Flaky Tests (ICSE 2020) PDF — https://www.microsoft.com/en-us/research/wp-content/uploads/2020/07/LamETAL20FaTB.pdf
- Seo 외, Programmers' Build Errors: A Case Study (at Google) (ICSE 2014) PDF — https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/42184.pdf
- Jaspan & Green 논문 페이지(초록·서지만) — https://research.google/pubs/developer-productivity-for-humans-part-4-build-latency-predictability-and-developer-productivity/

### 국내 기술 블로그 (직접 열어 읽음)

- 토스, 200여개 서비스 모노레포의 파이프라인 최적화 — https://toss.tech/article/monorepo-pipeline
- 토스 글 영어 번역본 (dev.to) — https://dev.to/solleedata/optimizing-200-pipelines-of-a-monorepo-1mgd
- 토스, 프로젝트 전체에서 사용되는 패키지, 어떻게 마이그레이션 할까? — https://toss.tech/article/frontent-package-migration
- 토스, 토스닥터 — https://toss.tech/article/toss-doctor
- CircleCI 고객 사례, Toss — https://circleci.com/case-studies/toss
- 뱅크샐러드, 안전제일! 뱅크샐러드가 모바일 앱을 안정적으로 배포하는 방법 — https://corp.banksalad.com/blog/tech/how-banksalad-safely-deploys-mobile-app/
- 우아한형제들, 라이더스 개발팀 모바일에서 CI/CD 도입 (2018) — https://techblog.woowahan.com/2579/

- 하이퍼커넥트, React Native에서 iOS 빌드 퍼포먼스 최적화 (2022-01-17) — https://hyperconnect.github.io/2022/01/17/rn-ios-build-optimization.html
- 하이퍼커넥트, 모두의 Github Actions 3편 - Build Cache (2021-12-21) — https://hyperconnect.github.io/2021/12/21/github-actions-for-everyone-3.html
- 하이퍼커넥트, TypeScript 빌드 최적화 (2020-12-14) — https://hyperconnect.github.io/2020/12/14/typescript-build-optimization.html
- 당근, GitHub Actions 모니터링의 빈칸: Exporter로 ARC Runner 관측하기 (2026-11-17, Medium RSS 본문) — https://medium.com/daangn/github-actions-%EB%AA%A8%EB%8B%88%ED%84%B0%EB%A7%81%EC%9D%98-%EB%B9%88%EC%B9%B8-exporter%EB%A1%9C-arc-runner-%EA%B4%80%EC%B8%A1%ED%95%98%EA%B8%B0-cbe1a46a9e71
- 29CM, SwiftLint 캐싱을 통한 Incremental Build 최적화하기 (2025-01-22, Medium RSS 본문) — https://medium.com/29cm/swiftlint-%EC%BA%90%EC%8B%B1%EC%9D%84-%ED%86%B5%ED%95%9C-incremental-build-%EC%B5%9C%EC%A0%81%ED%99%94%ED%95%98%EA%B8%B0-c68c8fe7ae96
- 우아한형제들, 켜져만 있던 린트가 다시 일하게 되기까지: ESLint에서 oxlint로 (2026-12-01) — https://techblog.woowahan.com/28843/
- (2026-12-11 3차 보강) 무신사, Retail Platform QA 자동화 여정 (2026-09-03, 기술 블로그 RSS 본문) — https://techblog.musinsa.com/retail-platform-qa-%EC%9E%90%EB%8F%99%ED%99%94-%EC%97%AC%EC%A0%95-027ceba7fd6d
- (2026-12-11 3차 보강) LINE Engineering, PIPE: 더 나은 개발자 경험을 제공하기 위한 CI/CD (2022-05-03) — https://engineering.linecorp.com/ko/blog/pipe-ci-cd-with-runtime/
- (2026-12-11 3차 보강) InfoQ, Pinterest Android CI 빌드 시간 36% 단축 (2025-12-19) — https://www.infoq.com/news/2025/12/pinterest-ci-build-reduction
- (2026-12-11 5차 보강, 브라우저 열람) Pinterest Engineering, Slashing CI Wait Times: How Pinterest Cut Android Testing Build Times by 36%+ (Medium, 페이지 표기 2025-11-10) — https://medium.com/pinterest-engineering/slashing-ci-wait-times-how-pinterest-cut-android-testing-build-times-by-36-feb6ff121d91
- (2026-12-11 5차 보강, 브라우저 열람) 쿠팡 엔지니어링, 쿠팡 이커머스 앱의 CI/CD 파이프라인을 개선하다 (Medium 한국어판, 페이지 표기 2022-08-04) — https://medium.com/coupang-engineering/%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%95%B1-ci-cd-%ED%8C%8C%EC%9D%B4%ED%94%84%EB%9D%BC%EC%9D%B8-%EA%B0%9C%EC%84%A0%ED%95%98%EA%B8%B0-baee27b944f5
- (2026-12-11 5차 보강, 브라우저 열람) 네이버 D2, maven-precheck-plugin, 배포 시 장애를 감지하는 방법 (2011-12-23) — https://d2.naver.com/helloworld/1241
- (2026-12-11 5차 보강) [발표] 토스 SLASH 22 DevOps 생산성 발표 영상 자동 자막 — https://www.youtube.com/watch?v=2IE68SDTYvI
- (2026-12-11 3차 보강) actions/cache 이슈 #139, #1115 및 tips-and-workarounds.md — https://github.com/actions/cache/issues/139 , https://github.com/actions/cache/issues/1115 , https://github.com/actions/cache/blob/main/tips-and-workarounds.md

### 커뮤니티 [경험담] (직접 열어 읽음)

- HN, Tj-actions/changed-files GitHub Action Compromised (298 댓글) — https://news.ycombinator.com/item?id=43367987
- HN, What you need to know about upcoming Docker Hub rate limiting (2020) — https://news.ycombinator.com/item?id=24979463
- HN, Where do our flaky tests come from? (2017) — https://news.ycombinator.com/item?id=14146841
- HN, Where do Google's flaky tests come from? (2019) — https://news.ycombinator.com/item?id=19060748
- HN, GitHub Actions was having an outage (2022) — https://news.ycombinator.com/item?id=31579862
- HN, GitHub Actions 장애 스레드 (2026-08) — https://news.ycombinator.com/item?id=49198302
- HN, GitHub Actions suffers second-longest major outage in its history (2026-08) — https://news.ycombinator.com/item?id=49203184
- Trunk, What we learned from analyzing 20.2 million CI jobs (dev.to, 업체 글) — https://dev.to/gewenyu99/what-we-learned-from-analyzing-202-million-ci-jobs-in-trunk-flaky-tests-part-1-3kj6

(HN 댓글은 hn.algolia.com API로 열어 읽었다.)

### [검색 요약]으로만 본 것 (원문 미확인, 2026-12-11 재시도 후 남은 것)

- 토스인컴 E2E 자동화(4시간→55분/20분), 토스 React Native ESBuild 빌드 단축 — URL 미상
- velog "Github Actions CI 환경 확장기"(ARC 시도 실패), Smilegate Devcamp CI/CD 개선기 — URL 미상
- 러너 디스크 정리 액션 중 runner-cleaner — 저장소 위치 미상
- (이전 판의 Google flaky 2차 인용, Jaspan & Green 페이지, Docker Hub 2020 일정, CircleCI 문서, GitLab 2020-10-30 블로그, jlumbroso·easimon·rust-lang 수치는 원문 확인을 마쳐 위 목록으로 옮겼다.)
