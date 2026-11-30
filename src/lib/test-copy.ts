import type { Locale } from "@/lib/i18n";
import { testMedia } from "@/lib/test-media";

export const locationSlugs = ["island-demo", "kowloon-demo"] as const;
export type LocationSlug = (typeof locationSlugs)[number];

export const insightSlugs = [
  "start-with-compliance",
  "before-a-visit",
  "annual-return-notes",
] as const;
export type InsightSlug = (typeof insightSlugs)[number];

export type LString = Record<Locale, string>;

const L = (zhHK: string, sc: string, en: string): LString => ({
  "zh-HK": zhHK,
  sc,
  en,
});

export const tCopy = {
  banner: L(
    "本站部分內容為測試資料。價目、聯絡方式、中心地址與庫存均為示例，並非正式報價或實際營業資訊。",
    "本站部分内容为测试资料。价目、联络方式、中心地址与库存均为示例，并非正式报价或实际营业资讯。",
    "Some content on this site is test data. Prices, contacts, centre addresses and inventory are samples — not official quotes or real operating information.",
  ),
  testBadge: L("測試資料", "测试资料", "Test data"),
  samplePrice: L("示例價目（測試）", "示例价目（测试）", "Sample price (test)"),
  imageCaption: L(
    "原創示意畫面，用作版式測試，並非看視界實景或特定樓盤照片。",
    "原创示意画面，用作版式测试，并非看视界实景或特定楼盘照片。",
    "An original schematic made for layout testing. It is not a photograph of a KanScope centre or a particular building.",
  ),
  govFeesNote: L(
    "政府費用另計，並以主管機構當時公布為準。本站不列出官方徵費金額，也不把示例數字寫成官方徵費。",
    "政府费用另计，并以主管机构当时公布为准。本站不列出官方征费金额，也不把示例数字写成官方征费。",
    "Government fees are extra and follow the amount published by the authority at the time. This site does not list official statutory fees, and sample figures are never presented as those fees.",
  ),
  whyTitle: L("為何先看這幾件事", "为何先看这几件事", "A few things to look at first"),
  whyIntro: L(
    "以下說明協助訪客理解本站如何把公司服務與辦公空間寫在同一條路徑上。這不是客戶評價，也不陳述成立年代或客戶數量。",
    "以下说明协助访客理解本站如何把公司服务与办公空间写在同一条路径上。这不是客户评价，也不陈述成立年代或客户数量。",
    "These notes help a visitor see how company services and workspaces sit on the same path. They are not testimonials, and they do not recite a founding year or a client count.",
  ),
  faqTitle: L("常見問題（測試說明）", "常见问题（测试说明）", "Questions (test notes)"),
  faqIntro: L(
    "答覆只供測試網站閱讀，不是法律、稅務或投資意見。正式安排以報價與當時規定為準。",
    "答复只供测试网站阅读，不是法律、税务或投资意见。正式安排以报价与当时规定为准。",
    "Answers are for reading this test site. They are not legal, tax or investment advice. Confirmed arrangements follow a quote and the rules in force at the time.",
  ),
  centresTitle: L("測試中心（示例）", "测试中心（示例）", "Test centres (samples)"),
  centresIntro: L(
    "下列中心名稱與地址均為虛構示例，只為讓頁面可以點選瀏覽。它們不是實際營業地點，也不可用作公司註冊地址。",
    "下列中心名称与地址均为虚构示例，只为让页面可以点选浏览。它们不是实际营业地点，也不可用作公司注册地址。",
    "The centre names and addresses below are fictional samples, so the pages can be browsed. They are not places of business and must not be used as a registered office.",
  ),
  viewCentre: L("查看測試中心", "查看测试中心", "View test centre"),
  insightsTitle: L("指南（測試文章）", "指南（测试文章）", "Guides (test articles)"),
  insightsIntro: L(
    "以下短文為原創測試內容，方便檢查列表與內頁版式。它們不是正式刊物，也不構成專業意見。",
    "以下短文为原创测试内容，方便检查列表与内页版式。它们不是正式刊物，也不构成专业意见。",
    "The short pieces below are original test articles, so the list and article layout can be checked. They are not official publications and do not constitute professional advice.",
  ),
  readArticle: L("閱讀測試文章", "阅读测试文章", "Read test article"),
  publishedLabel: L("測試刊出", "测试刊出", "Test date"),
  facilitiesTitle: L("空間示意", "空间示意", "Space schematics"),
  processTitle: L("辦理路徑（測試說明）", "办理路径（测试说明）", "How it proceeds (test)"),
  locationsNav: L("測試中心", "测试中心", "Test centres"),
  insightsNav: L("指南", "指南", "Guides"),
  faqNav: L("常見問題", "常见问题", "Questions"),
  roomsTitle: L("示例房型（測試）", "示例房型（测试）", "Sample rooms (test)"),
  meetingTitle: L("會議室（測試說明）", "会议室（测试说明）", "Meeting room (test)"),
  meetingBody: L(
    "測試中心可配一間示例會議室，供短暫討論或會見使用。時段與費用皆為示例，實際安排需再確認，本頁不做可預訂日曆。",
    "测试中心可配一间示例会议室，供短暂讨论或会见使用。时段与费用皆为示例，实际安排需再确认，本页不做可预订日历。",
    "A sample meeting room is included in the test centres for a short discussion or a meeting. Times and fees are samples, arrangements would be confirmed separately, and this page does not offer a bookable calendar.",
  ),
  inventoryNote: L(
    "以下清單為測試庫存，並非可即時確認的空置情況。",
    "以下清单为测试库存，并非可即时确认的空置情况。",
    "The list below is test inventory. It is not a live record of what is vacant.",
  ),
  notALegalText: L(
    "本頁仍為版式占位，並經略為補寫以便測試閱讀。完整條款須於上線前經法律審閱後另行刊出，下文不是最終法律文本。",
    "本页仍为版式占位，并经略为补写以便测试阅读。完整条款须于上线前经法律审阅后另行刊出，下文不是最终法律文本。",
    "This page remains a layout placeholder, slightly expanded so it can be read in a test. The complete terms will be published after legal review before launch. The text below is not the final legal document.",
  ),
};

export const whyItems = [
  {
    title: L("主體與牌照寫在頁上", "主体与牌照写在页上", "The entity and licence are on the page"),
    body: L(
      "法定主體與 TCSP 牌照號碼放在關於頁、信任條與頁腳，方便核對，而不是用含糊的宣傳句子代替。",
      "法定主体与 TCSP 牌照号码放在关于页、信任条与页脚，方便核对，而不是用含糊的宣传句子代替。",
      "The legal entity and TCSP licence number are placed on the about page, the trust bar and the footer, so they can be checked, rather than being replaced by a vague promotional line.",
    ),
  },
  {
    title: L("兩條業務，同一條路徑", "两条业务，同一条路径", "Two lines of work, one path"),
    body: L(
      "註冊、秘書與商務地址可以先備妥；需要到場時，再按階段使用共享工位或獨立房間。",
      "注册、秘书与商务地址可以先备妥；需要到场时，再按阶段使用共享工位或独立房间。",
      "Formation, a company secretary and a business address can be put in place first. A shared desk or a private room can be added later, in stages, when someone needs to be on site.",
    ),
  },
  {
    title: L("先看範圍，再獲取報價", "先看范围，再获取报价", "Read the scope, then request a quote"),
    body: L(
      "套餐對照寫明通常包含與不包含的項目，並註明政府費用另計。頁上的金額只是測試示例，不是正式報價。",
      "套餐对照写明通常包含与不包含的项目，并注明政府费用另计。页上的金额只是测试示例，不是正式报价。",
      "The plan comparison sets out what is typically included and excluded, and states that government fees are extra. Amounts on the page are test samples, not an official quote.",
    ),
  },
  {
    title: L("測試中心可點選，但不假裝庫存", "测试中心可点选，但不假装库存", "Test centres are browsable, not a live inventory"),
    body: L(
      "中心頁用來走通總覽到示例房間的路徑。名稱與地址都標明為測試資料，也不提供可預訂日曆。",
      "中心页用来走通总览到示例房间的路径。名称与地址都标明为测试资料，也不提供可预订日历。",
      "Centre pages exist so the path from an overview to a sample room can be walked through. Names and addresses are labelled as test data, and there is no bookable calendar.",
    ),
  },
];

export type TestPrice = {
  amount: string;
  unit: LString;
};

export const testPrices: Record<
  "formation" | "secretary" | "bundled" | "virtual" | "cowork" | "serviced" | "meeting",
  TestPrice
> = {
  formation: {
    amount: "HK$3,280",
    unit: L("一次性（示例）", "一次性（示例）", "one-off (sample)"),
  },
  secretary: {
    amount: "HK$1,680",
    unit: L("每年（示例）", "每年（示例）", "per year (sample)"),
  },
  bundled: {
    amount: "HK$5,880",
    unit: L("首年（示例）", "首年（示例）", "first year (sample)"),
  },
  virtual: {
    amount: "HK$188",
    unit: L("每月（示例）", "每月（示例）", "per month (sample)"),
  },
  cowork: {
    amount: "HK$2,280",
    unit: L("每月工位（示例）", "每月工位（示例）", "per desk / month (sample)"),
  },
  serviced: {
    amount: "HK$8,800",
    unit: L("每月起（示例，視房間而定）", "每月起（示例，视房间而定）", "from / month (sample, by room)"),
  },
  meeting: {
    amount: "HK$280",
    unit: L("每小時（示例）", "每小时（示例）", "per hour (sample)"),
  },
};

export type FaqItem = { q: LString; a: LString };
export type FaqTopic =
  | "general"
  | "services"
  | "formation"
  | "secretary"
  | "pricing"
  | "workspaces"
  | "visit";

export const faqs: Record<FaqTopic, FaqItem[]> = {
  general: [
    {
      q: L("頁上的價目是正式報價嗎？", "页上的价目是正式报价吗？", "Are the prices on this site an official quote?"),
      a: L(
        "不是。所有金額都標明為示例價目（測試），只為讓對照表可以閱讀。正式費用以報價為準。",
        "不是。所有金额都标明为示例价目（测试），只为让对照表可以阅读。正式费用以报价为准。",
        "No. Every amount is marked as a sample test price, so the comparison tables can be read. Confirmed fees are set out in a quote.",
      ),
    },
    {
      q: L("政府費用包不包括在示例價內？", "政府费用包不包括在示例价内？", "Are government fees included in the sample prices?"),
      a: L(
        "不包括。政府費用另計，並以主管機構當時公布為準。本站刻意不把官方徵費寫成確定數字。",
        "不包括。政府费用另计，并以主管机构当时公布为准。本站刻意不把官方征费写成确定数字。",
        "No. Government fees are extra and follow the amount published by the authority at the time. This site deliberately does not state official statutory fees as fixed figures.",
      ),
    },
    {
      q: L("測試中心的地址可以拿去註冊公司嗎？", "测试中心的地址可以拿去注册公司吗？", "Can a test-centre address be used to incorporate a company?"),
      a: L(
        "不可以。那些地址是虛構示例，並非實際營業地點，也不可作為註冊地址使用。",
        "不可以。那些地址是虚构示例，并非实际营业地点，也不可作为注册地址使用。",
        "No. Those addresses are fictional samples. They are not places of business and must not be used as a registered office.",
      ),
    },
    {
      q: L("表單送出後會發生什麼？", "表单送出后会发生什么？", "What happens if I submit the form?"),
      a: L(
        "提交後會寫入本站收件箱，由管理員查看後再回覆。本期不會自動發送確認郵件。畫面上的成功提示表示記錄已寫入。",
        "提交后会写入本站收件箱，由管理员查看后再回复。本期不会自动发送确认邮件。画面上的成功提示表示记录已写入。",
        "A submission is written to this site’s inbox. An administrator reviews it and then replies. This phase does not send an automatic confirmation email. The success message means the record has been stored.",
      ),
    },
  ],
  services: [
    {
      q: L("公司服務包含哪些起點？", "公司服务包含哪些起点？", "What starting points do company services cover?"),
      a: L(
        "本站把公司成立、法定秘書與商務地址寫成可分開或一併選擇的範圍。實際組合以報價確認。",
        "本站把公司成立、法定秘书与商务地址写成可分开或一并选择的范围。实际组合以报价确认。",
        "This site presents company formation, a statutory secretary and a business address as scopes that can be taken separately or together. The confirmed combination is set out in a quote.",
      ),
    },
    {
      q: L("會計核數會自動包括嗎？", "会计核数会自动包括吗？", "Is an audit included automatically?"),
      a: L(
        "不會。核數、利得稅及其他稅務申報通常不包含在秘書或成立範圍內，頁上的「不包含」清單已寫明。",
        "不会。核数、利得税及其他税务申报通常不包含在秘书或成立范围内，页上的「不包含」清单已写明。",
        "No. Audit, profits tax and other tax filings are typically outside the formation or secretarial scope, as the “not included” lists on the pages already state.",
      ),
    },
  ],
  formation: [
    {
      q: L("成立公司需要多久？", "成立公司需要多久？", "How long does incorporation take?"),
      a: L(
        "本站不承諾特定審批時限。實際進度視文件是否完備，以及主管機構的處理時間而定。",
        "本站不承诺特定审批时限。实际进度视文件是否完备，以及主管机构的处理时间而定。",
        "This site does not promise a set approval time. Timing depends on whether the documents are complete, and on the processing time of the authority.",
      ),
    },
    {
      q: L("成立之後可以同時安排秘書或地址嗎？", "成立之后可以同时安排秘书或地址吗？", "Can a secretary or an address be arranged at the same time?"),
      a: L(
        "可以。頁上的組合套餐示例就是為此而設，但仍屬測試範圍，正式安排以報價為準。",
        "可以。页上的组合套餐示例就是为此而设，但仍属测试范围，正式安排以报价为准。",
        "Yes. The bundled sample plan on the site is written for that purpose. It remains test scope; confirmed arrangements follow a quote.",
      ),
    },
  ],
  secretary: [
    {
      q: L("香港公司是否必須有法定秘書？", "香港公司是否必须有法定秘书？", "Must a Hong Kong company have a company secretary?"),
      a: L(
        "一般而言，香港註冊公司須有公司秘書。本頁只作測試說明，不是法律意見；實際要求以現行法例及主管機構為準。",
        "一般而言，香港注册公司须有公司秘书。本页只作测试说明，不是法律意见；实际要求以现行法例及主管机构为准。",
        "In general, a Hong Kong company must have a company secretary. This page is a test note, not legal advice. The requirement in force is the one set by the law and the authority.",
      ),
    },
    {
      q: L("年度秘書包不包括報稅？", "年度秘书包不包括报税？", "Does the annual secretary service include tax filing?"),
      a: L(
        "測試範圍把核數與稅務申報列為通常不包含項目。如需該類協助，應在留資時另外註明，再另行確認。",
        "测试范围把核数与税务申报列为通常不包含项目。如需该类协助，应在留资时另外注明，再另行确认。",
        "In the test scope, audit and tax filings are listed as typically not included. If that help is needed, note it in the enquiry and it can be confirmed separately.",
      ),
    },
  ],
  pricing: [
    {
      q: L("示例金額是如何定的？", "示例金额是如何定的？", "How were the sample amounts chosen?"),
      a: L(
        "示例金額只為讓對照表有可讀的數字，方便內部測試。它們不是市場調查結果，也不是正式價目。",
        "示例金额只为让对照表有可读的数字，方便内部测试。它们不是市场调查结果，也不是正式价目。",
        "The sample amounts exist only so the tables have readable figures for an internal test. They are not the result of a market survey, and they are not an official price list.",
      ),
    },
    {
      q: L("申請套餐後會被收費嗎？", "申请套餐后会被收费吗？", "Will I be charged if I apply for a plan?"),
      a: L(
        "不會。申請按鈕只會打開留資表並預填服務類型。提交後進入收件箱，不會產生付款或正式申請。",
        "不会。申请按钮只会打开留资表并预填服务类型。提交后进入收件箱，不会产生付款或正式申请。",
        "No. The apply button only opens the enquiry form with the matching service type selected. A submission goes to the inbox and does not take a payment or lodge a formal application.",
      ),
    },
  ],
  workspaces: [
    {
      q: L("虛擬、共享與實體可以之後再升級嗎？", "虚拟、共享与实体可以之后再升级吗？", "Can I move from a virtual office to a desk or a room later?"),
      a: L(
        "可以。本站把三條路徑寫成可按階段加入，不必在成立當天就租下獨立房間。測試中心頁用來示範這條路徑。",
        "可以。本站把三条路径写成可按阶段加入，不必在成立当天就租下独立房间。测试中心页用来示范这条路径。",
        "Yes. The three paths are written so they can be added in stages; a private room does not have to be taken on day one. The test centre pages exist to show that path.",
      ),
    },
    {
      q: L("畫面是實景嗎？", "画面是实景吗？", "Are the pictures real photographs of a centre?"),
      a: L(
        "不是。空間圖與室內畫面皆為原創示意，並標明測試或示意，不是特定樓盤的實景照片。",
        "不是。空间图与室内画面皆为原创示意，并标明测试或示意，不是特定楼盘的实景照片。",
        "No. The space graphics and interiors are original schematics, labelled as test or schematic imagery. They are not photographs of a particular building.",
      ),
    },
  ],
  visit: [
    {
      q: L("如何預約參觀測試中心？", "如何预约参观测试中心？", "How do I book a visit to a test centre?"),
      a: L(
        "可在預約參觀頁留下日期與時段偏好。提交後會寫入本站收件箱，由管理員再確認安排。本期不會自動發信。",
        "可在预约参观页留下日期与时段偏好。提交后会写入本站收件箱，由管理员再确认安排。本期不会自动发信。",
        "You can leave a preferred date and time on the visit page. A submission is stored in this site’s inbox, and an administrator will confirm the arrangement. This phase does not send email automatically.",
      ),
    },
  ],
};

export type DemoLocation = {
  slug: LocationSlug;
  name: LString;
  area: LString;
  address: LString;
  summary: LString;
  offers: LString[];
  rooms: { name: LString; detail: LString; image: string }[];
  images: string[];
};

export const locations: DemoLocation[] = [
  {
    slug: "island-demo",
    name: L("測試中心・島區示例", "测试中心・岛区示例", "Test Centre · Island Sample"),
    area: L("島區示例", "岛区示例", "Island sample area"),
    address: L(
      "香港（示例區域）示範道 1 號 測試大廈 8 樓（測試地址，非實際營業地點）",
      "香港（示例区域）示范道 1 号 测试大厦 8 楼（测试地址，非实际营业地点）",
      "Test Building, Floor 8, 1 Demonstration Road, Hong Kong (sample area). Test address only — not a place of business.",
    ),
    summary: L(
      "以商務地址、共享工位與獨立房間為示例的測試中心，用來走通由虛擬到入駐的路徑。",
      "以商务地址、共享工位与独立房间为示例的测试中心，用来走通由虚拟到入驻的路径。",
      "A test centre used to walk through the path from a business address to a shared desk or a private room.",
    ),
    offers: [
      L("虛擬辦公室（示例）", "虚拟办公室（示例）", "Virtual office (sample)"),
      L("共享工位（示例）", "共享工位（示例）", "Coworking desk (sample)"),
      L("獨立房間（示例）", "独立房间（示例）", "Private room (sample)"),
      L("會議室（示例）", "会议室（示例）", "Meeting room (sample)"),
    ],
    rooms: [
      {
        name: L("示例工位 A", "示例工位 A", "Sample desk A"),
        detail: L("開放式共享桌，供短時或日常坐班測試說明。", "开放式共享桌，供短时或日常坐班测试说明。", "An open shared desk, for describing occasional or daily use."),
        image: testMedia.coworking,
      },
      {
        name: L("示例房間 01", "示例房间 01", "Sample room 01"),
        detail: L("可關上門的獨立房間示意，人數與面積皆為測試描述。", "可关上门的独立房间示意，人数与面积皆为测试描述。", "A closeable private room schematic. Headcount and size are test descriptions only."),
        image: testMedia.privateOffice,
      },
      {
        name: L("示例會議室", "示例会议室", "Sample meeting room"),
        detail: L("供短暫會見的示意房間，時租為測試數字。", "供短暂会见的示意房间，时租为测试数字。", "A schematic room for a short meeting. The hourly figure is a test number."),
        image: testMedia.meetingRoom,
      },
    ],
    images: [testMedia.facade, testMedia.reception, testMedia.corridor, testMedia.coworking, testMedia.privateOffice, testMedia.meetingRoom],
  },
  {
    slug: "kowloon-demo",
    name: L("測試中心・九龍示例", "测试中心・九龙示例", "Test Centre · Kowloon Sample"),
    area: L("九龍示例", "九龙示例", "Kowloon sample area"),
    address: L(
      "香港（示例區域）示例街 28 號 示範工商中心 12 樓（測試地址，非實際營業地點）",
      "香港（示例区域）示例街 28 号 示范工商中心 12 楼（测试地址，非实际营业地点）",
      "Demo Trade Centre, Floor 12, 28 Sample Street, Hong Kong (sample area). Test address only — not a place of business.",
    ),
    summary: L(
      "以共享工位與獨立房間為主的測試中心，示範團隊成長後再升級空間的說法。",
      "以共享工位与独立房间为主的测试中心，示范团队成长后再升级空间的说法。",
      "A test centre focused on shared desks and private rooms, used to show how a space can be upgraded as a team grows.",
    ),
    offers: [
      L("共享工位（示例）", "共享工位（示例）", "Coworking desk (sample)"),
      L("獨立房間（示例）", "独立房间（示例）", "Private room (sample)"),
      L("會議室（示例）", "会议室（示例）", "Meeting room (sample)"),
    ],
    rooms: [
      {
        name: L("示例工位 B", "示例工位 B", "Sample desk B"),
        detail: L("共享區域示意，不代表可即時確認的空位。", "共享区域示意，不代表可即时确认的空位。", "A schematic shared area. It does not represent a seat that can be confirmed at once."),
        image: testMedia.coworking,
      },
      {
        name: L("示例房間 02", "示例房间 02", "Sample room 02"),
        detail: L("獨立房間示意，租期與配套以測試說明為準。", "独立房间示意，租期与配套以测试说明为准。", "A private-room schematic. Terms and fittings are test descriptions."),
        image: testMedia.privateOffice,
      },
    ],
    images: [testMedia.facade, testMedia.corridor, testMedia.coworking, testMedia.privateOffice, testMedia.meetingRoom],
  },
];

export type Insight = {
  slug: InsightSlug;
  title: LString;
  date: string;
  summary: LString;
  body: LString[];
  image: string;
};

export const insights: Insight[] = [
  {
    slug: "start-with-compliance",
    title: L("先把合規備妥，再決定要不要工位", "先把合规备妥，再决定要不要工位", "Get compliance in place, then decide on a desk"),
    date: "2026-11-30",
    summary: L(
      "測試短文：說明為何本站把公司成立、秘書與商務地址寫在辦公空間前面。",
      "测试短文：说明为何本站把公司成立、秘书与商务地址写在办公空间前面。",
      "A test article on why this site places formation, a secretary and a business address ahead of a workspace.",
    ),
    body: [
      L(
        "許多訪客同時要處理兩件事：在香港成立或維持一間公司，以及找到一個可以用的辦公起點。本站把這兩件事寫在同一條路徑上，是為了讓選擇可以分階段做出，而不是要求在第一天就租下一個房間。",
        "许多访客同时要处理两件事：在香港成立或维持一间公司，以及找到一个可以用的办公起点。本站把这两件事写在同一条路径上，是为了让选择可以分阶段做出，而不是要求在第一天就租下一个房间。",
        "Many visitors are dealing with two things at once: forming or maintaining a company in Hong Kong, and finding a place to work from. This site puts those on the same path so the choice can be made in stages, rather than requiring a room to be taken on the first day.",
      ),
      L(
        "先備妥註冊與秘書安排，再視需要使用商務地址、共享工位或獨立房間，是本站反覆說明的順序。這篇短文只是測試內容，不能代替針對個別情況的建議。",
        "先备妥注册与秘书安排，再视需要使用商务地址、共享工位或独立房间，是本站反复说明的顺序。这篇短文只是测试内容，不能代替针对个别情况的建议。",
        "The sequence repeated on this site is: put incorporation and secretarial arrangements in place, then add a business address, a shared desk or a private room if needed. This short piece is test content and is not a substitute for advice on a particular case.",
      ),
    ],
    image: testMedia.documents,
  },
  {
    slug: "before-a-visit",
    title: L("參觀辦公空間前可以先想的三件事", "参观办公空间前可以先想的三件事", "Three things to consider before visiting a workspace"),
    date: "2026-11-30",
    summary: L(
      "測試短文：到場前可先想使用頻率、是否需要關門，以及合規安排是否已經同步。",
      "测试短文：到场前可先想使用频率、是否需要关门，以及合规安排是否已经同步。",
      "A test article: before visiting, consider how often you will come in, whether a closeable room is needed, and whether compliance arrangements are already in train.",
    ),
    body: [
      L(
        "如果只是偶爾到港處理文件，商務地址或偶爾使用的工位可能已經足夠。如果團隊需要一個可以關門的固定房間，再看獨立或服務式辦公室會更直接。這些只是閱讀測試頁時的分類方式。",
        "如果只是偶尔到港处理文件，商务地址或偶尔使用的工位可能已经足够。如果团队需要一个可以关门的固定房间，再看独立或服务式办公室会更直接。这些只是阅读测试页时的分类方式。",
        "If someone is only in Hong Kong now and then to deal with papers, a business address or an occasional desk may already be enough. If a team needs a regular, closeable room, a private or serviced office is the more direct place to look. These are simply the categories used when reading the test pages.",
      ),
      L(
        "到場參觀前，也可以一併想一想公司註冊地址與秘書安排是否已經同步。本站的預約頁是測試表單，不會真正送出。",
        "到场参观前，也可以一并想一想公司注册地址与秘书安排是否已经同步。本站的预约页是测试表单，不会真正送出。",
        "Before a visit, it is also worth asking whether the registered office and the company secretary are already being arranged in step. The visit form on this site is a test and will not actually be sent.",
      ),
    ],
    image: testMedia.meetingRoom,
  },
  {
    slug: "annual-return-notes",
    title: L("周年申報是什麼：測試說明", "周年申报是什么：测试说明", "What an annual return is: a test note"),
    date: "2026-11-30",
    summary: L(
      "測試短文：用平常的句子說明周年申報是一項常規合規事項，並提醒本頁不是法律意見。",
      "测试短文：用平常的句子说明周年申报是一项常规合规事项，并提醒本页不是法律意见。",
      "A test article in plain language: the annual return is a routine compliance filing. This page is not legal advice.",
    ),
    body: [
      L(
        "周年申報是香港註冊公司需要定期處理的常規文件之一。本站在秘書服務的範圍裡提到協助提交，是為了讓訪客理解「法定秘書」不只是一個職銜。",
        "周年申报是香港注册公司需要定期处理的常规文件之一。本站在秘书服务的范围里提到协助提交，是为了让访客理解「法定秘书」不只是一个职衔。",
        "An annual return is one of the routine filings a Hong Kong company has to deal with at intervals. This site mentions help with that filing in the company-secretary scope so a visitor can see that a statutory secretary is more than a title.",
      ),
      L(
        "具體期限、表格與徵費以主管機構當時的規定為準。本短文是測試說明，不是法律或稅務意見，也不列出官方徵費金額。",
        "具体期限、表格与征费以主管机构当时的规定为准。本短文是测试说明，不是法律或税务意见，也不列出官方征费金额。",
        "Deadlines, forms and fees follow the rules published by the authority at the time. This short note is a test explanation, not legal or tax advice, and it does not list official statutory fees.",
      ),
    ],
    image: testMedia.documents,
  },
];

export const legalExtra = {
  privacyParagraphs: [
    L(
      "若您透過本站表單留下查詢或預約，姓名、電郵、電話與留言會寫入本站收件箱，供管理員查看與匯出，以便回覆。本期不會自動發送郵件。本頁仍為版式占位，不是完整的私隱政策，保存期限等細節將於正式文本中另行說明。",
      "若您通过本站表单留下查询或预约，姓名、电邮、电话与留言会写入本站收件箱，供管理员查看与导出，以便回复。本期不会自动发送邮件。本页仍为版式占位，不是完整的私隐政策，保存期限等细节将于正式文本中另行说明。",
      "If you leave an enquiry or a visit request through a form on this site, your name, email, telephone number and message are stored in this site’s inbox so that an administrator can review, export and reply. This phase does not send email automatically. This page remains a layout placeholder, not a complete privacy policy; retention and related details will be set out in the formal text.",
    ),
    L(
      "本測試站可能使用僅供運作所需的技術性記錄（例如瀏覽頁面時的必要連線資料）。我們不會在本頁假裝已有完整的追蹤或分析方案。",
      "本测试站可能使用仅供运作所需的技术性记录（例如浏览页面时的必要连线资料）。我们不会在本页假装已有完整的追踪或分析方案。",
      "This test site may use technical records that are needed to operate (for example, the connection data required to view a page). This page does not pretend that a full tracking or analytics programme is already in place.",
    ),
  ],
  termsParagraphs: [
    L(
      "本網站目前用於內部審閱與版式測試。頁上的價目、地址、中心名稱與庫存均為測試資料，不構成要約、亦不構成可執行的服務承諾。",
      "本网站目前用于内部审阅与版式测试。页上的价目、地址、中心名称与库存均为测试资料，不构成要约、亦不构成可执行的服务承诺。",
      "This website is currently used for internal review and layout testing. Prices, addresses, centre names and inventory on the pages are test data. They do not constitute an offer, and they are not an enforceable commitment to provide a service.",
    ),
    L(
      "看視界香港有限公司為持牌信託或公司服務提供者，牌照號碼 TC010670。正式服務範圍、契約條款與收費須以經確認的文件為準。",
      "看视界香港有限公司为持牌信托或公司服务提供者，牌照号码 TC010670。正式服务范围、契约条款与收费须以经确认的文件为准。",
      "Kanscope (Hong Kong) Limited is a licensed trust or company service provider, licence no. TC010670. The confirmed scope, contractual terms and fees are those set out in agreed documents.",
    ),
  ],
};

export function loc(value: LString, locale: Locale): string {
  return value[locale];
}

export function getLocation(slug: string): DemoLocation | undefined {
  return locations.find((item) => item.slug === slug);
}

export function getInsight(slug: string): Insight | undefined {
  return insights.find((item) => item.slug === slug);
}
