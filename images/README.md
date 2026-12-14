# 굿데이짐 사진 교체 가이드 (`images/`)

현재 웹사이트는 사진이 없어도 깔끔하게 보이도록 일러스트가 들어가 있습니다.
실제 스튜디오 및 트레이너 사진을 촬영하신 뒤 이 폴더(`images/`)에 넣으시면 쉽게 교체할 수 있습니다.

## 추천 사진 파일명 & 권장 비율
- `hero-studio.jpg` — 채광 좋은 메인 스튜디오 전경 (16:10, 가로 1600px 이상)
- `space-weight.jpg` — 웨이트 존 전경 (16:9)
- `space-pilates.jpg` — 필라테스 기구 존 전경 (16:9)
- `trainer-1.jpg`, `trainer-2.jpg`, `trainer-3.jpg` — 트레이너 프로필 사진 (1:1 정사각형, 밝은 배경)

## 트레이너 사진 적용 방법
`site-config.js`의 `trainers` 항목에서 `photo: ""` 부분을 아래처럼 변경하면 즉시 적용됩니다:
```js
photo: "images/trainer-1.jpg",
```
