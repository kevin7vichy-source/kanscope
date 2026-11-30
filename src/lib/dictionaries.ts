import type { Locale, PlanValue, ServiceValue, TimeSlotValue } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export type PageMeta = { title: string; description: string };

export type Dictionary = {
  meta: {
    siteName: string;
    titleTemplate: string;
    home: PageMeta;
    services: PageMeta;
    companyFormation: PageMeta;
    companySecretary: PageMeta;
    pricing: PageMeta;
    workspaces: PageMeta;
    virtualOffice: PageMeta;
    coworking: PageMeta;
    servicedOffice: PageMeta;
    about: PageMeta;
    contact: PageMeta;
    visit: PageMeta;
    privacy: PageMeta;
    terms: PageMeta;
    notFound: PageMeta;
  };
  a11y: {
    skip: string;
    mainNav: string;
    footerNav: string;
    lang: string;
    openMenu: string;
    closeMenu: string;
    spaceVirtual: string;
    spaceCowork: string;
    spaceServiced: string;
  };
  nav: {
    services: string;
    workspaces: string;
    about: string;
    contact: string;
    visit: string;
    quote: string;
  };
  footer: {
    privacy: string;
    terms: string;
    copyright: string;
    license: string;
    licenseNumberLabel: string;
  };
  legal: {
    entityEn: string;
    entityLocal: string;
    alsoEn: string;
    alsoLocal: string;
    licenseType: string;
    licenseNumber: string;
    entityLabel: string;
    qualificationLabel: string;
    licenseLabel: string;
  };
  common: {
    demoBadge: string;
    govFeesExtra: string;
    getQuote: string;
    applyPlan: string;
    bookVisit: string;
    viewServices: string;
    viewWorkspaces: string;
    viewPricing: string;
    backHome: string;
    learnMore: string;
    contactHint: string;
  };
  home: {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    leadBefore: string;
    leadHighlight1: string;
    leadMid: string;
    leadHighlight2: string;
    ctaServices: string;
    ctaWorkspaces: string;
    servicesLabel: string;
    servicesTitle: string;
    servicesIntroBefore: string;
    servicesIntroHighlight: string;
    servicesIntroAfter: string;
    card1Title: string;
    card1Body: string;
    card1Link: string;
    card2Title: string;
    card2BodyBefore: string;
    card2BodyHighlight: string;
    card2Link: string;
    card3Title: string;
    card3BodyBefore: string;
    card3BodyHighlight: string;
    card3Link: string;
    aboutLabel: string;
    aboutTitle: string;
    aboutIntro: string;
    workspacesLabel: string;
    workspacesTitleLine1: string;
    workspacesTitleLine2: string;
    workspacesIntro: string;
    typeVirtual: string;
    typeCowork: string;
    typeServiced: string;
    spaceVirtualTitle: string;
    spaceVirtualBody: string;
    spaceCoworkTitle: string;
    spaceCoworkBodyBefore: string;
    spaceCoworkBodyHighlight: string;
    spaceServicedTitle: string;
    spaceServicedBodyBefore: string;
    spaceServicedBodyHighlight: string;
    spaceNote: string;
    contactLabel: string;
    contactTitle: string;
    contactIntro: string;
  };
  form: {
    serviceType: string;
    name: string;
    email: string;
    phone: string;
    interest: string;
    interestPlaceholder: string;
    message: string;
    date: string;
    timeSlot: string;
    submit: string;
    note: string;
    noteShort: string;
    required: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errorService: string;
    errorName: string;
    errorEmail: string;
    errorPhone: string;
    unavailable: string;
    services: Record<ServiceValue, string>;
    timeSlots: Record<TimeSlotValue, string>;
    timeSlotPlaceholder: string;
  };
  servicesPage: {
    label: string;
    title: string;
    intro: string;
    formationTitle: string;
    formationBody: string;
    secretaryTitle: string;
    secretaryBody: string;
    pricingTitle: string;
    pricingBody: string;
    linkFormation: string;
    linkSecretary: string;
    linkPricing: string;
  };
  formationPage: {
    label: string;
    title: string;
    intro: string;
    caveat: string;
    stepsTitle: string;
    steps: { title: string; body: string }[];
    includeTitle: string;
    includes: string[];
    excludeTitle: string;
    excludes: string[];
  };
  secretaryPage: {
    label: string;
    title: string;
    intro: string;
    includeTitle: string;
    includes: string[];
    excludeTitle: string;
    excludes: string[];
    note: string;
  };
  pricingPage: {
    label: string;
    title: string;
    intro: string;
    disclaimer: string;
    forWhom: string;
    includes: string;
    excludes: string;
    plans: Record<
      PlanValue,
      { name: string; forWhom: string; includes: string[]; excludes: string[] }
    >;
  };
  workspacesPage: {
    label: string;
    title: string;
    intro: string;
    upgradeTitle: string;
    upgradeBody: string;
    inventoryNote: string;
    linkVirtual: string;
    linkCowork: string;
    linkServiced: string;
  };
  virtualPage: {
    label: string;
    title: string;
    intro: string;
    points: string[];
    upgrade: string;
  };
  coworkPage: {
    label: string;
    title: string;
    intro: string;
    points: string[];
    upgrade: string;
  };
  servicedPage: {
    label: string;
    title: string;
    intro: string;
    points: string[];
    upgrade: string;
  };
  aboutPage: {
    label: string;
    title: string;
    intro: string;
    brandTitle: string;
    brandBody: string;
    entitiesTitle: string;
    alsoNote: string;
    complianceTitle: string;
    complianceBody: string;
  };
  contactPage: {
    label: string;
    title: string;
    intro: string;
    noChannels: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    hoursLabel: string;
  };
  visitPage: {
    label: string;
    title: string;
    intro: string;
  };
  legalPage: {
    privacyTitle: string;
    termsTitle: string;
    placeholder: string;
    privacyBody: string;
    termsBody: string;
  };
  notFoundPage: {
    title: string;
    body: string;
  };
  subnav: {
    servicesOverview: string;
    workspacesOverview: string;
  };
};

const legalShared = {
  entityEn: siteConfig.legalNameEn,
  alsoEn: siteConfig.alsoNameEn,
  licenseNumber: siteConfig.licenseNumber,
};

export const zhHK: Dictionary = {
  meta: {
    siteName: "KanScope 看視界",
    titleTemplate: "%s｜KanScope 看視界",
    home: {
      title: "KanScope 看視界｜公司服務與辦公空間",
      description:
        "看視界香港有限公司提供公司註冊與秘書服務，以及虛擬、共享與實體辦公室。",
    },
    services: {
      title: "公司服務",
      description:
        "看視界提供香港公司註冊、法定秘書與年度申報協助，並可配對註冊地址。",
    },
    companyFormation: {
      title: "公司註冊",
      description:
        "協助在香港成立公司，準備註冊文件並向公司註冊處提交申請，可銜接秘書服務與商務地址。",
    },
    companySecretary: {
      title: "公司秘書",
      description:
        "擔任香港公司法定秘書，並協助處理年度申報等常規合規事項。",
    },
    pricing: {
      title: "套餐對照",
      description:
        "公司註冊、秘書與商務地址的服務範圍對照。政府費用另計，本頁不列價目，歡迎獲取報價。",
    },
    workspaces: {
      title: "辦公空間",
      description:
        "虛擬辦公室、共享工位與實體／服務式辦公室。先有商務地址，再按需要升級空間。",
    },
    virtualOffice: {
      title: "虛擬辦公室",
      description:
        "以商務地址配合公司註冊與秘書服務，作為在港營運的起點，其後可升級到工位或獨立房間。",
    },
    coworking: {
      title: "共享工位",
      description:
        "需要偶爾或日常坐班時，使用共享工作空間，無需先租獨立房間。",
    },
    servicedOffice: {
      title: "實體／服務式辦公室",
      description:
        "可上鎖的獨立房間，靈活租期，配套齊備即可辦公。歡迎預約參觀或獲取報價。",
    },
    about: {
      title: "關於我們",
      description:
        "看視界香港有限公司為持牌信託或公司服務提供者，牌照號碼 TC010670，提供公司服務與辦公空間。",
    },
    contact: {
      title: "聯絡",
      description:
        "選擇服務類型並留下聯絡方式，告訴我們您的需要。提交後會寫入本站收件箱，本期不會自動發信。",
    },
    visit: {
      title: "預約參觀",
      description:
        "預約了解共享工位或實體辦公室。請留下日期與時段偏好，我們會再確認安排。",
    },
    privacy: {
      title: "私隱政策",
      description: "看視界私隱政策頁面。完整文本將於上線前經法律審閱後刊出。",
    },
    terms: {
      title: "使用條款",
      description: "看視界使用條款頁面。完整文本將於上線前經法律審閱後刊出。",
    },
    notFound: {
      title: "找不到此頁",
      description: "您要找的頁面不存在，或連結已經更改。",
    },
  },
  a11y: {
    skip: "跳至內容",
    mainNav: "主要",
    footerNav: "頁腳",
    lang: "語言",
    openMenu: "開啟選單",
    closeMenu: "關閉選單",
    spaceVirtual: "虛擬辦公室空間示意，抽象幾何構圖",
    spaceCowork: "共享工位空間示意，抽象幾何構圖",
    spaceServiced: "服務式辦公室空間示意，抽象幾何構圖",
  },
  nav: {
    services: "公司服務",
    workspaces: "辦公空間",
    about: "關於我們",
    contact: "聯絡",
    visit: "預約參觀",
    quote: "獲取報價",
  },
  footer: {
    privacy: "私隱政策",
    terms: "使用條款",
    copyright: `© ${siteConfig.copyrightYear} ${siteConfig.legalNameEn}`,
    license: "持牌信託或公司服務提供者",
    licenseNumberLabel: "牌照號碼",
  },
  legal: {
    ...legalShared,
    entityLocal: siteConfig.legalNameZhHant,
    alsoLocal: siteConfig.alsoNameZhHant,
    licenseType: "持牌信託或公司服務提供者",
    entityLabel: "法定主體",
    qualificationLabel: "資格",
    licenseLabel: "牌照號碼",
  },
  common: {
    demoBadge: "示意",
    govFeesExtra: "政府費用另計",
    getQuote: "獲取報價",
    applyPlan: "申請此套餐",
    bookVisit: "預約參觀",
    viewServices: "查看公司服務",
    viewWorkspaces: "查看辦公空間",
    viewPricing: "查看套餐對照",
    backHome: "回到首頁",
    learnMore: "了解更多",
    contactHint: "聯絡方式確認後，將在本頁更新。目前請透過表單留下資料。",
  },
  home: {
    kicker: "公司服務　與　辦公空間",
    titleLine1: "在香港成立公司，",
    titleLine2: "也為公司安頓辦公。",
    leadBefore: "看視界提供公司註冊與秘書服務，以及",
    leadHighlight1: "虛擬、共享與實體辦公室。",
    leadMid: "先把合規備妥，再按需要升級到工位或",
    leadHighlight2: "獨立房間。",
    ctaServices: "查看公司服務",
    ctaWorkspaces: "查看辦公空間",
    servicesLabel: "業務",
    servicesTitle: "三條路徑，按需要選入。",
    servicesIntroBefore: "公司服務與辦公空間寫在同一條路徑上。",
    servicesIntroHighlight: "虛擬、共享與實體",
    servicesIntroAfter: "可按階段升級，不必一次租定。",
    card1Title: "公司註冊與秘書",
    card1Body: "成立香港公司、擔任法定秘書、處理年度申報，並可配對註冊地址。",
    card1Link: "了解公司服務",
    card2Title: "共享與虛擬辦公室",
    card2BodyBefore: "先設立商務地址與共享工位，團隊成長後再",
    card2BodyHighlight: "升級空間。",
    card2Link: "查看虛擬與共享",
    card3Title: "實體／服務式辦公室",
    card3BodyBefore: "獨立房間、靈活租期，配套齊備，就緒即可",
    card3BodyHighlight: "使用。",
    card3Link: "查看實體辦公室",
    aboutLabel: "關於我們",
    aboutTitle: "法定主體與牌照",
    aboutIntro:
      "看視界香港有限公司為在香港經營的公司，提供註冊與秘書服務，以及虛擬、共享與實體辦公空間。",
    workspacesLabel: "辦公空間",
    workspacesTitleLine1: "虛擬、共享、實體，",
    workspacesTitleLine2: "三種入駐方式。",
    workspacesIntro:
      "先有商務地址，再按需要使用共享工位或獨立房間。樓盤與房型將按實際庫存更新。",
    typeVirtual: "虛擬辦公室",
    typeCowork: "共享工位",
    typeServiced: "實體／服務式辦公室",
    spaceVirtualTitle: "虛擬辦公室",
    spaceVirtualBody: "以商務地址配合公司註冊與秘書服務，作為在港營運的起點。",
    spaceCoworkTitle: "共享工位",
    spaceCoworkBodyBefore: "需要偶爾或日常坐班時，使用共享工作空間，無需先租",
    spaceCoworkBodyHighlight: "獨立房間。",
    spaceServicedTitle: "實體／服務式辦公室",
    spaceServicedBodyBefore: "可上鎖的獨立房間，靈活租期，配套齊備即可",
    spaceServicedBodyHighlight: "辦公。",
    spaceNote:
      "以上畫面為版式示意，以抽象幾何表現空間類型，並非看視界現有中心的實景或房型庫。",
    contactLabel: "聯絡",
    contactTitle: "告訴我們您的需要。",
    contactIntro:
      "選擇服務類型並留下聯絡方式，我們會回覆下一步。提交後會寫入本站收件箱，本期不會自動發信。",
  },
  form: {
    serviceType: "服務類型",
    name: "姓名",
    email: "電郵",
    phone: "電話",
    interest: "意向地區或套餐",
    interestPlaceholder: "如有特定套餐或地區意向，可在此註明",
    message: "留言",
    date: "希望參觀的日期",
    timeSlot: "時段偏好",
    submit: "送出查詢",
    note: "提交後會寫入本站收件箱，由管理員查看。本期不會自動發送郵件。",
    noteShort: "提交後寫入收件箱，不會自動發信",
    required: "必填",
    successTitle: "已記下您的查詢。",
    successBody:
      "我們已收到您的查詢，並已寫入本站收件箱。管理員會按您留下的聯絡方式回覆下一步。本期不會自動發送確認郵件。",
    sendAnother: "再寫一則",
    errorService: "請選擇至少一項服務類型。",
    errorName: "請填寫姓名。",
    errorEmail: "請填寫有效的電郵地址。",
    errorPhone: "請填寫電話。",
    unavailable: "此公開預覽無法送出表單，查詢沒有被記錄，也不會發送電郵。",
    services: {
      formation: "公司註冊",
      secretary: "公司秘書",
      virtual: "虛擬辦公室",
      cowork: "共享工位",
      serviced: "實體辦公室",
      visit: "預約參觀",
    },
    timeSlots: {
      morning: "上午",
      afternoon: "下午",
      evening: "傍晚",
    },
    timeSlotPlaceholder: "請選擇時段",
  },
  servicesPage: {
    label: "公司服務",
    title: "註冊、秘書與合規，先備妥起點。",
    intro:
      "看視界協助在香港成立公司，並可擔任法定秘書、處理年度申報，亦可配對註冊地址。如需辦公空間，可從商務地址升級到共享工位或獨立房間。",
    formationTitle: "公司註冊",
    formationBody:
      "協助準備註冊文件，向公司註冊處提交成立申請，並可銜接後續秘書與商務地址。",
    secretaryTitle: "公司秘書",
    secretaryBody: "擔任法定秘書，協助年度申報等常規合規事項，可與註冊地址一併安排。",
    pricingTitle: "套餐對照",
    pricingBody: "比對成立公司、秘書服務與商務地址的範圍。政府費用另計，本頁不列價目。",
    linkFormation: "了解公司註冊",
    linkSecretary: "了解公司秘書",
    linkPricing: "查看套餐對照",
  },
  formationPage: {
    label: "公司註冊",
    title: "在香港成立公司。",
    intro:
      "成立香港有限公司，是開展業務的起點。我們協助準備註冊文件並向公司註冊處提交申請，亦可按需要配對註冊地址與後續秘書服務。",
    caveat:
      "我們不在此承諾特定審批時限。實際進度視文件是否完備，以及主管機構的處理時間而定。",
    stepsTitle: "辦理路徑",
    steps: [
      {
        title: "了解需要",
        body: "先釐清公司用途、董事與股東安排，以及是否需要同時配置商務地址或秘書服務。",
      },
      {
        title: "準備文件",
        body: "協助整理並核對註冊所需資料，避免因資料不全而往返補件。",
      },
      {
        title: "提交申請",
        body: "向公司註冊處提交成立申請，並跟進申請過程中的補充要求。",
      },
      {
        title: "銜接合規與辦公",
        body: "獲發註冊證明後，可接續法定秘書、商務地址，再按需要升級到工位或獨立房間。",
      },
    ],
    includeTitle: "通常包含",
    includes: [
      "成立香港有限公司的申請協助",
      "準備並核對註冊文件",
      "向公司註冊處提交申請並跟進",
    ],
    excludeTitle: "通常不包含",
    excludes: [
      "政府費用（另計）",
      "銀行開戶",
      "簽證、許可或牌照申請",
      "核數與稅務申報",
    ],
  },
  secretaryPage: {
    label: "公司秘書",
    title: "擔任法定秘書，跟進常規合規。",
    intro:
      "香港註冊公司須有法定秘書。我們可擔任此職，並協助處理年度申報等常規合規事項。亦可與商務地址、虛擬辦公室一併安排。",
    includeTitle: "通常包含",
    includes: [
      "擔任公司法定秘書",
      "年度申報的提醒與提交協助",
      "法定記錄備存的常規提醒",
    ],
    excludeTitle: "通常不包含",
    excludes: [
      "政府費用（另計）",
      "核數",
      "利得稅及其他稅務申報",
      "訴訟、爭議或非常規法律事務",
    ],
    note: "實際服務範圍以報價確認為準。如需同時成立公司或配置商務地址，可在套餐對照中查看組合方式。",
  },
  pricingPage: {
    label: "套餐對照",
    title: "先看範圍，再獲取報價。",
    intro:
      "以下為服務範圍對照，方便選擇起點。本頁不列價目，政府費用另計，實際範圍與費用以報價為準。",
    disclaimer: "此處沒有公開價目。申請套餐會進入留資表，並預先填入對應服務類型。",
    forWhom: "適合",
    includes: "包含",
    excludes: "不包含",
    plans: {
      formation: {
        name: "公司成立",
        forWhom: "準備在香港成立公司的客戶",
        includes: [
          "成立香港有限公司的申請協助",
          "準備並核對註冊文件",
          "向公司註冊處提交並跟進",
        ],
        excludes: ["政府費用", "法定秘書年度服務", "商務地址", "核數與稅務"],
      },
      secretary: {
        name: "公司秘書（年度）",
        forWhom: "已成立或即將成立、需要法定秘書的公司",
        includes: [
          "擔任法定秘書",
          "年度申報提醒與提交協助",
          "法定記錄的常規提醒",
        ],
        excludes: ["政府費用", "公司成立申請", "核數與稅務", "工位或獨立房間"],
      },
      bundled: {
        name: "成立＋秘書＋商務地址",
        forWhom: "希望一次備妥合規起點的客戶",
        includes: [
          "公司成立申請協助",
          "年度秘書服務",
          "商務地址作註冊及營運用途",
        ],
        excludes: ["政府費用", "共享工位或獨立房間", "核數與稅務"],
      },
    },
  },
  workspacesPage: {
    label: "辦公空間",
    title: "虛擬、共享、實體，三種入駐方式。",
    intro:
      "先有商務地址，再按需要使用共享工位或獨立房間。三條路徑可以按階段升級，不必一次租定。",
    upgradeTitle: "由地址到入駐",
    upgradeBody:
      "許多客戶先以虛擬辦公室完成註冊與日常商務往來，團隊需要坐班時再使用共享工位，或升級到可上鎖的獨立房間。",
    inventoryNote:
      "樓盤、房型與實景將按實際庫存更新。目前提供總覽與升級說明，空間圖為抽象示意，不做可預訂的房型日曆，也不列出尚未確認的樓盤名稱或地址。",
    linkVirtual: "了解虛擬辦公室",
    linkCowork: "了解共享工位",
    linkServiced: "了解實體辦公室",
  },
  virtualPage: {
    label: "虛擬辦公室",
    title: "先設立商務地址。",
    intro:
      "以商務地址配合公司註冊與秘書服務，作為在港營運的起點。無需先租工位或獨立房間。",
    points: [
      "可用作公司註冊及日常商務往來的地址安排",
      "可與公司成立、法定秘書一併規劃",
      "之後可按需要升級到共享工位或獨立房間",
    ],
    upgrade: "當團隊需要到場辦公時，再查看共享工位或實體／服務式辦公室即可。",
  },
  coworkPage: {
    label: "共享工位",
    title: "需要坐班時，再使用工位。",
    intro:
      "偶爾或日常到場工作時，使用共享工作空間，不必先租下獨立房間。可與商務地址一併安排。",
    points: [
      "適合需要彈性到場的小團隊或個人",
      "無需一開始即承擔獨立房間的租期",
      "團隊成長後，可再升級到服務式辦公室",
    ],
    upgrade: "歡迎預約參觀，了解環境與入駐方式。空間畫面為示意，並非特定樓盤實景。",
  },
  servicedPage: {
    label: "實體／服務式辦公室",
    title: "獨立房間，就緒即可辦公。",
    intro:
      "可上鎖的獨立房間，靈活租期，配套齊備即可使用。適合需要固定、可關門辦公的團隊。",
    points: [
      "獨立房間，可上鎖使用",
      "靈活租期，按實際需要商議",
      "可與公司秘書、商務地址等服務一併安排",
    ],
    upgrade: "歡迎預約參觀或獲取報價。樓盤與房型將於有實際庫存時更新，本頁不列出未確認的大廈或地址。",
  },
  aboutPage: {
    label: "關於我們",
    title: "法定主體與牌照",
    intro:
      "看視界香港有限公司為在香港經營的公司，提供註冊與秘書服務，以及虛擬、共享與實體辦公空間。",
    brandTitle: "兩條業務，同一條路徑",
    brandBody:
      "看視界把公司服務與辦公空間寫在一起：先把合規備妥，再按階段從商務地址升級到工位或獨立房間。我們不在此敘述成立年代、客戶數量或評價。",
    entitiesTitle: "營運主體",
    alsoNote: "頁腳亦列明以下相關公司：",
    complianceTitle: "牌照與合規",
    complianceBody:
      "看視界香港有限公司為持牌信託或公司服務提供者，牌照號碼 TC010670。如需核對資格，請以主管機構公示為準。",
  },
  contactPage: {
    label: "聯絡",
    title: "告訴我們您的需要。",
    intro:
      "請選擇服務類型並留下聯絡方式。如有意向地區或套餐，也可以一併註明。提交後會寫入本站收件箱，本期不會自動發信。",
    noChannels: "電話、電郵與即時通訊等聯絡方式確認後，會在本頁更新。目前請透過表單留下資料。",
    phoneLabel: "電話",
    emailLabel: "電郵",
    whatsappLabel: "WhatsApp",
    hoursLabel: "辦公時間",
  },
  visitPage: {
    label: "預約參觀",
    title: "預約了解辦公空間。",
    intro:
      "歡迎預約參觀共享工位或實體／服務式辦公室。日期與時段為偏好，實際安排會再確認。提交後會寫入本站收件箱，本期不會自動發信。",
  },
  legalPage: {
    privacyTitle: "私隱政策",
    termsTitle: "使用條款",
    placeholder: "本頁為版式占位。",
    privacyBody:
      "完整的私隱政策將於上線前經法律審閱後刊出。此處不提供可能不準確的完整法律文本。",
    termsBody:
      "完整的使用條款將於上線前經法律審閱後刊出。此處不提供可能不準確的完整法律文本。",
  },
  notFoundPage: {
    title: "找不到此頁。",
    body: "連結可能已更改，或頁面不存在。您可以回到首頁，或改看公司服務與辦公空間。",
  },
  subnav: {
    servicesOverview: "公司服務總覽",
    workspacesOverview: "辦公空間總覽",
  },
};

export const zhCN: Dictionary = {
  meta: {
    siteName: "KanScope 看视界",
    titleTemplate: "%s｜KanScope 看视界",
    home: {
      title: "KanScope 看视界｜公司服务与办公空间",
      description:
        "看视界香港有限公司提供公司注册与秘书服务，以及虚拟、共享与实体办公室。",
    },
    services: {
      title: "公司服务",
      description:
        "看视界提供香港公司注册、法定秘书与年度申报协助，并可配对注册地址。",
    },
    companyFormation: {
      title: "公司注册",
      description:
        "协助在香港成立公司，准备注册文件并向公司注册处提交申请，可衔接秘书服务与商务地址。",
    },
    companySecretary: {
      title: "公司秘书",
      description: "担任香港公司法定秘书，并协助处理年度申报等常规合规事项。",
    },
    pricing: {
      title: "套餐对照",
      description:
        "公司注册、秘书与商务地址的服务范围对照。政府费用另计，本页不列价目，欢迎获取报价。",
    },
    workspaces: {
      title: "办公空间",
      description:
        "虚拟办公室、共享工位与实体／服务式办公室。先有商务地址，再按需要升级空间。",
    },
    virtualOffice: {
      title: "虚拟办公室",
      description:
        "以商务地址配合公司注册与秘书服务，作为在港营运的起点，其后可升级到工位或独立房间。",
    },
    coworking: {
      title: "共享工位",
      description: "需要偶尔或日常坐班时，使用共享工作空间，无需先租独立房间。",
    },
    servicedOffice: {
      title: "实体／服务式办公室",
      description:
        "可上锁的独立房间，灵活租期，配套齐备即可办公。欢迎预约参观或获取报价。",
    },
    about: {
      title: "关于我们",
      description:
        "看视界香港有限公司为持牌信托或公司服务提供者，牌照号码 TC010670，提供公司服务与办公空间。",
    },
    contact: {
      title: "联络",
      description:
        "选择服务类型并留下联络方式，告诉我们您的需要。提交后会写入本站收件箱，本期不会自动发信。",
    },
    visit: {
      title: "预约参观",
      description:
        "预约了解共享工位或实体办公室。请留下日期与时段偏好，我们会再确认安排。",
    },
    privacy: {
      title: "隐私政策",
      description: "看视界隐私政策页面。完整文本将于上线前经法律审阅后刊出。",
    },
    terms: {
      title: "使用条款",
      description: "看视界使用条款页面。完整文本将于上线前经法律审阅后刊出。",
    },
    notFound: {
      title: "找不到此页",
      description: "您要找的页面不存在，或链接已经更改。",
    },
  },
  a11y: {
    skip: "跳至内容",
    mainNav: "主要",
    footerNav: "页脚",
    lang: "语言",
    openMenu: "开启菜单",
    closeMenu: "关闭菜单",
    spaceVirtual: "虚拟办公室空间示意，抽象几何构图",
    spaceCowork: "共享工位空间示意，抽象几何构图",
    spaceServiced: "服务式办公室空间示意，抽象几何构图",
  },
  nav: {
    services: "公司服务",
    workspaces: "办公空间",
    about: "关于我们",
    contact: "联络",
    visit: "预约参观",
    quote: "获取报价",
  },
  footer: {
    privacy: "隐私政策",
    terms: "使用条款",
    copyright: `© ${siteConfig.copyrightYear} ${siteConfig.legalNameEn}`,
    license: "持牌信托或公司服务提供者",
    licenseNumberLabel: "牌照号码",
  },
  legal: {
    ...legalShared,
    entityLocal: siteConfig.legalNameZhHans,
    alsoLocal: siteConfig.alsoNameZhHans,
    licenseType: "持牌信托或公司服务提供者",
    entityLabel: "法定主体",
    qualificationLabel: "资格",
    licenseLabel: "牌照号码",
  },
  common: {
    demoBadge: "示意",
    govFeesExtra: "政府费用另计",
    getQuote: "获取报价",
    applyPlan: "申请此套餐",
    bookVisit: "预约参观",
    viewServices: "查看公司服务",
    viewWorkspaces: "查看办公空间",
    viewPricing: "查看套餐对照",
    backHome: "回到首页",
    learnMore: "了解更多",
    contactHint: "联络方式确认后，将在本页更新。目前请通过表单留下资料。",
  },
  home: {
    kicker: "公司服务　与　办公空间",
    titleLine1: "在香港成立公司，",
    titleLine2: "也为公司安顿办公。",
    leadBefore: "看视界提供公司注册与秘书服务，以及",
    leadHighlight1: "虚拟、共享与实体办公室。",
    leadMid: "先把合规备妥，再按需要升级到工位或",
    leadHighlight2: "独立房间。",
    ctaServices: "查看公司服务",
    ctaWorkspaces: "查看办公空间",
    servicesLabel: "业务",
    servicesTitle: "三条路径，按需要选入。",
    servicesIntroBefore: "公司服务与办公空间写在同一条路径上。",
    servicesIntroHighlight: "虚拟、共享与实体",
    servicesIntroAfter: "可按阶段升级，不必一次租定。",
    card1Title: "公司注册与秘书",
    card1Body: "成立香港公司、担任法定秘书、处理年度申报，并可配对注册地址。",
    card1Link: "了解公司服务",
    card2Title: "共享与虚拟办公室",
    card2BodyBefore: "先设立商务地址与共享工位，团队成长后再",
    card2BodyHighlight: "升级空间。",
    card2Link: "查看虚拟与共享",
    card3Title: "实体／服务式办公室",
    card3BodyBefore: "独立房间、灵活租期，配套齐备，就绪即可",
    card3BodyHighlight: "使用。",
    card3Link: "查看实体办公室",
    aboutLabel: "关于我们",
    aboutTitle: "法定主体与牌照",
    aboutIntro:
      "看视界香港有限公司为在香港经营的公司，提供注册与秘书服务，以及虚拟、共享与实体办公空间。",
    workspacesLabel: "办公空间",
    workspacesTitleLine1: "虚拟、共享、实体，",
    workspacesTitleLine2: "三种入驻方式。",
    workspacesIntro:
      "先有商务地址，再按需要使用共享工位或独立房间。楼盘与房型将按实际库存更新。",
    typeVirtual: "虚拟办公室",
    typeCowork: "共享工位",
    typeServiced: "实体／服务式办公室",
    spaceVirtualTitle: "虚拟办公室",
    spaceVirtualBody: "以商务地址配合公司注册与秘书服务，作为在港营运的起点。",
    spaceCoworkTitle: "共享工位",
    spaceCoworkBodyBefore: "需要偶尔或日常坐班时，使用共享工作空间，无需先租",
    spaceCoworkBodyHighlight: "独立房间。",
    spaceServicedTitle: "实体／服务式办公室",
    spaceServicedBodyBefore: "可上锁的独立房间，灵活租期，配套齐备即可",
    spaceServicedBodyHighlight: "办公。",
    spaceNote:
      "以上画面为版式示意，以抽象几何表现空间类型，并非看视界现有中心的实景或房型库。",
    contactLabel: "联络",
    contactTitle: "告诉我们您的需要。",
    contactIntro:
      "选择服务类型并留下联络方式，我们会回复下一步。提交后会写入本站收件箱，本期不会自动发信。",
  },
  form: {
    serviceType: "服务类型",
    name: "姓名",
    email: "电邮",
    phone: "电话",
    interest: "意向地区或套餐",
    interestPlaceholder: "如有特定套餐或地区意向，可在此注明",
    message: "留言",
    date: "希望参观的日期",
    timeSlot: "时段偏好",
    submit: "送出查询",
    note: "提交后会写入本站收件箱，由管理员查看。本期不会自动发送邮件。",
    noteShort: "提交后写入收件箱，不会自动发信",
    required: "必填",
    successTitle: "已记下您的查询。",
    successBody:
      "我们已收到您的查询，并已写入本站收件箱。管理员会按您留下的联络方式回复下一步。本期不会自动发送确认邮件。",
    sendAnother: "再写一则",
    errorService: "请选择至少一项服务类型。",
    errorName: "请填写姓名。",
    errorEmail: "请填写有效的电邮地址。",
    errorPhone: "请填写电话。",
    unavailable: "此公开预览无法送出表单，查询没有被记录，也不会发送电邮。",
    services: {
      formation: "公司注册",
      secretary: "公司秘书",
      virtual: "虚拟办公室",
      cowork: "共享工位",
      serviced: "实体办公室",
      visit: "预约参观",
    },
    timeSlots: {
      morning: "上午",
      afternoon: "下午",
      evening: "傍晚",
    },
    timeSlotPlaceholder: "请选择时段",
  },
  servicesPage: {
    label: "公司服务",
    title: "注册、秘书与合规，先备妥起点。",
    intro:
      "看视界协助在香港成立公司，并可担任法定秘书、处理年度申报，亦可配对注册地址。如需办公空间，可从商务地址升级到共享工位或独立房间。",
    formationTitle: "公司注册",
    formationBody:
      "协助准备注册文件，向公司注册处提交成立申请，并可衔接后续秘书与商务地址。",
    secretaryTitle: "公司秘书",
    secretaryBody: "担任法定秘书，协助年度申报等常规合规事项，可与注册地址一并安排。",
    pricingTitle: "套餐对照",
    pricingBody: "比对成立公司、秘书服务与商务地址的范围。政府费用另计，本页不列价目。",
    linkFormation: "了解公司注册",
    linkSecretary: "了解公司秘书",
    linkPricing: "查看套餐对照",
  },
  formationPage: {
    label: "公司注册",
    title: "在香港成立公司。",
    intro:
      "成立香港有限公司，是开展业务的起点。我们协助准备注册文件并向公司注册处提交申请，亦可按需要配对注册地址与后续秘书服务。",
    caveat:
      "我们不在此承诺特定审批时限。实际进度视文件是否完备，以及主管机构的处理时间而定。",
    stepsTitle: "办理路径",
    steps: [
      {
        title: "了解需要",
        body: "先厘清公司用途、董事与股东安排，以及是否需要同时配置商务地址或秘书服务。",
      },
      {
        title: "准备文件",
        body: "协助整理并核对注册所需资料，避免因资料不全而往返补件。",
      },
      {
        title: "提交申请",
        body: "向公司注册处提交成立申请，并跟进申请过程中的补充要求。",
      },
      {
        title: "衔接合规与办公",
        body: "获发注册证明后，可接续法定秘书、商务地址，再按需要升级到工位或独立房间。",
      },
    ],
    includeTitle: "通常包含",
    includes: [
      "成立香港有限公司的申请协助",
      "准备并核对注册文件",
      "向公司注册处提交申请并跟进",
    ],
    excludeTitle: "通常不包含",
    excludes: [
      "政府费用（另计）",
      "银行开户",
      "签证、许可或牌照申请",
      "核数与税务申报",
    ],
  },
  secretaryPage: {
    label: "公司秘书",
    title: "担任法定秘书，跟进常规合规。",
    intro:
      "香港注册公司须有法定秘书。我们可担任此职，并协助处理年度申报等常规合规事项。亦可与商务地址、虚拟办公室一并安排。",
    includeTitle: "通常包含",
    includes: [
      "担任公司法定秘书",
      "年度申报的提醒与提交协助",
      "法定记录备存的常规提醒",
    ],
    excludeTitle: "通常不包含",
    excludes: [
      "政府费用（另计）",
      "核数",
      "利得税及其他税务申报",
      "诉讼、争议或非常规法律事务",
    ],
    note: "实际服务范围以报价确认为准。如需同时成立公司或配置商务地址，可在套餐对照中查看组合方式。",
  },
  pricingPage: {
    label: "套餐对照",
    title: "先看范围，再获取报价。",
    intro:
      "以下为服务范围对照，方便选择起点。本页不列价目，政府费用另计，实际范围与费用以报价为准。",
    disclaimer: "此处没有公开价目。申请套餐会进入留资表，并预先填入对应服务类型。",
    forWhom: "适合",
    includes: "包含",
    excludes: "不包含",
    plans: {
      formation: {
        name: "公司成立",
        forWhom: "准备在香港成立公司的客户",
        includes: [
          "成立香港有限公司的申请协助",
          "准备并核对注册文件",
          "向公司注册处提交并跟进",
        ],
        excludes: ["政府费用", "法定秘书年度服务", "商务地址", "核数与税务"],
      },
      secretary: {
        name: "公司秘书（年度）",
        forWhom: "已成立或即将成立、需要法定秘书的公司",
        includes: [
          "担任法定秘书",
          "年度申报提醒与提交协助",
          "法定记录的常规提醒",
        ],
        excludes: ["政府费用", "公司成立申请", "核数与税务", "工位或独立房间"],
      },
      bundled: {
        name: "成立＋秘书＋商务地址",
        forWhom: "希望一次备妥合规起点的客户",
        includes: [
          "公司成立申请协助",
          "年度秘书服务",
          "商务地址作注册及营运用途",
        ],
        excludes: ["政府费用", "共享工位或独立房间", "核数与税务"],
      },
    },
  },
  workspacesPage: {
    label: "办公空间",
    title: "虚拟、共享、实体，三种入驻方式。",
    intro:
      "先有商务地址，再按需要使用共享工位或独立房间。三条路径可以按阶段升级，不必一次租定。",
    upgradeTitle: "由地址到入驻",
    upgradeBody:
      "许多客户先以虚拟办公室完成注册与日常商务往来，团队需要坐班时再使用共享工位，或升级到可上锁的独立房间。",
    inventoryNote:
      "楼盘、房型与实景将按实际库存更新。目前提供总览与升级说明，空间图为抽象示意，不做可预订的房型日历，也不列出尚未确认的楼盘名称或地址。",
    linkVirtual: "了解虚拟办公室",
    linkCowork: "了解共享工位",
    linkServiced: "了解实体办公室",
  },
  virtualPage: {
    label: "虚拟办公室",
    title: "先设立商务地址。",
    intro:
      "以商务地址配合公司注册与秘书服务，作为在港营运的起点。无需先租工位或独立房间。",
    points: [
      "可用作公司注册及日常商务往来的地址安排",
      "可与公司成立、法定秘书一并规划",
      "之后可按需要升级到共享工位或独立房间",
    ],
    upgrade: "当团队需要到场办公时，再查看共享工位或实体／服务式办公室即可。",
  },
  coworkPage: {
    label: "共享工位",
    title: "需要坐班时，再使用工位。",
    intro:
      "偶尔或日常到场工作时，使用共享工作空间，不必先租下独立房间。可与商务地址一并安排。",
    points: [
      "适合需要弹性到场的小团队或个人",
      "无需一开始即承担独立房间的租期",
      "团队成长后，可再升级到服务式办公室",
    ],
    upgrade: "欢迎预约参观，了解环境与入驻方式。空间画面为示意，并非特定楼盘实景。",
  },
  servicedPage: {
    label: "实体／服务式办公室",
    title: "独立房间，就绪即可办公。",
    intro:
      "可上锁的独立房间，灵活租期，配套齐备即可使用。适合需要固定、可关门办公的团队。",
    points: [
      "独立房间，可上锁使用",
      "灵活租期，按实际需要商议",
      "可与公司秘书、商务地址等服务一并安排",
    ],
    upgrade: "欢迎预约参观或获取报价。楼盘与房型将于有实际库存时更新，本页不列出未确认的大厦或地址。",
  },
  aboutPage: {
    label: "关于我们",
    title: "法定主体与牌照",
    intro:
      "看视界香港有限公司为在香港经营的公司，提供注册与秘书服务，以及虚拟、共享与实体办公空间。",
    brandTitle: "两条业务，同一条路径",
    brandBody:
      "看视界把公司服务与办公空间写在一起：先把合规备妥，再按阶段从商务地址升级到工位或独立房间。我们不在此叙述成立年代、客户数量或评价。",
    entitiesTitle: "营运主体",
    alsoNote: "页脚亦列明以下相关公司：",
    complianceTitle: "牌照与合规",
    complianceBody:
      "看视界香港有限公司为持牌信托或公司服务提供者，牌照号码 TC010670。如需核对资格，请以主管机构公示为准。",
  },
  contactPage: {
    label: "联络",
    title: "告诉我们您的需要。",
    intro:
      "请选择服务类型并留下联络方式。如有意向地区或套餐，也可以一并注明。提交后会写入本站收件箱，本期不会自动发信。",
    noChannels: "电话、电邮与即时通讯等联络方式确认后，会在本页更新。目前请通过表单留下资料。",
    phoneLabel: "电话",
    emailLabel: "电邮",
    whatsappLabel: "WhatsApp",
    hoursLabel: "办公时间",
  },
  visitPage: {
    label: "预约参观",
    title: "预约了解办公空间。",
    intro:
      "欢迎预约参观共享工位或实体／服务式办公室。日期与时段为偏好，实际安排会再确认。提交后会写入本站收件箱，本期不会自动发信。",
  },
  legalPage: {
    privacyTitle: "隐私政策",
    termsTitle: "使用条款",
    placeholder: "本页为版式占位。",
    privacyBody:
      "完整的隐私政策将于上线前经法律审阅后刊出。此处不提供可能不准确的完整法律文本。",
    termsBody:
      "完整的使用条款将于上线前经法律审阅后刊出。此处不提供可能不准确的完整法律文本。",
  },
  notFoundPage: {
    title: "找不到此页。",
    body: "链接可能已更改，或页面不存在。您可以回到首页，或改看公司服务与办公空间。",
  },
  subnav: {
    servicesOverview: "公司服务总览",
    workspacesOverview: "办公空间总览",
  },
};

export const en: Dictionary = {
  meta: {
    siteName: "KanScope",
    titleTemplate: "%s | KanScope",
    home: {
      title: "KanScope | Company services and workspaces in Hong Kong",
      description:
        "Kanscope (Hong Kong) Limited provides company formation and company secretarial services, together with virtual, coworking and serviced offices.",
    },
    services: {
      title: "Company services",
      description:
        "Company formation, statutory company secretary and annual return support in Hong Kong, with an optional registered office address.",
    },
    companyFormation: {
      title: "Company formation",
      description:
        "Support for incorporating a Hong Kong company, preparing documents and filing with the Companies Registry, with optional secretarial services and a business address.",
    },
    companySecretary: {
      title: "Company secretary",
      description:
        "Act as statutory company secretary for a Hong Kong company and assist with routine compliance such as the annual return.",
    },
    pricing: {
      title: "Plans",
      description:
        "A scope comparison of company formation, company secretary and business address services. Government fees are extra. No prices are listed; please request a quote.",
    },
    workspaces: {
      title: "Workspaces",
      description:
        "Virtual office, coworking desks and serviced offices. Start with a business address, then upgrade to a desk or a private room when you need one.",
    },
    virtualOffice: {
      title: "Virtual office",
      description:
        "A business address alongside company formation and secretarial services — a starting point for operating in Hong Kong, with a path to a desk or a private room later.",
    },
    coworking: {
      title: "Coworking",
      description:
        "A shared workspace when you need to come in occasionally or every day, without taking a private room first.",
    },
    servicedOffice: {
      title: "Serviced office",
      description:
        "A lockable private room on a flexible term, ready to use. Book a visit or request a quote.",
    },
    about: {
      title: "About us",
      description:
        "Kanscope (Hong Kong) Limited is a licensed trust or company service provider, licence no. TC010670, offering company services and workspaces.",
    },
    contact: {
      title: "Contact",
      description:
        "Tell us what you need and leave your details. A submission is stored in this site’s inbox. This phase does not send email automatically.",
    },
    visit: {
      title: "Book a visit",
      description:
        "Book a visit to see a coworking desk or a serviced office. Share a preferred date and time; we will confirm arrangements separately.",
    },
    privacy: {
      title: "Privacy policy",
      description:
        "Placeholder for KanScope’s privacy policy. The full text will be published after legal review, before launch.",
    },
    terms: {
      title: "Terms of use",
      description:
        "Placeholder for KanScope’s terms of use. The full text will be published after legal review, before launch.",
    },
    notFound: {
      title: "Page not found",
      description: "The page you are looking for does not exist, or the link has changed.",
    },
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Primary",
    footerNav: "Footer",
    lang: "Language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    spaceVirtual: "Abstract geometric illustration of a virtual office, schematic only",
    spaceCowork: "Abstract geometric illustration of a coworking desk, schematic only",
    spaceServiced: "Abstract geometric illustration of a serviced office, schematic only",
  },
  nav: {
    services: "Company services",
    workspaces: "Workspaces",
    about: "About",
    contact: "Contact",
    visit: "Book a visit",
    quote: "Get a quote",
  },
  footer: {
    privacy: "Privacy policy",
    terms: "Terms of use",
    copyright: `© ${siteConfig.copyrightYear} ${siteConfig.legalNameEn}`,
    license: "Licensed Trust or Company Service Provider",
    licenseNumberLabel: "Licence no.",
  },
  legal: {
    ...legalShared,
    entityLocal: siteConfig.legalNameZhHant,
    alsoLocal: siteConfig.alsoNameZhHant,
    licenseType: "Licensed Trust or Company Service Provider",
    entityLabel: "Legal entity",
    qualificationLabel: "Qualification",
    licenseLabel: "Licence no.",
  },
  common: {
    demoBadge: "Schematic",
    govFeesExtra: "Government fees not included",
    getQuote: "Get a quote",
    applyPlan: "Apply for this plan",
    bookVisit: "Book a visit",
    viewServices: "View company services",
    viewWorkspaces: "View workspaces",
    viewPricing: "Compare plans",
    backHome: "Back to home",
    learnMore: "Learn more",
    contactHint:
      "Phone, email and messaging details will appear here once confirmed. For now, please leave your details in the form.",
  },
  home: {
    kicker: "Company services　and　workspaces",
    titleLine1: "Set up a company in Hong Kong,",
    titleLine2: "and settle its office too.",
    leadBefore: "KanScope provides company formation and company secretarial services, together with ",
    leadHighlight1: "virtual, coworking and serviced offices.",
    leadMid: "Get compliance in place first, then upgrade to a desk or a ",
    leadHighlight2: "private room when you need one.",
    ctaServices: "View company services",
    ctaWorkspaces: "View workspaces",
    servicesLabel: "What we offer",
    servicesTitle: "Three paths, join at the point you need.",
    servicesIntroBefore: "Company services and workspaces sit on the same path.",
    servicesIntroHighlight: "Virtual, coworking and serviced offices",
    servicesIntroAfter: "can be added in stages — you do not have to take a room on day one.",
    card1Title: "Formation and company secretary",
    card1Body:
      "Incorporate a Hong Kong company, act as statutory secretary, handle the annual return, and pair a registered office address if needed.",
    card1Link: "Explore company services",
    card2Title: "Coworking and virtual office",
    card2BodyBefore: "Start with a business address and a shared desk, then ",
    card2BodyHighlight: "upgrade the space as the team grows.",
    card2Link: "View virtual and coworking",
    card3Title: "Serviced office",
    card3BodyBefore: "A private room on a flexible term, fitted and ready to ",
    card3BodyHighlight: "use.",
    card3Link: "View serviced offices",
    aboutLabel: "About us",
    aboutTitle: "Legal entity and licence",
    aboutIntro:
      "Kanscope (Hong Kong) Limited is a company operating in Hong Kong. It provides formation and company secretarial services, as well as virtual, coworking and serviced offices.",
    workspacesLabel: "Workspaces",
    workspacesTitleLine1: "Virtual, coworking, private —",
    workspacesTitleLine2: "three ways to settle in.",
    workspacesIntro:
      "Start with a business address, then use a shared desk or a private room when you need one. Centres and room types will be updated from actual inventory.",
    typeVirtual: "Virtual office",
    typeCowork: "Coworking desk",
    typeServiced: "Serviced office",
    spaceVirtualTitle: "Virtual office",
    spaceVirtualBody:
      "A business address alongside company formation and secretarial services — a starting point for operating in Hong Kong.",
    spaceCoworkTitle: "Coworking desk",
    spaceCoworkBodyBefore:
      "When you need to come in occasionally or every day, use a shared workspace without taking a ",
    spaceCoworkBodyHighlight: "private room first.",
    spaceServicedTitle: "Serviced office",
    spaceServicedBodyBefore: "A lockable private room on a flexible term, fitted and ready to ",
    spaceServicedBodyHighlight: "work from.",
    spaceNote:
      "The images above are layout schematics in abstract geometry. They are not photographs of a KanScope centre, and they are not a room inventory.",
    contactLabel: "Contact",
    contactTitle: "Tell us what you need.",
    contactIntro:
      "Choose a service and leave your details, and we will come back with the next step. A submission is stored in this site’s inbox. This phase does not send email automatically.",
  },
  form: {
    serviceType: "Service type",
    name: "Name",
    email: "Email",
    phone: "Phone",
    interest: "Preferred area or plan",
    interestPlaceholder: "If you have a plan or area in mind, note it here",
    message: "Message",
    date: "Preferred visit date",
    timeSlot: "Preferred time",
    submit: "Submit enquiry",
    note: "A submission is stored in this site’s inbox for an administrator to review. This phase does not send email automatically.",
    noteShort: "Stored in the inbox — no automatic email",
    required: "Required",
    successTitle: "Your enquiry has been received.",
    successBody:
      "We have received your enquiry and stored it in this site’s inbox. An administrator will reply using the contact details you left. This phase does not send an automatic confirmation email.",
    sendAnother: "Write another",
    errorService: "Please choose at least one service type.",
    errorName: "Please enter your name.",
    errorEmail: "Please enter a valid email address.",
    errorPhone: "Please enter a phone number.",
    unavailable: "This public preview cannot submit the form. The enquiry was not recorded, and no email was sent.",
    services: {
      formation: "Company formation",
      secretary: "Company secretary",
      virtual: "Virtual office",
      cowork: "Coworking",
      serviced: "Serviced office",
      visit: "Book a visit",
    },
    timeSlots: {
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
    },
    timeSlotPlaceholder: "Select a time",
  },
  servicesPage: {
    label: "Company services",
    title: "Formation, secretary and compliance — start on solid ground.",
    intro:
      "KanScope helps you incorporate in Hong Kong, can act as statutory company secretary, assists with the annual return, and can pair a registered office address. If you need a workspace, you can move from a business address to a shared desk or a private room.",
    formationTitle: "Company formation",
    formationBody:
      "Help preparing incorporation documents, filing with the Companies Registry, and handing on to secretarial services and a business address.",
    secretaryTitle: "Company secretary",
    secretaryBody:
      "Act as statutory secretary and assist with routine compliance such as the annual return, which can be arranged with a registered office address.",
    pricingTitle: "Plans",
    pricingBody:
      "Compare the scope of formation, secretarial services and a business address. Government fees are extra. No prices are listed here.",
    linkFormation: "About company formation",
    linkSecretary: "About company secretary",
    linkPricing: "Compare plans",
  },
  formationPage: {
    label: "Company formation",
    title: "Incorporate in Hong Kong.",
    intro:
      "Forming a Hong Kong limited company is the starting point for doing business here. We help prepare the incorporation documents and file them with the Companies Registry, and can pair a business address and ongoing secretarial services if you need them.",
    caveat:
      "We do not promise a set approval time on this page. Timing depends on whether the documents are complete, and on the processing time of the authority.",
    stepsTitle: "How it proceeds",
    steps: [
      {
        title: "Understand what you need",
        body: "Clarify the company’s purpose, directors and shareholders, and whether a business address or secretarial service should be arranged at the same time.",
      },
      {
        title: "Prepare the documents",
        body: "Help gather and check the information required for incorporation, so incomplete filings can be avoided.",
      },
      {
        title: "File the application",
        body: "Submit the incorporation application to the Companies Registry and follow up on any further requests.",
      },
      {
        title: "Connect compliance and workspace",
        body: "Once the certificate of incorporation is issued, statutory secretary and a business address can follow, with a desk or a private room added later if needed.",
      },
    ],
    includeTitle: "Typically included",
    includes: [
      "Support for incorporating a Hong Kong limited company",
      "Preparation and review of incorporation documents",
      "Filing with the Companies Registry and follow-up",
    ],
    excludeTitle: "Typically not included",
    excludes: [
      "Government fees (charged separately)",
      "Bank account opening",
      "Visa, permit or licence applications",
      "Audit and tax filings",
    ],
  },
  secretaryPage: {
    label: "Company secretary",
    title: "A statutory secretary, for routine compliance.",
    intro:
      "A Hong Kong company must have a company secretary. We can take on that role and assist with routine compliance such as the annual return. This can be arranged together with a business address or virtual office.",
    includeTitle: "Typically included",
    includes: [
      "Acting as the company’s statutory secretary",
      "Reminders and filing support for the annual return",
      "Routine reminders for statutory records",
    ],
    excludeTitle: "Typically not included",
    excludes: [
      "Government fees (charged separately)",
      "Audit",
      "Profits tax and other tax filings",
      "Litigation, disputes or non-routine legal work",
    ],
    note: "The confirmed scope is set out in a quote. If you also need incorporation or a business address, the plans page shows how these can be combined.",
  },
  pricingPage: {
    label: "Plans",
    title: "Compare the scope, then request a quote.",
    intro:
      "This is a comparison of service scope, to help you choose a starting point. No prices are listed. Government fees are extra. Confirmed scope and fees are set out in a quote.",
    disclaimer:
      "There is no public price list here. Applying for a plan opens the enquiry form with the matching service type already selected.",
    forWhom: "Best for",
    includes: "Included",
    excludes: "Not included",
    plans: {
      formation: {
        name: "Company formation",
        forWhom: "Clients preparing to incorporate in Hong Kong",
        includes: [
          "Support for incorporating a Hong Kong limited company",
          "Preparation and review of incorporation documents",
          "Filing with the Companies Registry and follow-up",
        ],
        excludes: [
          "Government fees",
          "Annual company secretary service",
          "Business address",
          "Audit and tax",
        ],
      },
      secretary: {
        name: "Company secretary (annual)",
        forWhom: "Companies already formed, or about to be formed, that need a statutory secretary",
        includes: [
          "Acting as statutory secretary",
          "Annual return reminders and filing support",
          "Routine reminders for statutory records",
        ],
        excludes: [
          "Government fees",
          "Incorporation filing",
          "Audit and tax",
          "A desk or a private room",
        ],
      },
      bundled: {
        name: "Formation + secretary + business address",
        forWhom: "Clients who want a complete compliance starting point in one step",
        includes: [
          "Support for the incorporation filing",
          "Annual company secretarial service",
          "A business address for registration and operations",
        ],
        excludes: [
          "Government fees",
          "A coworking desk or private room",
          "Audit and tax",
        ],
      },
    },
  },
  workspacesPage: {
    label: "Workspaces",
    title: "Virtual, coworking, private — three ways to settle in.",
    intro:
      "Start with a business address, then use a shared desk or a private room when you need one. The three paths can be added in stages; you do not have to take a room on day one.",
    upgradeTitle: "From an address to a seat",
    upgradeBody:
      "Many clients begin with a virtual office for incorporation and day-to-day business correspondence, then use a shared desk when the team needs to come in, or move up to a lockable private room.",
    inventoryNote:
      "Centres, room types and photographs will be updated from actual inventory. For now this site offers an overview and an upgrade path. The space graphics are abstract schematics. There is no bookable room calendar, and no unconfirmed building names or addresses are listed.",
    linkVirtual: "About virtual offices",
    linkCowork: "About coworking",
    linkServiced: "About serviced offices",
  },
  virtualPage: {
    label: "Virtual office",
    title: "Start with a business address.",
    intro:
      "A business address alongside company formation and secretarial services — a starting point for operating in Hong Kong, without taking a desk or a private room first.",
    points: [
      "Can be arranged as an address for company registration and day-to-day business use",
      "Can be planned together with incorporation and a statutory secretary",
      "You can later upgrade to a coworking desk or a private room",
    ],
    upgrade:
      "When the team needs to work on site, look at coworking desks or a serviced office.",
  },
  coworkPage: {
    label: "Coworking",
    title: "Take a desk when you need to come in.",
    intro:
      "Use a shared workspace when you work on site occasionally or every day, without leasing a private room first. It can be arranged together with a business address.",
    points: [
      "Suited to individuals or small teams who need to come in flexibly",
      "No need to take on a private-room term from the outset",
      "As the team grows, you can move up to a serviced office",
    ],
    upgrade:
      "You are welcome to book a visit and see how settling in would work. The space graphic is a schematic, not a photograph of a particular centre.",
  },
  servicedPage: {
    label: "Serviced office",
    title: "A private room, ready to work from.",
    intro:
      "A lockable private room on a flexible term, fitted and ready to use. Suited to teams that need a fixed, closeable office.",
    points: [
      "A private room that can be locked",
      "Flexible terms, discussed against what you actually need",
      "Can be arranged together with company secretarial services and a business address",
    ],
    upgrade:
      "Book a visit or request a quote. Centres and room types will be updated when inventory is confirmed. This page does not list unconfirmed buildings or addresses.",
  },
  aboutPage: {
    label: "About us",
    title: "Legal entity and licence",
    intro:
      "Kanscope (Hong Kong) Limited is a company operating in Hong Kong. It provides formation and company secretarial services, as well as virtual, coworking and serviced offices.",
    brandTitle: "Two lines of work, one path",
    brandBody:
      "KanScope places company services and workspaces on the same path: get compliance in place first, then move from a business address to a desk or a private room in stages. We do not recite a founding year, a client count, or testimonials here.",
    entitiesTitle: "Operating entities",
    alsoNote: "The footer also lists this related company:",
    complianceTitle: "Licence and compliance",
    complianceBody:
      "Kanscope (Hong Kong) Limited is a licensed trust or company service provider, licence no. TC010670. Please rely on the authority’s public register if you need to verify the qualification.",
  },
  contactPage: {
    label: "Contact",
    title: "Tell us what you need.",
    intro:
      "Please choose a service type and leave your details. If you have an area or a plan in mind, you can note that too. A submission is stored in this site’s inbox. This phase does not send email automatically.",
    noChannels:
      "Phone, email and messaging details will be updated on this page once they are confirmed. For now, please leave your details in the form.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    hoursLabel: "Office hours",
  },
  visitPage: {
    label: "Book a visit",
    title: "Book a visit to a workspace.",
    intro:
      "You are welcome to book a visit to a coworking desk or a serviced office. The date and time are preferences; arrangements will be confirmed separately. A submission is stored in this site’s inbox. This phase does not send email automatically.",
  },
  legalPage: {
    privacyTitle: "Privacy policy",
    termsTitle: "Terms of use",
    placeholder: "This page is a layout placeholder.",
    privacyBody:
      "The full privacy policy will be published after legal review, before launch. A complete legal text that may be inaccurate is not provided here.",
    termsBody:
      "The full terms of use will be published after legal review, before launch. A complete legal text that may be inaccurate is not provided here.",
  },
  notFoundPage: {
    title: "This page could not be found.",
    body: "The link may have changed, or the page does not exist. You can return home, or look at company services and workspaces instead.",
  },
  subnav: {
    servicesOverview: "All company services",
    workspacesOverview: "All workspaces",
  },
};

const dictionaries: Record<Locale, Dictionary> = {
  "zh-HK": zhHK,
  sc: zhCN,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? zhHK;
}
