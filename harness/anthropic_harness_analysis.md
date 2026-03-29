# 장기 실행형 AI 하네스 분석 및 재사용 설계안

## 1. 문서 목적
본 문서는 Anthropic의 장기 실행형 에이전트 하네스 사례를 바탕으로, 현재 프로젝트와 같은 복합 생성형 워크플로우에 재사용 가능한 하네스 구조를 정의하기 위해 작성되었다.

이 문서의 목적은 단순한 영상 요약이 아니라, 다음 작업에 바로 사용할 수 있는 운영 청사진을 제공하는 데 있다.

- 왜 단일 에이전트가 자주 실패하는지 정리
- 어떤 상태 파일과 계약 문서가 필요한지 정의
- 멀티 에이전트 혹은 롤 기반 하네스를 어떻게 설계할지 제안
- 현재 `Shipyard Safety Video Generator MVP`에 바로 적용 가능한 구조로 번역

## 2. 참고 기준
본 문서는 아래 자료의 핵심 포인트를 기반으로 정리되었다.

- Anthropic Engineering, `Effective harnesses for long-running agents`, published Nov 26, 2025
- 사용자가 공유한 영상 요약 내용

Anthropic 글의 핵심 메시지는 명확하다.

- 긴 작업은 여러 context window를 거치므로 세션 간 기억이 끊긴다.
- 에이전트는 종종 한 번에 너무 많은 걸 하려 한다.
- 진행 중인 작업을 문서화하지 않으면 다음 세션이 상태를 복원하느라 시간을 낭비한다.
- 적절한 테스트와 명시적 완료 기준이 없으면 모델은 너무 쉽게 "끝났다"고 판단한다.

## 3. 실패 패턴 요약
장기 실행형 AI 작업에서 반복적으로 나타나는 실패 패턴은 아래와 같다.

### 3.1 one-shotting
에이전트가 한 번에 너무 많은 기능을 구현하려고 시도한다.

결과:
- 중간 상태 코드 증가
- 반쯤 구현된 기능 방치
- 다음 세션에서 복구 비용 증가

### 3.2 premature victory
에이전트가 일부 기능만 동작해도 프로젝트 전체가 끝났다고 오판한다.

결과:
- 미완료 기능 누락
- 검수 없이 done 상태로 이동

### 3.3 undocumented progress
세션 종료 시 무엇을 바꿨는지 기록하지 않는다.

결과:
- 다음 세션이 상태를 추론해야 함
- 동일 실수 반복
- 버그 회귀 탐지 어려움

### 3.4 weak end-to-end testing
코드 수정 후 실제 사용자 흐름 테스트를 하지 않는다.

결과:
- 코드상으로는 그럴듯하나 실제 동작 불량
- UI/연동/비동기 작업 오류 누락

## 4. 핵심 인사이트
Anthropic 사례에서 실무적으로 가장 중요한 교훈은 "더 똑똑한 단일 에이전트"보다 "더 좋은 하네스"가 성능 차이를 크게 만든다는 점이다.

핵심은 아래 네 가지다.

1. 에이전트가 매번 새 컨텍스트로 시작해도 현재 상태를 빨리 파악할 수 있어야 한다.
2. 기능은 feature 단위로 쪼개고, 한 번에 하나씩 처리해야 한다.
3. 완료 기준은 작업 전에 계약처럼 명시되어야 한다.
4. 결과물은 코드뿐 아니라 테스트, 상태 기록, 실패 근거까지 남겨야 한다.

## 5. 단일 에이전트 대신 필요한 구조
현재 프로젝트처럼 `사고 입력 -> storyboard -> scene 생성 -> continuity -> 조립 -> QC` 흐름을 다루는 작업은 하나의 에이전트에게 전부 맡기기 어렵다.

따라서 최소 아래 역할 구분이 필요하다.

- Initializer
- Planner
- Generator
- Evaluator

이 구조는 "동시에 여러 모델을 돌려야 한다"는 뜻이 아니라, 최소한 역할과 산출물의 책임을 분리해야 한다는 뜻이다.

## 6. 권장 하네스 구조
### 6.1 Initializer
역할:
- 프로젝트 초기 상태 파일 생성
- 실행 스크립트와 로그 파일 준비
- feature manifest 초기화
- 기본 검증 루틴 준비

필수 산출물:
- `init.sh`
- `feature_manifest.json`
- `session_progress.md`
- `baseline_checks.md`
- 초기 git commit 또는 상태 스냅샷

왜 필요한가:
- 다음 세션이 "어디서부터 봐야 하지?"를 고민하지 않게 함
- 환경 기동 방식과 기준 테스트를 고정함

### 6.2 Planner
역할:
- 사용자 요구를 제품/기능 단위로 확장
- 구현 순서와 우선순위를 정함
- 스프린트 단위로 나눔

필수 산출물:
- `product_spec.md`
- `sprint_contract.md`
- `acceptance_criteria.md`

왜 필요한가:
- Generator가 큰 문제를 한 번에 풀지 않고, 작은 계약 단위로 작업하게 함

### 6.3 Generator
역할:
- 이번 스프린트 계약 범위만 구현
- 상태를 깨뜨리지 않는 선에서 진전
- 세션 종료 시 변경 요약과 다음 액션 남기기

필수 산출물:
- 코드 변경
- 업데이트된 `feature_manifest.json`
- `session_progress.md` 갱신

왜 필요한가:
- "한 번에 전부 만들기"를 방지하고, 항상 정리된 상태를 남기게 함

### 6.4 Evaluator
역할:
- 결과를 사람 사용 흐름 기준으로 검증
- 합의된 완료 기준에 맞는지 확인
- 실패 시 재현 가능한 피드백 반환

필수 산출물:
- `evaluation_report.md`
- 실패 증상
- 재현 절차
- 우선순위/심각도 구분

왜 필요한가:
- 모델의 자기평가 오류를 외부 검증 단계로 분리함

## 7. 현재 프로젝트에 맞춘 하네스 번역
`Shipyard Safety Video Generator MVP`는 웹앱보다도 상태가 복잡하다. 코드뿐 아니라 미디어 자산, 프롬프트, continuity frame, 렌더 상태가 함께 관리되어야 한다.

따라서 이 프로젝트에서는 일반적인 CRUD 앱보다 더 강한 상태 관리 문서가 필요하다.

### 7.1 꼭 남겨야 할 상태
- 현재 생성 대상 사고 시나리오
- scene 구성
- 각 scene 프롬프트
- 사용한 reference frame
- 렌더 성공/실패 상태
- 어떤 품질 문제로 재시도했는지
- 최종 조립 조건

### 7.2 이 프로젝트의 feature 단위 예시
- 사고 입력 수집 폼
- storyboard 생성기
- scene prompt builder
- scene render job runner
- frame handoff extractor
- final assembler
- media QC evaluator

## 8. 재사용 가능한 파일 구조 제안
아래 구조는 현재 프로젝트뿐 아니라 다른 장기 실행형 AI 작업에도 재사용 가능하다.

```text
harness/
  README.md
  anthropic_harness_analysis.md
  init/
    init_contract.md
    baseline_checks.md
  specs/
    product_spec.md
    acceptance_criteria.md
  contracts/
    sprint_001.md
    sprint_002.md
  progress/
    session_progress.md
    decisions.md
  eval/
    evaluation_report.md
    media_qc_report.md
  manifests/
    feature_manifest.json
    asset_manifest.json
  templates/
    product_spec.template.md
    sprint_contract.template.md
    session_progress.template.md
    evaluation_report.template.md
    media_qc_checklist.template.md
    feature_manifest.template.json
```

## 9. 권장 운영 루프
하네스는 아래 순서로 반복하는 것이 좋다.

1. Initializer가 환경과 상태 파일을 세팅한다.
2. Planner가 사용자 요구를 기능 목록으로 확장한다.
3. Planner와 Evaluator 기준으로 sprint contract를 만든다.
4. Generator는 계약 범위 내에서 하나의 기능만 구현한다.
5. Evaluator는 계약 문서의 완료 기준으로만 판정한다.
6. pass면 manifest와 progress를 갱신하고 다음 sprint로 넘어간다.
7. fail이면 재현 로그와 함께 Generator에게 돌려보낸다.

## 10. 계약 중심 운영이 중요한 이유
하네스에서 가장 자주 빠지는 부분은 "이번 라운드에서 뭘 끝으로 볼지"가 불명확한 상태로 구현이 시작된다는 점이다.

이를 막기 위해 모든 sprint는 최소 아래를 먼저 정해야 한다.

- 이번에 만들 기능
- 이번에 만들지 않을 것
- pass 조건
- fail 조건
- 테스트 방식
- 남겨야 할 상태 파일

즉, 하네스는 에이전트의 실행 순서보다도 `계약 문서`가 더 중요하다.

## 11. 현재 프로젝트용 권장 sprint 설계
### Sprint A
목표:
- 사고 입력을 받아 storyboard 초안을 생성

완료 기준:
- 3 scene 구조가 생성된다.
- 각 scene에 목적, 길이, camera plan, safety message가 포함된다.

### Sprint B
목표:
- scene별 prompt 생성과 render job 생성

완료 기준:
- 각 scene이 렌더 요청 가능한 payload로 변환된다.
- 실패 시 scene 단위 재시도 가능 상태가 저장된다.

### Sprint C
목표:
- frame handoff continuity 구현

완료 기준:
- 이전 scene 종료 프레임이 추출된다.
- 다음 scene 생성 시 reference로 전달된다.
- continuity metadata가 저장된다.

### Sprint D
목표:
- 최종 조립 및 QC 보고서 생성

완료 기준:
- 3개 clip이 최종 mp4로 조립된다.
- scene transition 및 오디오 경계에 대한 QC 보고가 생성된다.

## 12. 이 프로젝트에서 Evaluator가 꼭 봐야 할 것
일반 웹앱과 달리, 여기서는 기능 통과만으로 부족하다. Evaluator는 아래 네 범주를 분리해서 봐야 한다.

### 12.1 기능
- 렌더 job이 생성되는가
- 상태값이 기록되는가
- 실패 시 재시도 가능한가

### 12.2 시각 연속성
- 장비 위치가 크게 튀지 않는가
- PPE와 작업구역이 논리적으로 이어지는가
- cut point가 부자연스럽지 않은가

### 12.3 정책
- 얼굴이 강조되지 않는가
- 상해 순간이 직접 묘사되지 않는가
- 공포 연출이 과도하지 않은가

### 12.4 교육성
- 위험 포인트가 명확한가
- 올바른 작업 방식이 분명한가
- 장면이 경고로 끝나지 않고 행동 지침으로 이어지는가

## 13. 재사용 시 그대로 가져가야 할 원칙
다른 프로젝트에도 그대로 가져갈 수 있는 원칙은 아래와 같다.

- 상태 파일을 남기지 않는 장기 실행형 에이전트는 결국 비효율적이다.
- feature 단위 작업이 없는 하네스는 one-shotting으로 무너지기 쉽다.
- self-check만으로는 충분하지 않다.
- Evaluator는 계약서 기반으로만 판정해야 한다.
- pass/fail의 증거는 주관적 감상보다 재현 가능한 기록이어야 한다.

## 14. 결론
장기 실행형 AI 작업의 성패는 모델 단독 성능보다 하네스 품질에 더 크게 좌우된다.

현재 프로젝트에서는 특히 아래 두 가지가 핵심이다.

- `scene 단위 상태를 문서와 manifest로 남길 것`
- `계약 기반 평가 루프를 유지할 것`

이 두 가지가 지켜지면, 이후 모델이 바뀌거나 비디오 백엔드가 바뀌더라도 전체 작업 구조는 재사용 가능하다.
