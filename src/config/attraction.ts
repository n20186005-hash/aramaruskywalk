/**
 * 单景点 SEO 实体绑定配置
 * ---------------------------------------------------------------
 * 本文件是整站唯一的「景点实体真相源」（single source of truth）。
 * 结构化数据（JSON-LD）、TDK / OG、地图嵌入、权威外链、图片 Alt
 * 全部从这里取值，替换景点时只需要改这一处。
 *
 * 对应上表变量：
 *   DOMAIN_NAME        -> domain
 *   ATTRACTION_*_NAME  -> fullName / shortName / koreanName
 *   CITY_NAME          -> city
 *   STATE_PROVINCE     -> stateProvince
 *   COUNTRY_NAME       -> country
 *   COUNTRY_CODE       -> countryCode
 *   POSTAL_CODE        -> postalCode
 *   LATITUDE/LONGITUDE -> latitude / longitude
 *   MAPS_SHARE_URL     -> mapsShareUrl
 *   MAPS_EMBED_SRC     -> mapsEmbedSrc
 *   NEARBY_LANDMARK_*  -> nearbyLandmarks
 *   GOVT_TOURISM_URL   -> officialTourism
 */

export const attraction = {
  /** 网站域名 */
  domain: 'aramaruskywalk.com',
  /** 站点根地址（含协议） */
  baseUrl: 'https://aramaruskywalk.com',

  /** 景点官方全称（Google Maps 实体名） */
  fullName: 'AraMaru Skywalk',
  /** 常用俗称 / 域名对应含义 */
  shortName: 'AraMaru',
  /** 韩文官方名（Google Maps 显示名） */
  koreanName: '아라마루 전망대',
  /** 韩文官方全称（경인아라뱃길 아라마루） */
  officialKoreanName: '경인아라뱃길 아라마루',

  /** 所在城市 / 区 */
  city: 'Gyeyang-gu',
  cityLocal: '계양구',
  /** 所在省 / 州 / 直辖市 */
  stateProvince: 'Incheon',
  stateProvinceLocal: '인천광역시',
  /** ISO 3166-2 行政区代码（仁川 = KR-28） */
  stateProvinceCode: 'KR-28',
  /** 所在国家 */
  country: 'South Korea',
  /** 两位国家代码 */
  countryCode: 'KR',
  /** 邮政编码 */
  postalCode: '21012',
  /** 详细地址（英文）。注意：streetAddress 不含 city（Gyeyang-gu），city 已在 JSON-LD 的 addressLocality 单独输出，避免重复。 */
  streetAddress: 'San 77-9, Duksil-dong',
  /** 详细地址（韩文） */
  streetAddressLocal: '인천광역시 계양구 둑실동 산77-9',

  /** Plus Code（Google Maps 本地码 HPF2+4F） */
  plusCode: '8Q98HPF2+4F',

  /** 纬度 / 经度（取自 HPF2+4F 网格中心，仅用于机器可读的 geo 元数据） */
  latitude: 37.5728,
  longitude: 126.7012,

  /** 展示用坐标串（Google Maps Plus Code + 行政区，页面统一显示此值） */
  coordinateLabel: 'HPF2+4F Gyeyang-gu, Incheon, South Korea',

  /** 联系电话（K-water 阿拉航道代表号） */
  telephone: '+82-1899-3650',

  /** 景点分类 */
  category: 'Observation deck',

  /** 开放时间 */
  opens: '09:00',
  closes: '22:00',

  /** Google 评分与评价数（最新，同步 2026-09） */
  rating: 4.1,
  reviewCount: 6618,

  /** 需关注的无障碍 / 免费属性 */
  isAccessibleForFree: true,

  /** Google Maps 分享短链接 */
  mapsShareUrl: 'https://maps.app.goo.gl/AQzVkH2uzBv9zMd66',
  /** Google Maps 嵌入代码 src */
  mapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357c8225dbe39181%3A0x4531f8f11b9844dc!2sAraMaru%20Skywalk!5e1!3m2!1sen!2s!4v1789182325831!5m2!1sen!2s',

  /** 主视觉图（相对路径，用于页面与 OG） */
  heroImage: '/gallery/aramaru-skywalk-gallery-20.jpg',
  heroImageWidth: 4608,
  heroImageHeight: 2592,
  /** 结构化数据中登记的实景图集合 */
  images: [
    '/gallery/aramaru-skywalk-gallery-20.jpg',
    '/gallery/aramaru-skywalk-gallery-1.jpg',
    '/gallery/aramaru-skywalk-gallery-5.jpg',
    '/gallery/aramaru-skywalk-gallery-12.jpg',
  ],

  /** 周边核心地标（语义集群） */
  nearbyLandmarks: ['Ara Falls', 'Gyeyangsan'],

  /** 当地政府 / 官方旅游局权威链接 */
  officialTourism: {
    name: 'Incheon Tourism Organization (Incheon Tour)',
    url: 'https://itour.incheon.go.kr/ssst/ssst/detail.do?cotId=ITD21122412123369671',
    homepage: 'https://itour.incheon.go.kr',
  },
  /** 其他权威 .go.kr / .or.kr 出站参考 */
  authorityLinks: {
    kwater: 'https://www.kwater.or.kr/giwaterway/ara/sub03_03.do',
    visitKorea: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=190377',
    barrierFree: 'https://access.visitkorea.or.kr/ms/detail.do?cotId=c53e0f29-5d59-4e8a-b705-a4bf74296411',
    incheonCity: 'https://www.incheon.go.kr/en/EN030115/view?curPage=7&contentid=3099850',
  },

  /**
   * 信息最后核实日期。
   * 用于页面声明「信息核对时间」，避免游客把本站当成景区官方实时公告源。
   * 2026-08-31 K-water 曾因天气暂停阿拉瀑布通行，9/1 恢复；阿拉瀑布为季节性、按时段运行，不以「全年持续开放」陈述。
   */
  lastVerifiedOn: '2026-09-30',

  /**
   * 阿拉瀑布（Ara Falls）运营方与公告入口。
   * 瀑布为季节性、按时段运行的水景设施，非全年持续流动；具体运行时段与停运以 K-water 当年运营公告为准。
   */
  araFalls: {
    name: 'Ara Falls (아라폭포)',
    operator: 'K-water Gyeongin Ara Waterway',
    noticeUrl: 'https://www.kwater.or.kr/giwaterway/ara/sub03_03.do',
    /** 观景台（Skywalk）固定开放时间，与瀑布的季节性运行区分开 */
    skywalkHours: '09:00–22:00',
    /** 瀑布运行说明（页面统一引用，避免各语言各自杜撰） */
    operatingNote:
      'Ara Falls is a seasonal, scheduled water feature — its flow and lighting follow K-water’s operating calendar and may pause for weather or maintenance. The viewing deck (Skywalk) is generally open 09:00–22:00, but the falls themselves do not run year-round.',
  },

  /** 图片版权声明 */
  imageCopyrightNotice:
    'All images displayed on this website remain the property and copyright of their original photographers.',
} as const;

export type Attraction = typeof attraction;

export default attraction;
