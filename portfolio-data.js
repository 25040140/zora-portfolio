const sections = [
  {
    title: '教育背景',
    category: 'Education',
    range: '硕士已毕业',
    entries: [
      {
        dates: '2025.09 入学',
        title: '伦敦艺术大学（UAL）',
        role: 'Creative Computing Institute · Internet Equalities 硕士 · 已毕业',
        images: window.educationPhotos?.ual,
        summary: '关注数字平台、算法管理和技术公平。通过桌面研究、信息分析与网页原型，探索数字产品中的用户体验问题。'
      },
      {
        dates: '2018.09 – 2022.07',
        title: '北海艺术设计学院',
        role: '视觉传达设计本科',
        images: window.educationPhotos?.beihai,
        summary: '学习品牌传播、信息设计、商业视觉、数字图形与包装设计。'
      }
    ]
  },
  {
    title: '工作经历',
    category: 'Experience',
    range: '2022 – 2024',
    entries: [
      {
        dates: '2022.11 – 2024.06',
        title: '池州南门广告公司',
        role: '平面设计师 · 安徽池州',
        summary: '与客户沟通需求，设计海报、标识、信息展板和印刷物料，跟进从初稿、修改到印刷安装的交付流程。'
      },
      {
        dates: '2022.02 – 2022.11',
        title: 'H&M',
        role: '销售顾问 · 北京',
        summary: '为顾客提供商品选择、尺码及搭配建议，与团队协作完成商品整理、陈列维护和库存处理。'
      }
    ]
  },
  {
    title: '项目与组织',
    category: 'Projects & Activities',
    range: '2019 – 2026',
    entries: [
      {
        dates: '2026',
        title: 'Rider Voice',
        role: '硕士毕业项目 · 数字平台研究与产品概念原型',
        summary: '基于文献与公开资料，为外卖骑手设计低保真网页原型，用虚构数据演示记录工时与报酬、整理配送事件和导出记录的流程。'
      },
      {
        dates: '2023',
        title: '中国邮政池州分公司标准化视觉形象',
        role: '商业项目 · 池州南门广告公司',
        summary: '参与池州邮政示范自提点和揽投部的视觉形象更新，负责相关物料的设计制作与文件调整。项目已交付，物料经审核后在相关站点安装使用。'
      },
      {
        dates: '2022',
        title: '「重庆有礼」主题礼品包装',
        role: '本科毕业设计',
        summary: '从地域文化和礼品传播场景出发，完成视觉概念、图形语言、包装结构及系列展示方案。'
      },
      {
        dates: '2020.06 – 2022.07',
        title: '广西区域食品品牌形象与包装设计',
        role: '大学生创新创业训练计划',
        summary: '参与市场和受众研究，协作设计品牌形象、包装盒、标签和图形元素，并依据评审反馈完善提案。'
      },
      {
        dates: '2019.09 – 2022.06',
        title: '视觉设计社团',
        role: '负责人',
        summary: '组织设计培训和交流活动，协调校园出版物、活动及展览的视觉设计任务。'
      },
      {
        dates: '2021.03 – 2021.05',
        title: '全国大学生平面设计竞赛',
        role: '参赛者',
        summary: '根据竞赛命题完成设计概念和提交材料，参与作品交流。'
      }
    ]
  }
];

const bookInteriorGalleries = [
  ['Ming', '《明》', ['拼贴内页', '对话与人物剪影', '世界避孕日', '避孕环', '照护与母职', '母亲话语拼贴', '女性主题', '生育与身体', '健康与责任', '责任对话', '翻阅侧面']],
  ['An', '《暗》', ['你到底还要怎样啊', 'I do not want to', '结扎与避孕药话语', 'Yes No Maybe', 'Ligation']]
].map(([filePrefix, book, captions]) => ({
  title: `${book}内页`,
  images: captions.map((caption, index) => ({
    src: `assets/projects/ming-an/interiors/${filePrefix}_${String(index + 1).padStart(2, '0')}_Interior.webp`,
    alt: `${book}内页展示：${caption}`,
    caption
  }))
}));

const cycleOfDesireGalleries = [
  ['装置与织物', [
    ['installation-alternate', '黄色织物铺在金色和黑白盒体之间的另一种陈列', '装置陈列方案'],
    ['fabric-samples', '并排摆放的彩色、黑白织物与深色样片', '织物样本']
  ]],
  ['拼贴海报', [
    ['collage-poster-01', '手部、人物和物件叠置在绿红色为主的画面中', '拼贴海报 01'],
    ['collage-poster-02', '以橙色和黄色为主的手部与物件拼贴', '拼贴海报 02'],
    ['collage-poster-03', '红色背景上由彩色方格组成的球体，底部有手的图像', '拼贴海报 03'],
    ['collage-poster-04', '黄色背景上的人物、手部与几何碎片拼贴', '拼贴海报 04']
  ]],
  ['图案生成', [
    ['touchdesigner-nodes', 'TouchDesigner 中连接多张图像的节点网络', 'TouchDesigner 节点'],
    ['touchdesigner-pattern', '软件界面中由密集的彩色块构成的图案', '生成图案样本']
  ]],
  ['盒体试样', [
    ['box-checkerboard', '黑白棋盘格与白色表面组合的立方体', '黑白棋盘格盒体'],
    ['box-checkerboard-colour', '黑白棋盘格与彩色拼贴图案组合的立方体', '棋盘格与彩色图案盒体']
  ]]
].map(([title, entries]) => ({
  title,
  images: entries.map(([file, alt, caption]) => ({
    src: `assets/projects/cycle-of-desire/${file}.webp`, alt, caption
  }))
}));

const postalGalleries = [
  ['站点门头', [
    ['pailou-storefront', '牌楼站点入口上方安装的综合便民服务站招牌', '牌楼站点 · 铝扣条门头与 PVC 字'],
    ['service-point-banner', '高坦综合服务点的绿色喷绘门头', '综合服务点 · 喷绘门头']
  ]],
  ['室内标识与展板', [
    ['service-notice-board', '服务站内安装的绿白公告栏', '便民服务公告栏 · PVC 展板与插袋'],
    ['cashier-sign', '墙面上的绿色收银区标牌', '收银区标识'],
    ['indoor-wall-graphics', '货架上方的绿色环墙展板', '室内上墙展板'],
    ['qingyang-display', '青阳站点墙面的红框信息展板', '青阳站点 · 开启式边框展板']
  ]]
].map(([title, entries]) => ({
  title,
  images: entries.map(([file, alt, caption]) => ({
    src: `assets/projects/postal/${file}.webp`, alt, caption
  }))
}));

const caseDetails = {
  'mood-delayed': {
    title: '情绪滞后',
    role: 'Mood Delayed · 视觉识别与互动装置',
    paragraphs: [
      '以航班延误比喻情绪滞后，构建虚构航空品牌 Mood Airlines。项目将航班信息屏、登机牌、行李标签和行李推车组合成一件互动装置。'
    ],
    images: [
      ['00_main', '带有航班信息与票据的绿色装置', '品牌与装置主视觉'],
      ['01_installation', '航旅主题互动装置全景', '装置整体'],
      ['02_ticket_detail', '装置上的票据和标签近照', '情绪票据与行李标签'],
      ['03_handheld_application', '可手持的票据与证件夹', '票据与证件夹应用'],
      ['04_interaction_scene', '互动装置的现场使用照片', '现场互动']
    ],
    galleries: [{ title: '设计过程', images: window.moodProcessImages ?? [] }]
  },
  'ming-an': {
    title: '明 / 暗',
    role: '书籍设计',
    paragraphs: [
      '围绕生育、避孕与家庭期待展开的双册书籍设计。两册借助中英文字、图像拼贴和对比色并置不同声音，呈现个人选择与社会期待之间的张力。'
    ],
    images: [
      ['00_main', '两册书的封面和翻开的成品', '书籍成品'],
      ['01_bright_cover_spread', '《明》的封面与跨页', '《明》封面与内页'],
      ['02_dark_cover_spread', '《暗》的封面与跨页', '《暗》封面与内页'],
      ['03_bright_editorial', '《明》的编辑设计画面', '《明》内页编排'],
      ['04_dark_editorial', '《暗》的编辑设计画面', '《暗》内页编排']
    ],
    galleries: bookInteriorGalleries
  },
  'cycle-of-desire': {
    title: '欲望循环',
    role: 'The Cycle of Desire · 视觉实验与装置',
    paragraphs: [
      '以欲望的循环为主题，将重复、交叠的色块从平面图案延伸到织物和盒体，再把不同大小的盒体与织物组合成空间装置。'
    ],
    images: [
      ['00_main', '彩色织物上排列着不同图案的盒体', '装置主视觉'],
      ['01_final_installation', '盒体与织物组合的安装全景', '成品装置'],
      ['02_colour_cube', '彩色图案盒体近照', '彩色盒体'],
      ['03_woven_pattern_cube', '带交织图案的盒体近照', '交织图案盒体'],
      ['04_weaving_process', '交织图案的织物制作示意', '织物制作过程']
    ],
    galleries: cycleOfDesireGalleries
  },
  postal: {
    title: '中国邮政池州分公司标准化视觉形象',
    role: '商业项目 · 池州南门广告公司 · 已交付',
    paragraphs: [
      '中国邮政池州分公司的站点视觉更新项目已实际交付，相关物料经审核后已在示范自提点和揽投部安装投入使用。我参与了门头、收银区标识、公告栏和室内展板的设计制作与交付。'
    ],
    images: [
      ['chizhou-storefront', '池州服务站安装后的绿色门头，可见中国邮政标识和服务站名称', '池州综合便民服务站 · 铝板门头与 PVC 字']
    ],
    galleries: postalGalleries
  },
  scorned: {
    title: 'SCORNED',
    role: '像素游戏界面设计',
    paragraphs: [
      '用像素角色、平台场景和紫色界面元素建立一套游戏视觉。作品展示了从开始、选关、游玩到结算的五个界面状态。'
    ],
    images: [
      ['00_main', 'SCORNED 标题和像素角色出现在游戏主界面', '游戏主界面'],
      ['01_start_screen', '像素平台场景中的开始提示', '开始画面'],
      ['02_level_select', '带关卡预览和进入按钮的选择画面', '关卡入口'],
      ['03_gameplay', '角色与障碍分布在不同高度的平台上', '关卡画面'],
      ['04_result_screen', '显示星级和得分的结算界面', '结算画面']
    ]
  }
};
