const gimpoParks = 'https://www.gimpo.go.kr/portal/selectBbsNttList.do?bbsNo=504&key=1404&pageIndex=14';
const araWaterway = 'https://www.kwater.or.kr/giwaterway/ara.do';
const cheongnaParks = 'https://www.insiseol.or.kr/main/introduce/facility/park_cheongna.jsp';

export const managementSources: Record<string, string> = {
  'danam-park': araWaterway,
  'parkway-madang': araWaterway,
  suhyangwon: araWaterway,
  'gyulhyeon-naru': araWaterway,
  'sicheon-park': araWaterway,
  'ara-tower': araWaterway,
  'cheongna-lake': cheongnaParks,
  canalway: cheongnaParks,
  'biological-resources': 'https://www.nibr.go.kr/',
  'geolpo-central': gimpoParks,
  'hangang-central': gimpoParks,
  'gimpo-lake': gimpoParks,
  'eunyeoul-park': gimpoParks,
  'modam-park': gimpoParks,
  'naval-park': 'https://guc.or.kr/citizen/standard_04.php',
  'sculpture-park': 'https://www.gimpo.go.kr/culture/selectTourCntntsWebView.do?key=6840&tourNo=390',
  'aegibong': 'https://www.gimpocouncil.go.kr/upload/mnts/apndx/a08/A0000007481.pdf#page=98',
  'taesan-park': 'https://www.guc.or.kr/facility/park_taesan.php',
  'art-village': 'https://www.gcf.or.kr/main/organ/list.do?vw=dept',
  laveniche: 'https://m1.gimpo.go.kr/site/mayor_2022/images/contents/cts8517_file01.pdf#page=325',
  'ara-marina': 'https://infomarina.go.kr/marinaInfo/info_sub_1.do?bscd=101&mn=3',
  'daemyeong-port': 'https://www.guc.or.kr/facility/park_daemyung.asp',
  'munsusan-fortress': 'https://digital.khs.go.kr/heri/heriDetail.do?ctptNo=1333101390000&ctptUid=13898859674751300760',
  deokpojin: 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1333102920000&pageNo=1_1_2_0',
  'ujeo-seowon': 'https://www.gimpo.go.kr/portal/selectBbsNttView.do?bbsNo=236&key=1145&nttNo=20041',
  geumjeongsa: 'https://www.gimpo.go.kr/portal/selectBbsNttView.do?bbsNo=236&key=1145&nttNo=20041',
};

export const managementDetails = {
  seeodo: {
    source: 'https://www.iisland.or.kr/info/seeo.asp',
    ko: '세어도행 정서진호는 인천 서구청의 행정선입니다. 섬을 방문하려면 행정선 예약 안내를 확인하세요.',
    en: 'The Jeongseojin ferry to Seeodo is a district administration vessel. Use the island visitor information to check reservations.',
    zh: '往返细鱼岛的正西津号是仁川区政府的行政船。计划登岛时，可查看船班预约指引。',
    ja: '細魚島へ渡る正西津号は仁川の区役所の行政船です。島へ行く際は船の予約案内をご確認ください。',
  },
  jeongseojin: {
    source: 'https://itour.incheon.go.kr/ssst/ssst/detail.do?cotId=ITD21122817455522438',
    ko: '정서진 광장은 2011년 당시 인천 서구가 조성했습니다. 광장 이용과 지역 행사는 인천 관광 안내에서 확인할 수 있습니다.',
    en: 'Incheon’s then Seo District developed Jeongseojin Plaza in 2011. Incheon Tour provides visitor and event information.',
    zh: '正西津广场由当时的仁川西区于 2011 年建设。游览与活动信息可查仁川旅游网。',
    ja: '正西津広場は2011年に当時の仁川西区が整備しました。利用情報や行事は仁川観光の案内で確認できます。',
  },
  laveniche: {
    source: managementSources.laveniche,
    ko: '라베니체 일대의 금빛수로 공공 시설은 김포시가 관리합니다.',
    en: 'Gimpo City maintains the public canal facilities in the Laveniche area.',
    zh: '拉维尼切一带的金色水道公共设施由金浦市管理。',
    ja: 'ラベニチェ周辺の金色水路の公共施設は金浦市が管理しています。',
  },
  'cheongna-camping': {
    source: 'https://www.insiseol.or.kr/park/cheongna/facility/beach.jsp',
    ko: '청라해변공원은 인천시설공단이 맡으며, 공원 안 캠핑장은 민간 위탁으로 운영됩니다.',
    en: 'Incheon Facilities Corporation manages the surrounding waterfront park, and the campground is run under a private operating contract.',
    zh: '青罗海滨公园由仁川设施公团管理，园内露营地委托民间运营。',
    ja: '青羅海辺公園は仁川施設公団が管理し、園内のキャンプ場は民間に運営を委託しています。',
  },
};
