# 직소 퍼즐

내 사진을 올리면 조각으로 잘라 섞어 주는 브라우저 퍼즐 게임입니다. 조각을 끌어다 제자리에 가까이 놓으면 '딱' 소리와 함께 붙고, 모두 맞추면 축하 화면이 나옵니다.

**▶ 플레이: https://jigsaw-puzzle-psi.vercel.app**

![게임 화면](docs/screenshot.png)

## 주요 기능

- **내 사진으로 퍼즐 만들기**: 어떤 비율의 사진이든 가운데를 정사각형으로 잘라 써서 늘어나 보이지 않습니다.
- **난이도 2×2 ~ 6×6**: 슬라이더로 조각 수를 고릅니다(4~36조각).
- **스냅**: 정답 위치에서 20px 안에 놓으면 자동으로 붙고 더 이상 움직이지 않습니다.
- **효과음**: 조각이 맞을 때와 퍼즐을 완성했을 때 소리가 납니다.
- **모바일 지원**: 퍼즐판이 화면 폭에 맞춰 줄어들고, 터치로 조각을 끌 수 있습니다.

## 실행 방법

```bash
git clone https://github.com/umgeunchan/jigsaw-puzzle.git
cd jigsaw-puzzle
npm install
npm start          # http://localhost:3000
```

`npm run build`로 배포용 파일을 `build/`에 만듭니다.

## 구조

```
jigsaw-puzzle/
├── public/
│   └── sounds/            # snap.mp3, success.mp3
└── src/
    ├── App.js             # 사진 업로드(정사각형 자르기), 난이도 설정, 화면 전환, 완성 메시지
    ├── App.css
    └── components/
        └── GameBoard.js   # 조각 생성·섞기, 드래그와 스냅, 완성 판정, 효과음
```

## 구현 메모

- **조각 그리기**: 이미지를 실제로 자르지 않고, 각 조각의 `background-position`을 정답 위치만큼 밀어서 같은 이미지의 다른 부분이 보이게 합니다.
- **화면 크기와 무관한 위치**: 조각 위치를 퍼즐판 크기에 대한 비율(0~1)로 저장해서, 창 크기가 바뀌어도 조각이 제자리를 유지합니다.
- **완성 판정**: 상태 갱신 함수 안이 아니라 상태가 바뀐 뒤 `useEffect`에서 판정해, 개발 모드(StrictMode)에서 효과음이 두 번 나는 문제를 막았습니다.

## 기술 스택

- React 19 (Create React App)
- Framer Motion (드래그·애니메이션)
- lucide-react (아이콘)
