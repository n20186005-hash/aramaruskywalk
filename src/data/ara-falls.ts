/**
 * Ara Falls（아라폭포）子页专属内容。
 * 该页聚焦「阿拉瀑布」的独立搜索意图（运营时间 / 季节性放水 / 夜间灯光），
 * 与首页的观景台（Skywalk）内容区分开，回应 GSC 已出现的 아라폭포 / ara falls 查询。
 *
 * 关键事实（单一真相源在 src/config/attraction.ts 的 araFalls）：
 *  - 阿拉瀑布是季节性、分时段运行的 ~150m 人工瀑布，并非全年持续开放。
 *  - 放水与灯光按 K-water 运营日历安排，天气或维护可能暂停。
 *  - 观景台（Skywalk）一般 09:00–22:00 开放，与瀑布的运行时段不同。
 */
import { attraction } from '../config/attraction';

const base = attraction.baseUrl;

export const araFalls: Record<string, any> = {
  ko: {
    metaTitle: '아라폭포 운영시간·계절별放水·야간 조명 | 아라마루 전망대',
    metaDescription:
      '아라폭포(아라폭포)는 아라마루 전망대 옆 계양산 협곡의 폭 약 150m 인공 폭포입니다. 무료이며, 물길과 조명은 K-water 운영 일정에 따릅니다. 운영시간, 야간 조명, 마지막 확인일을 확인하세요.',
    eyebrow: '아라폭포 안내',
    h1: '아라폭포 (아라폭포)',
    intro:
      '아라폭포는 경인아라뱃길 최고점인 아라마루 전망대 바로 옆, 계양산 협곡 지형을 살려 만든 폭 약 150m의 인공 폭포입니다. 낮에는 물막이, 해가 진 뒤에는 전망대와 함께 야간 조명이 켜져 아라마루의 대표적인 야경 명소 중 하나입니다. 입장료는 무료이며, 전망대와 함께 한 코스로 둘러보기 좋습니다.',
    facts: {
      title: '기본 정보',
      rows: [
        { k: '구분', v: '인공 폭포 (수경 시설)' },
        { k: '폭', v: '약 150 m' },
        { k: '위치', v: '아라마루 전망대 인접, 계양산 협곡' },
        { k: '입장료', v: '무료' },
        { k: '운영', v: '계절·시간대별 운영 (연중 상시 아님)' },
        { k: '운영 주체', v: 'K-water 경인아라뱃길' },
      ],
    },
    operation: {
      title: '운영 시간과 계절별 운영',
      body:
        '아라폭포는 일반적인 '연중 쉬지 않고 흐르는' 폭포가 아닙니다. 물량과 조명은 K-water의 운영 달력에 따라 돌아가며, 날씨(강풍·한파·폭우 등)나 정기 점검으로 인해 일시 중단될 수 있습니다. 2026년에도 기상 영향으로 일시 통제된 사례가 있어, 방문 전 공식 안내를 꼭 확인하세요.',
      verifiedLabel: '정보 마지막 확인',
      verifiedDate: attraction.lastVerifiedOn,
      noticeLabel: 'K-water 경인아라뱃길 운영 안내',
      noticeUrl: attraction.araFalls.noticeUrl,
    },
    skywalkVsFalls: {
      title: '전망대(스카이워크)와 아라폭포는 다릅니다',
      body:
        '유리 전망대(스카이워크)는 보통 09:00~22:00에 개방되지만, 아라폭포의 방수·조명은 별도의 운영 일정입니다. 전망대가 열려 있다고 해서 폭포 물이 흐르는 것은 아니므로, 폭포를 보고 싶다면 운영 시간을 미리 확인하세요.',
    },
    bestTime: {
      title: '언제 가면 좋을까요',
      body:
        '폭포의 백미는 해가 진 뒤의 야간 조명입니다. 유리 전망대와 폭포 조명이 함께 켜지는 저녁 무렵이 가장 사진이 잘 나오는 시간대입니다. 주말·공휴일이나 기온이 낮은 겨울철에는 방수 일정이 축소될 수 있으니 공식 안내를 참고하세요.',
    },
    access: {
      title: '오시는 길',
      body:
        '아라마루 전망대와 동일한 위치에 있습니다. 자가용은 내비게이션을 「AraMaru Skywalk」로 설정하고, 대중교통은 인천 지하철 1호선 계양역에서 버스나 택시로 갈아타면 약 10~15분이면 도착합니다. 수변 산책로를 따라 걸으면 바로 아라폭포 전망 포인트에 닿습니다.',
    },
    faq: {
      title: '자주 묻는 질문',
      items: [
        {
          q: '아라폭포는 무료인가요?',
          a: '네, 아라폭포 관람은 무료입니다. 별도의 입장료나 예약은 없습니다.',
        },
        {
          q: '물은 언제 흐르나요? 연중 개방인가요?',
          a: '아니요, 아라폭포는 계절별·시간대별로 운영되는 시설로 연중 계속 흐르지는 않습니다. 방수와 조명은 K-water 운영 일정에 따르며 날씨나 유지보수로 멈출 수 있습니다. 방문 전 공식 안내에서 현재 운영 시간을 확인하세요.',
        },
        {
          q: '야간 조명은 언제 켜지나요?',
          a: '일몰 후 전망대와 함께 조명이 켜집니다. 저녁 무렵이 물막이와 야경을 함께 볼 수 있는 가장 좋은 시간입니다.',
        },
        {
          q: '전망대가 열리면 폭포도 볼 수 있나요?',
          a: '전망대(스카이워크) 개방 시간(보통 09:00~22:00)과 아라폭포의 방수·조명 시간은 다릅니다. 폭포를 보고 싶다면 별도 운영 시간을 미리 확인하는 것이 좋습니다.',
        },
        {
          q: '정보는 얼마나 신뢰할 수 있나요?',
          a: `이 페이지의 운영 정보는 ${attraction.lastVerifiedOn} 기준으로 마지막 확인했습니다. 실제 운영은 기상·공사 등으로 바뀔 수 있으므로, 최신 상황은 K-water 경인아라뱃길 공식 안내를 참고하세요.`,
        },
      ],
    },
    backToGuide: '아라마루 전망대 가이드로 돌아가기',
  },
  en: {
    metaTitle: 'Ara Falls (아라폭포) Hours, Seasonal Water Flow & Lighting | AraMaru Skywalk',
    metaDescription:
      'Is Ara Falls free? When does the water run? Ara Falls is a seasonal, scheduled ~150 m waterfall by the Gyeyangsan gorge next to AraMaru Skywalk, Incheon. Check K-water operating times, lighting and our last-verified info.',
    eyebrow: 'Ara Falls guide',
    h1: 'Ara Falls (아라폭포)',
    intro:
      'Ara Falls is a ~150 m artificial waterfall built into the Gyeyangsan gorge, right next to the AraMaru Skywalk at the highest point of the Gyeongin Ara Waterway. By day it is a water curtain; after dark its lighting joins the observatory’s night lights, making it one of AraMaru’s signature night-view spots. Viewing is free, and it pairs naturally with a visit to the glass deck.',
    facts: {
      title: 'Key facts',
      rows: [
        { k: 'Type', v: 'Artificial waterfall (water feature)' },
        { k: 'Width', v: '~150 m' },
        { k: 'Location', v: 'Adjacent to AraMaru Skywalk, Gyeyangsan gorge' },
        { k: 'Admission', v: 'Free' },
        { k: 'Operation', v: 'Seasonal / scheduled (not year-round)' },
        { k: 'Operator', v: 'K-water Gyeongin Ara Waterway' },
      ],
    },
    operation: {
      title: 'Operating hours & seasonal operation',
      body:
        'Ara Falls is not a “runs all year, every day” waterfall. Its flow and lighting follow K-water’s operating calendar and may pause for weather (strong wind, cold snaps, heavy rain) or routine maintenance. There have been weather-related suspensions even in 2026, so always check the official notice before you go.',
      verifiedLabel: 'Last verified',
      verifiedDate: attraction.lastVerifiedOn,
      noticeLabel: 'K-water Gyeongin Ara Waterway notice',
      noticeUrl: attraction.araFalls.noticeUrl,
    },
    skywalkVsFalls: {
      title: 'The Skywalk and Ara Falls run on different schedules',
      body:
        'The glass viewing deck (Skywalk) is generally open 09:00–22:00, but the falls’ flow and lighting follow a separate operating schedule. The deck being open does not guarantee the water is running — check the falls’ schedule if seeing the water is your goal.',
    },
    bestTime: {
      title: 'When is the best time to visit',
      body:
        'The falls’ highlight is the night lighting after sunset, when the glass deck and the falls are lit together — the most photogenic window. On weekends, holidays or cold winter days the flow schedule can be reduced, so consult the official notice.',
    },
    access: {
      title: 'How to get there',
      body:
        'It shares the same location as AraMaru Skywalk. By car, set your navigation to “AraMaru Skywalk”; by public transport, take Incheon Metro Line 1 to Gyeyang Station and transfer to a bus or taxi for about 10–15 minutes. A short walk along the waterside promenade brings you to the falls viewpoint.',
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Is Ara Falls free?',
          a: 'Yes, viewing Ara Falls is free. There is no separate admission fee or reservation.',
        },
        {
          q: 'When does the water run — is it open all year?',
          a: 'No. Ara Falls is a seasonal, scheduled water feature and does not run year-round. The flow and lighting follow K-water’s operating calendar and may pause for weather or maintenance. Check the official notice for the current schedule before visiting.',
        },
        {
          q: 'When are the night lights on?',
          a: 'The lighting comes on after sunset together with the observatory. Early evening is the best time to see both the water curtain and the night view.',
        },
        {
          q: 'If the deck is open, can I see the falls?',
          a: 'The Skywalk’s opening hours (generally 09:00–22:00) and the falls’ flow/lighting hours are different. If seeing the water is your goal, confirm the falls’ schedule separately.',
        },
        {
          q: 'How reliable is this information?',
          a: `The operating information on this page was last verified on ${attraction.lastVerifiedOn}. Actual operation can change due to weather or works, so for the latest status refer to the official K-water Gyeongin Ara Waterway notice.`,
        },
      ],
    },
    backToGuide: 'Back to the AraMaru Skywalk guide',
  },
};

export const araFallsAlternates = {
  ko: `${base}/ko/ara-falls/`,
  en: `${base}/en/ara-falls/`,
  xDefault: `${base}/ko/ara-falls/`,
};
