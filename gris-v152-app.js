import {canDisplayBook} from "./book-release.js";
import {attachPaintZoom} from "./gris-paint-zoom.mjs?rev=canvas-zoom-20270101";
import {READER_PREVIEW_BOXES} from "./gris-reader-preview.mjs?rev=easy-symbols-20270101";
import {HD_ART_PACKS} from "./gris-hd-art.mjs";
const hdPackCache=new Map();
async function loadHighResInk(id){
 if(EASY_SYMBOL_ART.some(p=>p.id===id))return loadImage(asset("assets/symbols/"+id+"-hd.webp"));
 const pack=HD_ART_PACKS[id];if(!pack)return null;
 if(!hdPackCache.has(pack))hdPackCache.set(pack,import("./assets/hd/"+pack+"?rev=1280-v1").catch(e=>{hdPackCache.delete(pack);throw e}));
 const module=await hdPackCache.get(pack);return loadImage(module.default[id]);
}
import {strokeSample,paintSegment,canonicalPaintColor,addCustomPaint} from "./gris-paint-strokes.mjs";
const EXTRA={
 "animals": [
  [
   "안녕 곰돌이",
   "easy"
  ],
  [
   "복슬복슬 꼬리 여우",
   "easy"
  ],
  [
   "코를 올린 아기 코끼리",
   "easy"
  ],
  [
   "낙엽 옆 고슴도치",
   "easy"
  ],
  [
   "동글 귀 코알라",
   "easy"
  ],
  [
   "방긋 웃는 판다",
   "easy"
  ],
  [
   "구름 같은 아기 양",
   "easy"
  ],
  [
   "털실을 만난 고양이",
   "medium"
  ],
  [
   "꽃밭 나들이 병아리",
   "medium"
  ],
  [
   "연잎 위 개구리",
   "medium"
  ],
  [
   "강아지의 소풍 가방",
   "medium"
  ],
  [
   "다람쥐의 도토리 세 알",
   "medium"
  ],
  [
   "꿀단지 곁 아기 곰",
   "medium"
  ],
  [
   "호박을 고른 아기 돼지",
   "medium"
  ],
  [
   "달밤 지킴이 부엉이",
   "medium"
  ],
  [
   "편지를 받은 생쥐",
   "medium"
  ],
  [
   "뛰어노는 아기 염소",
   "medium"
  ],
  [
   "동물들의 숲속 도시락",
   "hard"
  ],
  [
   "여우와 다람쥐의 버섯 다리",
   "hard"
  ],
  [
   "고양이와 강아지의 별밤 캠핑",
   "hard"
  ],
  [
   "개구리의 연못 배 타기",
   "hard"
  ],
  [
   "판다와 코알라의 연날리기",
   "hard"
  ],
  [
   "부엉이 우체국의 아침",
   "hard"
  ],
  [
   "병아리와 아기 양의 음악회",
   "hard"
  ],
  [
   "돼지 마을의 가을 수확",
   "hard"
  ],
  [
   "코끼리와 염소의 꽃가게",
   "hard"
  ]
 ],
 "sea": [
  [
   "웃는 바다표범",
   "easy"
  ],
  [
   "별 모양 불가사리",
   "easy"
  ],
  [
   "춤추는 해파리",
   "easy"
  ],
  [
   "아기 상어의 미소",
   "easy"
  ],
  [
   "집게를 든 꽃게",
   "easy"
  ],
  [
   "꼬리를 만 해마",
   "easy"
  ],
  [
   "볼이 빵빵한 복어",
   "easy"
  ],
  [
   "물뱀의 숨바꼭질",
   "medium"
  ],
  [
   "모래 위의 가오리",
   "medium"
  ],
  [
   "점프하는 돌고래",
   "medium"
  ],
  [
   "소라의 둥근 집",
   "medium"
  ],
  [
   "반짝이는 진주",
   "medium"
  ],
  [
   "바닷가재 산책",
   "medium"
  ],
  [
   "뿔이 있는 고래",
   "medium"
  ],
  [
   "오징어의 물방울",
   "medium"
  ],
  [
   "리본을 단 나비고기",
   "medium"
  ],
  [
   "모래 동전과 조개",
   "medium"
  ],
  [
   "난파선의 보물방",
   "hard"
  ],
  [
   "잠수함과 숨은 해저 동굴",
   "hard"
  ],
  [
   "산호성의 물고기 행진",
   "hard"
  ],
  [
   "빛을 켜는 심해 친구들",
   "hard"
  ],
  [
   "소라게와 바다의 편지",
   "hard"
  ],
  [
   "바다 아래의 선물 상자",
   "hard"
  ],
  [
   "조개 왕관을 찾는 해마",
   "hard"
  ],
  [
   "꽃게가 안내하는 산호 정원",
   "hard"
  ],
  [
   "등불 따라 바다 탐험",
   "hard"
  ]
 ],
 "dino": [
  [
   "목이 긴 디플로",
   "easy"
  ],
  [
   "등판이 멋진 스테고",
   "easy"
  ],
  [
   "갑옷을 입은 안킬로",
   "easy"
  ],
  [
   "볏이 멋진 파라",
   "easy"
  ],
  [
   "동글 머리 파키",
   "easy"
  ],
  [
   "깃털 달린 오비",
   "easy"
  ],
  [
   "날개 펼친 프테라",
   "easy"
  ],
  [
   "큰 발자국을 따라",
   "medium"
  ],
  [
   "엄지 척 이구아노",
   "medium"
  ],
  [
   "바람 타고 달리기",
   "medium"
  ],
  [
   "나뭇잎 간식 시간",
   "medium"
  ],
  [
   "버섯 사이 스테고",
   "medium"
  ],
  [
   "솔방울 같은 돌멩이",
   "medium"
  ],
  [
   "잠자리와 만난 파라",
   "medium"
  ],
  [
   "화산을 보러 간 파키",
   "medium"
  ],
  [
   "오비의 포근한 둥지",
   "medium"
  ],
  [
   "하늘을 한 바퀴",
   "medium"
  ],
  [
   "폭포 아래 소풍",
   "hard"
  ],
  [
   "달빛 발자국 탐정",
   "hard"
  ],
  [
   "아기 공룡을 기다려요",
   "hard"
  ],
  [
   "암모나이트 화석 찾기",
   "hard"
  ],
  [
   "갈대숲 잠자리 소동",
   "hard"
  ],
  [
   "용암 산 옆의 산책",
   "hard"
  ],
  [
   "비가 그친 공룡 섬",
   "hard"
  ],
  [
   "숲속 열매 장터",
   "hard"
  ],
  [
   "바위 언덕을 넘어서",
   "hard"
  ]
 ],
 "rides": [
  [
   "명랑한 꼬마 택시",
   "easy"
  ],
  [
   "별빛 스케이트보드",
   "easy"
  ],
  [
   "하늘을 나는 열기구",
   "easy"
  ],
  [
   "바람을 타는 돛단배",
   "easy"
  ],
  [
   "동글동글 나들이 버스",
   "easy"
  ],
  [
   "바다를 보는 잠수정",
   "easy"
  ],
  [
   "씽씽 발차기 킥보드",
   "easy"
  ],
  [
   "출동하는 구급차",
   "medium"
  ],
  [
   "상자를 옮기는 지게차",
   "medium"
  ],
  [
   "흙더미 미는 불도저",
   "medium"
  ],
  [
   "밭에 나온 트랙터",
   "medium"
  ],
  [
   "도움을 주는 견인차",
   "medium"
  ],
  [
   "마을을 지나는 전차",
   "medium"
  ],
  [
   "하늘을 도는 헬리콥터",
   "medium"
  ],
  [
   "파도를 가르는 구조선",
   "medium"
  ],
  [
   "상자를 싣는 배달 자전거",
   "medium"
  ],
  [
   "산을 오르는 케이블카",
   "medium"
  ],
  [
   "역으로 들어오는 지하철",
   "hard"
  ],
  [
   "비행기 옆 공항 버스",
   "hard"
  ],
  [
   "얼음을 헤치는 배",
   "hard"
  ],
  [
   "동네를 돌며 쓰레기를 줍는 차",
   "hard"
  ],
  [
   "과일을 파는 이동 가게",
   "hard"
  ],
  [
   "눈길을 여는 제설차",
   "hard"
  ],
  [
   "공사장의 레미콘",
   "hard"
  ],
  [
   "물 위로 내리는 수상 비행기",
   "hard"
  ],
  [
   "자동차를 실어 나르는 차",
   "hard"
  ]
 ],
 "space": [
  [
   "달에게 인사해",
   "easy"
  ],
  [
   "꼬리가 긴 혜성",
   "easy"
  ],
  [
   "방긋 웃는 태양",
   "easy"
  ],
  [
   "빙글빙글 우주 로봇",
   "easy"
  ],
  [
   "구르르 작은 운석",
   "easy"
  ],
  [
   "내 첫 우주 장화",
   "easy"
  ],
  [
   "꽃잎 닮은 작은 위성",
   "easy"
  ],
  [
   "달에서 사진 한 장",
   "medium"
  ],
  [
   "별빛 사진기",
   "medium"
  ],
  [
   "반짝이는 인공위성",
   "medium"
  ],
  [
   "둥근 비행 접시",
   "medium"
  ],
  [
   "전파를 듣는 접시",
   "medium"
  ],
  [
   "달 흙을 살피는 차",
   "medium"
  ],
  [
   "푸른 별과 쌍둥이 달",
   "medium"
  ],
  [
   "혜성을 따라가는 탐사선",
   "medium"
  ],
  [
   "우주 정원에 핀 꽃",
   "medium"
  ],
  [
   "별을 나르는 우주선",
   "medium"
  ],
  [
   "고요한 달 기상대",
   "hard"
  ],
  [
   "별빛 우체통",
   "hard"
  ],
  [
   "달 기지의 유리 정원",
   "hard"
  ],
  [
   "별똥별을 만난 구조대",
   "hard"
  ],
  [
   "우주 호텔에 도착했어요",
   "hard"
  ],
  [
   "달 창고의 보급 날",
   "hard"
  ],
  [
   "별빛 캠프의 밤",
   "hard"
  ],
  [
   "바람개비 행성 축제",
   "hard"
  ],
  [
   "우주 캡슐 수리소",
   "hard"
  ]
 ],
 "treats": [
  [
   "줄무늬 사탕",
   "easy"
  ],
  [
   "별빛 컵케이크",
   "easy"
  ],
  [
   "딸기 얼음과자",
   "easy"
  ],
  [
   "체리 젤리",
   "easy"
  ],
  [
   "딸기 푸딩",
   "easy"
  ],
  [
   "왕 마카롱",
   "easy"
  ],
  [
   "갓 구운 빵",
   "easy"
  ],
  [
   "가을 사과 타르트",
   "medium"
  ],
  [
   "꿀 뿌린 팬케이크",
   "medium"
  ],
  [
   "그물무늬 파이",
   "medium"
  ],
  [
   "마시멜로 코코아",
   "medium"
  ],
  [
   "딸기 롤케이크",
   "medium"
  ],
  [
   "과일 격자 와플",
   "medium"
  ],
  [
   "소금 프레첼",
   "medium"
  ],
  [
   "과일 요거트 그릇",
   "medium"
  ],
  [
   "생강 과자 친구",
   "medium"
  ],
  [
   "크림 파르페",
   "medium"
  ],
  [
   "휴일 빵 굽는 주방",
   "hard"
  ],
  [
   "따끈한 우유 간식",
   "hard"
  ],
  [
   "딸기잼 만드는 날",
   "hard"
  ],
  [
   "세 가지 여름 간식",
   "hard"
  ],
  [
   "생강 과자와 쿠키 포장",
   "hard"
  ],
  [
   "소풍 도시락의 달콤한 빵",
   "hard"
  ],
  [
   "과일 잔치의 접시",
   "hard"
  ],
  [
   "아침 와플과 모닝빵",
   "hard"
  ],
  [
   "눈 오는 날 아이스크림 가게",
   "hard"
  ]
 ]
};

const NEW_ART={
 "animals": [
  [
   "animals-r01",
   "도토리를 안은 다람쥐",
   "easy"
  ],
  [
   "animals-r02",
   "사과를 안은 고슴도치",
   "easy"
  ],
  [
   "animals-r03",
   "당근 뒤의 아기 토끼",
   "easy"
  ],
  [
   "animals-r04",
   "바위 위의 아기 염소",
   "easy"
  ],
  [
   "animals-r05",
   "고구마를 캐는 아기 돼지",
   "easy"
  ],
  [
   "animals-r06",
   "울타리에 기댄 아기 양",
   "easy"
  ],
  [
   "animals-r07",
   "통나무를 안은 비버",
   "easy"
  ],
  [
   "animals-r08",
   "냇가에서 목도리를 빠는 너구리",
   "medium"
  ],
  [
   "animals-r09",
   "연꽃에 손을 뻗는 수달",
   "medium"
  ],
  [
   "animals-r10",
   "개울물을 마시는 아기 사슴",
   "medium"
  ],
  [
   "animals-r11",
   "빵집 창가의 오소리",
   "medium"
  ],
  [
   "animals-r12",
   "호박을 나르는 고슴도치",
   "medium"
  ],
  [
   "animals-r13",
   "의자를 칠하는 아기 판다",
   "medium"
  ],
  [
   "animals-r14",
   "해바라기씨를 모으는 생쥐",
   "medium"
  ],
  [
   "animals-r15",
   "편지를 배달하는 강아지",
   "medium"
  ],
  [
   "animals-r16",
   "애벌레를 만난 닭과 병아리",
   "medium"
  ],
  [
   "animals-r17",
   "종이배를 띄우는 생쥐 형제",
   "medium"
  ],
  [
   "animals-r18",
   "다람쥐와 생쥐의 도자기 공방",
   "hard"
  ],
  [
   "animals-r19",
   "오소리와 부엉이의 숲속 우체국",
   "hard"
  ],
  [
   "animals-r20",
   "수달이 지키는 연못의 아기 오리",
   "hard"
  ],
  [
   "animals-r21",
   "토끼와 너구리의 딸기잼 가게",
   "hard"
  ],
  [
   "animals-r22",
   "나무 위 숲속 악단",
   "hard"
  ],
  [
   "animals-r23",
   "고양이와 고슴도치의 빨래 날",
   "hard"
  ],
  [
   "animals-r24",
   "왜가리를 바라보는 여우",
   "hard"
  ],
  [
   "animals-r25",
   "숲속 기차가 지나가는 날",
   "hard"
  ],
  [
   "animals-r26",
   "온실을 기웃거리는 고양이",
   "hard"
  ],
  [
   "animals-r27",
   "무지개 아래 훨훨",
   "easy"
  ],
  [
   "animals-r28",
   "무지개 꽃밭의 유니콘",
   "medium"
  ],
  [
   "animals-r29",
   "무지개 폭포의 유니콘",
   "hard"
  ]
 ],
 "sea": [
  [
   "sea-r01",
   "조개 곁의 가오리",
   "easy"
  ],
  [
   "sea-r02",
   "돌을 안은 아기 물범",
   "easy"
  ],
  [
   "sea-r03",
   "춤추는 물결 해파리",
   "easy"
  ],
  [
   "sea-r04",
   "집게를 든 왕게",
   "easy"
  ],
  [
   "sea-r05",
   "다시마에 숨은 해마",
   "easy"
  ],
  [
   "sea-r06",
   "소라가 반가운 바다뱀",
   "easy"
  ],
  [
   "sea-r07",
   "톡톡 물방울 복어",
   "easy"
  ],
  [
   "sea-r08",
   "물방울을 통과하는 돌고래",
   "medium"
  ],
  [
   "sea-r09",
   "춤추는 리본 물고기",
   "medium"
  ],
  [
   "sea-r10",
   "동굴 밖을 보는 곰치",
   "medium"
  ],
  [
   "sea-r11",
   "보물 동전 위의 문어",
   "medium"
  ],
  [
   "sea-r12",
   "말미잘을 만난 일각고래",
   "medium"
  ],
  [
   "sea-r13",
   "편지병을 주운 소라게",
   "medium"
  ],
  [
   "sea-r14",
   "등을 켠 아귀",
   "medium"
  ],
  [
   "sea-r15",
   "쥐가오리와 작은 길잡이들",
   "medium"
  ],
  [
   "sea-r16",
   "조개를 지키는 줄무늬 바다뱀",
   "medium"
  ],
  [
   "sea-r17",
   "가재와 부채 조개",
   "medium"
  ],
  [
   "sea-r18",
   "해저 협곡을 찾은 잠수함",
   "hard"
  ],
  [
   "sea-r19",
   "난파선과 숨은 보물",
   "hard"
  ],
  [
   "sea-r20",
   "진주를 찾은 심해 친구들",
   "hard"
  ],
  [
   "sea-r21",
   "산호 왕국 물고기 행진",
   "hard"
  ],
  [
   "sea-r22",
   "바다에 띄운 두 친구의 편지",
   "hard"
  ],
  [
   "sea-r23",
   "새우가 꾸민 조개 도서관",
   "hard"
  ],
  [
   "sea-r24",
   "소라게와 가오리의 찻자리",
   "hard"
  ],
  [
   "sea-r25",
   "진주를 발견한 해달",
   "hard"
  ],
  [
   "sea-r26",
   "바다에 잠긴 별빛 관측소",
   "hard"
  ]
 ],
 "dino": [
  [
   "dino-r01",
   "큰 꽃 향기를 맡는 디플로",
   "easy"
  ],
  [
   "dino-r02",
   "발을 살짝 든 스테고",
   "easy"
  ],
  [
   "dino-r03",
   "꼬리를 돌아보는 안킬로",
   "easy"
  ],
  [
   "dino-r04",
   "커다란 잎을 든 트리케라",
   "easy"
  ],
  [
   "dino-r05",
   "하품하는 파라",
   "easy"
  ],
  [
   "dino-r06",
   "알을 꼭 안은 오비",
   "easy"
  ],
  [
   "dino-r07",
   "구름 위 프테라",
   "easy"
  ],
  [
   "dino-r08",
   "커다란 발자국을 만난 티라노",
   "medium"
  ],
  [
   "dino-r09",
   "통나무를 두드리는 파키",
   "medium"
  ],
  [
   "dino-r10",
   "둥지에 잎을 덮는 오비",
   "medium"
  ],
  [
   "dino-r11",
   "징검돌을 건너는 디플로",
   "medium"
  ],
  [
   "dino-r12",
   "버섯을 살펴보는 스테고",
   "medium"
  ],
  [
   "dino-r13",
   "잠자리를 만난 파라",
   "medium"
  ],
  [
   "dino-r14",
   "웅덩이를 건너는 트리케라",
   "medium"
  ],
  [
   "dino-r15",
   "발자국을 쫓는 랩터",
   "medium"
  ],
  [
   "dino-r16",
   "돌 아치에 내려앉는 프테라",
   "medium"
  ],
  [
   "dino-r17",
   "야자 잎을 나누는 형제",
   "medium"
  ],
  [
   "dino-r18",
   "폭포 앞 소풍",
   "hard"
  ],
  [
   "dino-r19",
   "암모나이트를 찾았어요",
   "hard"
  ],
  [
   "dino-r20",
   "갈대숲에서 만난 친구들",
   "hard"
  ],
  [
   "dino-r21",
   "숲속 열매 따기",
   "hard"
  ],
  [
   "dino-r22",
   "알에서 만나는 첫 인사",
   "hard"
  ],
  [
   "dino-r23",
   "비가 그친 공룡 섬",
   "hard"
  ],
  [
   "dino-r24",
   "거대한 발자국을 만난 두 친구",
   "hard"
  ],
  [
   "dino-r25",
   "따뜻한 돌 온천",
   "hard"
  ],
  [
   "dino-r26",
   "바위를 오르는 안킬로 형제",
   "hard"
  ]
 ],
 "rides": [
  [
   "rides-r01",
   "명랑한 꼬마 택시",
   "easy"
  ],
  [
   "rides-r02",
   "리본 달린 킥보드",
   "easy"
  ],
  [
   "rides-r03",
   "곰돌이 열기구",
   "easy"
  ],
  [
   "rides-r04",
   "바람을 타는 돛단배",
   "easy"
  ],
  [
   "rides-r05",
   "보글보글 잠수정",
   "easy"
  ],
  [
   "rides-r06",
   "캠핑 가는 작은 밴",
   "easy"
  ],
  [
   "rides-r07",
   "토끼의 눈썰매",
   "easy"
  ],
  [
   "rides-r08",
   "편지를 전하는 우편차",
   "medium"
  ],
  [
   "rides-r09",
   "상자를 옮기는 지게차",
   "medium"
  ],
  [
   "rides-r10",
   "호박밭 트랙터",
   "medium"
  ],
  [
   "rides-r11",
   "꼬마 차를 싣는 견인차",
   "medium"
  ],
  [
   "rides-r12",
   "곰 조종사의 헬리콥터",
   "medium"
  ],
  [
   "rides-r13",
   "오리를 돕는 구조선",
   "medium"
  ],
  [
   "rides-r14",
   "빵을 나르는 자전거",
   "medium"
  ],
  [
   "rides-r15",
   "숲 위를 지나는 케이블카",
   "medium"
  ],
  [
   "rides-r16",
   "돌을 미는 불도저",
   "medium"
  ],
  [
   "rides-r17",
   "여우의 여행 자동차",
   "medium"
  ],
  [
   "rides-r18",
   "토끼가 기다리는 지하철",
   "hard"
  ],
  [
   "rides-r19",
   "비행기 앞 공항 버스",
   "hard"
  ],
  [
   "rides-r20",
   "펭귄과 쇄빙선",
   "hard"
  ],
  [
   "rides-r21",
   "동네 재활용 수거차",
   "hard"
  ],
  [
   "rides-r22",
   "과일 시장 트럭",
   "hard"
  ],
  [
   "rides-r23",
   "눈길을 여는 제설차",
   "hard"
  ],
  [
   "rides-r24",
   "놀이터를 짓는 레미콘",
   "hard"
  ],
  [
   "rides-r25",
   "숲속 호수의 수상 비행기",
   "hard"
  ],
  [
   "rides-r26",
   "자동차를 싣는 운반차",
   "hard"
  ]
 ],
 "space": [
  [
   "space-r01",
   "별을 안은 초승달",
   "easy"
  ],
  [
   "space-r02",
   "우주인 헬멧",
   "easy"
  ],
  [
   "space-r03",
   "꼬리가 긴 혜성",
   "easy"
  ],
  [
   "space-r04",
   "별무늬 달 장화",
   "easy"
  ],
  [
   "space-r05",
   "작은 비행 접시",
   "easy"
  ],
  [
   "space-r06",
   "달팽이 우주인",
   "easy"
  ],
  [
   "space-r07",
   "별을 안은 로봇",
   "easy"
  ],
  [
   "space-r08",
   "별빛 등불 견인선",
   "medium"
  ],
  [
   "space-r09",
   "서로 이어진 우주선",
   "medium"
  ],
  [
   "space-r10",
   "우주 강아지의 망원경",
   "medium"
  ],
  [
   "space-r11",
   "달 관측 풍선",
   "medium"
  ],
  [
   "space-r12",
   "달의 발자국 사진",
   "medium"
  ],
  [
   "space-r13",
   "달에서 코코아 한 잔",
   "medium"
  ],
  [
   "space-r14",
   "월면 탐사차와 바위",
   "medium"
  ],
  [
   "space-r15",
   "캡슐을 살피는 정비사",
   "medium"
  ],
  [
   "space-r16",
   "유리병 속 우주 식물",
   "medium"
  ],
  [
   "space-r17",
   "소포를 배달하는 로봇",
   "medium"
  ],
  [
   "space-r18",
   "초승달 연을 탄 탐험선",
   "hard"
  ],
  [
   "space-r19",
   "외계 친구 구출 작전",
   "hard"
  ],
  [
   "space-r20",
   "달 발자국 속 돌 친구들",
   "hard"
  ],
  [
   "space-r21",
   "달 바위 사이 해먹",
   "hard"
  ],
  [
   "space-r22",
   "달 마을의 축제",
   "hard"
  ],
  [
   "space-r23",
   "달 정비소의 하루",
   "hard"
  ],
  [
   "space-r24",
   "달 기지의 점심시간",
   "hard"
  ],
  [
   "space-r25",
   "혜성을 관찰하는 밤",
   "hard"
  ],
  [
   "space-r26",
   "달 기지의 꽃 온실",
   "hard"
  ]
 ],
 "treats": [
  [
   "treats-r01",
   "딸기 얼음과자",
   "easy"
  ],
  [
   "treats-r02",
   "곰돌이 슈크림",
   "easy"
  ],
  [
   "treats-r03",
   "체리 젤리",
   "easy"
  ],
  [
   "treats-r04",
   "왕 리본 사탕",
   "easy"
  ],
  [
   "treats-r05",
   "버터 크루아상",
   "easy"
  ],
  [
   "treats-r06",
   "초콜릿에 찍은 딸기",
   "easy"
  ],
  [
   "treats-r07",
   "사과 조각 타르트",
   "easy"
  ],
  [
   "treats-r08",
   "생강 쿠키 친구",
   "medium"
  ],
  [
   "treats-r09",
   "꿀벌의 팬케이크",
   "medium"
  ],
  [
   "treats-r10",
   "토끼의 과일 롤케이크",
   "medium"
  ],
  [
   "treats-r11",
   "베리 치즈케이크",
   "medium"
  ],
  [
   "treats-r12",
   "목도리와 따뜻한 코코아",
   "medium"
  ],
  [
   "treats-r13",
   "생쥐의 사탕 상자",
   "medium"
  ],
  [
   "treats-r14",
   "여우 쿠키 만들기",
   "medium"
  ],
  [
   "treats-r15",
   "바나나 와플",
   "medium"
  ],
  [
   "treats-r16",
   "과일 파르페",
   "medium"
  ],
  [
   "treats-r17",
   "잼을 곁들인 스콘",
   "medium"
  ],
  [
   "treats-r18",
   "고양이의 딸기 케이크 공방",
   "hard"
  ],
  [
   "treats-r19",
   "토끼의 아이스크림 자전거",
   "hard"
  ],
  [
   "treats-r20",
   "눈 오는 날 찐빵 가게",
   "hard"
  ],
  [
   "treats-r21",
   "레서판다의 월병 잔치",
   "hard"
  ],
  [
   "treats-r22",
   "고슴도치의 사과 파이 소풍",
   "hard"
  ],
  [
   "treats-r23",
   "바닷가 레모네이드 소풍",
   "hard"
  ],
  [
   "treats-r24",
   "너구리네 디저트 진열대",
   "hard"
  ],
  [
   "treats-r25",
   "꽃시장의 페이스트리 손수레",
   "hard"
  ],
  [
   "treats-r26",
   "코알라의 생일 케이크",
   "hard"
  ]
 ]
};

const asset=p=>globalThis.__SAEK_ASSETS?.[p]||p;
const $=(q,el=document)=>el.querySelector(q);
const app=$("#app"), dialog=$("#modal"), toast=$("#toast");
const N=640, PAPER="#fffaf0";
// Native-pixel crop windows, on explicitly reviewed pages only. The original ink
// and old map remain unchanged; all stored coordinates remain 640-based.
const BOUNDARY_REVISIONS=Object.freeze(/*REVISED_MANIFEST*/{"animals-1":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-2":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-3":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"animals"},"animals-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r08":{"x":83,"y":83,"w":473,"h":473,"version":1,"patch":true,"bundle":"animals"},"animals-r09":{"x":82,"y":81,"w":477,"h":477,"version":1,"patch":true,"bundle":"animals"},"animals-r10":{"x":82,"y":82,"w":476,"h":476,"version":1,"patch":true,"bundle":"animals"},"animals-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r12":{"x":82,"y":82,"w":475,"h":475,"version":1,"patch":true,"bundle":"animals"},"animals-r13":{"x":76,"y":76,"w":487,"h":487,"version":1,"patch":true,"bundle":"animals"},"animals-r14":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r15":{"x":39,"y":39,"w":562,"h":562,"version":1,"patch":true,"bundle":"animals"},"animals-r16":{"x":40,"y":39,"w":561,"h":561,"version":1,"patch":true,"bundle":"animals"},"animals-r17":{"x":39,"y":39,"w":562,"h":562,"version":1,"patch":true,"bundle":"animals"},"animals-r18":{"x":79,"y":79,"w":482,"h":482,"version":1,"patch":true,"bundle":"animals"},"animals-r19":{"x":78,"y":78,"w":483,"h":483,"version":1,"patch":true,"bundle":"animals"},"animals-r20":{"x":78,"y":79,"w":484,"h":484,"version":1,"patch":true,"bundle":"animals"},"animals-r21":{"x":78,"y":78,"w":483,"h":483,"version":1,"patch":true,"bundle":"animals"},"animals-r22":{"x":79,"y":79,"w":481,"h":481,"version":1,"patch":true,"bundle":"animals"},"animals-r23":{"x":78,"y":78,"w":483,"h":483,"version":1,"patch":true,"bundle":"animals"},"animals-r24":{"x":39,"y":38,"w":562,"h":562,"version":1,"patch":true,"bundle":"animals"},"animals-r25":{"x":39,"y":39,"w":562,"h":562,"version":1,"patch":true,"bundle":"animals"},"animals-r26":{"x":39,"y":38,"w":562,"h":562,"version":1,"patch":true,"bundle":"animals"},"animals-r27":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r28":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"animals-r29":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"animals"},"sea-1":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"sea"},"sea-2":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"sea"},"sea-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r09":{"x":22,"y":21,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r10":{"x":22,"y":22,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r12":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r13":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"sea"},"sea-r14":{"x":22,"y":21,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r15":{"x":22,"y":21,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r16":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r17":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sea"},"sea-r18":{"x":24,"y":24,"w":592,"h":592,"version":1,"patch":true,"bundle":"sea"},"sea-r19":{"x":23,"y":22,"w":594,"h":594,"version":1,"patch":true,"bundle":"sea"},"sea-r20":{"x":23,"y":23,"w":593,"h":593,"version":1,"patch":true,"bundle":"sea"},"sea-r21":{"x":22,"y":21,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r22":{"x":22,"y":22,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r23":{"x":22,"y":21,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r24":{"x":22,"y":22,"w":595,"h":595,"version":1,"patch":true,"bundle":"sea"},"sea-r25":{"x":22,"y":22,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"sea-r26":{"x":22,"y":22,"w":596,"h":596,"version":1,"patch":true,"bundle":"sea"},"space-1":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"space"},"space-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"space"},"space-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r12":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r13":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r14":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r15":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r16":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r17":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r18":{"x":38,"y":38,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r19":{"x":38,"y":38,"w":562,"h":562,"version":1,"patch":true,"bundle":"space"},"space-r20":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"space"},"space-r21":{"x":38,"y":38,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r22":{"x":38,"y":38,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r23":{"x":38,"y":39,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r24":{"x":38,"y":38,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r25":{"x":39,"y":38,"w":563,"h":563,"version":1,"patch":true,"bundle":"space"},"space-r26":{"x":39,"y":38,"w":562,"h":562,"version":1,"patch":true,"bundle":"space"},"dino-1":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"dino"},"dino-2":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-3":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"dino"},"dino-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r10":{"x":47,"y":47,"w":546,"h":546,"version":1,"patch":true,"bundle":"dino"},"dino-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r12":{"x":42,"y":44,"w":551,"h":551,"version":1,"patch":true,"bundle":"dino"},"dino-r13":{"x":48,"y":47,"w":544,"h":544,"version":1,"patch":true,"bundle":"dino"},"dino-r14":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r15":{"x":47,"y":47,"w":546,"h":546,"version":1,"patch":true,"bundle":"dino"},"dino-r16":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r17":{"x":47,"y":47,"w":546,"h":546,"version":1,"patch":true,"bundle":"dino"},"dino-r18":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r19":{"x":47,"y":47,"w":545,"h":545,"version":1,"patch":true,"bundle":"dino"},"dino-r20":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r21":{"x":47,"y":46,"w":546,"h":546,"version":1,"patch":true,"bundle":"dino"},"dino-r22":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r23":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r24":{"x":46,"y":45,"w":549,"h":549,"version":1,"patch":true,"bundle":"dino"},"dino-r25":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"dino"},"dino-r26":{"x":47,"y":47,"w":545,"h":545,"version":1,"patch":true,"bundle":"dino"},"rides-1":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-2":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"rides"},"rides-r10":{"x":34,"y":32,"w":573,"h":573,"version":1,"patch":true,"bundle":"rides"},"rides-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r12":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r13":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r14":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r15":{"x":33,"y":32,"w":575,"h":575,"version":1,"patch":false,"bundle":"rides"},"rides-r16":{"x":33,"y":31,"w":575,"h":575,"version":1,"patch":true,"bundle":"rides"},"rides-r17":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r18":{"x":34,"y":33,"w":573,"h":573,"version":1,"patch":true,"bundle":"rides"},"rides-r19":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r20":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r21":{"x":33,"y":32,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r22":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r23":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r24":{"x":33,"y":32,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"rides-r25":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"rides"},"rides-r26":{"x":33,"y":32,"w":574,"h":574,"version":1,"patch":true,"bundle":"rides"},"treats-3":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":false,"bundle":"treats"},"treats-4":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r11":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r12":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r13":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r14":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r15":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r16":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"treats"},"treats-r17":{"x":26,"y":25,"w":589,"h":589,"version":1,"patch":true,"bundle":"treats"},"treats-r18":{"x":25,"y":26,"w":589,"h":589,"version":1,"patch":true,"bundle":"treats"},"treats-r19":{"x":25,"y":24,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"treats-r20":{"x":25,"y":25,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"treats-r21":{"x":25,"y":25,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"treats-r22":{"x":23,"y":23,"w":594,"h":594,"version":1,"patch":true,"bundle":"treats"},"treats-r23":{"x":24,"y":25,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"treats-r24":{"x":25,"y":24,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"treats-r25":{"x":25,"y":24,"w":591,"h":591,"version":1,"patch":true,"bundle":"treats"},"treats-r26":{"x":25,"y":25,"w":590,"h":590,"version":1,"patch":true,"bundle":"treats"},"sports-e04":{"x":33,"y":33,"w":574,"h":574,"version":1,"patch":true,"bundle":"sports"},"sports-e05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m02":{"x":35,"y":35,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-m03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-m10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-h01":{"x":35,"y":34,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h02":{"x":35,"y":35,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"sports"},"sports-h04":{"x":35,"y":34,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h05":{"x":35,"y":34,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h06":{"x":35,"y":34,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h07":{"x":35,"y":35,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h08":{"x":35,"y":35,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h09":{"x":35,"y":35,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"sports-h10":{"x":35,"y":34,"w":570,"h":570,"version":1,"patch":true,"bundle":"sports"},"travel-e04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m03":{"x":51,"y":52,"w":536,"h":536,"version":1,"patch":true,"bundle":"travel"},"travel-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-m08":{"x":53,"y":53,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-m09":{"x":53,"y":53,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-m10":{"x":53,"y":52,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-h01":{"x":51,"y":51,"w":536,"h":536,"version":1,"patch":true,"bundle":"travel"},"travel-h02":{"x":53,"y":53,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-h03":{"x":52,"y":52,"w":538,"h":538,"version":1,"patch":true,"bundle":"travel"},"travel-h04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"travel"},"travel-h05":{"x":53,"y":53,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-h06":{"x":53,"y":52,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-h07":{"x":53,"y":53,"w":533,"h":533,"version":1,"patch":true,"bundle":"travel"},"travel-h08":{"x":53,"y":48,"w":539,"h":539,"version":1,"patch":true,"bundle":"travel"},"travel-h09":{"x":53,"y":53,"w":534,"h":534,"version":1,"patch":true,"bundle":"travel"},"travel-h10":{"x":52,"y":55,"w":535,"h":535,"version":1,"patch":true,"bundle":"travel"},"princess-e01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-e10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-m10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"princess-h10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"princess"},"korean-folktales-e01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-e10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-m10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"korean-folktales-h10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"korean-folktales"},"european-folktales-e01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-e10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-m10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"european-folktales-h10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"european-folktales"},"aesop-fables-e01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-e10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-m10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h01":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h02":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h03":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h04":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h05":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h06":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h07":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h08":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h09":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"},"aesop-fables-h10":{"x":0,"y":0,"w":640,"h":640,"version":1,"patch":true,"bundle":"aesop-fables"}});
function useBoundaryRevision(id,ops){return !!BOUNDARY_REVISIONS[id]&&(!ops.length||ops.every(op=>op.boundaryRevision===1));}
function nativeCropBox(id){const b=BOUNDARY_REVISIONS[id];if(!b||Math.max(b.w,b.h)>=N)return null;const side=Math.max(b.w,b.h);return {x:Math.floor(b.x-(side-b.w)/2),y:Math.floor(b.y-(side-b.h)/2),side};}
function applyNativeCrop(board,id){
 const b=nativeCropBox(id);if(!board||!b)return;
 board.dataset.boundaryCrop="true";
 for(const el of board.querySelectorAll("canvas,img")){
  Object.assign(el.style,{inset:"auto",width:(N/b.side*100)+"%",height:(N/b.side*100)+"%",left:(-b.x/b.side*100)+"%",top:(-b.y/b.side*100)+"%",maxWidth:"none",maxHeight:"none"});
 }
}
const LEVELS=[["easy","쉬움"],["medium","보통"],["hard","어려움"]];
// Common 1–9 data; not per-book quantiles. All published IDs stay the same.
const ART_DIFFICULTY_LEVELS=Object.freeze({"aesop-fables-e01":7,"aesop-fables-e02":9,"aesop-fables-e03":5,"aesop-fables-e04":8,"aesop-fables-e05":5,"aesop-fables-e06":5,"aesop-fables-e07":4,"aesop-fables-e08":5,"aesop-fables-e09":4,"aesop-fables-e10":4,"aesop-fables-h01":9,"aesop-fables-h02":9,"aesop-fables-h03":9,"aesop-fables-h04":9,"aesop-fables-h05":9,"aesop-fables-h06":9,"aesop-fables-h07":8,"aesop-fables-h08":9,"aesop-fables-h09":8,"aesop-fables-h10":9,"aesop-fables-m01":9,"aesop-fables-m02":9,"aesop-fables-m03":9,"aesop-fables-m04":9,"aesop-fables-m05":4,"aesop-fables-m06":9,"aesop-fables-m07":8,"aesop-fables-m08":9,"aesop-fables-m09":5,"aesop-fables-m10":5,"aesop-fables-symbol-01":1,"aesop-fables-symbol-02":1,"aesop-fables-symbol-03":2,"animals-1":5,"animals-2":7,"animals-3":8,"animals-4":9,"animals-r01":6,"animals-r02":3,"animals-r03":1,"animals-r04":9,"animals-r05":9,"animals-r06":8,"animals-r07":6,"animals-r08":9,"animals-r09":9,"animals-r10":9,"animals-r11":9,"animals-r12":9,"animals-r13":9,"animals-r14":9,"animals-r15":9,"animals-r16":9,"animals-r17":9,"animals-r18":9,"animals-r19":9,"animals-r20":9,"animals-r21":9,"animals-r22":9,"animals-r23":9,"animals-r24":9,"animals-r25":9,"animals-r26":9,"animals-r27":6,"animals-r28":9,"animals-r29":9,"animals-symbol-01":1,"animals-symbol-02":1,"animals-symbol-03":1,"dino-1":5,"dino-2":7,"dino-3":5,"dino-4":9,"dino-r01":5,"dino-r02":7,"dino-r03":8,"dino-r04":6,"dino-r05":3,"dino-r06":5,"dino-r07":2,"dino-r08":9,"dino-r09":7,"dino-r10":7,"dino-r11":8,"dino-r12":9,"dino-r13":7,"dino-r14":6,"dino-r15":9,"dino-r16":6,"dino-r17":9,"dino-r18":9,"dino-r19":9,"dino-r20":9,"dino-r21":9,"dino-r22":9,"dino-r23":9,"dino-r24":9,"dino-r25":9,"dino-r26":9,"dino-symbol-01":1,"dino-symbol-02":1,"dino-symbol-03":1,"european-folktales-e01":6,"european-folktales-e02":5,"european-folktales-e03":9,"european-folktales-e04":9,"european-folktales-e05":9,"european-folktales-e06":7,"european-folktales-e07":8,"european-folktales-e08":8,"european-folktales-e09":7,"european-folktales-e10":2,"european-folktales-h01":9,"european-folktales-h02":9,"european-folktales-h03":9,"european-folktales-h04":9,"european-folktales-h05":9,"european-folktales-h06":9,"european-folktales-h07":9,"european-folktales-h08":9,"european-folktales-h09":9,"european-folktales-h10":9,"european-folktales-m01":9,"european-folktales-m02":9,"european-folktales-m03":9,"european-folktales-m04":9,"european-folktales-m05":9,"european-folktales-m06":9,"european-folktales-m07":9,"european-folktales-m08":9,"european-folktales-m09":9,"european-folktales-m10":9,"european-folktales-symbol-01":1,"european-folktales-symbol-02":1,"european-folktales-symbol-03":2,"korean-folktales-e01":9,"korean-folktales-e02":6,"korean-folktales-e03":7,"korean-folktales-e04":8,"korean-folktales-e05":9,"korean-folktales-e06":7,"korean-folktales-e07":9,"korean-folktales-e08":9,"korean-folktales-e09":9,"korean-folktales-e10":9,"korean-folktales-h01":9,"korean-folktales-h02":9,"korean-folktales-h03":9,"korean-folktales-h04":9,"korean-folktales-h05":9,"korean-folktales-h06":9,"korean-folktales-h07":9,"korean-folktales-h08":9,"korean-folktales-h09":9,"korean-folktales-h10":9,"korean-folktales-m01":9,"korean-folktales-m02":9,"korean-folktales-m03":9,"korean-folktales-m04":9,"korean-folktales-m05":9,"korean-folktales-m06":9,"korean-folktales-m07":9,"korean-folktales-m08":9,"korean-folktales-m09":9,"korean-folktales-m10":9,"korean-folktales-symbol-01":1,"korean-folktales-symbol-02":1,"korean-folktales-symbol-03":1,"princess-e01":9,"princess-e02":9,"princess-e03":9,"princess-e04":9,"princess-e05":9,"princess-e06":9,"princess-e07":9,"princess-e08":9,"princess-e09":9,"princess-e10":9,"princess-h01":9,"princess-h02":9,"princess-h03":9,"princess-h04":9,"princess-h05":9,"princess-h06":9,"princess-h07":9,"princess-h08":9,"princess-h09":9,"princess-h10":9,"princess-m01":9,"princess-m02":9,"princess-m03":9,"princess-m04":9,"princess-m05":9,"princess-m06":9,"princess-m07":9,"princess-m08":9,"princess-m09":9,"princess-m10":9,"princess-symbol-01":1,"princess-symbol-02":1,"princess-symbol-03":1,"rides-1":8,"rides-2":7,"rides-3":3,"rides-4":9,"rides-r01":5,"rides-r02":4,"rides-r03":7,"rides-r04":2,"rides-r05":4,"rides-r06":8,"rides-r07":9,"rides-r08":9,"rides-r09":9,"rides-r10":9,"rides-r11":9,"rides-r12":9,"rides-r13":7,"rides-r14":9,"rides-r15":4,"rides-r16":7,"rides-r17":9,"rides-r18":9,"rides-r19":9,"rides-r20":9,"rides-r21":9,"rides-r22":9,"rides-r23":9,"rides-r24":9,"rides-r25":9,"rides-r26":9,"rides-symbol-01":1,"rides-symbol-02":3,"rides-symbol-03":2,"sea-1":5,"sea-2":5,"sea-3":3,"sea-4":9,"sea-r01":1,"sea-r02":1,"sea-r03":1,"sea-r04":5,"sea-r05":3,"sea-r06":3,"sea-r07":2,"sea-r08":5,"sea-r09":5,"sea-r10":4,"sea-r11":4,"sea-r12":5,"sea-r13":9,"sea-r14":8,"sea-r15":8,"sea-r16":7,"sea-r17":7,"sea-r18":9,"sea-r19":9,"sea-r20":7,"sea-r21":9,"sea-r22":8,"sea-r23":9,"sea-r24":9,"sea-r25":9,"sea-r26":9,"sea-symbol-01":1,"sea-symbol-02":1,"sea-symbol-03":1,"space-1":7,"space-2":3,"space-3":6,"space-4":9,"space-r01":1,"space-r02":1,"space-r03":1,"space-r04":1,"space-r05":3,"space-r06":3,"space-r07":5,"space-r08":8,"space-r09":9,"space-r10":8,"space-r11":9,"space-r12":9,"space-r13":9,"space-r14":9,"space-r15":9,"space-r16":9,"space-r17":9,"space-r18":9,"space-r19":9,"space-r20":9,"space-r21":9,"space-r22":9,"space-r23":9,"space-r24":9,"space-r25":9,"space-r26":9,"space-symbol-01":1,"space-symbol-02":1,"space-symbol-03":1,"sports-e01":6,"sports-e02":5,"sports-e03":6,"sports-e04":7,"sports-e05":7,"sports-e06":2,"sports-e07":1,"sports-e08":3,"sports-e09":4,"sports-e10":1,"sports-h01":9,"sports-h02":9,"sports-h03":9,"sports-h04":9,"sports-h05":9,"sports-h06":9,"sports-h07":9,"sports-h08":9,"sports-h09":9,"sports-h10":9,"sports-m01":9,"sports-m02":9,"sports-m03":8,"sports-m04":9,"sports-m05":9,"sports-m06":7,"sports-m07":9,"sports-m08":9,"sports-m09":9,"sports-m10":9,"sports-symbol-01":1,"sports-symbol-02":1,"sports-symbol-03":1,"travel-e01":2,"travel-e02":5,"travel-e03":1,"travel-e04":9,"travel-e05":8,"travel-e06":6,"travel-e07":4,"travel-e08":2,"travel-e09":6,"travel-e10":3,"travel-h01":9,"travel-h02":9,"travel-h03":9,"travel-h04":9,"travel-h05":9,"travel-h06":9,"travel-h07":9,"travel-h08":9,"travel-h09":9,"travel-h10":9,"travel-m01":9,"travel-m02":9,"travel-m03":8,"travel-m04":8,"travel-m05":9,"travel-m06":9,"travel-m07":9,"travel-m08":9,"travel-m09":9,"travel-m10":9,"travel-symbol-01":1,"travel-symbol-02":1,"travel-symbol-03":1,"treats-1":4,"treats-2":3,"treats-3":8,"treats-4":9,"treats-r01":2,"treats-r02":1,"treats-r03":3,"treats-r04":2,"treats-r05":1,"treats-r06":3,"treats-r07":1,"treats-r08":7,"treats-r09":8,"treats-r10":8,"treats-r11":9,"treats-r12":9,"treats-r13":9,"treats-r14":7,"treats-r15":5,"treats-r16":6,"treats-r17":8,"treats-r18":9,"treats-r19":9,"treats-r20":9,"treats-r21":9,"treats-r22":9,"treats-r23":9,"treats-r24":9,"treats-r25":9,"treats-r26":9,"treats-symbol-01":1,"treats-symbol-02":1,"treats-symbol-03":1});
const levelForGrade=n=>n<=3?"easy":n<=6?"medium":"hard";
// Approved additive symbols are mirrored from content/easy-symbol-art.json.
const EASY_SYMBOL_ART=Object.freeze([{"id":"aesop-fables-symbol-01","title":"천천히 걷는 거북이","theme":"aesop-fables"},{"id":"aesop-fables-symbol-02","title":"까마귀의 물병","theme":"aesop-fables"},{"id":"aesop-fables-symbol-03","title":"여우가 바라본 포도","theme":"aesop-fables"},{"id":"animals-symbol-01","title":"방긋 웃는 고슴도치","theme":"animals"},{"id":"animals-symbol-02","title":"잠자는 아기 고양이","theme":"animals"},{"id":"animals-symbol-03","title":"포근한 아기 양","theme":"animals"},{"id":"dino-symbol-01","title":"곧 깨어날 공룡 알","theme":"dino"},{"id":"dino-symbol-02","title":"등에 판이 달린 스테고","theme":"dino"},{"id":"dino-symbol-03","title":"뿔이 멋진 트리케라톱스","theme":"dino"},{"id":"european-folktales-symbol-01","title":"빨간 모자","theme":"european-folktales"},{"id":"european-folktales-symbol-02","title":"잭의 마법 콩","theme":"european-folktales"},{"id":"european-folktales-symbol-03","title":"아기 돼지의 벽돌집","theme":"european-folktales"},{"id":"korean-folktales-symbol-01","title":"금도끼","theme":"korean-folktales"},{"id":"korean-folktales-symbol-02","title":"흥부의 보물 박","theme":"korean-folktales"},{"id":"korean-folktales-symbol-03","title":"잎 위의 송편","theme":"korean-folktales"},{"id":"princess-symbol-01","title":"백설공주의 사과","theme":"princess"},{"id":"princess-symbol-02","title":"신데렐라의 유리구두","theme":"princess"},{"id":"princess-symbol-03","title":"야수의 장미꽃","theme":"princess"},{"id":"rides-symbol-01","title":"하늘을 나는 열기구","theme":"rides"},{"id":"rides-symbol-02","title":"통통 스쿨버스","theme":"rides"},{"id":"rides-symbol-03","title":"바닷속 잠수함","theme":"rides"},{"id":"sea-symbol-01","title":"꼬리가 동글동글 해마","theme":"sea"},{"id":"sea-symbol-02","title":"줄무늬 물고기","theme":"sea"},{"id":"sea-symbol-03","title":"웃는 불가사리","theme":"sea"},{"id":"space-symbol-01","title":"하늘로 가는 우주 로켓","theme":"space"},{"id":"space-symbol-02","title":"우주비행사 헬멧","theme":"space"},{"id":"space-symbol-03","title":"동글동글 우주 비행접시","theme":"space"},{"id":"sports-symbol-01","title":"농구공","theme":"sports"},{"id":"sports-symbol-02","title":"운동 유니폼","theme":"sports"},{"id":"sports-symbol-03","title":"배드민턴 셔틀콕","theme":"sports"},{"id":"travel-symbol-01","title":"스페인의 부채","theme":"travel"},{"id":"travel-symbol-02","title":"멕시코 솜브레로","theme":"travel"},{"id":"travel-symbol-03","title":"이집트의 피라미드","theme":"travel"},{"id":"treats-symbol-01","title":"소라 모양 크루아상","theme":"treats"},{"id":"treats-symbol-02","title":"무지개 아이스바","theme":"treats"},{"id":"treats-symbol-03","title":"하트 롤케이크","theme":"treats"}]);
// Newly drawn pages may be listed only after the owner approves the actual rendered proof.
const APPROVED_ADDITIONS = Object.freeze([]);
const SPORTS_ART=[["sports-e01","축구공과 축구화","easy"],["sports-e02","통통 농구 골대","easy"],["sports-e03","테니스 라켓과 공","easy"],["sports-e04","킥판 잡고 둥둥","easy"],["sports-e05","자전거와 헬멧","easy"],["sports-e06","볼링공과 볼링 핀","easy"],["sports-e07","탁구 라켓 두 개","easy"],["sports-e08","토끼의 줄넘기","easy"],["sports-e09","라켓과 셔틀콕","easy"],["sports-e10","야구 글러브와 공","easy"],["sports-m01","토끼의 슛","medium"],["sports-m02","곰돌이 수영 연습","medium"],["sports-m03","킥보드 타고 쌩","medium"],["sports-m04","수달의 탁구 대결","medium"],["sports-m05","고양이의 균형 잡기","medium"],["sports-m06","코끼리 볼링 선수","medium"],["sports-m07","너구리의 롤러스케이트","medium"],["sports-m08","판다들의 배드민턴","medium"],["sports-m09","원반을 날려요","medium"],["sports-m10","오리들의 공 받기","medium"],["sports-h01","이어달리기 바통 전달","hard"],["sports-h02","우리 동네 축구 경기","hard"],["sports-h03","강변 자전거 나들이","hard"],["sports-h04","공원에서 배드민턴","hard"],["sports-h05","암벽에 오르는 여우","hard"],["sports-h06","스케이트보드 놀이터","hard"],["sports-h07","친구들의 수영 대회","hard"],["sports-h08","함께 넘는 긴 줄넘기","hard"],["sports-h09","힘을 합쳐 배구","hard"],["sports-h10","눈길을 달리는 스키","hard"]];
const TRAVEL_ART=[["travel-e01","일본 · 종이학 접기","easy"],["travel-e02","벨기에 · 와플 한 접시","easy"],["travel-e03","네덜란드 · 나무 신발 클롬펜","easy"],["travel-e04","스위스 · 치즈 퐁뒤","easy"],["travel-e05","에콰도르 · 토키야 밀짚모자","easy"],["travel-e06","대한민국 · 한복의 고름","easy"],["travel-e07","스웨덴 · 달라 목각 말","easy"],["travel-e08","호주 · 시드니 오페라 하우스","easy"],["travel-e09","그리스 · 두 손잡이 암포라","easy"],["travel-e10","튀르키예 · 튤립 모양 찻잔","easy"],["travel-m01","이탈리아 · 나폴리 피자 굽기","medium"],["travel-m02","베트남 · 호이안의 등불","medium"],["travel-m03","인도네시아 · 바틱 무늬 그리기","medium"],["travel-m04","멕시코 · 탈라베라 꽃 접시","medium"],["travel-m05","아일랜드 · 헐링 경기 준비","medium"],["travel-m06","대한민국 · 한옥 마당","medium"],["travel-m07","쿠바 · 룸바의 리듬","medium"],["travel-m08","포르투갈 · 파두의 선율","medium"],["travel-m09","인도 · 디왈리의 디야","medium"],["travel-m10","남아프리카공화국 · 은데벨레 벽화","medium"],["travel-h01","과테말라 · 하늘로 띄우는 거대한 연","hard"],["travel-h02","캄보디아 · 앙코르와트 둘러보기","hard"],["travel-h03","모로코 · 함께 나누는 쿠스쿠스","hard"],["travel-h04","대한민국 · 경복궁 궁궐","hard"],["travel-h05","요르단 · 페트라의 바위문","hard"],["travel-h06","페루 · 마추픽추의 돌계단","hard"],["travel-h07","이집트 · 기자의 피라미드","hard"],["travel-h08","프랑스 · 골목의 빵집","hard"],["travel-h09","브라질 · 살바도르의 카포에이라","hard"],["travel-h10","중국 · 용등이 지나가는 거리","hard"]];
const STORY_ART={"princess": [["princess-e01", "백설공주 · 토끼와 사과 바구니", "easy"], ["princess-e02", "백설공주 · 마법 거울에 비친 얼굴", "easy"], ["princess-e03", "신데렐라 · 쿠션 위의 유리구두", "easy"], ["princess-e04", "신데렐라 · 벽난로 앞을 쓸어요", "easy"], ["princess-e05", "미녀와 야수 · 장미를 건네는 야수", "easy"], ["princess-e06", "미녀와 야수 · 장미와 책", "easy"], ["princess-e07", "인어공주 · 조개 왕관", "easy"], ["princess-e08", "라푼젤 · 긴 머리를 빗어요", "easy"], ["princess-e09", "라푼젤 · 창문 아래로 내린 머리", "easy"], ["princess-e10", "잠자는 숲속의 공주 · 장미 침대의 공주", "easy"], ["princess-m01", "백설공주 · 창가의 사과", "medium"], ["princess-m02", "백설공주 · 눈을 뜬 백설공주", "medium"], ["princess-m03", "신데렐라 · 호박마차가 나타났어요", "medium"], ["princess-m04", "신데렐라 · 유리구두를 신어 봐요", "medium"], ["princess-m05", "미녀와 야수 · 성문에서 만나요", "medium"], ["princess-m06", "인어공주 · 바닷속 왕자 조각상", "medium"], ["princess-m07", "인어공주 · 달빛 아래 배를 바라봐요", "medium"], ["princess-m08", "라푼젤 · 탑 아래에서 부르는 마녀", "medium"], ["princess-m09", "잠자는 숲속의 공주 · 물레를 발견했어요", "medium"], ["princess-m10", "잠자는 숲속의 공주 · 모두 잠든 부엌", "medium"], ["princess-h01", "백설공주 · 일곱 난쟁이와 저녁 식사", "hard"], ["princess-h02", "신데렐라 · 자정에 남겨진 구두", "hard"], ["princess-h03", "미녀와 야수 · 야수의 초상화가 있는 서재", "hard"], ["princess-h04", "미녀와 야수 · 함께 차를 마셔요", "hard"], ["princess-h05", "인어공주 · 해 모양 바닷속 꽃밭", "hard"], ["princess-h06", "인어공주 · 언니들과 헤엄쳐요", "hard"], ["princess-h07", "라푼젤 · 숲속에 솟은 높은 탑", "hard"], ["princess-h08", "라푼젤 · 다시 만난 두 사람", "hard"], ["princess-h09", "잠자는 숲속의 공주 · 가시덩굴에 싸인 성", "hard"], ["princess-h10", "잠자는 숲속의 공주 · 눈을 뜬 공주", "hard"]], "korean-folktales": [["korean-folktales-e01", "나무꾼의 쇠도끼", "easy"], ["korean-folktales-e02", "나란히 놓인 세 도끼", "easy"], ["korean-folktales-e03", "둥지의 제비", "easy"], ["korean-folktales-e04", "박씨 한 알", "easy"], ["korean-folktales-e05", "해와 달을 품은 오누이", "easy"], ["korean-folktales-e06", "떡을 든 호랑이", "easy"], ["korean-folktales-e07", "토끼와 자라의 첫 만남", "easy"], ["korean-folktales-e08", "조개 초대장을 든 자라", "easy"], ["korean-folktales-e09", "노래하는 혹부리 영감", "easy"], ["korean-folktales-e10", "장구 치는 도깨비", "easy"], ["korean-folktales-m01", "연못에 빠진 도끼", "medium"], ["korean-folktales-m02", "금도끼를 든 산신령", "medium"], ["korean-folktales-m03", "제비 다리를 돌보는 흥부", "medium"], ["korean-folktales-m04", "지붕을 덮은 박 덩굴", "medium"], ["korean-folktales-m05", "문 뒤의 호랑이 발", "medium"], ["korean-folktales-m06", "우물가 나무에 오른 오누이", "medium"], ["korean-folktales-m07", "자라 등에 올라탄 토끼", "medium"], ["korean-folktales-m08", "바닷속 용왕과 토끼", "medium"], ["korean-folktales-m09", "빈 오두막에서 들린 소리", "medium"], ["korean-folktales-m10", "도깨비와 노래 한 자락", "medium"], ["korean-folktales-h01", "자기 도끼를 가리킨 나무꾼", "hard"], ["korean-folktales-h02", "연못가에서 감사 인사", "hard"], ["korean-folktales-h03", "열어 본 박 속 선물", "hard"], ["korean-folktales-h04", "박 선물을 나누는 흥부네", "hard"], ["korean-folktales-h05", "하늘에서 내려온 동아줄", "hard"], ["korean-folktales-h06", "하늘의 해와 달", "hard"], ["korean-folktales-h07", "산을 가리키는 토끼", "hard"], ["korean-folktales-h08", "다시 뭍으로 돌아온 토끼", "hard"], ["korean-folktales-h09", "혹 없이 돌아가는 영감", "hard"], ["korean-folktales-h10", "솔숲에서 벌어진 잔치", "hard"]], "european-folktales": [["european-folktales-e01", "짚단을 든 아기 돼지", "easy"], ["european-folktales-e02", "벽돌을 든 아기 돼지", "easy"], ["european-folktales-e03", "빨간 모자와 바구니", "easy"], ["european-folktales-e04", "창가의 할머니", "easy"], ["european-folktales-e05", "빵과 조약돌을 든 오누이", "easy"], ["european-folktales-e06", "과자로 만든 집", "easy"], ["european-folktales-e07", "당나귀와 북", "easy"], ["european-folktales-e08", "울타리 위 수탉과 고양이", "easy"], ["european-folktales-e09", "잭의 콩 세 알", "easy"], ["european-folktales-e10", "싹이 난 화분", "easy"], ["european-folktales-m01", "짚집과 나무집 짓기", "medium"], ["european-folktales-m02", "나무집 앞의 늑대", "medium"], ["european-folktales-m03", "꽃길 걷는 빨간 모자", "medium"], ["european-folktales-m04", "숲에서 만난 늑대", "medium"], ["european-folktales-m05", "오솔길에 놓은 조약돌", "medium"], ["european-folktales-m06", "과자집 앞에 선 오누이", "medium"], ["european-folktales-m07", "고양이를 만난 당나귀와 개", "medium"], ["european-folktales-m08", "브레멘으로 가는 친구들", "medium"], ["european-folktales-m09", "창밖의 커다란 콩나무", "medium"], ["european-folktales-m10", "구름을 향해 오르는 잭", "medium"], ["european-folktales-h01", "벽돌집 창가의 삼 형제", "hard"], ["european-folktales-h02", "벽돌집을 지킨 삼 형제", "hard"], ["european-folktales-h03", "이불 위로 보이는 큰 귀", "hard"], ["european-folktales-h04", "할머니와 나누는 간식", "hard"], ["european-folktales-h05", "통나무 다리 건너기", "hard"], ["european-folktales-h06", "숲에서 집으로 돌아온 오누이", "hard"], ["european-folktales-h07", "네 친구의 동물 탑", "hard"], ["european-folktales-h08", "오두막의 아침 식사", "hard"], ["european-folktales-h09", "구름 위의 성", "hard"], ["european-folktales-h10", "언덕 아래 집으로 돌아가는 잭", "hard"]], "aesop-fables": [["aesop-fables-e01", "달리기 준비하는 토끼", "easy"], ["aesop-fables-e02", "한 걸음씩 걷는 거북이", "easy"], ["aesop-fables-e03", "곡식을 나르는 개미", "easy"], ["aesop-fables-e04", "풀잎에서 연주하는 베짱이", "easy"], ["aesop-fables-e05", "사자의 커다란 발과 생쥐", "easy"], ["aesop-fables-e06", "밧줄을 든 생쥐", "easy"], ["aesop-fables-e07", "넓은 접시를 든 여우", "easy"], ["aesop-fables-e08", "목이 긴 병을 든 두루미", "easy"], ["aesop-fables-e09", "물병을 발견한 까마귀", "easy"], ["aesop-fables-e10", "조약돌을 줍는 까마귀", "easy"], ["aesop-fables-m01", "나란히 출발", "medium"], ["aesop-fables-m02", "나무 밑에서 잠든 토끼", "medium"], ["aesop-fables-m03", "바쁘게 오가는 개미", "medium"], ["aesop-fables-m04", "겨울 양식을 모으는 개미들", "medium"], ["aesop-fables-m05", "생쥐를 놓아주는 사자", "medium"], ["aesop-fables-m06", "그물에 얽힌 사자", "medium"], ["aesop-fables-m07", "여우네 수프 접시", "medium"], ["aesop-fables-m08", "접시 앞의 두루미", "medium"], ["aesop-fables-m09", "부리가 닿지 않는 물", "medium"], ["aesop-fables-m10", "물병에 넣는 첫 돌", "medium"], ["aesop-fables-h01", "먼저 결승점에 닿은 거북이", "hard"], ["aesop-fables-h02", "숲속의 응원", "hard"], ["aesop-fables-h03", "눈 속에 찾아온 베짱이", "hard"], ["aesop-fables-h04", "겨울 창고에서 나누는 곡식", "hard"], ["aesop-fables-h05", "밧줄을 끊는 생쥐", "hard"], ["aesop-fables-h06", "다시 자유로워진 사자", "hard"], ["aesop-fables-h07", "긴 병으로 먹는 두루미", "hard"], ["aesop-fables-h08", "정원에서 다시 만난 둘", "hard"], ["aesop-fables-h09", "조금씩 차오르는 물", "hard"], ["aesop-fables-h10", "드디어 물을 마신 까마귀", "hard"]]};
const THEMES=[
 ["animals","동물 마을",["우산 쓴 오리","토끼의 당근밭","고양이 빵집","숲속 소풍"]],
 ["sea","바닷속",["산호 속 흰동가리","풀 사이 바다거북","고래의 물기둥","문어와 바닷속 친구들"]],
 ["space","우주 탐험",["달에 내린 로켓","고리가 예쁜 토성","달 탐사 자동차","별 사이 우주 정거장"]],
 ["dino","공룡 섬",["알에서 쏙!","뿔 셋 공룡","화산 옆 공룡","공룡들의 정글"]],
 ["rides","탈것 마을",["사다리 소방차","땅을 파는 굴착기","구름 위 비행기","칙칙폭폭 증기기관차"]],
 ["treats","디저트 가게",["아이스크림 한 컵","딸기 케이크","알록달록 도넛","디저트 파티"]],
 ["sports","운동 놀이터",[]],
 ["travel","세계 문화 여행",[]],
 ["princess","공주님들의 이야기",[]],
 ["korean-folktales","우리 전래동화",[]],
 ["european-folktales","유럽 옛이야기",[]],
 ["aesop-fables","이솝우화",[]]
].map(([id,name,ts])=>({id,name,pages:[
 ...ts.map((title,index)=>({id:id+"-"+(index+1),title,level:index===3?"hard":"easy",theme:id})),
 ...(EXTRA[id]||[]).map(([title,level],i)=>({id:id+"-"+(i+5),title,level,theme:id,approved:APPROVED_ADDITIONS.includes(id+"-"+(i+5))})),
 ...(id==="travel"?TRAVEL_ART:id==="sports"?SPORTS_ART:(STORY_ART[id]||NEW_ART[id]||[])).map(([drawing,title,level])=>({id:drawing,title,level,theme:id})),
 ...EASY_SYMBOL_ART.filter(p=>p.theme===id).map(p=>({id:p.id,title:p.title,level:"easy",theme:id,symbol:true}))
 ]})).filter(t=>canDisplayBook(t.id)).map(t=>({...t,pages:t.pages.map(p=>{
 const grade=ART_DIFFICULTY_LEVELS[p.id];
 if(p.approved===false)return p;
 if(!Number.isInteger(grade)||grade<1||grade>9)throw Error("missing artwork difficulty "+p.id);
 return {...p,grade,level:levelForGrade(grade)};
 }).sort((a,b)=>(a.grade||99)-(b.grade||99))}));
const PAGES=new Map(THEMES.flatMap(t=>t.pages).map(p=>[p.id,p]));
const PALETTE=[
 ["하양","#ffffff"],["바닐라","#fff0c6"],["살구","#f4bb97"],["카멜","#b47750"],["진한 갈색","#644443"],["짙은 회색","#384449"],
 ["빨강","#df5b58"],["코랄","#f18477"],["주황","#ef994b"],["노랑","#f6d64d"],["연두","#b5cc63"],["잎사귀","#77b465"],["초록","#408d64"],["민트","#70cbbb"],
 ["하늘","#87c9e8"],["파랑","#478fc5"],["남색","#555c9c"],["라벤더","#ae91d7"],["딸기우유","#ed9cbe"],["진분홍","#ce679f"]
];
const icons={
 back:'<path d="m14 5-7 7 7 7M7 12h13"/>',
 sound:'<path d="M4 10v4h4l5 4V6l-5 4zM16 9c1.8 1.6 1.8 4.4 0 6M19 6c3 3 3 9 0 12"/>',
 mute:'<path d="M4 10v4h4l5 4V6l-5 4zM17 9l5 6m0-6-5 6"/>',
 undo:'<path d="m10 5-6 6 6 6M4 11h9a6 6 0 0 1 6 6v2"/>',
 redo:'<path d="m14 5 6 6-6 6M20 11h-9a6 6 0 0 0-6 6v2"/>'
};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
const memory={drafts:new Map(),works:new Map()};
let db=null, toastTimer=0, entered=false, view="intro", key=null, visit=0, editor=null, modalCallback=null;
let muted=false, lastCustom=null;
try{lastCustom=JSON.parse(localStorage.getItem("saek7-custom")||"null");}catch{}
const PALETTE_HEX=PALETTE.map(v=>v[1]),CUSTOM_KEY="saek7-custom-colors-v1";
let customPaints=[];
function loadCustomPaints(){
 try{
  const raw=localStorage.getItem(CUSTOM_KEY);
  if(raw!==null){
   const arr=JSON.parse(raw);
   if(Array.isArray(arr))for(const col of arr)customPaints=addCustomPaint(customPaints,col,PALETTE_HEX);
  }else{
   if(lastCustom?.color)customPaints=addCustomPaint([],lastCustom.color,PALETTE_HEX);
   localStorage.setItem(CUSTOM_KEY,JSON.stringify(customPaints));
  }
 }catch{}
}
loadCustomPaints();
function saveCustomPaints(){try{localStorage.setItem(CUSTOM_KEY,JSON.stringify(customPaints));}catch{tell("이번에 연 동안만 내 색을 사용할 수 있어요.");}}
try{muted=localStorage.getItem("saek7-muted")==="1"}catch{}
const music=new Audio(); music.loop=true; music.preload="none"; music.volume=.33;
let track=null;
function playMusic(which){
 if(which==="sports"||which==="travel"||Object.hasOwn(STORY_ART,which))which="home";
 if(which!==track){track=which;music.src=asset("assets/bgm/"+which+".mp3");}
 if(entered&&!muted)music.play().catch(()=>{});
}
function setMute(){
 muted=!muted;try{localStorage.setItem("saek7-muted",muted?"1":"0")}catch{}
 if(muted) music.pause(); else if(track) playMusic(track);
 updateSound();
}
function updateSound(){
 document.querySelectorAll('[data-action="sound"]').forEach(b=>{
  b.innerHTML=svg(muted?"mute":"sound"); b.setAttribute("aria-label",muted?"소리 켜기":"소리 끄기");
  b.setAttribute("aria-pressed",String(muted));
 });
}
function tell(s){clearTimeout(toastTimer);toast.textContent=s;toastTimer=setTimeout(()=>toast.textContent="",2800);}
function openDB(){
 return new Promise(resolve=>{
  if(!window.indexedDB){resolve(null);return}
  let req;
  try{req=indexedDB.open("saek7nol2",1);}catch{resolve(null);return}
  req.onupgradeneeded=()=>{for(const n of ["drafts","works"])req.result.createObjectStore(n,{keyPath:"id"});};
  req.onsuccess=()=>resolve(req.result);req.onerror=req.onblocked=()=>resolve(null);
 });
}
const dbReady=openDB().then(x=>db=x);
async function io(store,method,value){
 await dbReady;
 if(!db){
  const m=memory[store];
  if(method==="get")return m.get(value);
  if(method==="getAll")return [...m.values()];
  if(method==="put"){m.set(value.id,value);return value.id;}
  if(method==="delete"){m.delete(value);return;}
 }
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(store,method==="put"||method==="delete"?"readwrite":"readonly");
  const os=tx.objectStore(store),req=method==="getAll"?os.getAll():os[method](value);
  tx.oncomplete=()=>resolve(req.result);
  tx.onerror=tx.onabort=()=>reject(tx.error||req.error||new Error("저장공간 오류"));
 });
}
const GRI_HELP={
 shelf:{
  title:"책 고르기",
  tips:[["책 한 권을 골라요","책 표지를 톡 누르면 그 책이 열려요."],["다른 책도 봐요","책장을 손가락으로 옆으로 밀거나 살짝 보이는 옆 책장을 톡 눌러요."],["내 그림책","책장 위에 놓인 초록색 스크랩북을 톡 눌러 전에 담아 둔 그림을 다시 볼 수 있어요."]]
 },
 theme:{
  title:"책 들여다보기",
  tips:[["그림을 골라요","마음에 드는 그림을 톡 누르면 색칠할 수 있어요."],["책장을 넘겨요","책을 옆으로 쓸거나 아래 화살표를 눌러요."],["난이도를 골라요","책 옆의 쉬움, 보통, 어려움 탭을 눌러요."]]
 },
 paint:{
  title:"같이 색칠해요",
  tips:[["채우기","색을 고른 뒤 그림을 톡 누르면 그 안이 채워져요."],["그리는 도구","붓은 천천히 굵게, 빠르게 가늘게 그려져요. 펜은 일정한 선, 색연필은 종이에 쓱쓱 그려져요."],["내 색","물감 짜는 그림을 눌러 내 색을 만들어요. 내 색은 옆으로 밀어서 보고, 휴지통을 눌러 버릴 색을 골라요."],["그림 크게 보기","두 손가락을 벌리면 그림만 커져요. 두 손가락으로 옮기고, 한 손가락으로 색칠해요. ‘원래 크기’를 누르면 처음처럼 보여요."],["그림 저장","‘그림 저장’을 누르면 내 그림책에 담겨요."]]
 },
 gallery:{
  title:"내 그림책",
  tips:[["그림을 다시 봐요","담아 둔 그림을 톡 누르면 크게 볼 수 있어요."],["첫 그림을 담아요","색칠 화면에서 ‘그림 저장’을 누르면 여기 붙어요."]]
 },
 work:{
  title:"내 그림 살펴보기",
  tips:[["글씨 수정","그림 아래에 남긴 글을 고칠 수 있어요."],["기기에 저장","그림 파일을 지금 쓰는 기기에 저장할 수 있어요."]]
 }
};
function showGriHelp(){
 const help=GRI_HELP[view];if(!help||dialog.open)return;
 const tips=help.tips.filter(([title])=>title!=="다른 책도 봐요"||shelfPageCount()>1);
 dialog.innerHTML='<section class="gri-help-sheet"><header class="gri-help-heading">'+griFace()+
 '<div><span>그리가 알려줄게!</span><h2 id="modal-title" tabindex="-1">'+help.title+'</h2></div></header>'+
 '<ol class="gri-help-tips">'+tips.map(([title,body])=>'<li><strong>'+title+'</strong><span>'+body+'</span></li>').join("")+'</ol>'+
 '<div class="gri-help-footer"><button type="button" class="wood" data-action="modal-cancel">알겠어!</button></div></section>';
 dialog.showModal();$("#modal-title",dialog).focus({preventScroll:true});
}
function griFace(){return '<span class="gri-face" aria-hidden="true"><img src="./assets/ui/gris-gri-help.webp" alt="" draggable="false"></span>';}

function heading(title,back=true){
 return '<header class="header">'+(back?'<button type="button" class="wood icon" data-action="back" aria-label="뒤로">'+svg("back")+'</button>':'<span class="spacer"></span>')+
  '<h1>'+title+'</h1><span class="gri-tools"><button type="button" class="gri-help-button" data-action="help" aria-label="그리의 도움말" aria-haspopup="dialog">'+griFace()+'</button><button type="button" class="wood icon" data-action="sound" aria-label="소리 끄기">'+svg("sound")+'</button></span></header>';
}
function mount(html){app.innerHTML=html;updateSound();window.scrollTo(0,0);}
function page(title,body,more="",back=true,footer=""){
 const scrollable=more==="theme-list"||more==="gallery-list"||more==="work-detail";
 const content=scrollable?'<div class="page-content" role="region" aria-label="내용" tabindex="0">'+body+'</div>':body;
 const controls=footer?'<footer class="page-footer">'+footer+'</footer>':"";
 mount('<section class="page '+more+(scrollable?' fixed-frame':'')+'">'+heading(title,back)+content+controls+'</section>');
}
function resetDialog(){if(dialog.open) dialog.close(); modalCallback=null;}

function paintedShelfScene(){return '<picture class="painted-shelf-scene" aria-hidden="true"><source media="(orientation: landscape)" srcset="./assets/ui/gris-shelf-scrapbook-l.webp"><img src="./assets/ui/gris-shelf-scrapbook-p.webp" alt="" draggable="false"></picture>';}
// One canonical square, alpha-transparent sprite per book. Slot geometry belongs to the empty shelf, not the artwork.
function shelfBookPicture(id){
 const url=asset("assets/ui/gris-cover-"+encodeURIComponent(id)+".png");
 return '<picture aria-hidden="true"><img draggable="false" decoding="async" width="448" height="448" src="'+shelfEscape(url)+'" alt=""></picture>';
}
const BOOKS_PER_SHELF=6;
const shelfEscape=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
const shelfSpots=["--px:39.563397%;--py:31.031767%;--pw:9.389952%;--ph:16.684378%;--lx:31.459330%;--ly:26.413770%;--lw:12.799043%;--lh:22.741764%","--px:49.372010%;--py:31.031767%;--pw:9.389952%;--ph:16.684378%;--lx:44.796651%;--ly:26.413770%;--lw:12.799043%;--lh:22.741764%","--px:39.563397%;--py:49.629004%;--pw:9.389952%;--ph:16.684378%;--lx:58.253589%;--ly:26.413770%;--lw:12.799043%;--lh:22.741764%","--px:49.372010%;--py:49.629004%;--pw:9.389952%;--ph:16.684378%;--lx:31.100478%;--ly:52.449901%;--lw:12.799043%;--lh:22.741764%","--px:39.563397%;--py:68.757591%;--pw:9.389952%;--ph:16.684378%;--lx:44.557416%;--ly:52.449901%;--lw:12.799043%;--lh:22.741764%","--px:49.372010%;--py:68.757591%;--pw:9.389952%;--ph:16.684378%;--lx:58.253589%;--ly:52.449901%;--lw:12.799043%;--lh:22.741764%"];
let shelfPage=0;
function shelfPageCount(){return Math.max(1,Math.ceil(THEMES.length/BOOKS_PER_SHELF));}
function shelfEntries(p){
 return THEMES.slice(p*BOOKS_PER_SHELF,(p+1)*BOOKS_PER_SHELF);
}
function shelfBookProps(entries,picked=null){
 return entries.map((t,i)=>{
  const spot=shelfSpots[i],art=shelfBookPicture(t.id);
  if(picked!==null){
   return t.id===picked?'':'<i class="shelf-prop" style="'+spot+'" data-shelf-prop="'+t.id+'">'+art+'</i>';
  }
  const locked=false;
  const lock=locked?'<span class="book-lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/></svg>잠긴 책</span>':'';
  return '<button type="button" class="book shelf-prop'+(locked?' is-locked':'')+'" data-action="'+(locked?'locked-book':'theme')+'" data-key="'+shelfEscape(t.id)+'" style="'+spot+'" aria-label="'+shelfEscape(t.name)+(locked?' (잠긴 책)':'')+'">'+art+lock+'</button>';
 }).join("");
}
// The personal scrapbook is a real object resting on the top of the cabinet.
// It opens the existing gallery; neighboring previews and reader backgrounds are inert.
function shelfScrapbook(interactive=false){
 const art='<img src="'+asset("assets/ui/gris-scrapbook-nameplate.webp")+'" alt="" draggable="false" decoding="async">';
 return interactive?'<button type="button" class="shelf-scrapbook" data-action="gallery" aria-label="내 그림책 열기">'+art+'</button>':'<span class="shelf-scrapbook scrapbook-prop" aria-hidden="true">'+art+'</span>';
}
function readerRoom(id){
 const i=THEMES.findIndex(t=>t.id===id);
 const books=shelfBookProps(shelfEntries(i<0?shelfPage:Math.floor(i/BOOKS_PER_SHELF)),id);
 return '<div class="room-scene" aria-hidden="true"><div class="room-focus"><div class="painted-shelf">'+paintedShelfScene()+shelfScrapbook()+books+'</div></div></div>';
}

/* The whole illustrated cabinet is the carousel; each has the same personal scrapbook object. */
let shelfMoving=false,shelfLastSwipe=0,shelfHintShown=false;
const shelfHasNeighbor=step=>shelfPage+step>=0&&shelfPage+step<shelfPageCount();
function shelfPanel(p){
 return '<div class="shelf-carousel-panel"><div class="painted-shelf">'+paintedShelfScene()+shelfScrapbook(true)+'<div class="shelf-volumes">'+shelfBookProps(shelfEntries(p))+'</div></div></div>';
}
function shelfPeek(step){
 if(!shelfHasNeighbor(step))return "";
 const p=shelfPage+step, label=(step<0?"왼쪽":"오른쪽")+" 책장 · "+shelfEntries(p).length+"권";
 // A real portion of the adjacent cabinet and its book art, not a navigation arrow.
 return '<button type="button" class="shelf-peek '+(step<0?"peek-left":"peek-right")+'" data-action="shelf-turn" data-key="'+step+'" aria-label="'+label+'" title="'+label+'"><span class="painted-shelf" aria-hidden="true">'+paintedShelfScene()+shelfScrapbook()+'<span class="shelf-volumes">'+shelfBookProps(shelfEntries(p),"__peek__")+'</span></span><span class="shelf-peek-tag" aria-hidden="true"><img src="./assets/ui/gris-other-shelf-sign.webp" alt="" draggable="false"></span></button>';
}
function refreshShelfPeek(slot){
 slot.querySelectorAll(".shelf-peek").forEach(el=>el.remove());
 slot.insertAdjacentHTML("beforeend",shelfPeek(-1)+shelfPeek(1));
}
function showShelf(){
 shelfMoving=false;
 shelfPage=Math.min(Math.max(shelfPage,0),shelfPageCount()-1);
 const footer='<span class="shelf-sr" role="status" aria-live="polite">책장 '+(shelfPage+1)+' / '+shelfPageCount()+'</span>';
 const shelf='<div class="home-shelf-slot room-scene shelf-carousel" role="region" aria-label="그림책 책장">'+shelfPanel(shelfPage)+shelfPeek(-1)+shelfPeek(1)+'</div>';
 page("무슨 그림을 칠할까?",shelf+footer,"home illustrated-room",false);
 bindShelfGesture($(".shelf-carousel"));
 if(!shelfHintShown&&shelfPageCount()>1){
  shelfHintShown=true;
  try{if(sessionStorage.getItem("gris-shelf-hint-seen"))return;sessionStorage.setItem("gris-shelf-hint-seen","1");}catch{}
  const slot=$(".shelf-carousel"),dir=shelfHasNeighbor(1)?1:-1;
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
   setTimeout(()=>{
    if(view!=="shelf"||!slot?.isConnected||shelfMoving)return;
    const peek=slot.querySelector(".shelf-peek[data-key='"+dir+"']");
    if(peek){peek.animate([{scale:"1"},{scale:"1.06"},{scale:"1"},{scale:"1.06"},{scale:"1"}],{duration:1300,easing:"ease-in-out"});}
    const panel=slot.querySelector(".shelf-carousel-panel");
    panel?.animate([{translate:"0 0"},{translate:(-dir*12)+"px 0"},{translate:"0 0"}],{duration:650,easing:"ease-in-out"});
   },500);
  }
 }
}
function bindShelfGesture(slot){
 if(!slot)return;
 let pointer=null;
 slot.addEventListener("pointerdown",e=>{
  if(shelfMoving||!e.isPrimary||e.button!==0)return;
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
 });
 slot.addEventListener("pointermove",e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
  if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.25){pointer.drag=true;shelfLastSwipe=Date.now();}
 });
 slot.addEventListener("pointercancel",e=>{if(pointer?.id===e.pointerId)pointer=null;});
 slot.addEventListener("pointerup",e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
  const drag=pointer.drag;pointer=null;
  if(drag)shelfLastSwipe=Date.now();
  if(Math.abs(dx)>34&&Math.abs(dx)>Math.abs(dy)*1.2){
   shelfLastSwipe=Date.now();turnShelf(dx<0?1:-1);
  }
 });
 // A swipe starting on a book must never also open that book.
 slot.addEventListener("click",e=>{
  if(e.detail>0&&Date.now()-shelfLastSwipe<450){e.preventDefault();e.stopPropagation();}
 },true);
}
function turnShelf(step,keyboard=false){
 if(view!=="shelf"||shelfMoving||(step!==1&&step!==-1))return;
 const slot=$(".shelf-carousel"),old=slot?.querySelector(".shelf-carousel-panel");
 if(!old)return;
 const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(!shelfHasNeighbor(step)){
  if(!reduced)old.animate([{translate:"0 0"},{translate:(-step*15)+"px 0"},{translate:"0 0"}],{duration:220,easing:"ease-out"});
  return;
 }
 const dest=shelfPage+step;
 shelfMoving=true;
 // Keep the old and new cabinet as independently clipped panels during travel.
 old.inert=true;
 slot.insertAdjacentHTML("beforeend",shelfPanel(dest));
 const next=slot.querySelector(".shelf-carousel-panel:last-child");
 next.inert=true;
 slot.classList.add("shelf-in-motion");
 const finish=()=>{
  if(!slot.isConnected)return;
  old.remove();next.inert=false;shelfPage=dest;shelfMoving=false;
  slot.classList.remove("shelf-in-motion");
  history.replaceState({...history.state,shelfPage},"");
  refreshShelfPeek(slot);
  const status=$(".shelf-sr");if(status)status.textContent="책장 "+(shelfPage+1)+" / "+shelfPageCount();
  if(keyboard)(slot.querySelector(".shelf-peek")||next.querySelector("button.book"))?.focus({preventScroll:true});
 };
 if(reduced){finish();return;}
 const timing={duration:400,easing:"cubic-bezier(.23,.74,.24,1)",fill:"forwards"};
 const a=old.animate([{transform:"translateX(0)"},{transform:"translateX("+(-step*100)+"%)"}],timing);
 const b=next.animate([{transform:"translateX("+(step*100)+"%)"},{transform:"translateX(0)"}],timing);
 Promise.allSettled([a.finished,b.finished]).then(()=>{a.cancel();b.cancel();finish();});
}
window.addEventListener("keydown",e=>{
 if(view!=="shelf"||dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turnShelf(e.key==="ArrowRight"?1:-1,true);}
});
function go(v,k=null,push=true){
 if(editor?.stroke)cancelStroke();
 resetDialog(); editor=null; view=v; key=k; const serial=++visit;
 if(push)history.pushState({v,k,shelfPage},"","#"+v+(k?"/"+encodeURIComponent(k):""));
 if(v==="intro"){
  if(entered)music.pause();
  mount('<section class="gris-intro" aria-label="그리네 그림방">'+'<div class="gris-intro-art"><picture><source media="(max-aspect-ratio:5/8)" srcset="./assets/ui/gris-start-one-tall.webp"><source media="(min-aspect-ratio: 47/25)" srcset="./assets/ui/gris-start-one-panorama.webp"><source media="(min-aspect-ratio: 71/100)" srcset="./assets/ui/gris-start-one-wide.webp"><img src="./assets/ui/gris-art-room-gaegu.png" alt="그리네 그림방. 책을 꺼내는 곰돌이 그리와 책장, 이젤과 팔레트." width="1024" height="1536" fetchpriority="high"></picture><button type="button" data-action="enter" class="gris-intro-open" aria-label="책 고르기"></button></div></section>');return;
 }
 if(!entered){entered=true;}
 playMusic(v==="paint"?PAGES.get(k)?.theme||"home":"home");
 if(v==="shelf"){
  showShelf();
 }else if(v==="theme"){
  const t=THEMES.find(t=>t.id===k);if(!t){go("shelf",null,false);return;}
  showReader(t);
 }else if(v==="paint"){
  const p=PAGES.get(k);if(!p||p.approved===false){go("shelf",null,false);return;} showPaint(p,serial);
 }else if(v==="gallery"){showGallery(serial);}
 else if(v==="work"){showWork(k,serial);}
}
const readerSpread=matchMedia("(orientation:landscape)");
const readerReduced=matchMedia("(prefers-reduced-motion:reduce)");
const readerPositions=new Map(), readerLevels=new Map();
const levelOf=theme=>{const wanted=readerLevels.get(theme.id);const has=level=>theme.pages.some(p=>p.approved!==false&&p.level===level);return wanted&&has(wanted)?wanted:LEVELS.map(x=>x[0]).find(has);};
const readerKey=theme=>theme.id+":"+levelOf(theme);
const readerPages=(theme,level=levelOf(theme))=>theme.pages.filter(p=>p.approved!==false&&p.level===level);
function evictLRU(cache,key,value,max){
 cache.delete(key);cache.set(key,value);
 if(cache.size>max)cache.delete(cache.keys().next().value);
 return value;
}
const liveDraftOps=new Map(), readerDraftPictures=new Map();
const historicalMasks=new Set(["animals-2","rides-2"]);
function previousWork(id,record){
 return historicalMasks.has(id)&&record?.format!==2;
}
function readOps(id,record){
 const ops=Array.isArray(record?.ops)?record.ops:[];
 return previousWork(id,record)?ops.map(op=>op.type==="fill"?{...op,legacy:true}:op):ops;
}
async function paintingDraft(id){
 if(liveDraftOps.has(id))return liveDraftOps.get(id);
 const saved=await io("drafts","get",id).catch(()=>null);
 if(!liveDraftOps.has(id))liveDraftOps.set(id,readOps(id,saved));
 return liveDraftOps.get(id);
}
function addPaintLayer(ink,src){
 if(!src?.startsWith("data:image/png;base64,"))return;
 const image=new Image();image.className="leaf-paint";image.alt="";image.draggable=false;
 image.dataset.currentDraft="true";image.src=src;ink.before(image);
}
function refreshReaderDraft(img,preparing=false){
 const id=img.closest("[data-key]").dataset.key;
 return paintingDraft(id).then(async ops=>{
  if(!ops.length||(!preparing&&!img.isConnected)||view!=="theme")return;
  let cached=readerDraftPictures.get(id);
  if(cached?.ops!==ops){
   const picture=await scene(id);
   if(ops.some(op=>op.boundaryRevision===1)&&!picture.revised)return;
   if(liveDraftOps.get(id)!==ops||(!preparing&&!img.isConnected)||view!=="theme")return;
   // Keep the paper texture visible through unpainted areas in the book preview.
   const paint=canvas(),preview=canvas(400,400);
   let url;
   try{
    const ctx=paint.getContext("2d");renderOps(ctx,picture,ops);
    if(ops.some(op=>op.boundaryRevision===1)&&picture.boundary)ctx.drawImage(picture.boundary,0,0);
    preview.getContext("2d").drawImage(paint,0,0,400,400);
    url=preview.toDataURL("image/png");
   }finally{
    paint.width=paint.height=1;preview.width=preview.height=1;
   }
   if(!url?.startsWith("data:image/png;base64,"))return;
   cached={ops,url};evictLRU(readerDraftPictures,id,cached,16);
  }
  if((preparing||img.isConnected)&&view==="theme"&&liveDraftOps.get(id)===ops){
   addPaintLayer(img,cached.url);
  }
 }).catch(()=>{ /* A preview error must not interrupt paging or editing. */ });
}
let readerLastSwipe=0,readerPointer=null;
function readerBase(theme){
 const i=Math.max(0,Math.min(readerPages(theme).length-1,readerPositions.get(readerKey(theme))||0));
 return readerSpread.matches?Math.floor(i/2)*2:i;
}
function readerLeaf(p){
 // Only the reader view is normalized; the ink, maps, drafts, and paint coordinates stay original.
 const [x,y,side]=READER_PREVIEW_BOXES[p.id]||[0,0,N];
 const pct=v=>(100*v/N).toFixed(5)+"%";
 const style="--reader-size:"+((86*N/side).toFixed(5))+"%;--reader-tx:"+pct(-x-side/2)+";--reader-ty:"+pct(-y-side/2)+";--reader-clip:inset("+pct(y)+" "+pct(N-x-side)+" "+pct(N-y-side)+" "+pct(x)+")";
 return '<button type="button" class="leaf-page" data-action="paint" data-key="'+p.id+'" aria-label="'+p.title+'" data-reader-preview="true" data-difficulty-step="'+p.grade+'" style="'+style+'"><img class="leaf-ink" src="'+asset("assets/art/"+p.id+"-ink.png")+'" alt="" draggable="false"><i class="crease" aria-hidden="true"></i><i class="fold" aria-hidden="true"></i></button>';
}
let readerWarmImages=[];
function warmReaderNeighbors(list,index,step){
 const pages=[...list.slice(Math.max(0,index-step),index),...list.slice(index+step,index+step*2)];
 readerWarmImages=pages.map(p=>{
  const image=new Image();image.fetchPriority="low";
  image.src=asset("assets/art/"+p.id+"-ink.png");
  image.decode().catch(()=>{});
  return image;
 });
}
function showReader(theme){
 readerPointer=null;
 const list=readerPages(theme),i=readerBase(theme),n=list.length,step=readerSpread.matches?2:1;
 const pages=list.slice(i,i+step).map(readerLeaf).join("")+(step===2&&i+1>=n?'<div class="leaf-page is-idle" aria-hidden="true"></div>':"");
 const pageNum=step===2&&i+1<n?(i+1)+"–"+(i+2):i+1;
 const levels='<nav class="reader-levels" aria-label="난이도">'+LEVELS.filter(([level])=>readerPages(theme,level).length).map(([level,label])=>'<button type="button" data-action="reader-level" data-key="'+level+'" aria-pressed="'+(level===levelOf(theme))+'">'+label+'</button>').join("")+'</nav>';
 page(theme.name,readerRoom(theme.id)+'<div class="book-stage" aria-label="도안 페이지"><div class="book-with-index">'+levels+'<div class="open-leaves">'+pages+'</div></div></div><footer class="reader-nav" aria-label="책 넘기기"><button type="button" data-action="reader-turn" data-key="-1" data-nav="-1" aria-label="앞 장" '+(i===0?"disabled":"")+'></button><output aria-live="polite">'+pageNum+' / '+n+'</output><button type="button" data-action="reader-turn" data-key="1" data-nav="1" aria-label="다음 장" '+(i+step>=n?"disabled":"")+'></button></footer>',"reader in-painted-room");
 document.querySelectorAll(".open-leaves>.leaf-page .leaf-ink").forEach(img=>refreshReaderDraft(img));
 warmReaderNeighbors(list,i,step);
}
function leafElement(p){
 const t=document.createElement("template");
 t.innerHTML=p?readerLeaf(p):'<div class="leaf-page is-idle" aria-hidden="true"></div>';
 return document.adoptNode(t.content.firstElementChild);
}
async function prepareTurnLeaf(leaf){
 const ink=leaf.querySelector(".leaf-ink");
 if(!ink)return;
 await Promise.all([ink.decode().catch(()=>{}),refreshReaderDraft(ink,true)]);
 await leaf.querySelector(".leaf-paint")?.decode().catch(()=>{});
}
function updateReaderNav(i,n,step){
 const out=$(".reader-nav output"),prev=$('[data-action="reader-turn"][data-key="-1"]'),next=$('[data-action="reader-turn"][data-key="1"]');
 out.textContent=(step===2&&i+1<n?(i+1)+"–"+(i+2):i+1)+" / "+n;
 prev.disabled=i===0;next.disabled=i+step>=n;
}
async function turnReader(dir,retainFocus=false){
 if(view!=="theme"||dialog.open||![-1,1].includes(dir))return;
 const theme=THEMES.find(t=>t.id===key),book=$(".open-leaves");
 if(!theme||!book||book.hasAttribute("aria-busy")||book.closest(".is-book-arriving"))return;
 const list=readerPages(theme),step=readerSpread.matches?2:1,i=readerBase(theme),next=i+dir*step,levelKey=readerKey(theme);
 if(next<0||next>=list.length)return;
 const side=step===2&&dir>0?1:0,other=1-side;
 const sheets=book.querySelectorAll(":scope > .leaf-page"),slot=sheets[side];
 if(!slot)return;
 const under=leafElement(list[next+side]);
 const landing=step===2?leafElement(list[next+other]):null;
 const active=()=>book.isConnected&&view==="theme"&&key===theme.id&&readerKey(theme)===levelKey;
 const notify=()=>{
  readerPositions.set(levelKey,next);updateReaderNav(next,list.length,step);warmReaderNeighbors(list,next,step);
  if(retainFocus){
   const desired=$('.reader-nav [data-key="'+dir+'"]');
   (desired?.disabled?$(".reader-nav button:not([disabled])"):desired)?.focus({preventScroll:true});
  }
 };
 book.setAttribute("aria-busy","true");book.inert=true;
 try{await Promise.all([prepareTurnLeaf(under),landing&&prepareTurnLeaf(landing)]);}
 catch{}
 if(!active())return;
 if(dialog.open){book.removeAttribute("aria-busy");book.inert=false;return;}
 const settle=()=>{
  if(!active())return;
  slot.replaceWith(under);if(landing)sheets[other].replaceWith(landing);
  book.inert=false;book.removeAttribute("aria-busy");notify();
 };
 if(readerReduced.matches){settle();return;}
 const overlay=document.createElement("div");overlay.className="flip-overlay timed-leaf";
 overlay.dataset.direction=String(dir);
 overlay.setAttribute("aria-hidden","true");overlay.inert=true;
 const left=slot.offsetLeft, hinge=step===2?(dir>0?left:sheets[other].offsetLeft):left+(dir<0?slot.offsetWidth:0);
 Object.assign(overlay.style,{left:left+"px",top:slot.offsetTop+"px",width:slot.offsetWidth+"px",height:slot.offsetHeight+"px",transformOrigin:(hinge-left)+"px center"});
 const front=document.createElement("div");front.className="turn-sheet";
 const back=document.createElement("div");back.className="turn-sheet turn-sheet-back";
 const existing=slot.cloneNode(true);existing.tabIndex=-1;
 front.append(existing);if(landing)back.append(landing);
 overlay.append(front,back);slot.replaceWith(under);book.append(overlay);
 // A landscape spread shows the incoming landing image on the sheet's reverse.
 // In portrait the next image is exposed underneath as the old sheet swings away.
 const finish=()=>{
  if(!active())return;
  if(landing)sheets[other].replaceWith(landing);
  overlay.remove();book.inert=false;book.removeAttribute("aria-busy");notify();
 };
 const turn=overlay.animate([{transform:"rotateY(0deg)"},{transform:"rotateY("+(-dir*180)+"deg)"}],
  {duration:BOOK_MOTION.turn,easing:"cubic-bezier(.39,.04,.48,1)",fill:"both"});
 turn.onfinish=turn.oncancel=finish;
}

const BOOK_MOTION={lift:400,settle:45,open:480,turn:420};
async function openBook(b,id){
 const photo=b.querySelector("img");
 if(photo&&!photo.complete)await photo.decode().catch(()=>{});
 if(!b.isConnected||view!=="shelf")return;
 const first=b.getBoundingClientRect(),src=photo?.currentSrc||photo?.src;
 go("theme",id);
 if(!src||readerReduced.matches||view!=="theme")return;
 const book=$(".open-leaves"),reader=book?.closest(".reader");if(!reader)return;
 const wide=readerSpread.matches;
 const pages=book.querySelectorAll(":scope > .leaf-page");
 const leaf=pages[wide?1:0]||pages[0];if(!leaf)return;
 const final=leaf.getBoundingClientRect();
 const width=Math.min(final.width,final.height),height=width;
 const left=final.left+(final.width-width)/2,top=final.top+(final.height-height)/2;
 if(!width||!first.width||!first.height)return;
 const cover=document.createElement("div");cover.className="fly-cover";cover.dataset.key=id;cover.setAttribute("aria-hidden","true");
 const face=document.createElement("div");face.className="fly-cover-face from-shelf";
 const binding=document.createElement("div");binding.className="fly-binding";
 const depth=document.createElement("span");depth.className="fly-binding-depth";
 depth.style.setProperty("--cover-mask","url("+JSON.stringify(src)+")");
 depth.innerHTML='<i class="fly-cloth"></i><i class="fly-paper"></i><i class="fly-paper-light"></i>';
 const im=new Image();im.src=src;im.alt="";binding.append(depth,im);face.append(binding);cover.append(face);app.append(cover);
 // Reveal the page block during the lift, not when the book lands.
 depth.animate([{opacity:0,transform:"translate(0,-1px)"},{opacity:.20,transform:"translate(0,-.7px)",offset:.18},{opacity:.70,transform:"translate(0,-.15px)",offset:.56},{opacity:.92,transform:"translate(0,0)"}],
  {duration:BOOK_MOTION.lift,easing:"linear",fill:"both"});
 reader.classList.add("is-book-arriving");reader.inert=true;
 Object.assign(cover.style,{left:left+"px",top:top+"px",width:width+"px",height:height+"px"});
 const x=first.x-left,y=first.y-top;
 const reveal=()=>{cover.remove();reader.inert=false;reader.classList.remove("is-book-arriving","is-cover-opening");};
 const grow=cover.animate([
  {transform:"translate("+x+"px,"+y+"px) scale("+Math.min(first.width,first.height)/width+")"},
  {transform:"translate(0,0) scale(1)"}
 ],{duration:BOOK_MOTION.lift,easing:"cubic-bezier(.22,.62,.31,1)",fill:"both"});
 grow.oncancel=reveal;
 grow.onfinish=()=>{
  if(!reader.isConnected){reveal();return;}
  cover.dataset.phase="straight";
  setTimeout(()=>{
   if(!reader.isConnected){reveal();return;}
   reader.classList.add("is-cover-opening");
   book.animate([{opacity:.22},{opacity:1,offset:.65},{opacity:1}],{duration:BOOK_MOTION.open,fill:"backwards"});
   const turn=face.animate([{transform:"rotateY(0deg)"},{transform:"rotateY(-105deg)"}],
    {duration:BOOK_MOTION.open,easing:"cubic-bezier(.36,.13,.62,1)",fill:"both"});
   turn.onfinish=turn.oncancel=reveal;
  },BOOK_MOTION.settle);
 };
}
readerSpread.addEventListener("change",()=>{if(view==="theme"&&key){const t=THEMES.find(t=>t.id===key);if(t)showReader(t);}});
app.addEventListener("pointerdown",e=>{if(e.isPrimary&&view==="theme"&&e.target.closest(".book-stage"))readerPointer=[e.pointerId,e.clientX,e.clientY];});
window.addEventListener("pointerup",e=>{
 if(!readerPointer||readerPointer[0]!==e.pointerId)return;
 const dx=e.clientX-readerPointer[1],dy=e.clientY-readerPointer[2];readerPointer=null;
 if(view==="theme"&&Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.25){readerLastSwipe=Date.now();turnReader(dx<0?1:-1);}
});
window.addEventListener("pointercancel",()=>readerPointer=null);
window.addEventListener("keydown",e=>{if(view!=="theme"||dialog.open)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();turnReader(e.key==="ArrowRight"?1:-1,true);}});
function back(){
 if(dialog.open){resetDialog();return;}
 if(view==="work")go("gallery");
 else if(view==="gallery"||view==="theme")go("shelf");
 else if(view==="paint"){
  const p=PAGES.get(key), t=THEMES.find(t=>t.id===p?.theme);
  if(t){readerLevels.set(t.id,p.level);readerPositions.set(readerKey(t),readerPages(t).indexOf(p));go("theme",t.id);}
  else go("shelf");
 }
 else go("intro");
}
function action(e){
 const b=e.target.closest("button[data-action]");if(!b||b.disabled)return;
 const a=b.dataset.action,k=b.dataset.key;
 if(a==="help"){showGriHelp();return;}
 if(a==="shelf-turn"){turnShelf(Number(k),e.detail===0);return;}
 if(a==="enter"){entered=true;go("shelf");dbReady.then(()=>{if(!db)tell("이 브라우저에서는 이번에 연 동안만 저장돼요.");});}
 if(a==="sound")setMute();if(a==="back")back();
 if(a==="theme"){openBook(b,k);}
 if(a==="reader-level"&&view==="theme"){
  const t=THEMES.find(t=>t.id===key);
  if(t&&readerPages(t,k).length&&levelOf(t)!==k){
   readerLevels.set(t.id,k);showReader(t);
   if(e.detail===0)$('[data-action="reader-level"][data-key="'+k+'"]')?.focus({preventScroll:true});
  }
 }
 if(a==="reader-turn")turnReader(Number(k),e.detail===0);
 if(a==="paint"&&Date.now()-readerLastSwipe>360){
  const picked=PAGES.get(k);if(picked&&picked.approved!==false){const t=THEMES.find(t=>t.id===picked.theme);readerLevels.set(t.id,picked.level);readerPositions.set(readerKey(t),readerPages(t).indexOf(picked));go(a,k);}
 }
 if(a==="work")go(a,k);
 if(a==="gallery"||a==="shelf")go(a);
 if(a==="mode"&&editor&&!editor.stroke&&!editor.pendingFill&&["fill","brush","pen","pencil"].includes(k)){editor.mode=k;editor.size=editor.toolSizes[k]||28;syncTools();}
 if(a==="color"&&editor){editor.deletePaintMode=false;editor.color=PALETTE[Number(k)]?.[1]||PALETTE[0][1];syncTools();}
 if(a==="custom-color"&&editor&&customPaints.includes(k)){if(editor.deletePaintMode){openCustomPaintDelete(k);}else{editor.color=k;syncTools();}}
 if(a==="custom-trash"&&editor&&customPaints.length){editor.deletePaintMode=!editor.deletePaintMode;if(editor.deletePaintMode)tell("지울 물감 칸을 골라요.");syncTools();}
 if(a==="size"&&editor&&!editor.stroke&&[12,28,55].includes(Number(k))){editor.size=Number(k);editor.toolSizes[editor.mode]=editor.size;syncTools();}
 if(a==="undo"||a==="redo")stepHistory(a==="undo");
 if(a==="save")openSave();
 if(a==="restart-paint")openRestartPaint();
 if(a==="reset-zoom")editor?.zoom?.reset();
 if(a==="new-color"&&editor){editor.deletePaintMode=false;syncTools();openPicker();}
 if(a==="edit-text")editCaption();
 if(a==="export")exportArt();
 if(a==="delete")deleteArt();
 if(a==="modal-cancel")resetDialog();
 if(a==="modal-ok"||a==="modal-skip")modalCallback?.(a==="modal-skip");
}
app.addEventListener("click",action);dialog.addEventListener("click",action);
// Static game surfaces should never trigger browser selection/copy on long presses.
function blockStaticSelection(ev){
 if(!ev.target.closest('input, textarea, [contenteditable="true"]'))ev.preventDefault();
}
for(const root of [app,dialog])for(const type of ["selectstart","contextmenu","dragstart"]){
 root.addEventListener(type,blockStaticSelection);
}
// Some iOS browser versions ignore the viewport zoom limit on their own.
function blockPinch(ev){
 if((ev.touches?.length||0)>1||ev.type.startsWith("gesture")){
  readerPointer=null;
  if(editor&&(editor.pendingFill||editor.stroke))editor.zoom?.cancelPaint();
  if(ev.cancelable)ev.preventDefault();
 }
}
for(const type of ["touchstart","touchmove","gesturestart","gesturechange"]){
 document.addEventListener(type,blockPinch,{passive:false});
}
dialog.addEventListener("close",()=>modalCallback=null);
window.addEventListener("popstate",e=>{if(Number.isInteger(e.state?.shelfPage))shelfPage=e.state.shelfPage;go(e.state?.v||"intro",e.state?.k||null,false);});
document.addEventListener("visibilitychange",()=>{if(document.hidden)music.pause();else if(entered&&view!=="intro"&&!muted&&track)playMusic(track);});
function canvas(w=N,h=N){const c=document.createElement("canvas");c.width=w;c.height=h;return c;}
function loadImage(src){return new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src;});}
function regionMasks(map){
  const c=canvas(),cx=c.getContext("2d",{willReadFrequently:true});cx.drawImage(map,0,0);
  const rgba=cx.getImageData(0,0,N,N).data,ids=new Uint16Array(N*N),bounds=new Map();
  for(let i=0;i<ids.length;i++){
   const value=ids[i]=rgba[i*4]+256*rgba[i*4+1];if(!value)continue;
   const x=i%N,y=(i/N)|0,b=bounds.get(value);
   if(b){if(x<b.x)b.x=x;if(x>b.r)b.r=x;if(y<b.y)b.y=y;if(y>b.b)b.b=y;}
   else bounds.set(value,{x,y,r:x,b:y});
  }
  for(const [value,b] of bounds){
   const m=canvas(b.r-b.x+1,b.b-b.y+1),cc=m.getContext("2d"),d=cc.createImageData(m.width,m.height);
   for(let y=0;y<m.height;y++)for(let x=0;x<m.width;x++)if(ids[(b.y+y)*N+b.x+x]===value)d.data[(y*m.width+x)*4+3]=255;
   cc.putImageData(d,0,0);b.mask=m;
  }
  return {ids,bounds};
}
const sceneCache=new Map(),boundaryBundles=new Map();
function loadBoundaryAssets(id){
 const rev=BOUNDARY_REVISIONS[id];if(!rev)return Promise.resolve(null);
 // Each book's independent native-resolution PNG map/ink overlays are loaded only
 // when needed. Their content is immutable and never overwrites the source art.
 let bundle=boundaryBundles.get(rev.bundle);
 if(!bundle){
  bundle=import("./assets/revised/"+rev.bundle+".mjs").then(m=>m.default);
  boundaryBundles.set(rev.bundle,bundle);
  bundle.catch(()=>boundaryBundles.delete(rev.bundle));
 }
 return bundle.then(async m=>{
  const item=m[id];if(!item)throw Error("missing revised artwork");
  const [revisedMap,boundary]=await Promise.all([loadImage(item.map),rev.patch?loadImage(item.boundary):null]);
  return {revisedMap,boundary};
 });
}

function scene(id){
 if(sceneCache.has(id))return evictLRU(sceneCache,id,sceneCache.get(id),8);
 const promise=Promise.all([
  loadImage(asset("assets/art/"+id+"-ink.png")),
  loadImage(asset("assets/art/"+id+"-map.png")),
  historicalMasks.has(id)?loadImage(asset("assets/legacy/"+id+"-map.png")):null,
  id==="animals-2"?loadImage(asset("assets/legacy/animals-2-ink.png")):null,
  loadBoundaryAssets(id).catch(()=>null)
 ]).then(([ink,map,previous,legacyInk,revision])=>{
  const {revisedMap,boundary}=revision||{};
  // A revised fill map without its matching visible ink overlay must never be used.
  const revisionReady=!!revisedMap&&(!BOUNDARY_REVISIONS[id]?.patch||!!boundary);
  if(BOUNDARY_REVISIONS[id]&&!revisionReady)sceneCache.delete(id);
  let revisedInk=null;
  if(revisionReady&&boundary){
   revisedInk=canvas();const cx=revisedInk.getContext("2d");cx.drawImage(ink,0,0);cx.drawImage(boundary,0,0);
  }
  return {id,ink,legacyInk,...regionMasks(map),legacy:previous?regionMasks(previous).bounds:null,revised:revisionReady?regionMasks(revisedMap):null,revisedInk,boundary};
 }).catch(e=>{if(sceneCache.get(id)===promise)sceneCache.delete(id);throw e;});
 return evictLRU(sceneCache,id,promise,8);
}
const tint=canvas(), tc=tint.getContext("2d");
function fillOp(ctx,s,op){
 const b=(op.legacy?s.legacy:op.boundaryRevision===1?s.revised?.bounds:s.bounds)?.get(op.region);if(!b)return;
 const {width:w,height:h}=b.mask;
 if(tint.width!==w)tint.width=w;if(tint.height!==h)tint.height=h;
 tc.globalCompositeOperation="source-over";tc.clearRect(0,0,w,h);tc.drawImage(b.mask,0,0);
 tc.globalCompositeOperation="source-in";tc.fillStyle=op.color;tc.fillRect(0,0,w,h);
 ctx.drawImage(tint,b.x,b.y);
}
function renderOps(ctx,s,ops){
 ctx.clearRect(0,0,N,N);
 for(const op of ops){
  if(op.type==="fill")fillOp(ctx,s,op);
  else if(op.type==="brush"&&op.points.length){
   paintSegment(ctx,op,op.points[0],op.points[0]);
   for(let i=1;i<op.points.length;i++)paintSegment(ctx,op,op.points[i-1],op.points[i]);
  }
 }
}
const TOOL_DEFS=[["fill","채우기","fill"],["brush","붓으로","brush"],["pen","펜","pen"],["pencil","색연필","pencil"]];
const TOOL_SIZES=[12,28,55];
const TOOL_WORDS=["가는","보통","굵은"];
const PENCIL_WORDS=["연한","보통","진한"];
function toolImage(name,cls=""){return '<img class="'+cls+'" src="./assets/ui/gris-'+name+'.webp" alt="" aria-hidden="true" draggable="false">';}
function paintPan(action,key,name,color){
 return '<button type="button" class="swatch paint-pan" data-action="'+action+'" data-key="'+key+'" aria-label="'+name+'" style="--color:'+color+'"></button>';
}
function customPaintMarkup(){return customPaints.map((color,i)=>paintPan("custom-color",color,"내 색 "+(i+1)+" "+color,color)).join("");}
function optionLabel(mode,index){
 if(mode==="pencil")return PENCIL_WORDS[index]+" 색연필";
 return TOOL_WORDS[index]+" "+(mode==="pen"?"펜":"붓");
}
function optionMarkup(){
 return TOOL_SIZES.map((n,i)=>'<button type="button" class="brush-size paint-size" data-action="size" data-key="'+n+'" aria-label="'+optionLabel("brush",i)+'">'+toolImage(["brush-fine","brush-medium","brush-thick"][i],"paint-size-art")+'<i class="paint-size-example" aria-hidden="true"></i></button>').join("");
}
function renderCustomPaints(scrollToEnd=false){
 const row=$(".custom-saved-list");if(!row)return;
 const prev=row.scrollLeft;row.innerHTML=customPaintMarkup();
 row.scrollLeft=scrollToEnd?row.scrollWidth:prev;
 syncTools();
}
function openCustomPaintDelete(color){
 if(!customPaints.includes(color)||dialog.open)return;
 resetDialog();
 dialog.innerHTML='<h2 class="paper-dialog-title" id="modal-title" tabindex="-1" autofocus>이 물감을 버릴까요?</h2><div class="paint-delete-preview" style="--color:'+color+'"></div><p class="dialog-message">내가 만든 이 색만 지워져요. 이미 그린 그림은 그대로예요.</p><div class="dialog-actions"><button type="button" class="wood" data-action="modal-cancel">그대로 두기</button><button type="button" class="wood" data-action="modal-ok">색 지우기</button></div>';
 modalCallback=()=>{
  customPaints=customPaints.filter(x=>x!==color);saveCustomPaints();
  if(editor){if(editor.color===color)editor.color=PALETTE[6][1];editor.deletePaintMode=false;renderCustomPaints();}
  resetDialog();tell("이 색만 지웠어요.");
 };
 dialog.showModal();$("#modal-title",dialog).focus({preventScroll:true});
}
function showPaint(p,serial){
 const modes=TOOL_DEFS.map(([key,label,assetKey])=>'<button type="button" class="mode paint-tool" data-action="mode" data-key="'+key+'" aria-label="'+label+'">'+toolImage("tool-"+assetKey)+'</button>').join("");
 page(p.title,'<div class="paint-grid"><div class="tool-case" aria-label="화구함"><div class="modes" aria-label="색칠 도구">'+modes+'</div><div class="brush-controls" aria-label="도구 옵션" hidden>'+optionMarkup()+'</div></div><div class="canvas-zone"><div class="board" aria-label="'+p.title+' 도안" data-paint-state="loading" aria-busy="true"><div class="paint-zoom-layer"><canvas width="640" height="640" aria-label="색칠판"></canvas><img alt="" draggable="false"></div><button type="button" class="wood paint-zoom-reset" data-action="reset-zoom" aria-label="원래 크기" hidden>원래 크기</button><span class="paint-board-status" role="status">그림을 준비하는 중이에요.</span></div></div><div class="palette painted-palette" aria-label="물감 팔레트"><div class="paint-pans" aria-label="기본 물감">'+PALETTE.map(([name,color],i)=>paintPan("color",i,name,color)).join("")+'</div><div class="custom-paint-row" aria-label="내 색"><button type="button" class="custom-color" data-action="new-color" aria-label="내 색 만들기">'+toolImage("tool-add-paint")+'</button><div class="custom-saved-list" role="group" aria-label="내가 만든 물감">'+customPaintMarkup()+'</div><button type="button" class="custom-trash" data-action="custom-trash" aria-label="내 색 지우기" aria-pressed="false">'+toolImage("tool-trash")+'</button></div></div><div class="actions"><div class="undo-pair"><button class="wood icon" data-action="undo" aria-label="되돌리기" disabled>'+svg("undo")+'</button><button class="wood icon" data-action="redo" aria-label="다시 적용" disabled>'+svg("redo")+'</button><button type="button" class="wood icon restart-paint-action" data-action="restart-paint" aria-label="새로 그리기" title="새로 그리기" disabled></button></div><button class="wood" data-action="save" disabled>그림 저장</button></div></div>',"painter");
 const el=$(".board canvas");const e=editor={p,el,ctx:el.getContext("2d"),scene:null,ops:[],redo:[],mode:"fill",color:PALETTE[6][1],size:28,toolSizes:{brush:28,pen:28,pencil:28},deletePaintMode:false,stroke:null,strokeState:null,pointer:null};
 syncTools();
 const board=el.closest(".board"),ink=board.querySelector("img"),status=board.querySelector(".paint-board-status");
 const current=()=>serial===visit&&editor===e&&board.isConnected;
 Promise.all([scene(p.id),paintingDraft(p.id)]).then(async ([s,ops])=>{
  if(!current())return;
  const revision=useBoundaryRevision(p.id,ops);
  if(revision&&!s.revised)throw Error("missing corrected artwork");
  // Determine the exact saved/new revision and apply final geometry before any ink is visible.
  // The canvas remains at original 640 coordinates: only its viewport placement is adjusted.
  if(revision)applyNativeCrop(board,p.id);
  // Do not replace legacy art on pages using their pre-correction paint map.
  // High resolution is a separately lazy-loaded visual layer. Coordinates and maps stay 640.
  const hdEligible=Boolean(p.symbol||HD_ART_PACKS[p.id])&&(!BOUNDARY_REVISIONS[p.id]||revision);
  let hd=null;
  if(hdEligible){
   try{hd=await loadHighResInk(p.id);if(hd.naturalWidth!==1280||hd.naturalHeight!==1280)hd=null;}
   catch{hd=null;}
  }
  if(!current())return;
  ink.src=hd?hd.src:revision&&s.revisedInk?s.revisedInk.toDataURL("image/png"):s.ink.src;
  await ink.decode();
  if(!current())return;
  e.scene=s;e.ops=ops.slice();e.boundaryRevision=revision?1:0;
  renderOps(e.ctx,e.scene,e.ops);
  board.dataset.inkResolution=hd?"1280":"640";
  board.dataset.paintState="ready";board.setAttribute("aria-busy","false");status.hidden=true;
  syncTools();
 }).catch(()=>{
  if(!current())return;
  board.dataset.paintState="error";board.setAttribute("aria-busy","false");
  status.textContent="그림을 불러오지 못했어요.";tell("뒤로 갔다가 그림을 다시 열어 주세요.");
 });
 e.zoom=attachPaintZoom({element:el,board,layer:board.querySelector(".paint-zoom-layer"),reset:board.querySelector(".paint-zoom-reset"),ready:()=>current()&&Boolean(e.scene),paint:{down:pointerDown,move:pointerMove,up:pointerUp,cancel:cancelStroke}});
}
function syncTools(){
 const ed=editor;if(!ed)return;
 for(const a of ["mode","color","size","custom-color"]){
  document.querySelectorAll('[data-action="'+a+'"]').forEach(b=>{
   const v=a==="mode"?b.dataset.key===ed.mode:a==="color"?PALETTE[Number(b.dataset.key)][1]===ed.color:a==="custom-color"?b.dataset.key===ed.color:Number(b.dataset.key)===ed.size;
   b.setAttribute("aria-pressed",String(v));
  });
 }
 const opts=$(".brush-controls");opts.hidden=ed.mode==="fill";opts.dataset.tool=ed.mode;
 opts.setAttribute("aria-label",ed.mode==="pencil"?"색연필 진하기":ed.mode==="pen"?"펜 굵기":"붓 굵기");
 opts.querySelectorAll(".paint-size").forEach((b,i)=>{
  b.setAttribute("aria-label",optionLabel(ed.mode,i));const img=b.querySelector("img"),icon=ed.mode==="brush"?["brush-fine","brush-medium","brush-thick"][i]:ed.mode==="pen"?"tool-pen":"tool-pencil";
  const src="./assets/ui/gris-"+icon+".webp";if(img.getAttribute("src")!==src)img.src=src;
 });
 const row=$(".custom-paint-row"),trash=$(".custom-trash");
 row?.classList.toggle("is-removing",ed.deletePaintMode);
 if(trash){trash.disabled=!customPaints.length;trash.setAttribute("aria-pressed",String(ed.deletePaintMode));}
 $('[data-action="undo"]').disabled=!ed.scene||ed.ops.length===0;
 $('[data-action="redo"]').disabled=!ed.scene||ed.redo.length===0;
 $('[data-action="restart-paint"]').disabled=!ed.scene||ed.ops.length===0;
 $('[data-action="save"]').disabled=!ed.scene;
}
function coord(el,e){const r=el.getBoundingClientRect();return [Math.max(0,Math.min(N-1,Math.round((e.clientX-r.left)*N/r.width))),Math.max(0,Math.min(N-1,Math.round((e.clientY-r.top)*N/r.height)))];}
function pointerDown(ev){
 const e=editor;if(!e?.scene||e.pointer!==null||ev.button!==0||ev.isPrimary===false)return;
 const pt=coord(e.el,ev);
 if(e.mode==="fill"){
  const id=(e.boundaryRevision?e.scene.revised.ids:e.scene.ids)[pt[1]*N+pt[0]];
  if(!id)return;
  const op={type:"fill",region:id,color:e.color,...(e.boundaryRevision?{boundaryRevision:1}:{})};
  if(ev.pointerType==="touch"){e.pendingFill={id:ev.pointerId,op};return;}
  fillOp(e.ctx,e.scene,op);commit(op);return;
 }
 e.pointer=ev.pointerId;e.el.setPointerCapture(ev.pointerId);
 e.strokeState={};const sample=strokeSample(pt,ev.timeStamp,ev.pressure,ev.pointerType,e.mode,e.size,e.strokeState);
 e.stroke={type:"brush",tool:e.mode,color:e.color,size:e.size,points:[sample],...(e.boundaryRevision?{boundaryRevision:1}:{})};paintSegment(e.ctx,e.stroke,sample,sample);
}
function pointerMove(ev){
 const e=editor;if(!e?.stroke||ev.pointerId!==e.pointer)return;
 const op=e.stroke;
 const samples=ev.getCoalescedEvents?.();
 for(const x of samples?.length?samples:[ev]){
  const p=coord(e.el,x),prev=op.points.at(-1);
  if(p[0]!==prev[0]||p[1]!==prev[1]){const sample=strokeSample(p,x.timeStamp,x.pressure,x.pointerType,op.tool,op.size,e.strokeState);op.points.push(sample);paintSegment(e.ctx,op,prev,sample);}
 }
}
function pointerUp(ev){
 const ed=editor;
 if(ed?.pendingFill?.id===ev.pointerId){const op=ed.pendingFill.op;ed.pendingFill=null;fillOp(ed.ctx,ed.scene,op);commit(op);return;}
 if(!ed?.stroke||ed.pointer!==ev.pointerId)return;
 pointerMove(ev);const op=ed.stroke;ed.stroke=null;ed.strokeState=null;ed.pointer=null;commit(op);
}
function cancelStroke(ev){const e=editor;if(e&&(!ev||e.pendingFill?.id===ev.pointerId))e.pendingFill=null;if(!e?.stroke||(ev&&e.pointer!==ev.pointerId))return;e.stroke=null;e.strokeState=null;e.pointer=null;renderOps(e.ctx,e.scene,e.ops);}
function commit(op){const e=editor;if(!e)return;e.ops.push(op);e.redo=[];persist(e);syncTools();}
function persist(e){
 const ops=e.ops.slice();liveDraftOps.set(e.p.id,ops);readerDraftPictures.delete(e.p.id);
 io("drafts","put",{id:e.p.id,ops,format:2}).catch(()=>tell("이 기기에 색칠을 자동 저장하지 못했어요."));
}
function stepHistory(undo){
 const e=editor;if(!e?.scene||e.stroke)return;
 if(undo&&e.ops.length)e.redo.push(e.ops.pop());else if(!undo&&e.redo.length)e.ops.push(e.redo.pop());else return;
 renderOps(e.ctx,e.scene,e.ops);persist(e);syncTools();
}
function art(s,ops,side=N,previousInk=false,crop=false){
 const p=canvas(),ctx=p.getContext("2d");renderOps(ctx,s,ops);
 const result=canvas(side,side),r=result.getContext("2d");r.fillStyle=PAPER;r.fillRect(0,0,side,side);
 const revised=!previousInk&&(crop||ops.some(op=>op.boundaryRevision===1));
 if(revised&&!s.revised)throw Error("missing corrected artwork");
 const b=revised?nativeCropBox(s.id):null;
 const im=previousInk&&s.legacyInk?s.legacyInk:revised&&s.revisedInk?s.revisedInk:s.ink;
 if(b){r.drawImage(p,b.x,b.y,b.side,b.side,0,0,side,side);r.drawImage(im,b.x,b.y,b.side,b.side,0,0,side,side);}
 else{r.drawImage(p,0,0,side,side);r.drawImage(im,0,0,side,side);}
 return result;
}
function openCaption(head,initial,preview,allowBlank,ok){
 resetDialog();dialog.innerHTML='<div class="caption-sheet"><div class="caption-heading"><h2 id="modal-title" tabindex="-1" autofocus>'+head+'</h2><button class="sheet-x" type="button" data-action="modal-cancel" aria-label="저장 창 닫기"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12m0-12L6 18"/></svg></button></div><div class="sheet-grid"><div class="sheet-art"><div class="sheet-image"></div><p class="art-caption" hidden></p></div><div><label class="caption-label" for="caption">그림 아래에 쓸 한마디'+(allowBlank?' <small>(선택)</small>':'')+'</label><input id="caption" maxlength="42" autocomplete="off" placeholder="글씨를 써 볼까요?"><div class="dialog-actions"><button class="sheet-cancel" type="button" data-action="modal-cancel">닫기</button><button class="sheet-save'+(allowBlank?" sheet-save-gallery":"")+'" type="button" data-action="modal-ok">'+(allowBlank?'내 그림책에 저장':'변경 저장')+'</button></div></div></div></div>';
 $(".sheet-image",dialog).append(preview);
 const input=$("#caption",dialog),capt=$(".art-caption",dialog);input.value=initial;
 function previewCaption(){capt.textContent=input.value.trim();capt.hidden=!capt.textContent;}
 input.addEventListener("input",previewCaption);previewCaption();
 modalCallback=async skip=>{
  const text=skip?"":input.value.trim();const bs=dialog.querySelectorAll("button");bs.forEach(b=>b.disabled=true);
  try{await ok(text);resetDialog();}catch{bs.forEach(b=>b.disabled=false);tell("저장하지 못했어요. 기기의 저장 공간을 확인해 주세요.");}
 };
 dialog.showModal();
 $("#modal-title",dialog).focus({preventScroll:true});
}
// Clear precisely the visible current draft only after confirmation.
// Saved gallery works are not touched; durable storage/compare failures refuse reset.
async function clearCurrentDraft(e){
 await dbReady;
 if(!db||e!==editor||e.stroke||e.pendingFill||!e.ops.length)throw Error("그림을 지우지 못했어요.");
 const snapshot=e.ops.slice();
 await new Promise((resolve,reject)=>{
  const tx=db.transaction("drafts","readwrite"),drafts=tx.objectStore("drafts");
  tx.oncomplete=()=>resolve();
  tx.onerror=tx.onabort=()=>reject(tx.error||new Error("저장 공간 오류"));
  const latest=drafts.get(e.p.id);
  latest.onsuccess=()=>{
   // Fail closed if another tab has changed the draft or autosave has failed.
   if(JSON.stringify(readOps(e.p.id,latest.result))!==JSON.stringify(snapshot)){
    try{tx.abort();}catch{}reject(Error("저장된 그림이 바뀌었어요."));return;
   }
   try{drafts.put({id:e.p.id,ops:[],format:2});}
   catch(error){try{tx.abort();}catch{}reject(error);}
  };
 });
 liveDraftOps.set(e.p.id,[]);
 readerDraftPictures.delete(e.p.id);
}
function openRestartPaint(){
 const e=editor;if(!e?.scene||e.stroke||e.pendingFill||!e.ops.length||dialog.open)return;
 // Never discard a legacy draft if its corrected new map failed to load.
 if(BOUNDARY_REVISIONS[e.p.id]&&!e.scene.revised){tell("새 도안을 불러오지 못했어요. 나갔다가 다시 열어 주세요.");return;}
 dialog.innerHTML='<h2 class="paper-dialog-title" id="modal-title" tabindex="-1" autofocus>새로 그릴까요?</h2><p class="dialog-message">지금 색칠한 그림은 지워져요. 내 그림책에 저장한 그림은 그대로예요.</p><div class="dialog-actions"><button class="wood" data-action="modal-cancel">그대로 색칠</button><button class="wood" data-action="modal-ok">새로 그리기</button></div>';
 modalCallback=async()=>{
  const buttons=[...dialog.querySelectorAll("button")];buttons.forEach(b=>b.disabled=true);
  try{
   await clearCurrentDraft(e);
   if(editor===e){resetDialog();go("paint",e.p.id,false);}
  }catch{
   if(editor===e){buttons.forEach(b=>b.disabled=false);tell("그림을 지우지 못했어요. 지금 그림은 그대로예요.");}
  }
 };
 dialog.showModal();$("#modal-title",dialog).focus({preventScroll:true});
}
function openSave(){
 const e=editor;if(!e?.scene||e.stroke)return;const ops=e.ops.slice();
 openCaption("그림 저장","",art(e.scene,ops,300,false,!!e.boundaryRevision),true,async caption=>{
  const id=globalThis.crypto?.randomUUID?.()||Date.now()+"-"+Math.random().toString(36).slice(2);
  await io("works","put",{id,page:e.p.id,ops,caption,created:Date.now(),format:2,...(e.boundaryRevision?{boundaryRevision:1}:{})});
  tell(db?"내 그림책에 담았어요!":"이번에 연 동안 내 그림책에 담았어요!");
 });
}
let shownWork=null; const thumbs=new Map();
function showGallery(serial){
 page("내 그림책",'<div class="scrapbook-cover"><div class="scrapbook-page"><div class="gallery-grid" aria-busy="true"></div></div></div>',"gallery-list");
 io("works","getAll").then(list=>{
  if(serial!==visit)return;
  const grid=$(".gallery-grid");grid.removeAttribute("aria-busy");
  list.sort((a,b)=>b.created-a.created);
  if(!list.some(w=>PAGES.has(w.page))){grid.outerHTML='<div class="scrapbook-empty"><div class="scrapbook-mount" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p>아직 담은 그림이 없어요.</p><button class="wood" data-action="shelf">그림 고르기</button></div>';return;}
  for(const w of list){
   const p=PAGES.get(w.page);if(!p)continue;
   const el=document.createElement("button");el.className="tile scrapbook-slip";el.dataset.action="work";el.dataset.key=w.id;el.setAttribute("aria-label",w.caption||p.title);
   const img=new Image();img.alt="";img.className="work-thumb";img.decoding="async";
   const mount=document.createElement("span");mount.className="scrapbook-art";mount.append(img);el.append(mount);
   if(w.caption){const c=document.createElement("span");c.className="work-caption";c.textContent=w.caption;el.append(c);}
   grid.append(el);
   const cache=thumbs.get(w.id);
   if(cache)img.src=cache;
   else scene(w.page).then(s=>{if(serial!==visit)return;const data=art(s,readOps(w.page,w),200,previousWork(w.page,w),w.boundaryRevision===1).toDataURL("image/jpeg",.82);thumbs.set(w.id,data);img.src=data;}).catch(()=>{});
  }
 }).catch(()=>tell("내 그림책을 열지 못했어요."));
}
function showWork(id,serial){
 shownWork=null;
 page("내 그림책",'<div class="drawing-view scrapbook-detail"><div class="work-art scrapbook-art"></div><p class="art-caption" hidden></p></div>',"work-detail",true,'<div class="detail-controls"><button class="wood" data-action="edit-text" disabled>글씨 수정</button><button class="wood" data-action="export" disabled>기기에 저장</button></div><button class="delete-link" data-action="delete" disabled>그림 삭제</button>');
 io("works","get",id).then(async w=>{
  if(serial!==visit)return;if(!w||!PAGES.has(w.page)){go("gallery",null,false);return;}
  const s=await scene(w.page);if(serial!==visit)return;shownWork={w,s};
  $(".work-art").append(art(s,readOps(w.page,w),N,previousWork(w.page,w),w.boundaryRevision===1));const c=$(".drawing-view .art-caption");c.textContent=w.caption;c.hidden=!w.caption;
  for(const a of ["edit-text","export","delete"])$('[data-action="'+a+'"]').disabled=false;
 }).catch(()=>tell("그림을 열지 못했어요."));
}
function editCaption(){if(!shownWork)return;const {w,s}=shownWork;
 openCaption("글씨 수정",w.caption,art(s,readOps(w.page,w),300,previousWork(w.page,w),w.boundaryRevision===1),false,async caption=>{
  await io("works","put",{...w,caption});go("work",w.id,false);tell("글씨를 바꿨어요.");
 });
}
function deleteArt(){
 if(!shownWork)return;const {w}=shownWork;resetDialog();dialog.innerHTML='<h2 class="paper-dialog-title" id="modal-title" tabindex="-1" autofocus>이 그림을 지울까요?</h2><p class="dialog-message">내 그림책에서 이 그림만 지워져요.</p><div class="dialog-actions"><button class="wood" data-action="modal-cancel">그대로 두기</button><button class="wood" data-action="modal-ok">삭제</button></div>';
 modalCallback=async()=>{try{await io("works","delete",w.id);thumbs.delete(w.id);go("gallery");tell("그림을 지웠어요.");}catch{tell("그림을 지우지 못했어요.");}};
 dialog.showModal();$('#modal-title',dialog).focus({preventScroll:true});
}
let exporting=false;
async function exportArt(){
 if(!shownWork||exporting)return;const {w,s}=shownWork;exporting=true;
 try{
  const im=art(s,readOps(w.page,w),N,previousWork(w.page,w),w.boundaryRevision===1),h=w.caption?88:0,out=canvas(N,N+h),ctx=out.getContext("2d");ctx.fillStyle=PAPER;ctx.fillRect(0,0,N,N+h);ctx.drawImage(im,0,0);
  if(w.caption){
   await document.fonts?.load("40px Gamja",w.caption).catch(()=>{});
   let size=41;ctx.font=size+"px Gamja, sans-serif";while(ctx.measureText(w.caption).width>588&&size>15){size--;ctx.font=size+"px Gamja, sans-serif";}
   ctx.fillStyle="#405939";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(w.caption,N/2,N+h/2,588);
  }
  const blob=await new Promise((resolve,reject)=>out.toBlob(b=>b?resolve(b):reject(new Error("PNG")), "image/png"));
  const name="그리네 그림방-"+PAGES.get(w.page).title.replace(/[!/?]/g,"")+".png";
  const f=new File([blob],name,{type:"image/png"});
  if(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)){
   if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return;}catch(e){if(e.name==="AbortError")return;}}
  }
  const u=URL.createObjectURL(blob),link=document.createElement("a");link.href=u;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);
 }catch{tell("PNG로 저장하지 못했어요. 다시 눌러 주세요.");}finally{exporting=false;}
}
function fitCoverToVisibleViewport(){
 const vv=window.visualViewport;
 const visible=vv&&Math.abs(vv.scale-1)<.05?Math.min(window.innerHeight,vv.height):window.innerHeight;
 if(visible>0)document.documentElement.style.setProperty("--shown-height",Math.floor(visible)+"px");
}
window.addEventListener("resize",fitCoverToVisibleViewport,{passive:true});
window.visualViewport?.addEventListener("resize",fitCoverToVisibleViewport,{passive:true});
fitCoverToVisibleViewport();
history.replaceState({v:"intro",k:null},"",location.pathname+location.search);
go("intro",null,false);

function openPicker(){
 resetDialog(); dialog.classList.add("picker-concept");
 dialog.innerHTML='<h2 class="paper-dialog-title" id="modal-title" tabindex="-1" autofocus>내 색 만들기</h2><p class="picker-hint">색을 고르고 마음에 드는 톤을 찾아봐요.</p><div class="picker-plane" tabindex="0" role="slider" aria-label="색의 진하기" aria-valuemin="0" aria-valuemax="100"><span></span></div><input class="picker-hue" aria-label="색상" type="range" min="0" max="359" value="174"><div class="picker-this"><i></i>고른 색</div><div class="dialog-actions"><button class="wood" data-action="modal-cancel">닫기</button><button class="wood" data-action="modal-ok">이 색 쓸래요</button></div>';
 const plane=$(".picker-plane",dialog),dot=$("span",plane),hue=$(".picker-hue",dialog),sample=$(".picker-this i",dialog);
 let x=Number(lastCustom?.x??.47),y=Number(lastCustom?.y??.28),color="#65bdb4";
 if(lastCustom)hue.value=String(lastCustom.h);
 function show(){
  plane.setAttribute("aria-valuenow",String(Math.round(x*100)));
  const val=1-y,L=val*(1-x/2),SL=L===0||L===1?0:(val-L)/Math.min(L,1-L);
  color="hsl("+hue.value+" "+Math.round(SL*100)+"% "+Math.round(L*100)+"%)";
  plane.style.setProperty("--hue",hue.value);dot.style.left=(x*100)+"%";dot.style.top=(y*100)+"%";sample.style.background=color;
 }
 function choose(e){const b=plane.getBoundingClientRect();x=Math.min(1,Math.max(0,(e.clientX-b.left)/b.width));y=Math.min(1,Math.max(0,(e.clientY-b.top)/b.height));show();}
 plane.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;e.preventDefault();x=Math.max(0,Math.min(1,x+(e.key==="ArrowLeft"?-.04:e.key==="ArrowRight"?.04:0)));y=Math.max(0,Math.min(1,y+(e.key==="ArrowUp"?-.04:e.key==="ArrowDown"?.04:0)));show();});
 plane.addEventListener("pointerdown",e=>{plane.setPointerCapture(e.pointerId);choose(e);});plane.addEventListener("pointermove",e=>{if(plane.hasPointerCapture(e.pointerId))choose(e);});hue.addEventListener("input",show);show();
 modalCallback=()=>{if(editor){
 const selected=canonicalPaintColor(color)||"#65bdb4";editor.color=selected;editor.deletePaintMode=false;
 const previous=customPaints.length;customPaints=addCustomPaint(customPaints,selected,PALETTE_HEX);saveCustomPaints();
 lastCustom={h:Number(hue.value),x,y,color:selected};try{localStorage.setItem("saek7-custom",JSON.stringify(lastCustom));}catch{}
 renderCustomPaints(customPaints.length>previous);
 if(customPaints.length===previous){const list=$(".custom-saved-list");const btn=[...list.querySelectorAll("button")].find(b=>b.dataset.key===selected);btn?.scrollIntoView({block:"nearest",inline:"nearest"});}
 }resetDialog();};
 dialog.addEventListener("close",()=>dialog.classList.remove("picker-concept"),{once:true});dialog.showModal();$("#modal-title",dialog).focus({preventScroll:true});
}
