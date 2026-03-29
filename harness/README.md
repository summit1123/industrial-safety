# Harness Pack

이 디렉터리는 장기 실행형 AI 작업을 위한 하네스 설계 문서와 재사용 템플릿을 담는다.

## 포함 파일
- `anthropic_harness_analysis.md`
  - 영상/아티클 기반 핵심 인사이트 정리
  - 현재 프로젝트에 맞춘 하네스 구조 제안
- `templates/product_spec.template.md`
  - 제품/기능 단위 요구사항 명세 템플릿
- `templates/sprint_contract.template.md`
  - Generator와 Evaluator가 합의할 스프린트 계약 템플릿
- `templates/session_progress.template.md`
  - 세션 간 상태를 남기는 진행 로그 템플릿
- `templates/evaluation_report.template.md`
  - 평가 에이전트의 검수 결과 보고서 템플릿
- `templates/media_qc_checklist.template.md`
  - 영상/오디오/continuity 중심의 품질 체크리스트 템플릿
- `templates/feature_manifest.template.json`
  - 기능 상태 추적용 JSON 예시

## 권장 사용 순서
1. `product_spec.template.md`로 대상 기능을 정의한다.
2. `feature_manifest.template.json`에 세부 기능을 등록한다.
3. 스프린트 시작 전 `sprint_contract.template.md`를 작성한다.
4. 작업 세션 종료 시 `session_progress.template.md`에 상태를 남긴다.
5. 결과 검증은 `evaluation_report.template.md`와 `media_qc_checklist.template.md` 기준으로 수행한다.

## 현재 프로젝트에 맞춘 권장 역할
- Initializer
- Planner
- Generator
- Evaluator

실제 운영에서는 Initializer가 환경을 세팅하고, Planner/Generator/Evaluator가 반복 루프를 구성하는 방식을 권장한다.
