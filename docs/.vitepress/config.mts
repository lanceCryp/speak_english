import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Speak 英语学习笔记',
  description: '基于 CEFR 欧标等级的 Speak 英语口语学习笔记（A1-B2）',
  base: '/speak_english/',

  markdown: {
    config: (md) => {
      // IPA 音标高亮：在 core 阶段后处理 token 流，把 /ˈtʃɪli/ 这类音标拆为 <span class="ipa">，不改源文件。
      // 注意：不能用 inline.ruler——text 规则排在首位且 '/' 非其终止符，会先吞掉整段文本，自定义规则轮不到。
      const IPA_RE = /^\/[^/\n]{1,48}\/$/
      const IPA_CHAR = /[\u00E6\u00F0\u014B\u03B8\u0250-\u02FF]/
      md.core.ruler.push('ipa_highlight', (state: any) => {
        for (const token of state.tokens) {
          if (token.type !== 'inline' || !token.children) continue
          const next: any[] = []
          for (const child of token.children) {
            if (child.type !== 'text') {
              next.push(child)
              continue
            }
            const parts = child.content.split(/(\/[^/\n]{1,48}\/)/)
            for (const part of parts) {
              if (!part) continue
              if (IPA_RE.test(part) && IPA_CHAR.test(part)) {
                const html = new state.Token('html_inline', '', 0)
                html.content = '<span class="ipa">' + part + '</span>'
                next.push(html)
              } else {
                const text = new state.Token('text', '', 0)
                text.content = part
                next.push(text)
              }
            }
          }
          token.children = next
        }
      })
    }
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '词性大全', link: '/速查手册/词性总览' },
      { text: '生词本', link: '/难点单词' }
    ],

    sidebar: [
      {
        text: 'A1 · 基础入门级',
        collapsed: false,
        items: [
          { text: '1. 给出简单的回应', link: '/A1_基础入门级/1_给出简单的回应' },
          { text: '2. Be动词上', link: '/A1_基础入门级/2_Be动词上' },
          { text: '3. Be动词下', link: '/A1_基础入门级/3_Be动词下' },
          { text: '4. 习惯和喜好', link: '/A1_基础入门级/4_习惯和喜好' },
          { text: '5. 你的朋友和兄弟姐妹', link: '/A1_基础入门级/5_你的朋友和兄弟姐妹' },
          { text: '6. 时间、日期和路线', link: '/A1_基础入门级/6_时间、日期和路线' },
          { text: '7. 需要和想要', link: '/A1_基础入门级/7_需要和想要' }
        ]
      },
      {
        text: 'A2 · 初级A',
        collapsed: true,
        items: [
          { text: '1. 过去发生的事', link: '/A2_初级A/1_过去发生的事' },
          { text: '2. 现在发生的事情', link: '/A2_初级A/2_现在发生的事情' },
          { text: '3. 到处走走', link: '/A2_初级A/3_到处走走' },
          { text: '4. 未来的计划', link: '/A2_初级A/4_未来的计划' },
          { text: '5. 与朋友见面', link: '/A2_初级A/5_与朋友见面' },
          { text: '6. 承诺与意图', link: '/A2_初级A/6_承诺与意图' }
        ]
      },
      {
        text: 'A2 · 初级B',
        collapsed: true,
        items: [
          { text: '1. 兴趣与特长', link: '/A2_初级B/1_兴趣与特长' },
          { text: '2. 家乡和学校', link: '/A2_初级B/2_家乡和学校' },
          { text: '3. 日常习惯', link: '/A2_初级B/3_日常习惯' },
          { text: '4. 周末计划', link: '/A2_初级B/4_周末计划' },
          { text: '5. 在餐厅用餐', link: '/A2_初级B/5_在餐厅用餐' },
          { text: '6. 去购物', link: '/A2_初级B/6_去购物' }
        ]
      },
      {
        text: 'B1 · 中级A',
        collapsed: true,
        items: [
          { text: '1. 考虑各种选择', link: '/B1_中级A/1_考虑各种选择' },
          { text: '2. 身体不舒服', link: '/B1_中级A/2_身体不舒服' },
          { text: '3. 看医生与去药房', link: '/B1_中级A/3_看医生与去药房' },
          { text: '4. 出现状况', link: '/B1_中级A/4_出现状况' },
          { text: '5. 家务和杂事', link: '/B1_中级A/5_家务和杂事' },
          { text: '6. 朋友的近况', link: '/B1_中级A/6_朋友的近况' }
        ]
      },
      {
        text: 'B1 · 中级B',
        collapsed: true,
        items: [
          { text: '1. 建议', link: '/B1_中级B/1.建议' },
          { text: '2. 做出决定', link: '/B1_中级B/2.做出决定' },
          { text: '3. 告诫和建议', link: '/B1_中级B/3.告诫和建议' },
          { text: '4. 选择与左右为难', link: '/B1_中级B/4.选择与左右为难' },
          { text: '5. 金钱和支出', link: '/B1_中级B/5.金钱和支出' },
          { text: '6. 计划变更', link: '/B1_中级B/6.计划变更' }
        ]
      },
      {
        text: 'B1 · 中级C',
        collapsed: true,
        items: [
          { text: '1. 经历与遗憾', link: '/B1_中级C/1.经历与遗憾' },
          { text: '2. 期望与现实', link: '/B1_中级C/2.期望与现实' },
          { text: '3. 可能性', link: '/B1_中级C/3.可能性' },
          { text: '4. 冲突与解决方案', link: '/B1_中级C/4.冲突与解决方案' },
          { text: '5. 追忆过去', link: '/B1_中级C/5.追忆过去' },
          { text: '6. 目标与价值观', link: '/B1_中级C/6.目标与价值观' }
        ]
      },
      {
        text: 'B2 · 中高级A',
        collapsed: true,
        items: [
          { text: '1. Connecting With People', link: '/B2_中高级_A/1.ConnectingWithPeople' },
          { text: '2. Interesting Hobbies', link: '/B2_中高级_A/2.InterestingHobbies' },
          { text: '3. Travel Talk', link: '/B2_中高级_A/3.TravelTalk' },
          { text: '4. Movies TV Beyond', link: '/B2_中高级_A/4.MoviesTVBeyond' }
        ]
      },
      {
        text: 'B2 · 中高级B',
        collapsed: true,
        items: [
          { text: '1. Your Travel Style', link: '/B2_中高级_B/1.YourTravelStyle' },
          { text: '2. Your Best Self', link: '/B2_中高级_B/2.YourBestSelf' },
          { text: '3. Speaking Up at Work', link: '/B2_中高级_B/3.SpeakingUpatWork' },
          { text: '4. Exploring New Endeavors', link: '/B2_中高级_B/4.ExploringNewEndeavors' }
        ]
      },
      {
        text: 'C1 · 高级',
        collapsed: true,
        items: [
          { text: '1. Finding a Middle Ground', link: '/C1_高级/1.FindingAMiddleGround' },
          { text: '2. Negotiating', link: '/C1_高级/2.Negotiating' },
          { text: '3. Giving Constructive Feedback', link: '/C1_高级/3.GivingConstructiveFeedback' },
          { text: '4. Making Amends', link: '/C1_高级/4.MakingAmends' }
        ]
      },
      {
        text: '职场沟通入门 · A2',
        collapsed: true,
        items: [
          { text: '1. 职场介绍', link: '/O_A2_职场沟通入门/1.职场介绍' },
          { text: '2. 职场请求', link: '/O_A2_职场沟通入门/2.职场请求' },
          { text: '3. 工作日程安排', link: '/O_A2_职场沟通入门/3.工作日程安排' },
          { text: '4. 与团队达成共识', link: '/O_A2_职场沟通入门/4.与团队达成共识' }
        ]
      },
      {
        text: '商务英语 · B2',
        collapsed: true,
        items: [
          { text: '1. 职场术语精要', link: '/O_B2_商务英语/1.职场术语精要' },
          { text: '2. 会议', link: '/O_B2_商务英语/2.会议' },
          { text: '3. 与同事协作', link: '/O_B2_商务英语/3.与同事协作' },
          { text: '4. 讲演技巧', link: '/O_B2_商务英语/4.讲演技巧' },
          { text: '5. 求职面试与社交', link: '/O_B2_商务英语/5.求职面试与社交' },
          { text: '6. 办公室闲聊', link: '/O_B2_商务英语/6.办公室闲聊' }
        ]
      },
      {
        text: '旅游英语一 · A2',
        collapsed: true,
        items: [
          { text: '1. 人在机场', link: '/O_A2_旅游英语A/1.人在机场' },
          { text: '2. 人在酒店', link: '/O_A2_旅游英语A/2.人在酒店' },
          { text: '3. 旅游观光', link: '/O_A2_旅游英语A/3.旅游观光' },
          { text: '4. 吃吃喝喝', link: '/O_A2_旅游英语A/4.吃吃喝喝' }
        ]
      },
      {
        text: '旅游英语二 · B1',
        collapsed: true,
        items: [
          { text: '1. 餐厅用餐1', link: '/O_A2_旅游英语B/1.餐厅用餐1' },
          { text: '2. 餐厅用餐2', link: '/O_A2_旅游英语B/2.餐厅用餐2' },
          { text: '3. 逛街购物', link: '/O_A2_旅游英语B/3.逛街购物' },
          { text: '4. 和当地人聊天', link: '/O_A2_旅游英语B/4.和当地人聊天' }
        ]
      },
      {
        text: '校园英语一 · B1',
        collapsed: true,
        items: [
          { text: '1. 新学期', link: '/O_B1_校园英语A/1.新学期' },
          { text: '2. 课程和咨询时间', link: '/O_B1_校园英语A/2.课程和咨询时间' },
          { text: '3. 宿舍&用餐', link: '/O_B1_校园英语A/3.宿舍&用餐' },
          { text: '4. 交朋友', link: '/O_B1_校园英语A/4.交朋友' }
        ]
      },
      {
        text: '校园英语二 · B2',
        collapsed: true,
        items: [
          { text: '1. 课堂讨论', link: '/O_B2_校园英语B/1.课堂讨论' },
          { text: '2. 与同学合作', link: '/O_B2_校园英语B/2.与同学合作' },
          { text: '3. 汇报演讲', link: '/O_B2_校园英语B/3.汇报演讲' },
          { text: '4. 新学期', link: '/O_B2_校园英语B/4.新学期' }
        ]
      },
      {
        text: '雅思写作与口语',
        collapsed: false,
        items: [
          { text: '00 · 总览', link: '/雅思写作与口语/00_总览' },
          {
            text: '01 教育类',
            collapsed: true,
            items: [
              { text: 'E1 · 线上教育vs传统课堂', link: '/雅思写作与口语/01_教育类/E1_线上教育vs传统课堂' },
              { text: 'E2 · 大学就业vs通识', link: '/雅思写作与口语/01_教育类/E2_大学就业vs通识' },
              { text: 'E3 · 评估方式是否只能靠考试', link: '/雅思写作与口语/01_教育类/E3_评估方式是否只能靠考试' },
              { text: 'E4 · 低龄儿童电子设备', link: '/雅思写作与口语/01_教育类/E4_低龄儿童电子设备' },
              { text: 'E5 · 寄宿学校利弊', link: '/雅思写作与口语/01_教育类/E5_寄宿学校利弊' },
              { text: 'E6 · 国际交换学习利弊', link: '/雅思写作与口语/01_教育类/E6_国际交换学习利弊' },
              { text: 'E7 · 学校理财教育', link: '/雅思写作与口语/01_教育类/E7_学校理财教育' },
              { text: 'E8 · 老师vsAI', link: '/雅思写作与口语/01_教育类/E8_老师vsAI' }
            ]
          },
          {
            text: '02 科技数字互联网类',
            collapsed: true,
            items: [
              { text: 'T1 · 科技发展vs贫富差距', link: '/雅思写作与口语/02_科技数字互联网类/T1_科技发展vs贫富差距' },
              { text: 'T2 · 人工智能vs就业市场', link: '/雅思写作与口语/02_科技数字互联网类/T2_人工智能vs就业市场' },
              { text: 'T3 · 社交媒体vs青少年心理健康', link: '/雅思写作与口语/02_科技数字互联网类/T3_社交媒体vs青少年心理健康' },
              { text: 'T4 · 网购vs实体店', link: '/雅思写作与口语/02_科技数字互联网类/T4_网购vs实体店' },
              { text: 'T5 · 工业机器人vs人工', link: '/雅思写作与口语/02_科技数字互联网类/T5_工业机器人vs人工' },
              { text: 'T6 · 网络信息真伪', link: '/雅思写作与口语/02_科技数字互联网类/T6_网络信息真伪' },
              { text: 'T7 · 短视频vs阅读习惯', link: '/雅思写作与口语/02_科技数字互联网类/T7_短视频vs阅读习惯' },
              { text: 'T8 · 数据隐私vs便利', link: '/雅思写作与口语/02_科技数字互联网类/T8_数据隐私vs便利' },
              { text: 'T9 · 远程协作工具', link: '/雅思写作与口语/02_科技数字互联网类/T9_远程协作工具' }
            ]
          },
          {
            text: '03 环境生态资源类',
            collapsed: true,
            items: [
              { text: 'En1 · 个人行为vs环境污染', link: '/雅思写作与口语/03_环境生态资源类/En1_个人行为vs环境污染' },
              { text: 'En2 · 化石能源价格', link: '/雅思写作与口语/03_环境生态资源类/En2_化石能源价格' },
              { text: 'En3 · 保护濒危野生动物', link: '/雅思写作与口语/03_环境生态资源类/En3_保护濒危野生动物' },
              { text: 'En4 · 垃圾回收与循环利用政策', link: '/雅思写作与口语/03_环境生态资源类/En4_垃圾回收与循环利用政策' },
              { text: 'En5 · 经济发展与环境保护是否天然冲突', link: '/雅思写作与口语/03_环境生态资源类/En5_经济发展与环境保护是否天然冲突' },
              { text: 'En6 · 减少一次性塑料制品', link: '/雅思写作与口语/03_环境生态资源类/En6_减少一次性塑料制品' },
              { text: 'En7 · 发展可再生能源的困难与方案', link: '/雅思写作与口语/03_环境生态资源类/En7_发展可再生能源的困难与方案' }
            ]
          },
          {
            text: '04 社会生活方式家庭类',
            collapsed: true,
            items: [
              { text: 'S1 · 晚婚晚育的原因及利弊', link: '/雅思写作与口语/04_社会生活方式家庭类/S1_晚婚晚育的原因及利弊' },
              { text: 'S2 · 现代邻里关系疏远的原因', link: '/雅思写作与口语/04_社会生活方式家庭类/S2_现代邻里关系疏远的原因' },
              { text: 'S3 · 年轻人频繁更换工作的原因和影响', link: '/雅思写作与口语/04_社会生活方式家庭类/S3_年轻人频繁更换工作的原因和影响' },
              { text: 'S4 · 越来越多人独居的利弊', link: '/雅思写作与口语/04_社会生活方式家庭类/S4_越来越多人独居的利弊' },
              { text: 'S5 · 不同文化融合的收益与潜在问题', link: '/雅思写作与口语/04_社会生活方式家庭类/S5_不同文化融合的收益与潜在问题' },
              { text: 'S6 · 家庭成员陪伴时间变少的原因与解决办法', link: '/雅思写作与口语/04_社会生活方式家庭类/S6_家庭成员陪伴时间变少的原因与解决办法' },
              { text: 'S7 · 年轻人透支消费是否是坏事', link: '/雅思写作与口语/04_社会生活方式家庭类/S7_年轻人透支消费是否是坏事' }
            ]
          },
          {
            text: '05 城市交通基建类',
            collapsed: true,
            items: [
              { text: 'C1 · 大城市住房紧张的成因与解决方案', link: '/雅思写作与口语/05_城市交通基建类/C1_大城市住房紧张的成因与解决方案' },
              { text: 'C2 · 政府是否应免费提供公共交通', link: '/雅思写作与口语/05_城市交通基建类/C2_政府是否应免费提供公共交通' },
              { text: 'C3 · 拓宽道路能否从根本上缓解拥堵', link: '/雅思写作与口语/05_城市交通基建类/C3_拓宽道路能否从根本上缓解拥堵' },
              { text: 'C4 · 城市公园与绿地对居民生活的重要意义', link: '/雅思写作与口语/05_城市交通基建类/C4_城市公园与绿地对居民生活的重要意义' },
              { text: 'C5 · 大城市吸引人口的优势与压力', link: '/雅思写作与口语/05_城市交通基建类/C5_大城市吸引人口的优势与压力' },
              { text: 'C6 · 城市改造优先商业开发vs公共休闲空间', link: '/雅思写作与口语/05_城市交通基建类/C6_城市改造优先商业开发vs公共休闲空间' }
            ]
          },
          {
            text: '06 职场商业经济类',
            collapsed: true,
            items: [
              { text: 'W1 · 远程居家办公的优势和弊端', link: '/雅思写作与口语/06_职场商业经济类/W1_远程居家办公的优势和弊端' },
              { text: 'W2 · 高薪高压vs低压低薪工作', link: '/雅思写作与口语/06_职场商业经济类/W2_高薪高压vs低压低薪工作' },
              { text: 'W3 · 企业除盈利外的社区帮扶社会责任', link: '/雅思写作与口语/06_职场商业经济类/W3_企业除盈利外的社区帮扶社会责任' },
              { text: 'W4 · 年轻人自主创业的机遇和风险', link: '/雅思写作与口语/06_职场商业经济类/W4_年轻人自主创业的机遇和风险' },
              { text: 'W5 · 大企业对地方经济的正负面作用', link: '/雅思写作与口语/06_职场商业经济类/W5_大企业对地方经济的正负面作用' },
              { text: 'W6 · 灵活兼职用工模式普及的影响', link: '/雅思写作与口语/06_职场商业经济类/W6_灵活兼职用工模式普及的影响' }
            ]
          },
          {
            text: '07 媒体广告文化传播类',
            collapsed: true,
            items: [
              { text: 'M1 · 新闻媒体过度聚焦暴力负面事件的影响', link: '/雅思写作与口语/07_媒体广告文化传播类/M1_新闻媒体过度聚焦暴力负面事件的影响' },
              { text: 'M2 · 广告大多诱导购买非必需商品', link: '/雅思写作与口语/07_媒体广告文化传播类/M2_广告大多诱导购买非必需商品' },
              { text: 'M3 · 名人明星代言商业广告的利弊', link: '/雅思写作与口语/07_媒体广告文化传播类/M3_名人明星代言商业广告的利弊' },
              { text: 'M4 · 媒体是否有义务只报道真实客观信息', link: '/雅思写作与口语/07_媒体广告文化传播类/M4_媒体是否有义务只报道真实客观信息' }
            ]
          },
          {
            text: '08 健康运动饮食类',
            collapsed: true,
            items: [
              { text: 'H1 · 政府是否应限制快餐高糖食品广告', link: '/雅思写作与口语/08_健康运动饮食类/H1_政府是否应限制快餐高糖食品广告' },
              { text: 'H2 · 增加公共健身设施投入能否提升国民健康', link: '/雅思写作与口语/08_健康运动饮食类/H2_增加公共健身设施投入能否提升国民健康' },
              { text: 'H3 · 现代高压对身心的影响及调节方式', link: '/雅思写作与口语/08_健康运动饮食类/H3_现代高压对身心的影响及调节方式' }
            ]
          }
        ]
      },
      {
        text: '分级阅读',
        collapsed: true,
        items: [
          { text: 'A1 · 入门级', link: '/分级阅读/A1_入门级' },
          { text: 'A2 · 初级', link: '/分级阅读/A2_初级' },
          { text: 'B1 · 中级', link: '/分级阅读/B1_中级' },
          { text: 'B2 · 中高级', link: '/分级阅读/B2_中高级' },
          { text: 'C1 · 高级', link: '/分级阅读/C1_高级' },
          { text: 'C2 · 精通级', link: '/分级阅读/C2_精通级' },
          { text: '完成情况统计', link: '/分级阅读/完成情况统计' },
          { text: 'CEFR 覆盖率对比', link: '/分级阅读/CEFR覆盖率对比' },
          { text: '多维覆盖率对比', link: '/分级阅读/多维覆盖率对比' }
        ]
      },
      {
        text: '分级阅读-new',
        collapsed: false,
        items: [
          { text: '总体规划', link: '/分级阅读-new/00_总体规划' },
          { text: 'A1 · 入门级（阅读）', link: '/分级阅读-new/A1_入门级' },
          { text: 'A1 · 短语清单', link: '/分级阅读-new/A1_短语清单' },
          { text: 'A2 · 初级（阅读）', link: '/分级阅读-new/A2_初级' },
          { text: 'A2 · 短语清单', link: '/分级阅读-new/A2_短语清单' },
          { text: 'B1 · 中级（阅读）', link: '/分级阅读-new/B1_中级' },
          { text: 'B1 · 短语清单', link: '/分级阅读-new/B1_短语清单' },
          { text: 'B2 · 中高级（阅读）', link: '/分级阅读-new/B2_中高级' },
          { text: 'B2 · 短语清单', link: '/分级阅读-new/B2_短语清单' },
          { text: 'C1 · 高级（阅读）', link: '/分级阅读-new/C1_高级' },
          { text: 'C1 · 短语清单', link: '/分级阅读-new/C1_短语清单' },
          { text: 'C2 · 精通级（阅读）', link: '/分级阅读-new/C2_精通级' },
          { text: 'C2 · 短语清单', link: '/分级阅读-new/C2_短语清单' }
        ]
      },
      {
        text: '新概念英语',
        collapsed: false,
        items: [
          { text: '第二册 · Practice and Progress', link: '/新概念第二册' }
        ]
      },
      {
        text: '学习计划',
        collapsed: false,
        items: [
          { text: '90 天训练计划', link: '/90天训练计划' }
        ]
      },
      {
        text: '速查手册 · 词性与表达',
        collapsed: false,
        items: [
          { text: '词性总览', link: '/速查手册/词性总览' },
          { text: '名词大全', link: '/速查手册/名词大全' },
          { text: '代词大全', link: '/速查手册/代词大全' },
          { text: '动词大全', link: '/速查手册/动词大全' },
          { text: '不规则动词大全', link: '/速查手册/不规则动词大全' },
          { text: '形容词大全', link: '/速查手册/形容词大全' },
          { text: '副词大全', link: '/速查手册/副词大全' },
          { text: '数词大全', link: '/速查手册/数词大全' },
          { text: '冠词大全', link: '/速查手册/冠词大全' },
          { text: '介词大全', link: '/速查手册/介词大全' },
          { text: '连词大全', link: '/速查手册/连词大全' },
          { text: '感叹词大全', link: '/速查手册/感叹词大全' }
        ]
      },
      {
        text: '速查手册 · 表达与发音',
        collapsed: false,
        items: [
          { text: '时态速查（12 时态）', link: '/速查手册/时态速查' },
          { text: '骨架清单（389 骨架）', link: '/速查手册/骨架清单' },
          { text: '扩句训练（五层画面）', link: '/速查手册/扩句训练' },
          { text: '短语动词', link: '/速查手册/短语动词' },
          { text: '固定搭配', link: '/速查手册/固定搭配' },
          { text: '中式英语纠错 100', link: '/速查手册/中式英语纠错' },
          { text: '口语句型（100 骨架 + 400 句）', link: '/速查手册/口语句型' },
          { text: '发音速查', link: '/速查手册/发音速查' },
          { text: '词根词缀 50', link: '/速查手册/词根词缀' },
          { text: '数字与时间', link: '/速查手册/数字与时间' }
        ]
      },
      {
        text: 'CEFR 分级',
        collapsed: false,
        items: [
          { text: 'CEFR 分级说明', link: '/CEFR分级' }
        ]
      },
      {
        text: '生词本',
        collapsed: false,
        items: [
          { text: '难点单词', link: '/难点单词' }
        ]
      }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: { selectText: '选择', navigateText: '切换' }
          }
        }
      }
    },

    outline: {
      label: '本页目录',
      level: [1, 2]
    },

    docFooter: {
      prev: '上一课',
      next: '下一课'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/lanceCryp/speak_english' }
    ],

    footer: {
      message: '基于 CEFR 欧标等级的英语口语学习笔记',
      copyright: 'Powered by VitePress'
    }
  }
})
