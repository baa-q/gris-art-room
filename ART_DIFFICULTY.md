# 도안 난이도 / 모바일 색칠 및 원본 화풍 보존 기준 v1.1

규한님 승인 (2027-01-01 KST). 1–3 쉬움, 4–6 보통, 7–9 어려움.
같은 난이도는 모든 책에서 비슷한 체감이어야 한다. 기존 12권·363장, 책별 총 30장(동물 33장) 유지. 00:33 사용자 승인: 책별 콘텐츠에 따라 난이도 비중이 달라도 허용하며 10/10/10 강제하지 않는다.
도안 수를 맞추기 위해 레벨 표지만 바꾸거나, 선화와 맞지 않는 맵 ID를 강제로 합치면 안 된다.

| 단계 | 실제 색칠칸 목표 | 장면 구성 기준 |
| --- | ---: | --- |
| 1 | 1–10 | 한 주제, 큼직하고 단순한 형태 |
| 2 | 11–12 | 한 주제에 최소한의 소품 |
| 3 | 13–15 | 명확한 한 주제와 단순한 반복/배경 |
| 4 | 16–18 | 한 주제의 세부 또는 두 주제 |
| 5 | 19–22 | 두세 주제, 명확한 소품/간단한 배경 |
| 6 | 23–25 | 여러 구성 요소 또는 복잡한 단일 사물 |
| 7 | 26–30 | 복수 주제, 장면형 배경 |
| 8 | 31–36 | 여러 주제, 배경/소품의 세부 |
| 9 | 37 이상 (40 초과 별도 검토) | 풍부한 장면, 작은 칸을 과도하게 늘리지 않음 |

**00:30 사용자 추가 결정:** 숫자를 맞추기 위해 손그림의 자연스러운 선이나 인물 비례, 자세, 발·장화 등 주요 형태를 훼손하지 않는다. 칸 수는 우선 분류 기준이다. 40칸 초과는 9단계/고밀도 검토 대상으로 표시하고 단지 숫자를 이유로 강제 축소하지 않는다. 작은 칸의 실제 의미를 보고 의도된 디테일은 보존하며 확대·조작성 개선을 검토한다. 오리 시범안은 수치 통과에도 인체 비례와 손그림 형태 훼손으로 사용자 불승인(별도 거부 기록). 각 권 기존 구성은 그대로 유지하고, 전수 제안 분류에서 쉬움 도안 부족이 드러나면 별도 합의 후 보완한다. 도안 ID, 원본, 기존 색칠 저장물 및 의미를 보존한다.

## 콘텐츠 구성 기준 — 모든 책 공통 (00:36 사용자 승인)

쉬움 도안은 해당 세계관을 상징하는 **하나의 중심 대상**(주 오브젝트 또는 하나의 명확한 중심 그룹), 단순한 큰 면, 최소한의 배경과 보조 소품으로 구성한다. 이를 위해 복잡한 이야기 장면의 형태를 훼손하지 말고, 필요하면 해당 주제의 상징물을 별도 쉬운 도안으로 기획한다. 기존 363장 보존; 새 도안을 추가하거나 기존 작품을 퇴역시키는 경우는 콘텐츠 목록과 수량을 별도로 검토한다.

- 동물 마을: 동물 한 마리 또는 당근·도토리처럼 주제 소품
- 바닷속: 물고기 한 마리, 조개, 불가사리
- 우주 탐험: 행성·로켓·별, 공룡 섬: 공룡 한 마리 또는 알
- 탈것 마을: 하나의 탈것, 디저트 가게: 하나의 대표 디저트
- 운동 놀이터: 축구공·라켓·운동화 등 상징 도구
- 세계 문화 여행: 해당 나라의 대표 물건·건축 상징(장면 전체가 아님)
- 공주님들의 이야기: 백설공주 사과/마법 거울, 신데렐라 유리구두/호박 마차, 미녀와 야수 장미
- 우리 전래동화·유럽 옛이야기·이솝우화: 이야기의 상징 소품 또는 한 주인공

보통은 주제의 관계와 소품을 추가하며, 어려움은 여러 대상·배경이 어우러지는 장면을 표현한다. 모든 책에 쉬움 10장을 강제로 맞추지 않는다. 쉬움 판정의 시각 기록에 중심대상 이름, 주제와의 관계, main_objects=1, theme_symbol_or_subject=true, minimal_background=true를 명시한다.

## 원본 화풍 품질 게이트 (모든 수정 도안)

- 실제 원본/기존 경계 정비본과 신규 선화를 동일 640px 표시 좌표로 정규화해 6px 이내 선 위치 일치율을 양방향 비교한다. 양쪽 85% 이상, 잉크 밀도 0.80~1.20배, 중앙 및 상위 10% 선 굵기 지표 0.80~1.25배를 보수적인 자동 경고/실패 기준으로 둔다. 이는 사용자에게 불승인된 두꺼운 기하학적 재제작을 조기 차단하는 내부 QA 기준이며, 완벽한 유사성 또는 인체 정확도 판정이 아니다.
- 특히 인체·동물의 **발목, 발, 다리, 손, 얼굴** 및 자세/원형 실루엣, 주요 소품의 위치와 형태, 자연스러운 굵기 변화, 원본 특유의 유려한 손그림 표현을 눈으로 전후 비교한다. 수치에 맞으려고 주요 윤곽을 다시 그리거나 미세한 장식과 실제 해부 구조를 한꺼번에 삭제하지 않는다.
- 모든 변경 도안에는 실제 전후 비교 기록, 원본·후보 해시와 각각의 검수 체크를 요구한다. 정량 결과가 하나라도 실패하거나 검수 증거가 없으면 반영 불가. 사용자 불승인 자산 SHA는 별도 거부 목록에 넣고 그대로 재사용하지 않는다.
- 원본을 바꾸지 않고 분류만 검토할 때는 이 화풍 게이트에 의한 가짜 재제작을 요구하지 않는다.

## 실측 방식

- 실제 앱의 승인된 카탈로그(미승인 EXTRA 제외), 새로 그리기에서 선택되는 수정 맵 및 동일한 정사각 crop을 사용한다.
- 실제 채우기 엔진과 동일하게 red + green*256의 0 아닌 ID를 독립 칸으로 계산. crop 안 면적 0.03% 이상을 유효 칸으로 세며, 나머지 ID도 소실 없이 별도 micro 카운트로 공개한다. 미세한 실제 눈/장식이 우연히 micro로 분류되면 시각 검수에서 별도로 확인한다.
- 터치: 280 CSS px 정사각 그림판의 각 유효 칸에서 **최대 내접원 지름**을 구한다. 긴 좁은 띠를 큰 면적으로 착각하지 않는다. 12px 미만은 작은 칸으로 전수 보고, 8px 미만은 심각한 정밀 터치 위험. 쉬움의 작은 칸, 모든 레벨의 심각한 작은 칸을 검토 장애로 표시한다. 12px는 이 앱에서 채택한 QA 탐색 기준이지 접근성 표준으로 주장하지 않는다. 작은 칸이 꼭 필요한 그림은 확대 기능 및 실제 좁은 기기 터치 검증을 별도 논의해야 한다.
- 선화/맵/경계 overlay/크롭/레벨의 fingerprint를 사용하여 현재 상태와 변경 여부를 검증한다. 기존 저장작품의 원본 버전은 보존한다.
- 자동 검사는 실제 칸과 터치 위험을 측정하고, 장면 의미/오브젝트 수/그림의 적정성은 수동 검토한다.

## 하네스

```bash
python3 -m pip install pillow numpy scipy
python3 scripts/check-art-difficulty.py --self-test --report-dir qa-difficulty
python3 scripts/check-art-difficulty.py --strict --report-dir qa-difficulty
```

- 일반 CI는 기존 363장 상태를 **동결된 전환 기준**으로 비교한다. 기존 위반을 정상 도안으로 판정하지 않는다. 원본/맵/경계/크롭이 바이트 수준에서 동일하고 실제 칸 수에 맞는 메타데이터만 재분류한 경우 기존 터치 문제를 전환 단계에서만 유예한다. 신규/재작화 도안은 기존 예외를 승계할 수 없으며, 색칠칸·터치·화풍 및 시각 검수 기록을 모두 충족해야 통과한다.
- `--strict`는 예외 없이 전체 공개 도안을 검사한다. 현재 기존 미준수 도안 때문에 실패가 예상되며, 정비 완료 및 전체 시각 검수 전 **정식 출시 불가**. GitHub Actions 수동 실행의 strict_difficulty 옵션도 동일 검사 수행.
- 자동 검사는 사람의 시각 검수를 대신할 수 없다. `content/art-difficulty-review.json`에 실제 시각 검수 완료 도안별 기록:
```json
{
  "example-id": {
    "fingerprint": "<report fingerprint>",
    "main_objects": 2,
    "supporting_objects": 1,
    "background_complexity": "simple",
    "scene_band": "medium",
    "scene_preserved": true,
    "central_subject": "주제의 중심대상 (쉬움 필수)",
    "theme_symbol_or_subject": true,
    "minimal_background": true,
    "reference_hash": "<original reference hash; changed art only>",
    "candidate_hash": "<candidate ink sha; changed art only>",
    "anatomy_and_proportions_preserved": true,
    "pose_and_silhouette_preserved": true,
    "hand_drawn_line_quality_preserved": true,
    "scene_objects_preserved": true,
    "no_visual_artifacts": true,
    "comparison_evidence": "실제 전후 비교 자료 식별자와 시각 판정 근거",
    "reviewer": "실제 검수자",
    "notes": "원본과 신규 도안 비교 근거 및 의미 있는 칸/접근성 확인"
  }
}
```
- 원래 있던 문제를 허용 목록/기준 수정으로 숨기지 않는다. 기준 스냅샷은 최초 도입 때 한 번 작성했으며 CI가 갱신하지 않는다. 기존 도안 정비는 별도 버전/입력·저장·열기/PNG 내보내기 회귀 검증 및 실제 시각 확인 후 반영한다.

## 원본 유지 재분류

실제 카탈로그 363개의 1–9 단계는 content/art-difficulty-levels.json과 앱의 공개 카탈로그에 동일하게 반영된다. 단계별 색칠칸 수에 따르되 여러 중심 대상 또는 복잡한 장면인 기존 저칸수 도안은 검수 기록·원본 fingerprint로 증명한 경우에만 상향(art-difficulty-scene-overrides.json). 낮은 등급으로 임의 강등 금지. 모든 ID/책별 총수/원본 데이터는 그대로 유지. 실제 가로·세로 책 탐색에서 모든 363개 도안 접근과 grade 오름차순, 비어 있는 난이도 탭 제외를 검증한다. 후보 분류는 쉬움 37, 보통 49, 어려움 277. 원본 40개 저칸수 도안 시각 검토 기록 별도 보존; 작은 영역·미검수 도안은 여전히 엄격 출시 검사에서 장애로 표시된다.

## 2027-01-01: additive easy symbols

Owner selected **preserve all 363 existing drawings and add easy symbolic drawings**.
The 363 baseline IDs, source/map/crop fingerprints and historic QA packs remain
immutable, including complex story scenes. New additions are explicit records in
`content/easy-symbol-art.json`, not replacements, and contribute to the book's
total separately from the historic 30/33. The planned cohort is three per book
(12 books), each a clear, recognizable thematic subject with minimal backdrop.
The release framework checks the actual catalog ID union and three separately
verified symbols per book; no baseline exceptions for new art.

New 1280 display assets preserve native source pixels with padding (no enlargement);
their 640 coordinate ink and actual region map must agree with visible closed
regions across thresholds 100/155/210. Every actual mapped region requires a
safe 280 CSS px tap diameter ≥12px, 4–15 meaningful regions, grade 1–3, and
hash-bound visual review of natural hand-drawn style, anatomy/proportions and
theme. New symbols are independently checked, while the original 363 HD,
boundary and reader proof remains in place. Real browser QA fills each region,
checks isolation, undo/redo, durable draft reload and gallery save.
