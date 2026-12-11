import type { NearbyLanguage } from './nearby';

type Localized = Record<NearbyLanguage, string>;

const allDay = { ko: '상시 개방', en: 'Open all day', zh: '全天开放', ja: '終日開放' };
const free = { ko: '무료', en: 'Free', zh: '免费', ja: '無料' };
const freeParking = { ko: '무료 주차 가능', en: 'Free parking available', zh: '有免费停车位', ja: '無料駐車場あり' };

export const visitInfo: Record<string, { hours?: Localized; admission?: Localized; parking?: Localized }> = {
  'rose-garden': { hours: allDay, parking: freeParking },
  'danam-park': { hours: allDay },
  'parkway-madang': { hours: allDay },
  suhyangwon: { hours: allDay },
  'gyulhyeon-naru': { hours: allDay },
  'sicheon-park': { hours: allDay, admission: free, parking: freeParking },
  jeongseojin: { hours: allDay, admission: free, parking: freeParking },
  'cheongna-lake': { hours: allDay, admission: free, parking: freeParking },
  'ara-tower': {
    hours: { ko: '전망대 06:00–21:00', en: 'Observatory 06:00–21:00', zh: '观景台 06:00–21:00', ja: '展望台 06:00〜21:00' },
    parking: freeParking,
  },
  gyeyangsan: {
    hours: { ko: '일출부터 일몰까지', en: 'Sunrise to sunset', zh: '日出至日落', ja: '日の出から日没まで' },
    admission: free,
  },
  'fortress-museum': {
    hours: {
      ko: '09:00–18:00. 월요일, 1월 1일, 설과 추석 당일 휴관.',
      en: '09:00–18:00. Closed Mondays, January 1, and on Lunar New Year’s Day and Chuseok.',
      zh: '09:00–18:00。周一、1 月 1 日、农历新年和中秋节当天闭馆。',
      ja: '09:00〜18:00。月曜、1月1日、旧正月と秋夕の当日は休館。',
    },
    admission: {
      ko: '성인 1,000원. 청소년, 어린이 및 65세 이상 무료.',
      en: '₩1,000 for adults. Free for children, teens and visitors aged 65 or older.',
      zh: '成人 1,000 韩元。儿童、青少年及 65 岁以上游客免费。',
      ja: '大人1,000ウォン。子ども、青少年、65歳以上は無料。',
    },
  },
  'biological-resources': {
    hours: {
      ko: '11–2월 09:30–17:00, 3–10월 09:00–17:30. 1월 1일과 설·추석 당일 휴관.',
      en: 'November–February 09:30–17:00 and March–October 09:00–17:30. Closed January 1, Lunar New Year’s Day and Chuseok.',
      zh: '11 月至次年 2 月 09:30–17:00，3–10 月 09:00–17:30。1 月 1 日、农历新年和中秋节当天闭馆。',
      ja: '11〜2月は09:30〜17:00、3〜10月は09:00〜17:30。1月1日、旧正月と秋夕の当日は休館。',
    },
    admission: free,
    parking: freeParking,
  },
  'cheongna-camping': {
    hours: { ko: '입실 14:00, 퇴실 11:00', en: 'Check-in at 14:00, check-out by 11:00', zh: '14:00 入住，11:00 退营', ja: 'チェックイン14:00、チェックアウト11:00' },
  },
};

export const transitNotes: Record<string, Localized> = {
  'rose-garden': { ko: '산행 대신 장미원만 갈 때는 경명대로 쪽 입구를 목적지로 잡으세요.', en: 'For a garden-only visit, use the entrance on the Gyeongmyeong-daero side.', zh: '只游览玫瑰园时，可导航至景明大路一侧的入口。', ja: 'バラ園だけを訪れる場合は景明大路側の入口を目的地にしましょう。' },
  'ara-tower': { ko: '아라 인천터미널 방면으로 이동하세요.', en: 'Set your destination near the Ara Incheon terminal at the western end of the canal.', zh: '前往运河西端的阿拉仁川客运站一带。', ja: '運河西端のアラ仁川ターミナル方面へ向かいます。' },
  'seeodo': { ko: '출항지와 왕복 배편을 관광 안내에서 먼저 확인하세요.', en: 'Confirm the departure pier and return sailing before setting out.', zh: '出发前先查上船码头和返程船班。', ja: '出発前に乗船場所と帰りの船便を確認しましょう。' },
  jangneung: { ko: '김포골드라인 사우역에서 버스나 도보로 이어가세요.', en: 'Continue from Sau Station on the Gimpo Goldline by bus or on foot.', zh: '乘金浦都市铁路至沙隅站，再转公交或步行。', ja: '金浦ゴールドライン沙隅駅からバスまたは徒歩で向かいます。' },
  'art-village': { ko: '김포골드라인 운양역에서 버스나 도보로 이어가세요.', en: 'Use Unyang Station on the Gimpo Goldline, then take a bus or walk.', zh: '乘金浦都市铁路至云阳站，再转公交或步行。', ja: '金浦ゴールドライン雲陽駅からバスまたは徒歩で向かいます。' },
  'hangang-central': { ko: '김포골드라인 장기역에서 버스나 도보로 이어가세요.', en: 'Continue from Janggi Station on the Gimpo Goldline by bus or on foot.', zh: '乘金浦都市铁路至长基站，再转公交或步行。', ja: '金浦ゴールドライン長基駅からバスまたは徒歩で向かいます。' },
  'ujeo-seowon': { ko: '김포골드라인 걸포북변역에서 버스나 도보로 이어가세요.', en: 'Continue from Geolpo Bukbyeon Station by bus or on foot.', zh: '乘金浦都市铁路至杰浦北边站，再转公交或步行。', ja: '金浦ゴールドライン傑浦北辺駅からバスまたは徒歩で向かいます。' },
};
