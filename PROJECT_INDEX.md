# Project Index

## 목적
이 폴더의 문서를 한 번에 파악할 수 있도록 현재까지 정리된 산출물과 권장 사용 순서를 요약한다.

## 현재 문서 목록
### 1. 제품 범위 문서
- `shipyard_safety_video_generator_mvp_scope.md`
  - 사고영상 생성 MVP의 범위
  - 영상 사양
  - continuity 계약
  - 품질 기준
  - 제외 범위

### 2. 하네스 분석 문서
- `harness/anthropic_harness_analysis.md`
  - 장기 실행형 에이전트 실패 패턴
  - Initializer / Planner / Generator / Evaluator 구조
  - 현재 프로젝트에 맞춘 하네스 설계 라인

### 3. 하네스 템플릿 모음
- `harness/templates/product_spec.template.md`
- `harness/templates/sprint_contract.template.md`
- `harness/templates/session_progress.template.md`
- `harness/templates/evaluation_report.template.md`
- `harness/templates/media_qc_checklist.template.md`
- `harness/templates/feature_manifest.template.json`

### 4. 디자인 프롬프트 가이드
- `stitch_design_prompt_guide.md`
  - Stitch에 넣을 프롬프트 구조
  - 전체 제품용 프롬프트
  - 화면별 프롬프트
  - 복붙 가능한 예시

### 5. 실행 코드 골격
- `apps/web/`
  - React + Vite 기반 웹앱 골격
  - 주요 라우트: dashboard, incident create, storyboard, render job, worker player
- `apps/api/`
  - Node 기반 mock API 서버
  - health, incidents, storyboard generation, render job 예제 엔드포인트 포함
- `packages/contracts/shipyard_safety_openapi.yaml`
  - 외부에 있던 OpenAPI 스펙을 저장소 안으로 통합한 계약 파일
- `docs/reference/`
  - PRD 및 Figma brief 원본 참조 문서

## 권장 사용 순서
1. `shipyard_safety_video_generator_mvp_scope.md`를 읽고 제품 범위를 고정한다.
2. `stitch_design_prompt_guide.md`를 사용해 1차 디자인 시안을 생성한다.
3. `harness/anthropic_harness_analysis.md`를 읽고 구현 하네스 구조를 확정한다.
4. 템플릿 파일을 복제해 실제 운영 파일로 채운다.
5. sprint 단위로 구현과 검증을 반복한다.

## 실행 방법
1. 루트에서 `npm install`
2. 웹앱 실행: `npm run dev:web`
3. API 실행: `npm run dev:api`
4. 전체 빌드 검증: `npm run build`

## 현재 프로젝트의 1차 우선순위
- 디자인 시안 생성
- 사고 입력 화면 정의
- storyboard 구조 정의
- scene render job 구조 정의
- frame handoff continuity 구조 정의
- 프론트엔드와 백엔드 계약 정렬

## 다음에 만들 실전 파일
실제 작업을 시작할 때는 아래 파일들을 템플릿에서 복제해 채우는 것을 권장한다.

- `harness/specs/product_spec.md`
- `harness/contracts/sprint_001.md`
- `harness/progress/session_progress.md`
- `harness/manifests/feature_manifest.json`

## 비고
본 폴더는 현재 `사고영상 생성 MVP`를 기준으로 정리되어 있다. 이후 학습 플레이어, 퀴즈, assignment, analytics가 추가되면 문서 구조를 확장할 수 있다.
