import type { NearbyLanguage } from './nearby';

const types = {
  garden: ['정원', 'Garden', '园林', '庭園'],
  park: ['공원', 'Public park', '公共公园', '公園'],
  museum: ['전시 시설', 'Museum or exhibition site', '博物馆或展览设施', '博物館・展示施設'],
  waterfront: ['수변 명소', 'Waterfront site', '滨水景点', '水辺の観光地'],
  mountain: ['산과 등산로', 'Mountain and hiking trails', '山地与登山步道', '山と登山道'],
  observatory: ['전망 시설', 'Observation site', '观景设施', '展望施設'],
  island: ['섬', 'Island', '海岛', '島'],
  camp: ['캠핑장', 'Campground', '露营地', 'キャンプ場'],
  art: ['문화·예술 공간', 'Arts and culture site', '文化艺术场所', '文化・芸術施設'],
  heritage: ['역사 유적', 'Historic site', '历史遗址', '史跡'],
  worship: ['종교 시설', 'Place of worship', '宗教场所', '宗教施設'],
} as const;

const index: Record<NearbyLanguage, number> = { ko: 0, en: 1, zh: 2, ja: 3 };

export function typeLabel(type: keyof typeof types, lang: NearbyLanguage) {
  return types[type][index[lang]];
}

export const pageCopy = {
  ko: {
    explore: '둘러보기', features: '주요 볼거리', officialName: '현지 명칭', kind: '명소 유형', region: '지역', phone: '문의 전화',
    hours: '운영 시간', admission: '입장료와 이용료', parking: '주차', history: '배경과 공간의 특징', notes: '방문 전 알아둘 점',
    lodging: '숙박 지역', directions: '주소와 지도', sourceHours: '운영 안내', sourceFees: '요금 안내', google: 'Google 지도 별점과 리뷰',
    visitQuestion: '출발 전에 무엇을 준비하면 좋을까요?', combineQuestion: '어느 곳과 함께 둘러보면 좋을까요?',
    stays: {
      canal: '운하를 동서로 나눠 볼 때는 다음 날 갈 구간의 역 근처에 숙소를 잡으세요. 서쪽 시천교 방면은 검암역, 계양대교 방면은 계양역을 교통 기준점으로 삼기 좋습니다.',
      gyeyang: '계양산과 박물관을 묶어 보려면 계산역·계양구청 쪽을 숙박 검색 기준으로 삼으세요. 등산 날짜에는 숙소에서 등산로 입구까지의 첫 이동을 먼저 잡으세요.',
      cheongna: '호수의 저녁 산책과 다음 날 일정을 연결하려면 청라국제도시 안에서 숙소를 찾으세요. 공항철도로 들어온다면 청라국제도시역과 숙소 사이의 이동도 확인하세요.',
      gimpo: '김포골드라인을 이용한다면 사우역이나 장기역 주변에서 숙소를 찾아보세요. 대명항이나 애기봉은 그곳에서 이어지는 버스 또는 차량 이동까지 계획하면 편합니다.',
    },
  },
  en: {
    explore: 'Explore the site', features: 'Highlights', officialName: 'Local name', kind: 'Type of attraction', region: 'Area', phone: 'Visitor enquiries',
    hours: 'Opening hours', admission: 'Admission and activity fees', parking: 'Parking', history: 'History and layout', notes: 'Before you go',
    lodging: 'Where to base yourself', directions: 'Address and map', sourceHours: 'Visitor hours', sourceFees: 'Admission information', google: 'Google Maps rating and reviews',
    visitQuestion: 'What should I prepare before leaving?', combineQuestion: 'What else can I visit on the same outing?',
    stays: {
      canal: 'For a two-day canal visit, base yourself near the station that serves the next day’s stretch. Use Geomam Station as a reference for Sicheon Bridge, or Gyeyang Station for the Gyeyang Bridge area.',
      gyeyang: 'Look around Gyesan Station or the Gyeyang District Office if you plan to pair the mountain with the museum. Work out the first leg from your lodging to the trailhead ahead of a hiking day.',
      cheongna: 'For an evening by the lake and another Cheongna outing the next day, look within Cheongna International City. If arriving by airport rail, check the connection between Cheongna International City Station and your accommodation.',
      gimpo: 'Look near Sau or Janggi Station if you will travel by Gimpo Goldline. For Daemyeong Port or Aegibong, also plan the onward bus or car journey.',
    },
  },
  zh: {
    explore: '探索景点', features: '景区特色', officialName: '当地名称', kind: '景点类型', region: '所在区域', phone: '咨询电话',
    hours: '开放时间', admission: '门票与体验费用', parking: '停车', history: '历史背景与空间特色', notes: '游览须知',
    lodging: '住宿区域建议', directions: '地址与地图', sourceHours: '开放时间说明', sourceFees: '票务说明', google: '查看 Google 地图评分与评价',
    visitQuestion: '出发前需要准备什么？', combineQuestion: '可以和哪些景点安排在同一天？',
    stays: {
      canal: '把运河分两天游览时，可在第二天要去的区段附近找住宿。走始川桥一带可用黔岩站作交通参考，走桂阳大桥一带可参考桂阳站。',
      gyeyang: '计划把桂阳山和山城博物馆排在一起，可从桂山站或桂阳区政府附近找住宿。登山当天先安排好从住宿到登山口的第一程。',
      cheongna: '晚上沿湖散步、次日继续游览青罗时，可在青罗国际城内找住宿。搭机场铁路抵达的游客可先查青罗国际城站到住宿处的接驳。',
      gimpo: '主要乘坐金浦都市铁路时，可从沙隅站或长基站周边找住宿。前往大明港、爱妓峰等地，还要安排接续的公交或自驾路段。',
    },
  },
  ja: {
    explore: '見学の概要', features: '主な見どころ', officialName: '現地名称', kind: '施設の種類', region: 'エリア', phone: '問い合わせ電話',
    hours: '開館・開園時間', admission: '入場料と体験料金', parking: '駐車場', history: '歴史と空間の特徴', notes: '訪問前の注意点',
    lodging: '宿泊エリアの目安', directions: '住所と地図', sourceHours: '開館案内', sourceFees: '料金案内', google: 'Google マップの評価と口コミを見る',
    visitQuestion: '出発前に何を準備すればよいですか？', combineQuestion: '同じ日にどこを巡れますか？',
    stays: {
      canal: '運河を二日に分けて巡るなら、翌日に歩く区間に近い駅周辺を拠点にします。始川橋側なら黔岩駅、桂陽大橋側なら桂陽駅が交通の目安です。',
      gyeyang: '桂陽山と博物館を一緒に訪れるなら、桂山駅や桂陽区役所の周辺を宿泊先探しの目安にします。登山日には宿から登山口への移動を先に確認します。',
      cheongna: '夜の湖畔散策と翌日の青羅観光を組み合わせるなら、青羅国際都市内で宿を探します。空港鉄道を利用する場合は青羅国際都市駅から宿への移動も確認します。',
      gimpo: '金浦ゴールドラインを使うなら、沙隅駅や長基駅の周辺が宿泊先探しの目安です。大明港や愛妓峰へは、そこから先のバスや車の移動も計画します。',
    },
  },
};
