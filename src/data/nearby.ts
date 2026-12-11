import entries from './nearby.json';
import { languagesList } from '../i18n/ui';

export type NearbyLanguage = typeof languagesList[number];
export type NearbyPlace = typeof entries[number];
export const nearbyPlaces = entries;

export const nearbyCopy = {
  ko: {
    title: '아라마루 주변 여행지', description: '경인아라뱃길과 계양산, 청라, 김포에서 함께 둘러볼 여행지를 찾아보세요.',
    home: '아라마루 전망대', map: '지도에서 위치 보기', directions: '대중교통 길찾기', drive: '자동차 길찾기',
    facts: '기본 정보', address: '주소', manager: '관리·운영', visitorInfo: '운영 시간과 요금',
    source: '관광 안내 및 사진 출처', access: '교통 안내', visitor: '방문자 평가',
    review: 'Google 지도에서 방문자 리뷰 보기', likes: '인천투어 좋아요',
    planning: '방문 계획', plan: '시설별 이용 시간, 휴관일과 요금은 아래 관광 안내에서 확인할 수 있습니다.',
    related: '함께 둘러볼 곳', faq: '자주 묻는 질문', falls: '아라폭포',
    questions: ['어느 위치로 길을 찾으면 되나요?', '이용 시간과 요금은 어디서 확인하나요?', '방문자 후기는 어디서 볼 수 있나요?'],
    areas: { canal: '경인아라뱃길', gyeyang: '계양산과 계양구', cheongna: '청라와 인천 서부', gimpo: '김포' },
  },
  en: {
    title: 'Places to visit near AraMaru Skywalk', description: 'Plan stops along the Gyeongin Ara Waterway, around Gyeyangsan and Cheongna, and across Gimpo.',
    home: 'AraMaru Skywalk', map: 'Find this place on the map', directions: 'Public transit directions', drive: 'Driving directions',
    facts: 'Essential information', address: 'Address', manager: 'Management', visitorInfo: 'Opening hours and admission',
    source: 'Tourism information and photo source', access: 'Getting there', visitor: 'Visitor reviews',
    review: 'Read visitor reviews on Google Maps', likes: 'Likes on Incheon Tour',
    planning: 'Planning your visit', plan: 'See the tourism listing below for opening times, closure days and any admission charges.',
    related: 'More places nearby', faq: 'Frequently asked questions', falls: 'Ara Falls',
    questions: ['What address should I use for directions?', 'Where can I check opening times and admission?', 'Where can I read visitor reviews?'],
    areas: { canal: 'Gyeongin Ara Waterway', gyeyang: 'Gyeyangsan and Gyeyang', cheongna: 'Cheongna and western Incheon', gimpo: 'Gimpo' },
  },
  zh: {
    title: '阿拉天空步道周边景点', description: '沿京仁阿拉运河游览，也可以前往桂阳山、青罗和金浦，按地区挑选同一天的停留点。',
    home: '阿拉天空步道', map: '在地图上查看该景点', directions: '公共交通路线', drive: '自驾路线',
    facts: '基本信息', address: '地址（韩文）', manager: '管理与运营', visitorInfo: '开放时间与门票',
    source: '旅游资料与照片来源', access: '交通指南', visitor: '游客评价',
    review: '在 Google 地图查看游客评价', likes: '仁川旅游网点赞',
    planning: '游览建议', plan: '可通过下方旅游资料查看景点的开放时段、休息日和收费信息。',
    related: '同区域其他景点', faq: '常见问题', falls: '阿拉瀑布',
    questions: ['导航时应使用哪个地址？', '在哪里查开放时间和门票？', '在哪里看游客评价？'],
    areas: { canal: '京仁阿拉运河', gyeyang: '桂阳山与桂阳区', cheongna: '青罗与仁川西部', gimpo: '金浦' },
  },
  ja: {
    title: 'アラマル展望台の周辺観光', description: '京仁アラ運河、桂陽山、青羅、金浦から、展望台と一緒に訪れたい場所を探せます。',
    home: 'アラマル展望台', map: '地図で場所を見る', directions: '公共交通機関の経路', drive: '車での経路',
    facts: '基本情報', address: '住所（韓国語）', manager: '管理・運営', visitorInfo: '開館時間と料金',
    source: '観光情報・写真の出典', access: 'アクセス', visitor: '来訪者の口コミ',
    review: 'Google マップで口コミを読む', likes: '仁川観光サイトの「いいね」',
    planning: '訪問の計画', plan: '開館時間、休館日、入場料金は下の観光案内から確認できます。',
    related: '同じエリアの観光地', faq: 'よくある質問', falls: 'アラ滝',
    questions: ['経路検索にはどの住所を使いますか？', '開館時間と料金はどこで確認できますか？', '口コミはどこで読めますか？'],
    areas: { canal: '京仁アラ運河', gyeyang: '桂陽山と桂陽区', cheongna: '青羅と仁川西部', gimpo: '金浦' },
  },
};

export const operatorNames: Record<string, Record<NearbyLanguage, string>> = {
  gyeyang: { ko: '인천광역시 계양구', en: 'Gyeyang District, Incheon', zh: '仁川广域市桂阳区', ja: '仁川広域市桂陽区' },
  kwater: { ko: '한국수자원공사 경인아라뱃길', en: 'K-water Gyeongin Ara Waterway', zh: '韩国水资源公社京仁阿拉运河', ja: '韓国水資源公社 京仁アラ運河' },
  incheon: { ko: '인천시설공단 청라공원사업단', en: 'Incheon Facilities Corporation, Cheongna Parks Division', zh: '仁川设施公团青罗公园事业团', ja: '仁川施設公団 青羅公園事業団' },
  nibr: { ko: '국립생물자원관', en: 'National Institute of Biological Resources', zh: '韩国国立生物资源馆', ja: '国立生物資源館' },
  heritage: { ko: '국가유산청 궁능유적본부', en: 'Royal Palaces and Tombs Center, Korea Heritage Service', zh: '韩国国家遗产厅宫陵遗迹本部', ja: '国家遺産庁宮陵遺跡本部' },
  gcf: { ko: '김포문화재단', en: 'Gimpo Cultural Foundation', zh: '金浦文化财团', ja: '金浦文化財団' },
  gimpoParks: { ko: '김포시 공원과', en: 'Gimpo City Parks Department', zh: '金浦市公园科', ja: '金浦市公園課' },
  gimpoCity: { ko: '김포시', en: 'Gimpo City', zh: '金浦市政府', ja: '金浦市' },
  guc: { ko: '김포도시공사', en: 'Gimpo Urban Corporation', zh: '金浦都市公社', ja: '金浦都市公社' },
  ujeo: { ko: '우저서원 유림', en: 'the Ujeo Seowon Confucian community', zh: '牛渚书院儒林', ja: '牛渚書院の儒林' },
  temple: { ko: '금정사', en: 'Geumjeongsa Temple', zh: '金井寺', ja: '金井寺' },
  waterwayPlus: { ko: '워터웨이플러스', en: 'Waterway Plus', zh: 'Waterway Plus', ja: 'ウォーターウェイプラス' },
  parish: { ko: '천주교 인천교구 김포성당', en: 'Gimpo Parish, Catholic Diocese of Incheon', zh: '天主教仁川教区金浦堂区', ja: 'カトリック仁川教区金浦小教区' },
};

export function placeLinks(name: string, address: string) {
  const query = encodeURIComponent(`${name} ${address}`);
  return {
    map: `https://www.google.com/maps/search/?api=1&query=${query}`,
    transit: `https://www.google.com/maps/dir/?api=1&destination=${query}&travelmode=transit`,
    drive: `https://www.google.com/maps/dir/?api=1&destination=${query}&travelmode=driving`,
  };
}
