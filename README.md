# 우도 웹진 (UDO Webzine)

제주의 작은 섬 우도(牛島)를 소개하는 1페이지 에디토리얼 웹진.
[`taste-skill`](https://github.com/Leonxlnx/taste-skill) 디자인 가이드를 따라 제작.

## 실행

별도 빌드 없이 `index.html` 을 브라우저로 열면 됩니다.
로컬 서버를 띄우면 폰트·동영상 캐시가 더 안정적입니다.

```bash
# Python 3
python -m http.server 5500
# 또는 VS Code Live Server 확장
```

## 이미지 파일 배치

`images/` 폴더에 다음 이름으로 사진을 저장해 주세요. (첨부해 주신 이미지 매칭)

| 파일 이름 | 사용 위치 | 첨부된 이미지 |
| --- | --- | --- |
| `images/aerial.jpg`     | Hero 배경 (항공 풍경) | 우도 항공샷 (드론) |
| `images/coast.jpg`      | Story 섹션 인물 컷 | 해안 마을 + 현무암 방파제 |
| `images/sunrise.jpg`    | Bento N·01 / Shorts 카드 | 성산일출봉을 바라보는 해변 |
| `images/lighthouse.jpg` | Bento N·02 / Hidden 카드 | 우도 등대 |
| `images/beach1.jpg`     | Bento N·03 / Family·Instagram 카드 | 하고수동 해변 (드론) |
| `images/haenyeo.jpg`    | Bento N·04 / Food·Instagram 카드 | 해녀상이 있는 백사장 |
| `images/map.jpg`        | Map 섹션 일러스트 지도 | 우도 일러스트 관광 지도 |

> 같은 이미지가 여러 곳에 재사용되도록 의도적으로 설계했습니다.
> 다른 이미지를 사용하고 싶다면 `index.html` 의 `<img src=...>` 만 바꿔도 됩니다.

## 구성

```
webzine/
├─ index.html      # 마크업 (시멘틱 9개 섹션)
├─ styles.css      # 디자인 (이중 베젤, 비대칭 벤토, 커스텀 cubic-bezier)
├─ script.js       # 인터랙션
├─ images/         # 사진 (사용자 배치)
└─ README.md
```

## 페이지 구성 (1page · 9 sections)

1. **Hero** — 항공 영상 느낌의 풀스크린 + “Watch the Film” CTA → 영상 섹션으로 스크롤
2. **Story** — 우도의 유래·역사 + 인용구 (스티키 사진)
3. **Nature** — 비대칭 벤토 그리드 4컷
4. **Access** — 입·출도 시간표 / 섬 안 이동 / 계절 권유
5. **Highlights** — 가족 여행 · 로컬 맛집 · 숨은 명소 (3카드)
6. **Play** — 우도에서 즐기는 7가지
7. **Map** — 일러스트 지도 + 네이버 지도 외부 링크 + 핀 정보
8. **Film** — YouTube 임베드 + 영상 요약 + “더보기” 토글
9. **Voices** — Instagram 2 + YouTube Shorts 2, 별점 리뷰 카드
10. **Guestbook** — Kakao / Naver / Google SNS 로그인 (목업) + 댓글 (localStorage)

## 디자인 원칙 (taste-skill)

- **타이포** — Fraunces (variable serif) + Space Grotesk + Noto Serif KR + Pretendard
  (Inter / Roboto / Arial 미사용)
- **레이아웃** — 비대칭 벤토 (Nature), 에디토리얼 스플릿 (Story)
- **카드** — `card--bezel` 이중 베젤 (외곽 헤어라인 + 내부 inset highlight)
- **모션** — `cubic-bezier(.22, 1, .36, 1)` 스프링 / blur+translateY 등장
- **퍼포먼스** — `transform`·`opacity` 만 애니메이트, `IntersectionObserver` 로 스크롤 리빌
- **컬러** — 크림 베이스(#F5F0E6) + 딥 오션(#1B4F73) + 아쿠아(#5FAFC4) + 코랄(#E37B5C)

## 인터랙션

| 동작 | 위치 |
| --- | --- |
| Hero 의 “Watch the Film” → 영상 섹션 자동 스크롤 + autoplay 인자 추가 | `script.js` |
| 영상 요약 “더보기 / 접기” | `#moreBtn`, `data-collapsed` |
| SNS 로그인 (Kakao / Naver / Google) | mock — `localStorage` 세션 저장, 랜덤 닉네임 부여 |
| 댓글 작성 / 표시 / 영구 저장 | `localStorage` (브라우저별) |
| 스크롤 리빌 / 헤더 블러 강화 | `IntersectionObserver` |
| 앵커 링크 부드러운 스크롤 | 모든 `a[href^="#"]` |

## 메모

- 네이버 지도는 iframe 임베드를 차단하므로, **외부 링크 + 일러스트 지도** 조합으로 구성했습니다.
- SNS 로그인은 데모 목업입니다. 실제 OAuth 연결 시 `script.js` 의 `ssoBtns` 핸들러를 각 공급자 SDK 로 교체하세요.
- “Voices” 섹션의 인스타·쇼츠 4편은 우도 관련 추천 콘텐츠로 가는 검색·태그 페이지로 연결됩니다. 실제 추천 콘텐츠 URL을 받으면 `<a class="vcard__thumb" href="...">` 만 교체.

— Issue 06 · Summer 2026
