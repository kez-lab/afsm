# Afsm 릴리스 준비 상태 (Release Readiness)

Afsm `0.1.0`은 **Maven Central**에 공개되었으며, 로컬 릴리스 게이트와
Maven Central 실소비 검증(`./scripts/verify-central-release.sh 0.1.0`)을
모두 통과했습니다.

---

## 1. 로컬 릴리스 검증 게이트

```bash
./scripts/verify-release-local.sh --no-daemon
```

이 검증 스크립트는 다음 항목들을 종합적으로 검증합니다:
- core, runtime, test, ViewModel, KSP, graph 플러그인 단위 테스트
- sample 빌드, 기능 테스트 및 `.mmd` 생성
- 바이너리 API 덤프 일치 여부 (`apiCheck`)
- Maven Local 발행
- 발행된 아티팩트를 소비하는 독립된 Android 앱(`consumer-smoke`) 빌드
- Draft 퀵스타트 상태 전이 및 ViewModel 연동 동작
- 커맨드 실패 진단 및 프라이버시 기본값
- 외부 소비 환경에서의 Phase 소유 비동기 작업 취소

호스팅 CI는 push와 pull request마다 라이브러리, 그래프 플러그인, sample, API,
그래프 기준선, Maven Local consumer 검증을 실행합니다. 이 로컬 릴리스 게이트는
Maven Local 발행과 독립 consumer 빌드를 추가로 검증하며, 발행을 위한 최종
기준으로 남습니다.

---

## 2. 배포 아티팩트

```kotlin
implementation("io.github.kez-lab:afsm-core:0.1.0")
implementation("io.github.kez-lab:afsm-runtime:0.1.0")
implementation("io.github.kez-lab:afsm-viewmodel:0.1.0")
testImplementation("io.github.kez-lab:afsm-test:0.1.0")
```

그래프 도구:
```kotlin
plugins {
    id("com.google.devtools.ksp")
    id("io.github.kez-lab.afsm.graph") version "0.1.0"
}
```

플러그인은 `afsm-graph-ksp` 버전을 자신의 Afsm 버전에 맞춥니다.

---

## 3. 호환성 기준 (Compatibility Baseline)

| 항목 | 버전 |
|---|---|
| Gradle | 9.1.0 |
| Gradle 실행 JDK | 25 (Android Studio JBR 25.0.2로 검증) |
| JVM 바이트코드 타깃 | 17 |
| Kotlin | 2.3.21 |
| Android Gradle Plugin | 8.13.2 |
| KSP | 2.3.10 |
| compileSdk / targetSdk | 36 |
| minSdk | 23 |

---

## 4. 저장소 검증이 증명하지 않는 것

초록색 빌드는 구현 일관성을 증명하지만, 첫 사용 이해도, 팀 채택 가치, 또는
프로덕션 파일럿 결과를 증명하지는 않습니다.

2026-07-17에 전달된 사용자 피드백은 방향성 근거로 유용하지만, 통제된 첫 사용
세션으로 인정하는 데 필요한 참여자·과제·소요 시간 메타데이터가 없습니다. 기존의
제한된 AI 리뷰 역시 AI 근거로 남습니다.

제품 목표 완료를 주장하기 전에 다음을 실행해야 합니다:

1. 커밋에 고정된 현재 Effect-free 리비전을 대상으로 코칭 없는 통제된
   [Checkout 흐름 이해 과제](checkout-first-use-participant-task.md)를 실행한 뒤,
   별도로 시간을 측정하는
   [Android 경계 과제](checkout-android-integration-participant-task.md)를
   실행합니다.
2. 실제 Android 기능과 비교 기준을 갖춘 공식
   [production-like 파일럿 프로토콜](../wiki/06-project/production-like-pilot-protocol.md)을
   수행합니다.

---

## 5. 내부 파일럿 계약

- 엔지니어링 책임자를 지정합니다.
- 사소한 화면이 아닌 복합적인 흐름을 선택합니다.
- 기준선 이해도/리뷰 근거를 기록합니다.
- 성공 및 중단 기준을 사전에 등록합니다.
- 롤백을 위해 Afsm을 단일 기능 모듈에 격리합니다.
- 프로덕션으로 격상하기 전에 파일럿 앱 테스트와 이 저장소 게이트를 실행합니다.

---

## 6. 공개 릴리스 자동화

`v<version>`은 수동
[Maven Central 워크플로](../.github/workflows/release.yml)를 통해서만
릴리스됩니다. 워크플로는 로컬 릴리스 게이트를 실행하고, 발행되는 모든 파일에
서명하고, 자동 게시가 설정된 Central Portal 번들을 업로드한 뒤, `mavenLocal()`을
비활성화한 상태에서 별도 consumer를 Maven Central 대상으로 컴파일합니다.

워크플로는 보호된 `maven-central` 환경이 `CENTRAL_USERNAME`,
`CENTRAL_PASSWORD`, `SIGNING_KEY`, `SIGNING_PASSWORD`를 제공해야 합니다.
GPG 공개 키는 첫 릴리스 전에 Maven Central에서 조회 가능해야 합니다.
아티팩트 버전은 발행 후 변경할 수 없습니다.
