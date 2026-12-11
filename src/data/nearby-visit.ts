import type { NearbyLanguage } from './nearby';

type Localized = Record<NearbyLanguage, string>;

const allDay = { ko: '상시 개방', en: 'Open all day', zh: '全天开放', ja: '終日開放' };
const free = { ko: '무료', en: 'Free', zh: '免费', ja: '無料' };
const freeParking = { ko: '무료 주차 가능', en: 'Free parking available', zh: '有免费停车位', ja: '無料駐車場あり' };

export const visitInfo: Record<string, { hours?: Localized; admission?: Localized; parking?: Localized; hoursUrl?: string; feesUrl?: string }> = {
  deokpojin: { admission: free, feesUrl: 'https://guc.or.kr/facility/park_deokpojin.php' },
  'geolpo-central': { hours: allDay },
  'gimpo-lake': { hours: allDay },
  'daemyeong-port': { hours: allDay },
  'ara-marina': { hours: allDay },
  'sculpture-park': {
    hours: { ko: '야외 조각공원 09:00–18:00, 일몰까지', en: 'Outdoor sculpture park 09:00–18:00, until sunset', zh: '户外雕塑公园 09:00–18:00，日落前参观', ja: '屋外彫刻公園 09:00〜18:00、日没まで' },
  },
  'naval-park': {
    hours: {
      ko: '3–10월 09:00–19:00, 11–2월 09:00–18:00. 매표와 입장은 폐장 1시간 전에 마감합니다.',
      en: 'March–October 09:00–19:00, November–February 09:00–18:00. Ticket sales and admission end one hour before closing.',
      zh: '3–10 月 09:00–19:00，11 月至次年 2 月 09:00–18:00。闭园前一小时停止售票和入场。',
      ja: '3〜10月は09:00〜19:00、11〜2月は09:00〜18:00。券売・最終入場は閉園1時間前まで。',
    },
    admission: { ko: '개인: 성인 3,000원, 청소년·군인 2,000원, 어린이 1,000원.', en: 'Individual tickets: adults ₩3,000, teens and military personnel ₩2,000, children ₩1,000.', zh: '个人票：成人 3,000 韩元，青少年及军人 2,000 韩元，儿童 1,000 韩元。', ja: '個人料金は大人3,000ウォン、青少年・軍人2,000ウォン、子ども1,000ウォン。' },
    hoursUrl: 'https://www.guc.or.kr/facility/park_marinepark.asp',
    feesUrl: 'https://www.guc.or.kr/facility/park_marinepark.asp',
  },
  aegibong: {
    hours: { ko: '매일 09:30–17:30', en: 'Daily 09:30–17:30', zh: '每日 09:30–17:30', ja: '毎日09:30〜17:30' },
    admission: { ko: '개인: 성인 3,000원, 청소년·군경 2,000원, 어린이 1,000원. 카드 결제.', en: 'Individual tickets: adults ₩3,000, teens and military or police personnel ₩2,000, children ₩1,000. Card payment only.', zh: '个人票：成人 3,000 韩元，青少年及军警 2,000 韩元，儿童 1,000 韩元。仅限刷卡。', ja: '個人料金は大人3,000ウォン、青少年・軍人・警察官2,000ウォン、子ども1,000ウォン。カード決済のみ。' },
    hoursUrl: 'https://aegibong.or.kr/',
    feesUrl: 'https://aegibong.or.kr/Home/H30000/H30100/html',
  },
  'taesan-park': {
    hours: { ko: '3–10월 09:00–19:00, 11–2월 09:00–18:00', en: 'March–October 09:00–19:00, November–February 09:00–18:00', zh: '3–10 月 09:00–19:00，11 月至次年 2 月 09:00–18:00', ja: '3〜10月は09:00〜19:00、11〜2月は09:00〜18:00' },
    admission: { ko: '공원 입장 무료. 공예 체험은 7,000–35,000원.', en: 'Park entry is free. Craft sessions cost ₩7,000–35,000.', zh: '公园免费，手工体验 7,000–35,000 韩元。', ja: '入園無料。工芸体験は7,000〜35,000ウォン。' },
    hoursUrl: 'https://www.guc.or.kr/facility/park_taesan.php',
    feesUrl: 'https://www.guc.or.kr/facility/park_taesan.php',
  },
  jangneung: {
    hours: {
      ko: '2–5월 및 9–10월 07:00–18:00, 6–8월 07:00–18:30, 11–1월 07:00–17:30. 입장 마감은 폐장 1시간 전.',
      en: 'February–May and September–October 07:00–18:00, June–August 07:00–18:30, November–January 07:00–17:30. Last admission one hour before closing.',
      zh: '2–5 月及 9–10 月 07:00–18:00，6–8 月 07:00–18:30，11 月至次年 1 月 07:00–17:30。闭园前一小时停止入场。',
      ja: '2〜5月・9〜10月は07:00〜18:00、6〜8月は07:00〜18:30、11〜1月は07:00〜17:30。入場は閉園1時間前まで。',
    },
    admission: { ko: '일반 개인 관람료 1,000원. 연령별 무료 기준과 할인은 왕릉 요금표에 따릅니다.', en: 'Standard individual admission ₩1,000. See the tombs’ admissions table for age-based exemptions and discounts.', zh: '普通个人票 1,000 韩元。年龄免票标准和折扣见王陵票价表。', ja: '一般個人料金は1,000ウォン。年齢による無料条件や割引は王陵の料金表に掲載されています。' },
    hoursUrl: 'https://royal.khs.go.kr/ROYAL/contents/R702000000.do?schGroupCode=rtm',
    feesUrl: 'https://royal.khs.go.kr/ENG/contents/R703000000.do',
  },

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
