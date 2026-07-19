var ENGLISH2_DATA = {
  meta: {
    title: "考研英语二",
    subtitle: "完整知识点体系",
    examInfo: {
      totalScore: 100,
      duration: "180分钟",
      sections: [
        { name: "完形填空", count: 20, scorePer: 0.5, total: 10 },
        { name: "阅读理解A节（传统阅读）", count: 20, scorePer: 2, total: 40 },
        { name: "阅读理解B节（新题型）", count: 5, scorePer: 2, total: 10 },
        { name: "翻译（英译汉）", count: 1, scorePer: 15, total: 15 },
        { name: "小作文（应用文写作）", count: 1, scorePer: 10, total: 10 },
        { name: "大作文（图表作文）", count: 1, scorePer: 15, total: 15 }
      ]
    },
    bookInfo: {
      primary: "张剑黄皮书系列",
      books: [
        "黄皮书基础版（词汇与语法基础）",
        "黄皮书经典版（真题解析）",
        "黄皮书预测卷（模拟练习）",
        "张剑阅读80篇（阅读专项训练）",
        "张剑完形填空与翻译专项"
      ]
    },
    color: "#1a73e8"
  },

  sections: [
    // ========== Section 1: 完形填空 ==========
    {
      id: "sec1",
      title: "英语知识运用（完形填空）",
      weight: "10分",
      description: "约350词文章，20个空白，每空0.5分，四选一。考查综合语言运用能力。",
      ref: "黄皮书完形填空专项P1-25",
      points: [
        {
          id: "sec1-p1",
          title: "词汇辨析",
          detail: "完形填空中词汇辨析题占比最高，每年约8-12题，是得分的核心题型。该题型主要考查动词、名词、形容词、副词的近义词辨析，要求考生根据上下文语境、感情色彩、搭配习惯选择最恰当的词语。解题时需首先判断空格所在句的逻辑关系，再通过词义辨析排除干扰项。常考词汇包括：affect/effect/influence（影响），preserve/protect/conserve（保护），rise/arise/raise/arouse（上升/引起）等高频易混词组。常见陷阱是选项间只有一词之差或词根相同但前后缀不同，需从语义轻重、褒贬色彩和搭配对象三个维度严格区分。建议做题时间控制在每题30秒以内，先做有把握的搭配题，再回头攻克辨析难题。",
          codeExample: "// 【真题例句示范】\n// The restaurant industry has been ______ by the economic recession.\n// A. affected  B. effected  C. influenced  D. impacted\n// 解析：affect作动词表示「影响」，effect作动词表示「使发生/实现」，\n//     influenced语气较弱，impacted过于口语化。选A。\n\n// 【常考近义词辨析】\n// 动词：affect(影响) vs effect(实现) vs influence(潜移默化影响)\n//       preserve(保留原样) vs conserve(节约使用) vs reserve(预留)\n//       decline(婉拒/下降) vs refuse(直接拒绝) vs reject(强烈拒绝)\n// 名词：rate(比率) vs ratio(比例) vs proportion(占比) vs percentage(百分比)\n//       purpose(目的) vs aim(目标) vs goal(长远目标) vs objective(具体目标)\n// 形容词：effective(有效的) vs efficient(高效的) vs sufficient(充足的)\n\n// 【做题模板】\n// 第一步：判断空格词性（根据前后搭配）\n// 第二步：代入语境，排除与上下文语义矛盾的选项\n// 第三步：对比剩余选项的细微差异（感情色彩/语义轻重/搭配对象）\n// 第四步：通读验证，确保语义通顺",
          subPoints: [
            "动词辨析：近义动词在感情色彩、搭配对象、语义轻重上的差异",
            "名词辨析：近义名词在内涵、外延、抽象/具体层面的区别",
            "形容词辨析：近义形容词在程度、范围、褒贬上的差异",
            "副词辨析：频度副词、程度副词、方式副词的选择"
          ],
          examFreq: 5
        },
        {
          id: "sec1-p2",
          title: "固定搭配",
          detail: "固定搭配是完形填空中最容易得分的题型，每年约4-6题，属于「送分题」。考查范围包括动词短语（phrasal verbs）、介词搭配、形容词+介词、名词+介词等固定用法。解题关键在于积累和识别，看到特定动词或形容词时能迅速联想到其固定搭配。常考搭配包括：be subject to（受制于），have access to（有权使用），in terms of（在……方面），result in（导致），be immune to（对……免疫）等。常见错误是考生只根据中文意思选择而忽略了英语固定搭配的约定俗成性，例如「对……负责」应为 be responsible for 而非 be responsible to（to 搭配时表示「对某人负责」）。建议平时做题时将固定搭配整理到笔记本上，每天复习。",
          codeExample: "// 【真题例句示范】\n// The government is trying to make the healthcare system more ______ to all citizens.\n// A. accessible  B. available  C. approachable  D. applicable\n// 解析：be accessible to 为固定搭配，表示「可接近的/可获得的」。\n//     available 多与 for 搭配；approachable 指人「容易接近的」。\n\n// 【必背高频固定搭配】\n// 动词+介词/副词：\n//   account for（解释/占比例）  result in（导致）  result from（因...而起）\n//   consist of（由...组成）     conform to（遵守）  subject to（使服从于）\n//   contribute to（贡献/导致）  attribute to（归因于）  deprive of（剥夺）\n\n// 形容词+介词：\n//   be aware of（意识到）       be capable of（有能力）  be responsible for（对...负责）\n//   be immune to（对...免疫）   be inferior to（次于）   be superior to（优于）\n//   be essential to（对...必不可少）  be relevant to（与...相关）\n\n// 名词+介词：\n//   have access to（有权使用）  approach to（...的方法）  preference for（偏好）\n\n// 【做题模板】\n// 第一步：识别空格前后的关键词（动词/形容词/名词）\n// 第二步：回忆该词的常见固定搭配\n// 第三步：对比选项，选择搭配正确的项\n// 第四步：代入原文验证语义是否通顺",
          subPoints: [
            "动词+介词/副词：give up, put off, carry on, result in 等",
            "形容词+介词：aware of, capable of, responsible for, subject to 等",
            "名词+介词：access to, approach to, contribution to, preference for 等",
            "介词短语：in terms of, on behalf of, in spite of, with regard to 等"
          ],
          examFreq: 5
        },
        {
          id: "sec1-p3",
          title: "语法结构",
          detail: "语法结构题在完形填空中每年约2-4题，虽然数量不多但考查精准度。主要涉及定语从句关系词选择、非谓语动词形式判断、虚拟语气和倒装句的识别。这类题目要求考生首先分析句子结构，判断空格处在句中充当什么成分，再根据语法规则选择正确答案。定语从句中需注意先行词是人还是物、从句中缺少主语还是宾语；非谓语动词需判断动作与主语是主动还是被动关系。常考语法点包括：where/which 的区别（where 作地点状语，which 作主语/宾语）、having done 作状语表完成、it 作形式主语等。常见陷阱是将定语从句误判为状语从句，或将非谓语动词的时态和语态搞混。建议将语法薄弱点集中突破，尤其是非谓语动词的三大形式（to do/doing/done）的用法区别。",
          codeExample: "// 【真题例句示范 - 定语从句】\n// The city ______ they chose to build the factory was rich in natural resources.\n// A. which  B. where  C. that  D. when\n// 解析：从句中 build the factory 缺少地点状语而非主宾语，故选 where。\n//     若从句为 they chose 作主语，则选 which/that。\n\n// 【真题例句示范 - 非谓语动词】\n// ______ from the top of the mountain, the city looked like a toy model.\n// A. Seeing  B. Seen  C. Having seen  D. To see\n// 解析：城市与see之间为被动关系（被看），故用过去分词 Seen。\n\n// 【语法判断模板】\n// 定语从句关系词选择：\n//   先行词是人 → who/whom/that/whose\n//   先行词是物 → which/that/whose\n//   从句缺状语（时间/地点/原因）→ when/where/why\n//   介词+关系代词 → the one of which / in which 等\n\n// 非谓语动词选择：\n//   与主语主动关系 + 同时进行 → doing\n//   与主语被动关系 → done\n//   与主语主动关系 + 先于主句动作 → having done\n//   表目的 → to do\n//   表结果（意料之外）→ only to do",
          subPoints: [
            "定语从句关系词选择（that/which/who/whose/where/when）",
            "非谓语动词（to do / doing / done）的选择与辨析",
            "虚拟语气在完形中的隐含考查",
            "倒装句与强调句的识别与还原"
          ],
          examFreq: 4
        },
        {
          id: "sec1-p4",
          title: "上下文逻辑",
          detail: "上下文逻辑题是完形填空的核心能力考查点，每年约4-6题，要求考生通过识别句子间和段落间的逻辑关系来选择恰当的连接词或逻辑词。这类题目的解题关键是找到逻辑信号词（如 but, however 表转折；because, since 表原因；moreover, furthermore 表递进），同时结合空格前后的语义关系进行判断。考试中最常考的逻辑关系是转折和因果，其中转折逻辑（however, nevertheless, yet）出题频率最高，因为转折后的内容通常是作者真正要表达的观点。常见错误是考生只看空格所在句而忽略了上下文的逻辑走向，导致选择与全文主旨矛盾的答案。建议在做完形时养成「看前后两句」的习惯，即每次做题都至少读空格前一句和后一句来确认逻辑关系。时间分配上，逻辑题不宜纠结太久，30秒内做出判断即可。",
          codeExample: "// 【真题例句示范 - 转折逻辑】\n// Many people believe that technology makes life easier. _______, some studies\n// show that it actually increases stress levels.\n// A. Therefore  B. Moreover  C. However  D. In addition\n// 解析：前后两句语义相反（使生活更容易 vs 增加压力），故选 However。\n\n// 【真题例句示范 - 因果逻辑】\n// The company's profits dropped sharply, ______ it had to lay off 500 employees.\n// A. therefore  B. nevertheless  C. otherwise  D. meanwhile\n// 解析：利润下降→裁员，明显的因果关系，选 therefore。\n\n// 【逻辑关系词分类大全】\n// 转折：however, nevertheless, yet, whereas, on the contrary, by contrast\n//   → 前后语义相反，转折后是重点\n// 因果：because, since, as, therefore, consequently, as a result, hence\n//   → 前因后果或前果后因\n// 递进：moreover, furthermore, in addition, besides, what's more, likewise\n//   → 前后语义同向，后句补充加强\n// 让步：although, despite, in spite of, even though, nevertheless\n//   → 承认A，但强调B\n// 并列：and, or, as well as, both...and, either...or, not only...but also\n//   → 前后地位平等\n\n// 【做题模板】\n// 第一步：读空格前后两句，判断语义方向（同向/反向）\n// 第二步：根据语义方向选择对应逻辑关系的选项\n// 第三步：排除不符合逻辑走向的干扰项\n// 第四步：代入原文，确认整段逻辑通顺连贯",
          subPoints: [
            "因果逻辑：because, since, as a result, consequently, therefore",
            "转折逻辑：however, nevertheless, yet, whereas, on the contrary",
            "递进逻辑：moreover, furthermore, in addition, besides, what's more",
            "让步逻辑：although, despite, in spite of, even though, nevertheless",
            "并列逻辑：and, or, as well as, both...and, either...or"
          ],
          examFreq: 5
        },
        {
          id: "sec1-p5",
          title: "语篇衔接",
          detail: "语篇衔接题考查考生对整篇文章语义连贯性的把握能力，每年约2-4题。这类题目的解题依据不是单个句子的语法或词汇，而是通过语篇中的复现词、同义词、反义词、代词指代、上下义关系等线索进行判断。原词复现是最直接的线索，如果某个核心词在文中多次出现，空格处很可能需要填入该词或其同义替换。代词指代题要求考生向前或向后寻找代词（it, they, this, that, such, these）所指代的具体内容。上下义关系则利用「大类」与「小类」的关系帮助判断，例如文中提到「fruit」后，空格处可能需要填入「apple」或「banana」等下义词。常见错误是考生孤立地看待每个空格而忽略了文章的语义网络。建议在做完形时先花1-2分钟快速浏览全文，标注出反复出现的核心词，建立全文的语义框架后再逐题解答。",
          codeExample: "// 【真题例句示范 - 原词复现】\n// 第一句：The ______ of this study is to examine the impact of social media.\n// 中间段：...researchers conducted the study to achieve this ______.\n// A. purpose  B. result  C. method  D. conclusion\n// 解析：文中多次围绕「study is to」即「目的是」展开，选 purpose。\n\n// 【真题例句示范 - 同义复现】\n// 首句：People today are living longer than ever before.\n// 空格句：The increased ______ of the population poses new challenges.\n// A. size  B. longevity  C. number  D. weight\n// 解析：living longer → longevity（长寿），同义复现，选B。\n\n// 【语篇线索类型总结】\n// 1. 原词复现：同一词汇在文中多次出现\n// 2. 同义复现：用同义词/近义词替换（e.g. important → significant → crucial）\n// 3. 反义对照：通过反义对比推断（e.g. advantages → ______ 填 disadvantages）\n// 4. 代词指代：it/they/this/that 向前寻找指代对象\n// 5. 上下义关系：animal → dog/cat（上义→下义）\n// 6. 语义场共现：同一主题的词汇群（如经济类：profit, revenue, market）\n\n// 【做题模板】\n// 第一步：快速浏览全文（1-2分钟），标注反复出现的核心词\n// 第二步：建立全文语义框架（文章在讨论什么话题）\n// 第三步：遇到空格时，在上下文中寻找语义线索\n// 第四步：利用复现/同义/反义/指代关系锁定答案",
          subPoints: [
            "原词复现：同一词汇在文中多次出现，帮助判断空格含义",
            "同义复现：用同义词或近义词替换重复出现的概念",
            "反义对照：通过反义词对比推断空格含义",
            "代词指代：根据前后文代词的指代关系推断答案",
            "上下义关系：利用上义词与下义词的关系判断填空"
          ],
          examFreq: 4
        }
      ],
      strategies: [
        {
          id: "sec1-s1",
          title: "首句不设空，通读全文",
          detail: "完形填空的首句通常不设空，提供文章主旨和语境。先通读全文把握大意，再逐空填写。"
        },
        {
          id: "sec1-s2",
          title: "利用复现词和同义词线索",
          detail: "注意文中反复出现的词汇及其同义替换，这些是解题的重要线索。"
        },
        {
          id: "sec1-s3",
          title: "先易后难，跳过不确定的空",
          detail: "先做有把握的题目，利用已填空格提供的信息回头解决难题。"
        },
        {
          id: "sec1-s4",
          title: "注意搭配与语法",
          detail: "对于固定搭配和语法结构明确的空格，优先根据语法规则判断，再结合语境验证。"
        },
        {
          id: "sec1-s5",
          title: "验证上下文逻辑一致性",
          detail: "填完后通读全文，检查每个答案是否使上下文逻辑通顺、语义连贯。"
        }
      ],
      ref: "黄皮书基础版/经典版"
    },

    // ========== Section 2A: 传统阅读 ==========
    {
      id: "sec2a",
      title: "阅读理解Part A（传统阅读）",
      weight: "40分",
      description: "4篇文章，总长1500-1600词，每篇5题，每题2分。考查综合阅读理解能力。",
      ref: "黄皮书真题解析（阅读部分）P45-120",
      points: [
        {
          id: "sec2a-p1",
          title: "概括主旨（Main Idea）",
          detail: "主旨题在英语二阅读中约占15%，通常以\"The passage is mainly about...\"或\"What is the main idea of the passage?\"等形式出现。解题的核心方法是关注文章首段首句和末段末句，英语二的文章结构多为「总-分」或「总-分-总」式，首段往往直接点明主题。同时，各段的主题句（通常在段首）的归纳总结也能帮助确定全文主旨。正确的主旨选项必须涵盖全文核心内容，不能只对应某个段落的细节（以偏概全），也不能过于宽泛超出了文章讨论的范围。常见干扰项的特征包括：以偏概全（只覆盖一段内容）、过于宽泛（超出文章范围）、表面化（只涉及文章的表象而非深层观点）。建议每篇文章读完首段后先预判主旨，再带着预判去验证各段内容，这样既能提高主旨题的准确率，也有助于理解全文。",
          codeExample: "// 【真题例句示范】\n// Question: What is the main idea of the passage?\n// A. The history of e-commerce development  （以偏概全：只对应某一段）\n// B. How technology has transformed consumer behavior  （正确：涵盖全文核心）\n// C. The advantages of online shopping over traditional retail  （过于具体）\n// D. The future of retail industry in general  （过于宽泛）\n// 解析：B选项既涵盖了technology和consumer两个核心概念，\n//     又与文章各段讨论的「技术改变消费行为」主题一致。\n\n// 【主旨题常见题干】\n// - What is the main idea of the passage?\n// - The passage is mainly about ______.\n// - Which of the following best summarizes the passage?\n// - The author's primary purpose is to ______.\n// - What is the passage mainly concerned with?\n\n// 【做题模板】\n// 第一步：读首段首句，提取核心话题（话题词1 + 话题词2）\n// 第二步：快速浏览各段首句，确认是否围绕同一主题展开\n// 第三步：读末段末句，确认作者的总结观点\n// 第四步：排除以偏概全/过于宽泛/与主题无关的选项\n// 第五步：正确选项必须同时包含文章的核心话题词",
          subPoints: [
            "主旨通常出现在首段首句或末段末句",
            "各段主题句的归纳总结",
            "区分主旨与细节信息",
            "排除以偏概全或过于宽泛的选项"
          ],
          examFreq: 5
        },
        {
          id: "sec2a-p2",
          title: "理解细节（Detail Comprehension）",
          detail: "细节题是英语二阅读中占比最大的题型，约占总题量的60%，是决定阅读分数的关键。考查形式包括事实认定、信息匹配、因果判断、数字比对等，要求考生能根据文章内容进行精准定位和判断。解题的核心方法是「定位法」：先从题干中提取关键词（如专有名词、数字、特殊表达），然后在文章中快速定位到对应段落和句子。正确答案通常是原文信息的同义替换（paraphrase），很少与原文完全相同。常见干扰项的设置手法包括：与原文部分信息一致但遗漏关键限定条件、张冠李戴（将A的信息说成B的）、无中生有（原文未提及的信息）、以及使用绝对化用词（must, always, never, all）来扩大或缩小原文范围。建议每篇阅读的细节题控制在每题1-1.5分钟，定位到原文后仔细对比选项与原文的每一处差异。",
          codeExample: "// 【真题例句示范】\n// 原文：The study found that people who spent more than two hours on social\n//       media daily were 30% more likely to report feelings of loneliness.\n//\n// Question: According to the study, people using social media for over two hours a day ______.\n// A. definitely suffered from depression  （绝对化：definitely；偷换概念：loneliness≠depression）\n// B. were 30% more likely to feel lonely  （正确：同义替换）\n// C. had a 30% chance of being lonely  （数字理解错误：不是30%的概率）\n// D. reported fewer social interactions  （无中生有：原文未提及）\n// 解析：B选项是原文的精准同义替换。C将「more likely」（更可能）偷换为\n//     「30% chance」（30%概率），这是常见的数字干扰手法。\n\n// 【细节题常见题干】\n// - According to the passage/author/paragraph X, ______.\n// - Which of the following is TRUE/NOT TRUE about...?\n// - The author mentions X to show that ______.\n// - What do we learn about X from the passage?\n\n// 【做题模板】\n// 第一步：提取题干关键词（人名/地名/数字/时间/专业术语）\n// 第二步：带着关键词回原文精确定位（通常按段落顺序出题）\n// 第三步：仔细阅读定位句及其前后一句\n// 第四步：将四个选项逐一与原文比对，找出同义替换项\n// 第五步：排除绝对化/偷换概念/无中生有的干扰项",
          subPoints: [
            "定位关键信息所在段落和句子",
            "区分原文表述与选项表述的细微差异",
            "注意绝对化用词（must, always, never）通常为干扰项",
            "同义替换是正确选项的常见设置方式"
          ],
          examFreq: 5
        },
        {
          id: "sec2a-p3",
          title: "词义推断（Vocabulary Inference）",
          detail: "词义推断题在英语二阅读中约占5%，虽然数量少但容易失分。该题型考查考生根据上下文语境推断生词、熟词生义或代词指代含义的能力。解题的核心方法是利用上下文的逻辑关系来推断词义：如果空格所在句前后有解释说明（如冒号、破折号、i.e.、that is等），则答案就在解释中；如果有对比/转折关系（but, however, unlike），则答案与对比方的含义相反；如果有并列关系（and, or），则答案与并列方含义相近。构词法（词根、前缀、后缀）也能提供重要线索，例如「un-」表示否定，「-ment」将动词变名词。代词指代题需向前或向后寻找指代对象，通常指代距离最近且性数一致的名词。常见错误是脱离上下文仅凭单词的常见含义来选择，而忽略了「熟词生义」的考查（如 school 表示「学派」而非「学校」，observe 表示「遵守」而非「观察」）。",
          codeExample: "// 【真题例句示范 - 生词推断】\n// 原文：The company's policy was myopic — it focused only on short-term profits\n//       and ignored long-term sustainability.\n// Question: The word \"myopic\" in the passage probably means ______.\n// A. far-sighted  B. short-sighted  C. practical  D. innovative\n// 解析：破折号后的解释「只关注短期利润、忽视长期可持续性」\n//     说明 myopic 意为「目光短浅的」，选B。\n\n// 【真题例句示范 - 熟词生义】\n// 原文：Schools of thought in economics differ greatly on this issue.\n// Question: \"Schools\" here refers to ______.\n// A. educational institutions  B. academic approaches  C. buildings  D. groups\n// 解析：结合 economics（经济学）和 thought（思想）的语境，\n//     school 此处意为「学派/学术流派」，而非「学校」。\n\n// 【词义推断六大方法】\n// 1. 定义/解释线索：冒号、破折号、括号、i.e.、that is、meaning\n// 2. 对比/转折线索：but, however, unlike, on the other hand → 取反义\n// 3. 并列/递进线索：and, or, similarly, likewise → 取近义\n// 4. 因果线索：because, result in, lead to → 根据因果逻辑推断\n// 5. 构词法：前缀(un-/dis-/re-) + 词根 + 后缀(-tion/-able/-ment)\n// 6. 上下文语义场：围绕同一主题的词汇群\n\n// 【做题模板】\n// 第一步：定位目标词所在句子\n// 第二步：检查该句是否有解释性线索（标点符号、关联词）\n// 第三步：若无直接解释，读前后句寻找逻辑关系\n// 第四步：利用逻辑关系（对比取反、并列取同）推断含义\n// 第五步：代入选项验证，选择最符合上下文语境的",
          subPoints: [
            "利用上下文的解释、定义、举例来推断词义",
            "利用对比/转折关系推断词义",
            "利用构词法（词根、前缀、后缀）辅助判断",
            "代词指代需向前或向后寻找指代对象"
          ],
          examFreq: 4
        },
        {
          id: "sec2a-p4",
          title: "判断推理（Inference）",
          detail: "推断题在英语二阅读中约占15%，是区分高分考生的关键题型。与细节题不同，推断题的答案不会在原文中直接出现，而是需要基于原文信息进行一步逻辑推导。常见的推断方向包括：作者未明说但暗示的观点、数据或事实背后的深层含义、文章内容的合理延伸等。解题的核心原则是「推断有据」，即每个推断都必须有原文依据，不能凭空想象或过度推理。推断题的正确答案通常是原文信息的「一步推导」，如果需要两步以上的推理，则很可能是错误选项。常见干扰项包括：与原文直接矛盾的选项、原文中已经直接陈述的选项（直接抄原文的反而不是推断题答案）、以及需要过度推理才能得出的选项。建议做推断题时，先找到原文中对应的信息点，然后问自己「作者说这句话想表达什么深层含义」，选择最合理的推论。",
          codeExample: "// 【真题例句示范】\n// 原文：Despite the company's record profits this year, employee satisfaction\n//       scores have reached their lowest point in a decade.\n// Question: What can be inferred from this statement?\n// A. The company will likely face high turnover rates.  （合理推断：满意度过低→员工流失率高）\n// B. The company's profits will decline next year.  （过度推理：原文未提及未来利润）\n// C. Employees are paid less than industry average.  （无中生有：未提及薪酬）\n// D. The company has been profitable for ten years.  （曲解原文：lowest point in a decade≠profitable for ten years）\n// 解析：A是根据原文「员工满意度降至十年最低」合理推出的一步推断。\n\n// 【推断题常见题干】\n// - It can be inferred/concluded from the passage that ______.\n// - What does the author imply about ______?\n// - The passage suggests that ______.\n// - From the last paragraph we can infer that ______.\n// - What is probably the author's real concern?\n\n// 【做题模板】\n// 第一步：定位题干关键词到原文具体位置\n// 第二步：找到原文对应的信息点，标记关键信息\n// 第三步：问自己：「作者说这句话的言外之意是什么？\」\n// 第四步：进行一步合理推导（不能超过一步）\n// 第五步：排除：与原文矛盾的、过度推理的、原文已直接说出的",
          subPoints: [
            "正确推断基于原文依据，不能过度推理",
            "推理题答案通常不会在原文中直接出现",
            "注意区分原文事实与推理结论",
            "排除与原文直接矛盾的选项"
          ],
          examFreq: 5
        },
        {
          id: "sec2a-p5",
          title: "作者态度（Author's Attitude）",
          detail: "态度题在英语二阅读中约占5%，要求考生判断作者对文章讨论话题的态度、立场和语气。态度词可分为三大类：正面态度（positive, supportive, approving, optimistic, favorable）、负面态度（negative, critical, skeptical, pessimistic, disapproving, doubtful）和中性态度（objective, neutral, balanced, impartial, detached）。解题的关键线索包括：形容词和副词的感情色彩（如「unfortunately」暗示负面态度，「remarkably」暗示正面态度）、情态动词（「should」暗示作者有明确立场）、以及作者的论述方式（是客观陈述还是带有个人评价）。特别注意要区分作者本人的态度与文中引用的其他人的态度，出题人常在此设置陷阱。英语二的文章多为学术性或评论性文章，作者态度以「客观分析但有倾向」的 critical 或 objective 最为常见。常见错误是考生将文中某个人的观点误认为作者的观点，或者过度解读中性的表述。",
          codeExample: "// 【真题例句示范】\n// 原文：While some experts praise the new policy as \"revolutionary\", others\n//       warn that it may have unintended consequences. The author, however,\n//       argues that a more balanced approach is needed.\n// Question: What is the author's attitude toward the new policy?\n// A. Strongly supportive  B. Cautiously critical  C. Completely opposed  D. Totally indifferent\n// 解析：作者认为需要「a more balanced approach」，说明他既不完全支持\n//     也不完全反对，而是持谨慎批评/保留态度，选B（cautiously critical）。\n\n// 【态度题常考态度词分类】\n// 正面：positive, supportive, approving, optimistic, favorable, enthusiastic\n// 负面：negative, critical, skeptical, pessimistic, disapproving, doubtful, concerned\n// 中性：objective, neutral, balanced, impartial, detached, analytical\n// 特殊：biased（偏见的）, ironic（讽刺的）, indifferent（漠不关心的）\n\n// 【态度判断线索】\n// 1. 形容词/副词的感情色彩：\n//    unfortunately, surprisingly, remarkably, disturbingly\n// 2. 情态动词：should → 暗示作者有明确立场\n// 3. 评价性名词：success, failure, tragedy, breakthrough\n// 4. 转折处：However 后面往往是作者的真实态度\n// 5. 排除绝对态度：biased, indifferent, confused 通常不选（过于极端）\n\n// 【做题模板】\n// 第一步：定位题目中提到的对象在文中的位置\n// 第二步：圈出该部分及全文中的态度类形容词、副词\n// 第三步：检查转折词（however/but）后面作者的观点\n// 第四步：区分作者态度 vs 引用他人态度\n// 第五步：选择最符合全文感情基调的态度词",
          subPoints: [
            "态度词分类：positive/negative/neutral/critical/supportive/objective/subjective",
            "通过形容词、副词、情态动词判断态度倾向",
            "区分作者态度与文中引用他人的态度",
            "中性态度（objective/balanced）在高频文章中常见"
          ],
          examFreq: 4
        },
        {
          id: "sec2a-p6",
          title: "文章结构（Text Organization）",
          detail: "文章结构题在英语二阅读中约占3-5%，要求考生分析文章的组织方式和段落间的逻辑关系。英语二常见的文章结构包括：总分结构（首段提出论点，后续段落分别论述）、对比结构（两种观点或事物的对比分析）、因果结构（分析某个现象的原因和结果）、以及问题-解决结构（提出问题→分析原因→给出解决方案）。解题关键是识别文章的「骨架」——即各段的主题句以及段落间的过渡词。过渡段和过渡句是结构分析的重要标志，它们通常承上启下，帮助判断前后段落的逻辑关系。例证、引用数据在文章中的作用通常是支持论点，而非论点本身。常见错误是将文章中的举例或数据误认为是作者的核心观点。建议每篇文章读完后在脑海中勾勒出结构图（论点→论据1→论据2→结论），这不仅能帮助解答结构题，也能提高对全文的理解。",
          codeExample: "// 【真题例句示范】\n// Question: How is the passage organized?\n// A. A phenomenon is described and then explained.  （现象→解释）\n// B. Two opposing views are presented and compared.  （对比结构）\n// C. A general statement is followed by specific examples.  （总分结构：最常见）\n// D. A chronological account of historical events.  （时间顺序）\n// 解析：根据文章「首段总论+各段分述」的特点，选C。\n\n// 【英语二常见文章结构】\n// 1. 总分结构：\n//    首段提出论点 → 第2-4段分别论述不同方面 → 末段总结\n//    特征词：First/Second/Third, For one thing...For another\n// 2. 对比结构：\n//    提出A观点 → 提出B观点 → 比较分析 → 作者立场\n//    特征词：While, On the other hand, By contrast, In comparison\n// 3. 因果结构：\n//    现象描述 → 原因分析 → 结果预测\n//    特征词：Because, Due to, Result in, Lead to, Contribute to\n// 4. 问题-解决结构：\n//    提出问题 → 分析原因 → 给出方案 → 评价效果\n//    特征词：The problem is, To address this, The solution lies in\n\n// 【做题模板】\n// 第一步：快速浏览每段首句，提取各段核心意思\n// 第二步：找出段落间的逻辑连接词\n// 第三步：判断文章整体结构类型\n// 第四步：验证各段是否按照该结构类型组织\n// 第五步：选择最准确描述文章组织方式的选项",
          subPoints: [
            "总分结构、对比结构、因果结构、时间顺序等",
            "识别过渡段和过渡句的作用",
            "例证、引用数据的作用分析",
            "段落间的顺承、递进、转折关系"
          ],
          examFreq: 3
        },
        {
          id: "sec2a-p7",
          title: "修辞分析（Rhetorical Analysis）",
          detail: "修辞分析题在英语二阅读中出现频率较低（约3%），但一旦出现往往考查考生的深层理解能力。该题型要求考生识别文章中使用的修辞手法（如比喻、排比、反问、讽刺等）并分析其作用。英语二中最常考的修辞手法是比喻（simile/metaphor）和类比（analogy），作者通常用比喻将抽象概念具体化，帮助读者理解。解题时需要回答两个问题：这是什么修辞手法？作者使用这个修辞手法的目的是什么？常见错误是考生只识别了修辞手法但无法分析其论证作用，或者将修辞的字面意思与作者真正要表达的含义混淆。建议在阅读时注意标注比喻词（like, as, compared to）和类比结构，并思考作者为什么要用这个比喻——通常是为了使论证更生动、更有说服力。",
          codeExample: "// 【真题例句示范】\n// 原文：\"The internet is a double-edged sword — it can both empower and\n//       endanger its users.\"\n// Question: The author uses the phrase \"double-edged sword\" to ______.\n// A. warn people against using the internet\n// B. illustrate that the internet has both positive and negative effects\n// C. compare the internet to a dangerous weapon\n// D. suggest that the internet should be banned\n// 解析：\"双刃剑\"是比喻，目的是说明互联网既有利也有弊，选B。\n//     注意不能选C，C只理解了字面意思而忽略了比喻的深层含义。\n\n// 【常见修辞手法及分析要点】\n// 1. 比喻（Simile/Metaphor）：\n//    simile 用 like/as；metaphor 直接说A是B\n//    作用：将抽象概念具体化，使读者更容易理解\n// 2. 类比（Analogy）：\n//    用一个熟悉的事物来说明一个不熟悉的事物\n//    作用：通过已知推未知，增强论证的说服力\n// 3. 反问（Rhetorical Question）：\n//    形式是问句，但不需要回答，答案已暗含其中\n//    作用：引起读者思考，强调作者的观点\n// 4. 排比（Parallelism）：\n//    三个或以上结构相同的句子/短语并列\n//    作用：增强语势，使论证更有力\n\n// 【做题模板】\n// 第一步：识别题干中提到的修辞手法或修辞语言\n// 第二步：定位原文中修辞手法出现的上下文\n// 第三步：判断修辞的表面含义和深层含义\n// 第四步：分析作者使用该修辞的目的（论证/解释/强调/讽刺）\n// 第五步：选择准确描述修辞作用的选项",
          subPoints: [
            "比喻（simile/metaphor）的理解与作用",
            "排比、对比、反问等修辞手法",
            "讽刺、幽默等语气色彩的识别",
            "修辞手法服务于论证目的的分析"
          ],
          examFreq: 3
        },
        {
          id: "sec2a-p8",
          title: "比较异同（Compare & Contrast）",
          detail: "比较异同题在英语二阅读中约占3-5%，要求考生理解文章中对两个或多个事物进行比较、对照或类比的内容。这类题目通常出现在对比结构或类比论证的文章中，解题的关键是准确识别比较的对象、比较的维度以及比较的结论。作者在比较时常使用的标志词包括：compared with, in contrast, while, whereas, unlike, similarly, on the other hand 等。做这类题时需要特别注意比较中的「转折和例外」，因为作者往往在比较的基础上通过转折引出自己的核心观点。类比（analogy）是比较的特殊形式，作者通过类比将一个领域的规律应用到另一个领域，需要理解类比的推理过程。常见错误是混淆比较的对象或维度，例如将A与B在某方面的比较结果误用到另一个方面。建议做比较题时在原文中画出比较对象的名称和比较维度，用表格或简图的形式整理清楚。",
          codeExample: "// 【真题例句示范】\n// 原文：While traditional retail stores offer the advantage of physical\n//       product inspection, online shopping provides greater convenience\n//       and often lower prices. However, the gap between online and offline\n//       shopping experience is narrowing as retailers adopt new technologies.\n// Question: According to the passage, online shopping and traditional retail ______.\n// A. are completely different in every aspect  （过于绝对）\n// B. each have their own advantages but the difference is decreasing  （正确）\n// C. are identical in terms of customer experience  （与原文矛盾）\n// D. cannot be compared directly  （与原文矛盾：原文已做比较）\n// 解析：原文先比较了两者的各自优势，然后用「gap is narrowing」\n//     说明差异在缩小，B选项准确概括了这一比较结论。\n\n// 【比较题常见题干】\n// - Compared with A, B ______.\n// - The difference between A and B lies in ______.\n// - What is the similarity between A and B?\n// - The author compares A to B to show that ______.\n\n// 【比较题关键词】\n// 比较标志：compared with, in contrast, while, whereas, unlike\n// 相似标志：similarly, likewise, in the same way, equally\n// 差异标志：unlike, different from, on the other hand, by contrast\n// 程度标志：twice as much as, more/less than, superior/inferior to\n\n// 【做题模板】\n// 第一步：识别比较的两个对象\n// 第二步：找出比较的维度（在哪些方面比较）\n// 第三步：标记比较的结果（相似/不同/程度差异）\n// 第四步：注意转折处（however/but）作者的评价\n// 第五步：选择准确概括比较结论的选项",
          subPoints: [
            "识别比较对象和比较维度",
            "区分相似之处与不同之处",
            "理解类比（analogy）论证的推理过程",
            "注意比较中的转折和例外"
          ],
          examFreq: 3
        }
      ],
      questionTypes: [
        {
          type: "细节题",
          proportion: "约60%",
          description: "考查对文章具体信息的理解，包括事实认定、信息匹配、因果判断等。",
          features: "选项多为原文的同义替换，定位关键词即可找到答案出处。"
        },
        {
          type: "主旨题",
          proportion: "约15%",
          description: "考查对文章中心思想的概括能力。",
          features: "正确选项应涵盖全文核心内容，而非某个段落的细节。"
        },
        {
          type: "推断题",
          proportion: "约15%",
          description: "考查基于原文的推理判断能力。",
          features: "答案需基于原文逻辑推导，但不能超越原文信息进行过度推理。"
        },
        {
          type: "词义题",
          proportion: "约5%",
          description: "考查根据上下文推断词义或短语含义。",
          features: "需利用前后文的解释、对比、并列等关系来推断。"
        },
        {
          type: "态度题",
          proportion: "约5%",
          description: "考查判断作者态度、立场或语气。",
          features: "关注态度类形容词和副词，区分作者态度与引用态度。"
        }
      ],
      strategies: [
        {
          id: "sec2a-s1",
          title: "先题后文法",
          detail: "先读题干，带着问题去读文章，有针对性地定位关键信息。可节省时间并提高准确率。"
        },
        {
          id: "sec2a-s2",
          title: "定位关键词",
          detail: "利用题干中的专有名词、数字、特殊词汇定位到文章的具体段落和句子。"
        },
        {
          id: "sec2a-s3",
          title: "排除法",
          detail: "排除明显错误的选项（与原文矛盾、过于绝对、无中生有），缩小选择范围。"
        },
        {
          id: "sec2a-s4",
          title: "转折词后常为答案",
          detail: "however, but, yet, nevertheless 等转折词之后的内容往往是作者真正强调的观点，也是设题重点区域。"
        },
        {
          id: "sec2a-s5",
          title: "同义替换识别",
          detail: "正确选项通常是原文信息的同义替换（paraphrase），注意识别同义词、句式转换等。"
        }
      ],
      ref: "黄皮书经典版 + 张剑阅读80篇"
    },

    // ========== Section 2B: 新题型 ==========
    {
      id: "sec2b",
      title: "阅读理解Part B（新题型）",
      weight: "10分",
      description: "5题，每题2分。备选题型为多项对应或小标题对应，考查语篇理解和匹配能力。",
      ref: "黄皮书新题型专项P1-30",
      points: [
        {
          id: "sec2b-p1",
          title: "多项对应（Matching）",
          detail: "多项对应是英语二新题型的常考题型之一，要求考生从7个选项中选出5个，分别与文章中标有标记的5个部分进行匹配。这类题本质上是考查「同义替换」能力——选项中的表达与原文对应部分通常是语义相同但表述不同。解题的核心策略是「关键词匹配法」：先快速浏览所有选项，提取每个选项的核心关键词（名词、动词、形容词），然后逐一阅读文章中标有标记的部分，寻找与选项关键词语义对应的表达。英语二的多项对应通常涉及人物观点、机构特征或措施效果的匹配。做这类题时要注意排除已使用的选项，避免重复选择。常见错误是考生被选项中的某个词「吸引」而忽略了整体语义的对应，或者没有仔细对比相似选项的细微差异。建议做题时间控制在10-12分钟，先做确定性高的匹配，再回头攻克不确定的。",
          codeExample: "// 【真题例句示范】\n// 选项A：implement strict regulations on food safety\n// 选项B：invest in research and development\n// 选项C：improve employee training programs\n//\n// 原文段落1标记部分：The government should establish more rigorous standards\n//   for food quality control and enforce compliance among all producers.\n// 解析：establish rigorous standards = implement strict regulations → 选A\n\n// 原文段落2标记部分：Companies need to allocate more resources to innovation\n//   and technological advancement to stay competitive.\n// 解析：allocate resources to innovation = invest in R&D → 选B\n\n// 【多项对应做题模板】\n// 第一步（1分钟）：快速浏览7个选项，用铅笔圈出每个选项的2-3个核心关键词\n// 第二步：阅读文章中标有标记的部分，逐段处理\n// 第三步：将标记部分的关键信息与选项进行语义匹配\n// 第四步：确定匹配后，在选项旁打勾，避免重复使用\n// 第五步：如果某个匹配不确定，先跳过，做完确定的后回头处理\n\n// 【匹配技巧】\n// 1. 同义替换：选项的词和原文的词不同，但意思相同\n//    如：allocate money → invest in / fund\n//    如：set rules → regulate / establish standards\n// 2. 概括匹配：选项是原文内容的概括/总结\n// 3. 反向排除：如果某个选项明显与标记部分矛盾，直接排除",
          subPoints: [
            "快速浏览所有选项，把握每个选项的核心关键词",
            "阅读文章中标有标记的考查部分",
            "利用同义替换和语义匹配确定对应关系",
            "排除已使用的选项，避免重复选择"
          ],
          examFreq: 5
        },
        {
          id: "sec2b-p2",
          title: "小标题对应（Subheading Matching）",
          detail: "小标题对应是英语二新题型的另一常考题型，要求从7个小标题中选出5个，分别与文章的5个段落进行匹配。这类题考查的是段落主旨的概括能力，解题的关键在于快速抓取每段的核心意思并与小标题进行匹配。段落的首句通常是主题句，是匹配的首要依据；末句常为总结句，可作为补充参考。小标题通常是一个短语或简短句子，高度概括段落的核心内容。做这类题时需要特别注意区分相似标题的细微差异，例如「Improving Education Quality」（提高教育质量）和「Reforming Education System」（改革教育体制）看似相似但侧重点不同。常见错误是考生只根据段落中的某个词来选择标题，而没有理解整段的核心意思。建议先浏览所有小标题形成整体印象，然后逐段阅读段落首句来判断匹配，最后再快速扫描段落其他部分来验证。",
          codeExample: "// 【真题例句示范】\n// 小标题列表：\n// A. The Role of Government in Education\n// B. Challenges Facing Rural Schools\n// C. Technology's Impact on Learning\n// D. The Importance of Teacher Training\n// E. Funding Gap in Public Education\n//\n// 段落1首句：Rural schools across the country are struggling with declining\n//   enrollment, insufficient resources, and difficulty in attracting qualified teachers.\n// 解析：核心信息是 rural schools + struggling with challenges → 选B\n\n// 段落2首句：Recent studies show that interactive digital tools can significantly\n//   enhance student engagement and learning outcomes.\n// 解析：核心信息是 digital tools + enhance learning → 选C\n\n// 【小标题对应做题模板】\n// 第一步（1分钟）：浏览所有7个小标题，理解每个标题的核心含义\n// 第二步：逐段阅读，重点关注段落首句（主题句）\n// 第三步：将首句的核心信息与小标题进行语义匹配\n// 第四步：如果首句不够明确，再读段落末句（总结句）\n// 第五步：对于相似标题，回到段落寻找区分依据\n\n// 【匹配技巧】\n// 1. 核心词对应：段落中的核心名词/动词与小标题中的核心词对应\n// 2. 整体把握：不要只凭段落中的某个词选择，要理解整段意思\n// 3. 排除相似项：对比相似标题的细微差异，结合段落内容精确匹配\n// 4. 注意段落中的转折：转折后的内容可能才是段落的真正主旨",
          subPoints: [
            "先浏览所有小标题，理解每个标题的核心含义",
            "阅读各段落的首句（通常为主题句），抓住段落大意",
            "注意段落中的核心关键词与标题的语义对应",
            "对比相似标题的细微差异，精确匹配"
          ],
          examFreq: 5
        }
      ],
      strategies: [
        {
          id: "sec2b-s1",
          title: "找关键词匹配",
          detail: "快速定位文章和选项中的核心关键词，利用关键词匹配确定答案。"
        },
        {
          id: "sec2b-s2",
          title: "注意段落首尾句",
          detail: "段落首句通常为主题句，末句常为总结句，这两处是匹配小标题的重要依据。"
        },
        {
          id: "sec2b-s3",
          title: "排除已选项",
          detail: "每选出一个答案就排除对应选项，减少后续选择时的干扰。"
        },
        {
          id: "sec2b-s4",
          title: "注意同义替换",
          detail: "选项与原文通常不是完全相同的表述，注意识别同义替换和语义对应关系。"
        }
      ],
      ref: "黄皮书经典版"
    },

    // ========== Section 3: 翻译 ==========
    {
      id: "sec3",
      title: "翻译（英译汉）",
      weight: "15分",
      description: "将约150词的英语段落译为汉语。考查准确理解和流畅表达英语长难句的能力。",
      ref: "黄皮书翻译专项P1-20",
      points: [
        {
          id: "sec3-p1",
          title: "长难句分析",
          detail: "长难句是英语二翻译的核心难点，也是拿高分的关键。英语二翻译段落通常包含2-3个结构复杂的句子，涉及多重从句嵌套、长串并列成分和多种修饰语。分析长难句的第一步是「抓主干」——找出句子的主语、谓语动词和宾语（或表语），将主干与修饰成分分离。第二步是「理枝叶」——分析各种修饰成分（定语从句、状语从句、非谓语动词短语、介词短语等）与主干的关系。第三步是根据汉语表达习惯进行语序调整和拆分翻译。英语二的长难句中，最常见的结构是「主句 + which/that引导的定语从句 + 介词短语/分词状语」，翻译时通常将定语从句拆分为独立的汉语分句。常见错误是不分析句子结构就逐词翻译，导致译文不通顺或意思扭曲。建议每天练习1-2个长难句的翻译，重点训练「先分析结构，再组织译文」的习惯。",
          codeExample: "// 【真题例句示范】\n// 原文：The researchers, who have been studying the effects of social media\n//       on teenagers for over a decade, found that the constant exposure to\n//       carefully curated images has led to a significant increase in anxiety\n//       and depression among young people.\n\n// 【解析步骤】\n// 第一步：抓主干 → The researchers found that...\n// 第二步：理修饰 →\n//   - who引导的非限制性定语从句修饰researchers\n//   - that引导的宾语从句作found的宾语\n//   - 宾语从句中：constant exposure to... 是主语，has led to 是谓语\n// 第三步：调整语序翻译\n\n// 【参考译文】\n// 这些研究人员十多年来一直在研究社交媒体对青少年的影响，\n// 他们发现，持续接触经过精心修饰的图片，\n// 已导致年轻人中焦虑和抑郁情绪显著增加。\n\n// 【长难句分析模板】\n// 第一步：找谓语动词（一个句子可能有多个动词，但主干只有一个）\n// 第二步：确定主语和宾语（谁做了什么）\n// 第三步：识别从句类型（定语从句？状语从句？名词性从句？）\n// 第四步：划分意群（在从句连接词、介词处断开）\n// 第五步：按意群逐一翻译，最后调整汉语语序",
          subPoints: [
            "识别句子的主干（主谓宾/主系表）",
            "分析修饰成分（定语、状语、补语）的修饰关系",
            "处理多重从句的嵌套关系",
            "区分并列结构与从属结构"
          ],
          examFreq: 5
        },
        {
          id: "sec3-p2",
          title: "被动语态翻译",
          detail: "被动语态是英译汉中的高频考点，因为英语中被动语态的使用频率远高于汉语。英语二翻译段落中通常会出现2-3处被动语态，翻译时不能机械地全部译为「被」字句。处理英语被动语态有四种常用方法：一是转换为主动句（将英语被动句的主语译为汉语的宾语，将by后面的执行者译为主语）；二是使用汉语被动标记词「被」「受」「遭」「让」「给」等；三是译为无主语句（汉语中很多被动含义不需要主语，直接说「据调查」「发现」等）；四是隐性被动表达（汉语中有些句子形式上是主动的但含义是被动的，如「问题解决了」）。选择哪种方法取决于上下文的语境和汉语的表达习惯。常见错误是所有被动句都译为「被」字句，导致译文生硬不自然。建议平时积累「被动转主动」的经典例句，培养语感。",
          codeExample: "// 【真题例句示范】\n// 原文：It is widely acknowledged that education is regarded as the most\n//       important factor in personal development, and greater investment\n//       should be made in this field.\n\n// 【被动语态处理分析】\n// 1. \"It is widely acknowledged that...\" → 无人称被动 → 译为：\"人们普遍认为...\"\n//    （隐性被动，不译为\"它被广泛承认\"）\n// 2. \"education is regarded as\" → 被动 → 译为：\"教育被视为...\" 或 主动化：\"人们把教育看作...\"\n// 3. \"greater investment should be made\" → 被动 → 译为：\"应当加大投资\"\n//    （无主语句，不译为\"更大的投资应该被做出\"）\n\n// 【参考译文】\n// 人们普遍认为，教育是个人发展中最重要的因素，\n// 因此应当在这一领域加大投入。\n\n// 【被动语态翻译四种方法】\n// 1. 转为主动句：\n//    English was spoken by most people there.\n//    → 那里的大多数人说英语。（主语转换）\n// 2. 使用被动标记词：\n//    The problem was solved eventually.\n//    → 问题最终被/得到了解决。\n// 3. 译为无主语句：\n//    Attention should be paid to this issue.\n//    → 应当关注这个问题。\n// 4. 隐性被动（形式主动含义被动）：\n//    The door was opened. → 门开了。",
          subPoints: [
            "将被动语态译为主动句（主语转换）",
            "使用'被''受''遭''让'等被动标记词",
            "无主语句的翻译处理",
            "被动语态的隐性表达（汉语中不需要被动标记的情况）"
          ],
          examFreq: 4
        },
        {
          id: "sec3-p3",
          title: "从句翻译",
          detail: "从句翻译是英语二翻译中得分差距最大的部分，考查考生对各类从句的准确理解和汉语转换能力。英语二的翻译段落中最常出现的是定语从句（尤其是非限制性定语从句），其次是状语从句和宾语从句。定语从句的翻译有三种基本方法：前置译法（将短的定语从句译为「……的+名词」放在先行词前面，适用于较短的定语从句）、后置译法（将较长的定语从句拆分为独立的汉语分句，用「这」「他」等代词衔接）、分译法（将定语从句完全独立出来翻译为一个单独的句子）。非限制性定语从句（前面有逗号）通常表示补充说明，翻译时常译为并列分句。名词性从句一般保持原序翻译，但需注意that在汉语中不译出。状语从句翻译时需准确传达逻辑关系（因果、转折、条件等），有时需要调整从句的位置以符合汉语习惯。常见错误是不区分限制性和非限制性定语从句，导致译文逻辑不清。",
          codeExample: "// 【真题例句示范 - 非限制性定语从句】\n// 原文：The Chinese economy, which has grown at an average rate of 6% over\n//       the past decade, is now facing new challenges from both domestic and\n//       international markets.\n\n// 【解析】\n// which引导的非限制性定语从句补充说明Chinese economy\n// → 采用后置译法（分译为独立分句）\n\n// 【参考译文】\n// 中国经济在过去十年中以平均6%的速度增长，\n// 如今正面临来自国内外市场的新挑战。\n\n// 【真题例句示范 - 宾语从句】\n// 原文：Experts suggest that the government should adopt a more flexible\n//       policy to encourage innovation.\n// 【参考译文】专家建议政府应采取更加灵活的政策来鼓励创新。\n\n// 【从句翻译方法总结】\n// 定语从句：\n//   短定语（<8个词）→ 前置译法：\"...的名词\"\n//   长定语（≥8个词）→ 后置/分译法：拆为独立分句\n//   非限制性（有逗号）→ 通常译为并列分句\n// 名词性从句：\n//   主语从句 → it作形式主语时，先译that后面的内容\n//   宾语从句 → 保持原序，that不译\n//   同位语从句 → 用\"即\"\"也就是说\"连接，或冒号引出\n// 状语从句：\n//   注意逻辑关系词的准确翻译（although→尽管，unless→除非）",
          subPoints: [
            "定语从句：前置译法（短定语）、后置译法（长定语）、分译法",
            "名词性从句：保持原序或调整语序",
            "状语从句：注意逻辑关系的准确传达",
            "非限制性定语从句：常可译为并列分句或独立句"
          ],
          examFreq: 5
        },
        {
          id: "sec3-p4",
          title: "专业词汇翻译",
          detail: "英语二翻译段落常涉及经济、管理、社会、科技等领域的专业词汇，准确翻译这些词汇是基础分的重要保障。英语二的专业词汇翻译不需要达到专业翻译的水平，但要求做到「术语准确、表述规范」。常见的高频专业词汇包括：sustainable development（可持续发展）、intellectual property（知识产权）、supply chain（供应链）、consumer confidence（消费者信心）、demographic changes（人口结构变化）等。翻译专业词汇时，如果不确定标准译法，可以根据上下文语境推断其含义，采用「解释性翻译」（即不追求一个词对应一个词，而是把意思说清楚）。此外，英语中很多通用词汇在特定语境中有专业含义，例如「discipline」在学术语境中译为「学科」而非「纪律」，「capital」在经济语境中译为「资本」而非「首都」。常见错误是望文生义，按通用含义翻译专业词汇。建议在复习阅读理解时同步积累各领域的专业术语，建立自己的术语库。",
          codeExample: "// 【真题例句示范 - 经济类】\n// 原文：The government's fiscal policy, combined with monetary easing,\n//       has stimulated economic growth but also raised concerns about\n//       inflation and asset bubbles.\n\n// 【专业词汇对照】\n// fiscal policy → 财政政策\n// monetary easing → 货币宽松（政策）\n// stimulate economic growth → 刺激经济增长\n// inflation → 通货膨胀\n// asset bubbles → 资产泡沫\n\n// 【参考译文】\n// 政府的财政政策配合货币宽松措施，\n// 虽然刺激了经济增长，但也引发了对通货膨胀和资产泡沫的担忧。\n\n// 【常见领域专业词汇积累】\n// 经济类：GDP, inflation, deficit, surplus, recession, stimulus\n//   → 国内生产总值、通货膨胀、赤字、盈余、衰退、刺激\n// 管理类：corporate governance, stakeholders, performance evaluation\n//   → 公司治理、利益相关者、绩效考核\n// 科技类：artificial intelligence, algorithm, big data, automation\n//   → 人工智能、算法、大数据、自动化\n// 社会类：urbanization, demographic shift, social welfare, inequality\n//   → 城镇化、人口结构变化、社会福利、不平等\n\n// 【专业词汇翻译原则】\n// 1. 优先使用公认的标准译法\n// 2. 不确定时采用解释性翻译\n// 3. 注意通用词在特定语境中的专业含义\n// 4. 必要时可保留英文术语并加括号说明",
          subPoints: [
            "积累常见专业术语的标准译法",
            "利用上下文推断专业词汇的领域含义",
            "通用词汇在特定语境中的专业含义（如 discipline 学科/纪律）",
            "必要时保留原文术语并附加说明"
          ],
          examFreq: 4
        },
        {
          id: "sec3-p5",
          title: "语序调整",
          detail: "语序调整是英译汉中体现翻译水平的重要环节，英语和汉语在语序上存在系统性差异。英语倾向于「重心在前」——先说结果或结论，再说原因或条件；汉语则「重心在后」——先说原因，再说结果。英语的定语（形容词、介词短语、定语从句）通常放在名词后面；汉语的定语必须放在名词前面。英语的状语位置比较灵活，可以放在句首、句中或句末；汉语的状语通常放在动词前面。因此，翻译时经常需要进行语序调整，使译文符合汉语的表达习惯。英语二翻译中最常见的语序调整包括：时间/地点状语从句的位置调整（英语可后置，汉语常前置）、长定语从句从名词后移到名词前或拆分为独立分句、以及多重修饰语的重排。常见错误是按英语语序逐词翻译，导致译文读起来像「翻译腔」。建议在翻译完成后通读译文，检查是否符合汉语的语序习惯。",
          codeExample: "// 【真题例句示范】\n// 原文：The number of people living below the poverty line in developing\n//       countries has significantly decreased, thanks to the efforts of\n//       international organizations over the past two decades.\n\n// 【语序调整分析】\n// 1. 主语：The number of people living below the poverty line in developing countries\n//    → 英语：后置定语较长\n//    → 汉语：应将定语前置 → \"发展中国家生活在贫困线以下的人口数量\"\n// 2. 状语：thanks to the efforts of international organizations over the past two decades\n//    → 英语：原因状语在句末\n//    → 汉语：原因通常前置 → \"由于国际组织在过去二十年中的努力\"\n// 3. 全句调整：\n//    英语语序：主语 + has decreased + 状语\n//    汉语语序：由于...，主语 + 显著减少\n\n// 【参考译文】\n// 由于国际组织在过去二十年中的不懈努力，\n// 发展中国家生活在贫困线以下的人口数量已显著减少。\n\n// 【英汉语序差异对照表】\n// 英语：先结果后原因 → 汉语：先原因后结果\n// 英语：先结论后条件 → 汉语：先条件后结论\n// 英语：定语后置 → 汉语：定语前置\n// 英语：时间/地点状语灵活 → 汉语：大时间/大地点在前，小时间/小地点在后\n// 英语：重心在前 → 汉语：重心在后",
          subPoints: [
            "英语先结果后原因 → 汉语先原因后结果",
            "英语先主句后从句 → 汉语可能需要调整顺序",
            "英语后置定语 → 汉语前置定语",
            "英语重心在前 → 汉语重心在后"
          ],
          examFreq: 4
        }
      ],
      techniques: [
        {
          id: "sec3-t1",
          title: "顺译法",
          detail: "按英语原文的语序依次翻译为汉语，适用于英语语序与汉语语序相近的句子。"
        },
        {
          id: "sec3-t2",
          title: "倒译法",
          detail: "调整英语原文语序以符合汉语表达习惯，适用于英语后置修饰成分较多的情况。"
        },
        {
          id: "sec3-t3",
          title: "拆分法",
          detail: "将英语长句拆分为若干个汉语短句，分别翻译，适用于复杂长难句。"
        },
        {
          id: "sec3-t4",
          title: "合并法",
          detail: "将英语中分散的多个短句合并为汉语中的紧凑表达，使译文更加流畅。"
        },
        {
          id: "sec3-t5",
          title: "词性转换法",
          detail: "英语中的名词译为汉语动词，形容词译为名词等，以符合汉语表达习惯。"
        }
      ],
      ref: "黄皮书基础版 + 张剑翻译专项"
    },

    // ========== Section 4A: 小作文 ==========
    {
      id: "sec4a",
      title: "写作Part A（小作文/应用文写作）",
      weight: "10分",
      description: "约100词的应用文写作，考查实用文体写作能力。",
      ref: "黄皮书写作专项（小作文）P1-35",
      points: [
        {
          id: "sec4a-p1",
          title: "书信类（Letters）",
          detail: "书信类是考研英语二小作文中最重要的类型，历年考查频率极高。评分要点包括格式正确性（称呼、正文、落款的规范写法）、内容完整性（是否涵盖了题目要求的所有要点）、语言准确性（语法正确、用词恰当）以及语气得体性（正式/非正式场合的语言风格）。英语二常考的书信类型包括推荐信、感谢信、道歉信、投诉信、邀请信、求职信和建议信，其中推荐信和邀请信的考查频率最高。写书信时要注意「三段式」结构：第一段开门见山说明写信目的，第二段具体阐述内容（理由、细节、建议等），第三段礼貌结尾并表达期待。常见错误包括格式错误（如称呼后忘记逗号、落款后写全名而非签名）、内容遗漏（题目要求的要点没有全部覆盖）、以及语气不当（正式信件中使用口语化表达）。建议每种书信类型至少背诵一篇范文，掌握其固定结构和常用句型，考试时根据题目要求灵活套用。时间分配建议为审题2分钟、写作12分钟、检查1分钟。",
          codeExample: "// ========== 邀请信模板 ==========\n// Dear [Name],\n// I am writing to invite you to [活动名称], which will be held at\n// [地点] on [日期] at [时间].\n//\n// The event will feature [活动亮点/内容], and I believe it would be\n// a great opportunity for you to [邀请理由]. In addition, [其他吸引点].\n//\n// I would be delighted if you could accept this invitation. Please let\n// me know your decision by [截止日期]. Looking forward to your reply.\n//\n// Yours sincerely,\n// Li Ming\n\n// ========== 感谢信模板 ==========\n// Dear [Name],\n// I am writing to express my sincere gratitude for [感谢的具体事情].\n//\n// Your [帮助/支持/指导] has been invaluable to me. Without your [具体帮助],\n// I could not have [取得的成绩]. What impressed me most was [具体细节].\n//\n// Once again, thank you for your kindness and generosity. I hope to have\n// the opportunity to reciprocate in the future.\n//\n// Yours sincerely,\n// Li Ming\n\n// ========== 建议信模板 ==========\n// Dear [Name],\n// I am writing to offer some suggestions regarding [建议的主题].\n//\n// To begin with, it would be highly beneficial to [建议一]. Furthermore,\n// I suggest that [建议二]. Last but not least, [建议三].\n//\n// I hope you will find these suggestions helpful. I would be more than\n// happy to discuss this matter further at your convenience.\n//\n// Yours sincerely,\n// Li Ming\n\n// ========== 投诉信模板 ==========\n// Dear Sir/Madam,\n// I am writing to express my dissatisfaction with [投诉的具体问题].\n//\n// The problem lies in the fact that [详细描述问题]. This has caused me\n// [造成的不便/损失]. I have tried to [已采取的措施], but [结果].\n// Therefore, I request that [具体的解决要求].\n//\n// I would appreciate your prompt attention to this matter. Thank you\n// for your time and consideration.\n//\n// Yours faithfully,\n// Li Ming\n\n// ========== 道歉信模板 ==========\n// Dear [Name],\n// I am writing to apologize sincerely for [道歉的具体事情].\n//\n// I fully understand that my [行为] has caused you [造成的影响].\n// The reason was that [解释原因]. To make up for it, I would like to\n// [补救措施].\n//\n// Once again, I am truly sorry for the inconvenience. I assure you\n// that this will not happen again.\n//\n// Yours sincerely,\n// Li Ming\n\n// ========== 推荐信模板 ==========\n// Dear [Name],\n// I am writing to recommend [推荐的人/物/活动] to you.\n//\n// There are several reasons why I highly recommend [推荐对象].\n// First of all, [理由一]. Secondly, [理由二]. Last but not least,\n// [理由三]. I am confident that you will find [推荐对象] [评价].\n//\n// Please feel free to contact me if you need further information.\n//\n// Yours sincerely,\n// Li Ming\n\n// ========== 求职信模板 ==========\n// Dear Sir/Madam,\n// I am writing to apply for the position of [职位名称] advertised in [信息来源].\n//\n// I believe I am well-qualified for this position. I graduated from\n// [学校] with a degree in [专业], and I have [相关经验/技能].\n// Additionally, [其他优势].\n//\n// I would appreciate the opportunity for an interview to discuss my\n// qualifications further. Thank you for your consideration.\n//\n// Yours faithfully,\n// Li Ming",
          subPoints: [
            "推荐信（Recommendation Letter）：推荐人物/产品/活动，说明推荐理由",
            "感谢信（Thank-you Letter）：表达感谢，说明感谢原因，展望未来",
            "道歉信（Apology Letter）：真诚道歉，说明原因，提出补救措施",
            "投诉信（Complaint Letter）：说明投诉问题，表达不满，提出解决要求",
            "邀请信（Invitation Letter）：说明活动内容，表达邀请诚意，期待回复",
            "求职信（Application Letter）：说明求职意向，突出自身优势，表达期望"
          ],
          examFreq: 5
        },
        {
          id: "sec4a-p2",
          title: "通知/告示类（Notices & Announcements）",
          detail: "通知或告示类应用文在英语二小作文中偶尔考查，格式要求与书信类有显著区别。通知的格式包括：顶部居中写标题「Notice」（首字母大写），正文部分需包含活动的具体信息（时间、地点、内容、参与方式等），右下角署发布机构的名称（非个人姓名）和日期。通知的语气通常比较正式，语言简洁明了，不需要过多的客套话。正文可以采用「目的+详情+呼吁」的三段式结构：第一段说明发布通知的目的和主要内容，第二段提供具体细节，第三段呼吁参与或提醒注意事项。常见错误包括：署个人姓名而非机构名称（通知是机构对公众的告知，不应以个人名义发布）、格式不规范（标题不居中、缺少日期等）、以及内容不完整（遗漏了时间、地点等关键信息）。建议背诵1-2篇标准通知范文，掌握通知的固定格式和常用表达。",
          codeExample: "// ========== 通知模板 ==========\n//                        Notice\n//\n// December 25, 2025\n//\n// To enrich students' campus life and promote cultural exchange, the\n// Student Union is going to organize an International Cultural Festival.\n//\n// The festival will be held in the University Auditorium from 2:00 pm to\n// 5:00 pm on January 10, 2026. Activities include cultural performances,\n// traditional food tasting, and an exhibition of artworks from different\n// countries. All students and faculty members are welcome to participate.\n//\n// Those who wish to perform or volunteer should register at the Student\n// Union office before January 5. For more information, please contact us\n// at studentunion@university.edu.\n//\n//                                              Student Union\n\n// 【通知写作要点】\n// 1. 格式：标题居中（Notice），日期可放在标题下方或右下角\n// 2. 署名：机构名称（Student Union / Department of...），不署个人名\n// 3. 时态：将来事件用将来时或一般现在时\n// 4. 语气：正式、简洁、信息完整\n// 5. 必含要素：活动名称、时间、地点、参与对象、报名方式（如需）\n\n// 【通知常用句型】\n// 开头：\n//   - This is to inform you that...\n//   - We are pleased to announce that...\n//   - To [目的], [机构] will organize [活动]\n// 详情：\n//   - The event will be held at [地点] on [日期] from [时间] to [时间]\n//   - All [参与对象] are welcome to participate / attend\n//   - Those who are interested should register before [截止日期]\n// 结尾：\n//   - For more information, please contact...\n//   - We look forward to your participation",
          subPoints: [
            "通知：包含标题（Notice）、正文（活动时间/地点/内容）、发布单位和日期",
            "告示：告知公众某项信息或规定",
            "注意格式：通知不署个人姓名，署机构名称"
          ],
          examFreq: 4
        },
        {
          id: "sec4a-p3",
          title: "备忘录（Memo）",
          detail: "备忘录是考研英语二小作文中偶尔出现的应用文类型，主要用于机构内部的信息传达。备忘录的格式与书信和通知都不同，有固定的四行抬头：To（收件人）、From（发件人）、Date（日期）和Subject（主题），每行后跟冒号然后填写相应内容。正文部分直接陈述要点，不需要称呼和落款。备忘录的语气介于正式和非正式之间，比书信简洁，但比口头交流正式。正文通常采用「问题/事项+具体内容+要求/建议」的结构，语言要求简洁明了、重点突出。常见错误包括：格式不完整（漏掉To/From/Date/Subject中的某项）、正文过于冗长（备忘录要求简洁）、以及语气不当（过于随意或过于正式）。虽然备忘录的考查频率不高，但掌握其格式和写法可以应对突发题型。建议熟悉备忘录的标准格式，准备1-2篇范文作为储备。",
          codeExample: "// ========== 备忘录模板 ==========\n//\n// To:    All Department Managers\n// From:  Director of Human Resources\n// Date:  January 15, 2026\n// Subject: New Employee Training Program\n//\n// This memo is to inform you that a new employee training program will\n// be implemented starting next month.\n//\n// The training program consists of three modules: company culture and\n// values, professional skills development, and team collaboration.\n// Each department is required to nominate at least two employees to\n// attend the first session, which will be held on February 10.\n//\n// Please submit the names of nominated employees to the HR office by\n// January 30. If you have any questions, feel free to contact me.\n\n// 【备忘录写作要点】\n// 1. 格式：To / From / Date / Subject 四行抬头，不可遗漏\n// 2. 正文：直接陈述，不要称呼和落款\n// 3. 语气：正式但可稍显亲切，适合内部沟通\n// 4. 结构：目的说明 → 具体内容 → 行动要求\n// 5. 时态：陈述事实用一般现在时，将来事项用将来时\n\n// 【备忘录常用句型】\n// 开头：\n//   - This memo is to inform you that...\n//   - I am writing to bring to your attention the matter of...\n//   - The purpose of this memo is to update you on...\n// 正文：\n//   - Please be advised that...\n//   - It has been decided that...\n//   - Each department is required/expected to...\n// 结尾：\n//   - Please submit [材料] by [日期]\n//   - If you have any questions, feel free to contact me",
          subPoints: [
            "To（收件人）/ From（发件人）/ Date（日期）/ Subject（主题）",
            "正文简洁明了，直接陈述要点",
            "语气正式但可稍显亲切"
          ],
          examFreq: 3
        }
      ],
      format: [
        { element: "称呼（Salutation）", desc: "Dear Sir/Madam, Dear Professor Smith 等，注意大写和逗号" },
        { element: "正文（Body）", desc: "一般分2-3段：开门见山说明目的 → 具体阐述内容 → 礼貌结尾" },
        { element: "落款（Sign-off）", desc: "Yours sincerely/truly/faithfully, + 签名（非打印名）" }
      ],
      templates: {
        opening: [
          "I am writing to express my gratitude/apology/concern about...",
          "I am writing this letter to recommend/invite/inform you that...",
          "I am writing to apply for the position of...",
          "I would like to draw your attention to the matter of..."
        ],
        body: [
          "There are several reasons why I would like to recommend... First of all... Secondly... Last but not least...",
          "I sincerely apologize for the inconvenience caused by... To make up for it, I would like to...",
          "The problem lies in the fact that... I suggest that you take immediate action to..."
        ],
        closing: [
          "I am looking forward to your favorable reply/prompt attention to this matter.",
          "Thank you for your time and consideration.",
          "Should you have any questions, please do not hesitate to contact me.",
          "I would appreciate it if you could take my request into consideration."
        ]
      },
      ref: "黄皮书写作专项"
    },

    // ========== Section 4B: 大作文 ==========
    {
      id: "sec4b",
      title: "写作Part B（大作文/图表作文）",
      weight: "15分",
      description: "约150词的图表作文，考查图表描述、数据分析、趋势论述和观点表达能力。",
      ref: "黄皮书写作专项（大作文）P36-80",
      points: [
        {
          id: "sec4b-p1",
          title: "图表类型识别与描述",
          detail: "英语二大作文的核心特征是图表作文，要求考生能准确识别柱状图、折线图、饼图和表格等不同类型的图表，并用恰当的语言进行描述。每种图表的描述重点不同：柱状图重在比较不同类别数据的差异（多用compared with, while, whereas等对比表达）；折线图重在描述数据随时间的变化趋势（多用increase, decrease, fluctuate等趋势动词）；饼图重在展示各部分占总体的比例关系（多用account for, make up, occupy等占比表达）；表格重在多维度数据的对比分析。英语二历年真题中以柱状图和饼图的考查频率最高。描述图表时不需要罗列所有数据，而是要抓住关键特征——极值（最大值和最小值）、主要趋势和显著差异。常见错误是机械地罗列数据而没有进行分析概括，或者描述语言单调重复。建议每种图表类型准备3-5个常用句型，考试时灵活套用。",
          codeExample: "// 【各类型图表描述模板】\n\n// ===== 柱状图（Bar Chart）=====\n// As is shown in the bar chart, there are significant differences among\n// the five categories. Category A ranks first, accounting for X%,\n// while Category B occupies only Y%. Compared with A, C shows a\n// moderate figure of Z%.\n// 特征：比较差异，用对比词连接\n\n// ===== 折线图（Line Chart）=====\n// The line chart illustrates the changes in [主题] from [年份A] to [年份B].\n// As can be seen, the number/percentage experienced a dramatic increase\n// from X to Y during this period. After reaching a peak of Z in [年份],\n// it then declined gradually to W.\n// 特征：描述趋势变化，用趋势动词和幅度副词\n\n// ===== 饼图（Pie Chart）=====\n// The pie chart reveals the proportion of [各部分] in [总体].\n// A constitutes/occupies/accounts for the largest share at X%.\n// B comes second with Y%, followed by C at Z%. The remaining D and E\n// make up only W% and V% respectively.\n// 特征：描述占比，用占比动词和排序表达\n\n// ===== 表格（Table）=====\n// According to the table, the data varies significantly across different\n// [维度]. In terms of [维度1], A leads with X, whereas B trails behind\n// at Y. When it comes to [维度2], the situation is reversed.\n// 特征：多维度对比，用 in terms of, when it comes to 切换维度\n\n// 【常用数据描述表达】\n// 趋势动词：increase, rise, grow, decline, decrease, fall, drop, fluctuate\n// 幅度副词：sharply, dramatically, significantly, steadily, gradually, slightly\n// 占比表达：account for, make up, constitute, occupy, represent\n// 对比表达：compared with, in contrast, while, whereas, by contrast",
          subPoints: [
            "柱状图（Bar Chart）：比较不同类别数据的差异",
            "折线图（Line Chart）：描述数据随时间的变化趋势",
            "饼图（Pie Chart）：展示各部分占总体的比例关系",
            "表格（Table）：呈现多维数据，便于对比分析"
          ],
          examFreq: 5
        },
        {
          id: "sec4b-p2",
          title: "图表描述段",
          detail: "图表描述段是大作文的第一段（约30-40词），也是最容易被模式化的一段。该段的核心任务是概述图表主题并描述最显著的数据特征，不需要面面俱到地描述每一个数据点。写作时建议采用「总-分」结构：先用一句话概述图表的主题（「如图所示，该图表反映了……的变化趋势」），再用1-2句话描述最关键的数据特征（最大值、最小值、主要变化趋势）。描述数据时要使用准确的表达方式：表示上升用 increase/rise/grow/climb，表示下降用 decrease/decline/fall/drop，表示波动用 fluctuate/oscillate，配合幅度副词（sharply/gradually/steadily/slightly）来精确描述变化幅度。常见错误包括：描述过于详细导致字数超标（第一段应控制在40词以内）、缺少总体概述直接进入数据描述、以及数据描述错误（看错图表数据或用错单位）。建议练习时计时5分钟完成第一段，培养快速抓取关键数据的能力。",
          codeExample: "// 【图表描述段万能模板】\n// As is clearly shown/illustrated in the [chart/graph/table],\n// [主题] experienced/witnessed some significant changes during\n// the period from [年份A] to [年份B]. To be specific, [最大数据]\n// accounted for/witnessed [数据值], [对比关系] while/whereas\n// [最小或对比数据] was only [数据值].\n\n// 【真题示例 - 柱状图：某市居民消费支出构成变化】\n// As is clearly shown in the bar chart, the composition of residents'\n// consumer spending in City X underwent significant changes from 2015\n// to 2025. To be specific, the proportion of spending on education\n// and entertainment increased dramatically from 15% to 35%, while that\n// on food and clothing declined steadily from 45% to 25%.\n\n// 【真题示例 - 饼图：大学生兼职原因调查】\n// The pie chart above illustrates the main reasons why college students\n// take part-time jobs. Financial pressure constitutes the largest\n// proportion at 40%, followed by the desire to gain work experience\n// at 30%. By contrast, only 15% of students work part-time for\n// social networking purposes.\n\n// 【描述段常用句型】\n// 开头句：\n//   - As is clearly shown in the chart/graph/table...\n//   - The chart above illustrates/reveals/demonstrates...\n//   - According to the figures given in the chart...\n// 数据句：\n//   - ...increased/decreased from X to Y\n//   - A accounts for X%, ranking first/second among all categories\n//   - The number reached its peak/lowest point of X in [年份]\n//   - By contrast/Compared with A, B...",
          subPoints: [
            "概述图表主题（As is shown in the chart...）",
            "描述主要数据特征（极值、趋势、占比）",
            "不需要描述所有数据，重点突出关键信息",
            "使用准确的数据描述用语（increase/decrease/rise/fall sharply/gradually）"
          ],
          examFreq: 5
        },
        {
          id: "sec4b-p3",
          title: "原因分析段",
          detail: "原因分析段是大作文的第二段（约70-80词），也是体现考生思维深度和分析能力的核心段落。该段的任务是分析图表数据变化背后的原因或推动因素，要求至少给出2-3个合理且有说服力的原因。分析原因时可以从多个角度切入：社会层面（social factors，如社会观念变化、人口结构改变）、经济层面（economic factors，如收入增长、消费升级）、技术层面（technological factors，如互联网普及、技术进步）和政策层面（policy factors，如政府政策调整、法规变化）。每个原因的阐述建议采用「主题句+解释说明」的格式，即先点出原因，再用1-2句话解释这个原因如何导致了图表中的数据变化。使用因果连接词（due to, owing to, on account of, as a result of, result from）来强化逻辑关系。常见错误是原因分析空洞无物、缺少逻辑支撑，或者只给一个原因导致内容不够充实。建议平时关注社会热点话题，积累各领域的分析角度和论据素材。",
          codeExample: "// 【原因分析段万能模板】\n// There are several reasons/account for this phenomenon/trend.\n// First and foremost, [原因一]. [展开解释：具体说明原因一如何导致数据变化].\n// Furthermore/In addition, [原因二]. [展开解释：具体说明原因二的影响].\n// Last but not least, [原因三]. [展开解释：如有需要].\n\n// 【真题示例 - 居民教育娱乐支出增加的原因分析】\n// There are several reasons accounting for this trend. First and\n// foremost, with the rapid development of the economy, people's\n// living standards have improved significantly, enabling them to\n// allocate more resources to education and personal development.\n// Furthermore, the intensifying competition in the job market has\n// made people realize the importance of continuous learning, thus\n// driving up the demand for educational services. Last but not least,\n// the widespread use of the internet has made various forms of\n// entertainment more accessible and affordable than ever before.\n\n// 【原因分析常用表达】\n// 引出原因：\n//   - There are several reasons for this phenomenon.\n//   - The following factors may contribute to this trend.\n//   - This change can be attributed to the following reasons.\n// 列举原因：\n//   - First and foremost / To begin with / For one thing\n//   - Furthermore / Moreover / In addition / For another\n//   - Last but not least / Finally / Most importantly\n// 解释原因：\n//   - due to / owing to / on account of / as a result of\n//   - enable sb. to do sth. / make it possible for sb. to do sth.\n//   - drive up / contribute to / lead to / result in",
          subPoints: [
            "从社会、经济、技术、政策等角度分析原因",
            "使用因果论证逻辑（due to, owing to, on account of, result from）",
            "至少给出2-3个合理的原因",
            "原因应有说服力，避免空洞的套话"
          ],
          examFreq: 5
        },
        {
          id: "sec4b-p4",
          title: "总结趋势/建议段",
          detail: "总结趋势段是大作文的第三段（约30-40词），也是收尾段落，要求对全文进行总结并适当展望未来或提出建议。该段的写作目标是给读者留下清晰的最终印象，不宜过长，3-4句话即可。结尾段的内容可以有三种方向：一是总结趋势（概括数据变化的核心含义），二是合理预测未来（基于现有趋势进行合理推测），三是提出建议（针对图表反映的问题给出建设性意见）。使用总结性连接词（in conclusion, to sum up, in summary, all in all）开头，然后选择上述一种或两种方向展开。预测未来时使用委婉表达（it is likely that, we can reasonably expect, there is every reason to believe），避免过于绝对的预测。提出建议时使用建议性表达（it is advisable that, effective measures should be taken, it is high time that）。常见错误是结尾段过于冗长（超过50词），或者提出了与前文矛盾的观点。建议准备2-3个万能结尾句型，考试时根据文章内容灵活调整。",
          codeExample: "// 【总结段万能模板】\n\n// 模板一：总结+预测\n// In conclusion/To sum up, the chart reveals a clear trend of\n// [趋势概括]. Taking all these factors into consideration, I am\n// convinced that this trend will continue in the years to come.\n// It is likely that [具体预测].\n\n// 模板二：总结+建议\n// From the analysis above, we can reasonably conclude that [结论].\n// It is advisable that [建议一]. Meanwhile, [建议二]. Only in this\n// way can we [期望的结果].\n\n// 模板三：总结+展望\n// In summary, [总结核心观点]. Looking ahead, there is every reason\n// to believe that [积极展望]. We should [呼吁行动].\n\n// 【真题示例】\n// In conclusion, the chart reveals a clear trend that people are\n// increasingly willing to invest in education and personal development.\n// Looking ahead, this trend is likely to continue as the knowledge\n// economy deepens. It is advisable that both individuals and the\n// government attach greater importance to education, as it will\n// ultimately benefit the long-term development of our society.\n\n// 【总结段常用句型】\n// 总结：\n//   - In conclusion, the chart reveals a clear trend of...\n//   - From the analysis above, we can reasonably conclude that...\n//   - To sum up, [现象] is a reflection of [深层含义]\n// 预测：\n//   - It is likely that this trend will continue in the years to come.\n//   - We can reasonably expect that...\n//   - There is every reason to believe that...\n// 建议：\n//   - It is advisable that effective measures should be taken to...\n//   - It is high time that we paid more attention to...\n//   - Only by doing so can we ensure a better future.",
          subPoints: [
            "总结全文观点（In conclusion, To sum up, In summary）",
            "合理预测未来趋势（It is likely that... / We can reasonably expect...）",
            "提出建设性建议或展望",
            "注意结尾段不宜过长，3-4句即可"
          ],
          examFreq: 4
        }
      ],
      templates: {
        chartDescription: [
          "As is clearly shown in the chart/graph/table, ...",
          "The chart above illustrates the changes/trends of...",
          "According to the figures given in the chart, we can see that...",
          "It can be seen from the graph that there was a significant increase/decrease in..."
        ],
        trendAnalysis: [
          "The number/percentage of ... increased/dramatically rose from X to Y during the period of...",
          "There was a sharp decline/steady growth in the figure of...",
          "A accounts for X% of the total, ranking first among all the categories.",
          "By contrast, the figure for ... dropped to its lowest point of..."
        ],
        contrastExpression: [
          "Compared with A, B shows a completely different trend.",
          "While A experienced a steady increase, B witnessed a dramatic decline.",
          "The gap between A and B widened/narrowed significantly.",
          "A is twice/three times as much as B."
        ],
        conclusion: [
          "In conclusion, the chart reveals a clear trend of...",
          "From the analysis above, we can reasonably conclude that...",
          "It is advisable that effective measures should be taken to...",
          "Looking ahead, I believe this trend will continue in the years to come."
        ]
      },
      ref: "黄皮书写作专项"
    },

    // ========== 补充: 词汇与语法 ==========
    {
      id: "sec5",
      title: "词汇与语法补充",
      weight: "基础能力",
      description: "贯穿所有题型的核心词汇和语法知识，是英语二备考的基础。",
      ref: "黄皮书基础版（词汇语法）P1-60",
      points: [
        {
          id: "sec5-p1",
          title: "核心词汇5500词",
          detail: "考研英语大纲要求掌握约5500个核心词汇，这些词汇是阅读理解、翻译和写作的基础。按照历年真题的出现频率，这5500词可分为三个层次：高频词汇（约1500词）在真题中反复出现，必须做到「四会」——会认、会写、会搭配、会用；中频词汇（约2000词）在真题中多次出现，要求能准确理解含义和常见搭配；低频词汇（约2000词）出现频率较低，了解基本含义即可。词汇学习的核心方法不是孤立地背单词，而是在语境中积累：通过阅读真题文章来记忆单词，注意单词的词性变化（如 economy→economic→economical→economically）和固定搭配。特别需要关注的是「熟词生义」现象，如「weather」除「天气」外还有「经受住」之意（weather the storm），「observe」除「观察」外还有「遵守」之意（observe the law）。建议每天复习50-80个单词，利用艾宾浩斯遗忘曲线安排复习周期，同时将做题中遇到的生词及时整理到笔记本上。",
          codeExample: "// 【高频核心词汇分类记忆】\n\n// 经济类高频词：\n// economy (n. 经济) / economic (adj. 经济的) / economical (adj. 节约的)\n// inflate (v. 膨胀) → inflation (n. 通货膨胀)\n// revenue (n. 收入/税收) / expenditure (n. 支出) / deficit (n. 赤字)\n// boom (n./v. 繁荣) / recession (n. 衰退) / stimulate (v. 刺激)\n\n// 社会类高频词：\n// demographic (adj. 人口统计的) / urbanization (n. 城镇化)\n// inequality (n. 不平等) / discrimination (n. 歧视)\n// welfare (n. 福利) / poverty (n. 贫困) / migration (n. 迁移)\n\n// 科技类高频词：\n// innovation (n. 创新) / algorithm (n. 算法)\n// artificial intelligence (n. 人工智能) / automation (n. 自动化)\n// breakthrough (n. 突破) / transform (v. 转变)\n\n// 【熟词生义高频词】\n// weather: 天气 → 经受住 (weather the storm)\n// observe: 观察 → 遵守 (observe the law)\n// accommodate: 容纳 → 适应/迎合 (accommodate the needs)\n// champion: 冠军 → 捍卫/拥护 (champion a cause)\n// discipline: 纪律 → 学科 (academic discipline)\n// address: 地址 → 解决/处理 (address the issue)\n// mine: 矿 → 开采/挖掘 (mine the data)\n\n// 【词汇学习建议】\n// 1. 按频率分层次记忆：先背高频1500词，再扩展中低频词\n// 2. 在真题语境中记忆：不要脱离文章孤立背词\n// 3. 注意一词多义和熟词生义\n// 4. 掌握词根词缀：un-/dis-/re-/-tion/-ment/-able/-ful\n// 5. 整理真题中的固定搭配",
          subPoints: [
            "高频词汇（约1500词）：历年真题中出现频率最高的词汇，需熟练掌握",
            "中频词汇（约2000词）：常见但频率略低，需认识并能理解",
            "低频词汇（约2000词）：出现频率较低，了解基本含义即可",
            "词汇学习要求：掌握词性、搭配、同义词、反义词"
          ],
          examFreq: 5
        },
        {
          id: "sec5-p2",
          title: "定语从句（Attributive Clause）",
          detail: "定语从句是考研英语二中出现频率最高的语法现象，几乎每篇阅读理解和翻译中都会涉及。定语从句分为限制性定语从句（无逗号，对先行词起限定作用，译为「……的」前置定语）和非限制性定语从句（有逗号，对先行词起补充说明作用，常译为并列分句）。关系代词（that/which/who/whom/whose）在从句中充当主语、宾语或定语，关系副词（where/when/why）在从句中充当地点状语、时间状语和原因状语。选择关系词的关键是分析从句中缺少什么成分：缺主语/宾语用关系代词，缺状语用关系副词。英语二中常考的特殊结构包括「介词+关系代词」（如 the reason for which, the house in which）和「as/which引导的非限制性定语从句」（as可放在句首，which不能）。常见错误是将where误用为which（从句中缺少的是地点状语而非主宾语），或混淆限制性与非限制性定语从句的翻译方法。建议每天分析2-3个真题中的定语从句，训练快速识别和分析的能力。",
          codeExample: "// 【定语从句核心规则】\n// 缺主/宾语 → 关系代词：that/which/who/whom/whose\n// 缺状语   → 关系副词：where/when/why\n\n// 【真题例句分析】\n\n// 1. 限制性定语从句\n// 原文：The people who work hard will eventually succeed.\n// 分析：从句缺主语(who指人) → who\n// 译文：努力工作的人最终会成功。\n\n// 2. 非限制性定语从句\n// 原文：Beijing, which is the capital of China, has a long history.\n// 分析：逗号后为补充说明 → which\n// 译文：北京是中国的首都，有着悠久的历史。\n\n// 3. where vs which\n// 原文：This is the school where I studied for three years.\n// 分析：从句中 studied 后面缺地点状语(在哪学) → where\n// 错误：This is the school which I studied for three years. (studied缺宾语则OK)\n\n// 4. 介词+关系代词\n// 原文：The house in which he lives was built in 1990.\n// = The house where he lives was built in 1990.\n// = The house which/that he lives in was built in 1990.\n\n// 5. as vs which (非限制性)\n// As is known to all, the earth is round. (as可放句首)\n// The earth is round, which is known to all. (which不可放句首)\n\n// 【解题模板】\n// 第一步：找到先行词（被定语从句修饰的名词）\n// 第二步：分析从句中缺少什么成分（主/宾/状）\n// 第三步：根据缺少的成分选择关系词\n// 第四步：判断是限制性还是非限制性（有无逗号）\n// 第五步：根据类型选择翻译方法（前置/后置/分译）",
          subPoints: [
            "限制性定语从句与非限制性定语从句的区别",
            "关系代词（that/which/who/whom/whose）和关系副词（where/when/why）的用法",
            "介词+关系代词结构",
            "as/which 引导的非限制性定语从句"
          ],
          examFreq: 5
        },
        {
          id: "sec5-p3",
          title: "名词性从句（Noun Clause）",
          detail: "名词性从句在考研英语二中是阅读理解和翻译的重要语法点，包括主语从句、宾语从句、表语从句和同位语从句四种类型。这四种从句的共同特点是整个从句在主句中充当名词的作用，由that, whether, if或wh-词引导。that在名词性从句中只起连接作用，不充当任何成分，也没有实际含义；whether和if表示「是否」；wh-词（what, who, which, whose, when, where, why, how）既起连接作用又在从句中充当成分。英语二中特别需要注意的是it作形式主语或形式宾语的句型（如 It is important that..., I find it necessary that...），以及同位语从句与定语从句的区分（同位语从句中that不充当成分，从句内容是对前面名词的解释说明；定语从句中that必须充当成分）。常见错误是混淆that引导的同位语从句和定语从句，或者在使用it作形式主语时漏掉that。建议掌握常见的主语从句句型和同位语从句的先行名词（fact, idea, evidence, belief, conclusion等）。",
          codeExample: "// 【名词性从句四种类型】\n\n// 1. 主语从句\n// That the earth is round is a fact. (that引导，不充当成分)\n// What we need is more time. (what引导，充当need的宾语)\n// Whether he will come remains uncertain. (whether引导，表示\"是否\")\n// → 常用it作形式主语：It is a fact that the earth is round.\n\n// 2. 宾语从句\n// I believe that he is honest. (that引导)\n// I don't know what he wants. (what引导，充当wants的宾语)\n// I wonder if/whether she will come. (if/whether引导)\n\n// 3. 表语从句\n// The fact is that we have no money. (that引导)\n// The question is whether we should go. (whether引导，不可用if)\n// This is what I want. (what引导)\n\n// 4. 同位语从句\n// The fact that he passed the exam surprised everyone.\n// (that不充当成分，对fact进行解释说明)\n// The evidence that smoking causes cancer is overwhelming.\n\n// 【同位语从句 vs 定语从句区分】\n// 同位语：The news that he told me is true. → that充当told的宾语 → 定语从句\n// 同位语：The news that he won the prize is true. → that不充当成分 → 同位语从句\n// 判断方法：that在从句中是否充当成分？\n//   不充当成分 → 同位语从句（that后是完整的句子）\n//   充当成分 → 定语从句\n\n// 【it作形式主语的常见句型】\n// It is + adj. + that... (important/necessary/likely/obvious that)\n// It is + n. + that... (a fact/a pity/a shame that)\n// It is + v.-ed + that... (reported/believed/estimated that)\n// It + v. + that... (seems/happens/turns out that)",
          subPoints: [
            "that/whether/if 引导的名词性从句",
            "what/who/which/whose 引导的名词性从句",
            "it 作形式主语/形式宾语的句型",
            "同位语从句与定语从句的区分"
          ],
          examFreq: 4
        },
        {
          id: "sec5-p4",
          title: "状语从句（Adverbial Clause）",
          detail: "状语从句在考研英语二中无处不在，是阅读理解和翻译中最基础也最重要的语法结构之一。状语从句由从属连词引导，在主句中充当状语，表示时间、地点、原因、条件、让步、结果、目的等逻辑关系。英语二中常考的状语从句类型包括：让步状语从句（although/though/even if/while/no matter wh-，考查频率最高，因为转折处常为考点）、条件状语从句（if/unless/as long as/provided that）、原因状语从句（because/since/as/now that）和时间状语从句（when/while/as/before/after/since/until）。特别需要注意的易混点是while的三种用法：表示「当……的时候」（时间）、表示「虽然/尽管」（让步）、表示「然而/而」（对比并列）。翻译状语从句时，汉语通常将时间、条件、原因等状语从句放在主句前面，而英语的位置比较灵活。常见错误是混淆while的多种含义，或将since误解为「自从」（since还可表示「既然/因为」）。建议将各类状语从句的引导词整理成表格对比记忆。",
          codeExample: "// 【状语从句分类大全】\n\n// 1. 时间状语从句\n//    when(当...时) / while(在...期间) / as(一边...一边/随着)\n//    before(在...之前) / after(在...之后) / since(自从)\n//    until/till(直到...才) / as soon as(一...就) / the moment(一...就)\n\n// 2. 条件状语从句\n//    if(如果) / unless(除非=if not) / as long as(只要)\n//    provided that(假如) / on condition that(在...条件下)\n//    suppose/supposing that(假如)\n\n// 3. 让步状语从句（考查频率最高）\n//    although/though(虽然) / even if/even though(即使)\n//    while(尽管/然而) / no matter + wh- = wh- + ever\n//    despite/in spite of(注意：后面接名词，不是从句)\n\n// 4. 原因状语从句\n//    because(因为，语气最强) / since(既然，已知原因)\n//    as(因为，语气最弱) / now that(既然，口语化)\n\n// 5. 结果状语从句\n//    so...that(如此...以至于) / such...that(如此...以至于)\n//    so that(结果是)\n\n// 6. 目的状语从句\n//    so that(为了) / in order that(为了)\n\n// 【易混点辨析】\n// while的三种用法：\n//   While I was reading, he came in. (时间：当...时)\n//   While he is young, he is very experienced. (让步：尽管/虽然)\n//   I like tea while she likes coffee. (对比：然而/而)\n\n// because/since/as 的区别：\n//   because: 回答why的提问，语气最强，放在句末\n//   since: 原因已知晓，语气较弱，常放在句首\n//   as: 语气最弱，常放在句首",
          subPoints: [
            "时间状语从句：when/while/as/before/after/since/until/till",
            "条件状语从句：if/unless/as long as/provided that/on condition that",
            "让步状语从句：although/though/even if/while/no matter + wh-",
            "原因状语从句：because/since/as/now that",
            "结果状语从句：so...that/such...that",
            "目的状语从句：so that/in order that"
          ],
          examFreq: 4
        },
        {
          id: "sec5-p5",
          title: "非谓语动词（Non-finite Verbs）",
          detail: "非谓语动词是考研英语二中最核心、最常考的语法点，在阅读理解的长难句分析和翻译中几乎处处可见。非谓语动词包括三种形式：不定式（to do）、动名词（doing）和分词（现在分词doing和过去分词done）。选择哪种非谓语形式的关键是判断动作与逻辑主语的关系（主动还是被动）和时间关系（同时进行还是先于/后于主句动作）。不定式to do多表示目的或将来的动作，可作主语、宾语、宾补和目的状语；动名词doing多表示一般性或抽象的动作，可作主语、宾语和表语；现在分词doing表示主动和进行，过去分词done表示被动和完成。英语二中特别容易出错的是非谓语动词作状语时的逻辑主语判断——非谓语动词的逻辑主语必须与主句主语一致。此外，独立主格结构（名词/代词+分词，有自己独立的主语）也是翻译中的常考点。常见错误包括：将to do和doing混用（如enjoy to do应为enjoy doing）、逻辑主语不一致（如Looking out of the window, the mountain was beautiful——looking的逻辑主语变成了mountain，逻辑不通）。建议系统整理非谓语动词的用法规则表，并每天练习1-2个长难句的非谓语分析。",
          codeExample: "// 【非谓语动词核心判断规则】\n// 主动 + 进行/一般 → doing (现在分词/动名词)\n// 被动 + 完成     → done (过去分词)\n// 主动 + 将来/目的 → to do (不定式)\n\n// 【真题例句分析】\n\n// 1. 不定式 to do（表目的）\n// 原文：Many companies have adopted AI technology to improve efficiency.\n// 分析：to improve 表目的（为了提高效率）\n// 译文：许多公司采用了人工智能技术来提高效率。\n\n// 2. 现在分词 doing（表主动+进行）\n// 原文：The students working in the lab are from the physics department.\n// 分析：working 主动（学生在工作）→ 现在分词作后置定语\n// 译文：在实验室工作的学生来自物理系。\n\n// 3. 过去分词 done（表被动+完成）\n// 原文：The problem discussed at the meeting has been resolved.\n// 分析：discussed 被动（问题被讨论）→ 过去分词作后置定语\n// 译文：会议上讨论的问题已经得到解决。\n\n// 4. 非谓语作状语\n// 原文：Having finished the report, she submitted it to her supervisor.\n// 分析：finish先于submit完成 → having done\n// 译文：完成报告后，她将其提交给了导师。\n\n// 5. 独立主格结构\n// 原文：Weather permitting, we will hold the event outdoors.\n// 分析：Weather不是主句主语we → 独立主格（名词+现在分词）\n// 译文：天气允许的话，我们将在户外举办活动。\n\n// 【常接to do / doing的动词】\n// 只接to do：want, hope, decide, plan, expect, promise, refuse, manage\n// 只接doing：enjoy, avoid, mind, finish, practice, suggest, consider\n// 接to do/doing意思不同：\n//   remember to do(记得要做) / remember doing(记得做过)\n//   stop to do(停下来去做) / stop doing(停止做)\n//   forget to do(忘记要做) / forget doing(忘记做过)\n//   try to do(努力去做) / try doing(尝试做)",
          subPoints: [
            "不定式（to do）：作目的状语、宾补、主语、宾语",
            "动名词（doing）：作主语、宾语、表语、定语",
            "现在分词（doing）vs 过去分词（done）：主动vs被动，进行vs完成",
            "独立主格结构：名词/代词 + 分词，有自己独立的主语"
          ],
          examFreq: 5
        },
        {
          id: "sec5-p6",
          title: "虚拟语气（Subjunctive Mood）",
          detail: "虚拟语气在考研英语二中虽然考查频率不算最高（约3-4分），但在完形填空、阅读理解和翻译中都会涉及。虚拟语气的核心概念是表达与事实相反的假设、愿望或建议。英语二中需要掌握的虚拟语气类型包括三类：一是if条件句中的虚拟（与现在/过去/将来事实相反三种情况）；二是名词性从句中的虚拟（suggest, demand, require, recommend, insist, order等动词后的宾语从句中用should+动词原形，should可省略）；三是其他特殊虚拟句型（wish后面的虚拟、as if/as though引导的虚拟、it is + 形容词/名词 + that中的虚拟等）。if虚拟条件句中，时态退一步是核心规则：与现在事实相反，if从句用过去时（be动词用were），主句用would+动词原形；与过去事实相反，if从句用had done，主句用would have done。常见错误包括：忘记时态退步（在if从句中用了现在时）、混淆suggest等词的虚拟用法（suggest当「表明」讲时不用虚拟，当「建议」讲时才用虚拟）、以及省略if时未使用倒装。建议集中记忆虚拟语气的三类句型和常用动词，通过练习巩固。",
          codeExample: "// 【虚拟语气三大类型】\n\n// === 类型一：if条件句虚拟 ===\n// 与现在事实相反：\n//   If I were you, I would accept the offer.\n//   (if + 过去时/were, 主句 + would + 动词原形)\n// 与过去事实相反：\n//   If he had studied harder, he would have passed the exam.\n//   (if + had done, 主句 + would have done)\n// 与将来事实相反：\n//   If it were to rain tomorrow, we would cancel the event.\n//   (if + were to do/should do, 主句 + would + 动词原形)\n\n// === 类型二：名词性从句虚拟 ===\n// suggest/demand/require/recommend/insist/order + that + (should) + do\n// 例：The doctor suggested that he (should) stop smoking.\n// 例：It is required that every student (should) pass the exam.\n// 注意：suggest表示\"表明\"时不用虚拟\n//   The evidence suggests that he is guilty. (陈述语气)\n\n// === 类型三：其他特殊虚拟 ===\n// wish + 虚拟：\n//   I wish I were a bird. (与现在相反→过去时)\n//   I wish I had studied harder. (与过去相反→had done)\n// as if/as though + 虚拟：\n//   He talks as if he knew everything. (与现在相反→过去时)\n// it is + adj./n. + that + (should) + do：\n//   It is important that everyone (should) understand the rules.\n//   It is a pity that you (should) miss the opportunity.\n\n// === 省略if的倒装 ===\n// If I had known → Had I known\n// If he were here → Were he here\n// If it should rain → Should it rain",
          subPoints: [
            "与现在/过去/将来事实相反的条件句",
            "wish 后的虚拟",
            "suggest/demand/require 等后的虚拟（should + do）",
            "it is + 形容词/名词 + that... 中的虚拟",
            "as if/as though 引导的虚拟"
          ],
          examFreq: 3
        },
        {
          id: "sec5-p7",
          title: "倒装句（Inversion）",
          detail: "倒装句在考研英语二中的直接考查频率不高，但准确识别倒装结构对于阅读理解和翻译长难句至关重要。倒装分为完全倒装（整个谓语动词放在主语之前，如 Here comes the bus）和部分倒装（只将助动词、情态动词或be动词放在主语之前，如 Never have I seen such a beautiful scene）。英语二中需要重点掌握的倒装触发条件包括：否定词或含有否定意义的词置于句首时（never, hardly, seldom, little, not until, no sooner...than, scarcely...when）；Only + 状语置于句首时；So/Neither/Nor 置于句首表示「也/也不」时；以及表示方位的副词置于句首时（here, there, now, then, up, down等）。倒装句在翻译时通常需要还原为正常语序才能准确理解句意。常见错误包括：看到倒装句没有识别出来导致理解偏差、省略if的虚拟条件句倒装与普通倒装混淆、以及 neither/nor倒装时主谓一致问题（neither/nor后面的动词需与前一句的动词保持一致）。建议将倒装的触发条件整理成口诀帮助记忆。",
          codeExample: "// 【倒装句核心类型】\n\n// === 1. 否定词置于句首 → 部分倒装 ===\n// Never have I seen such a beautiful scene.\n// (= I have never seen such a beautiful scene.)\n//\n// Hardly had she arrived when it began to rain.\n// (= She had hardly arrived when it began to rain.)\n//\n// Not until he came back did I leave.\n// (= I didn't leave until he came back.)\n//\n// Little does he know about the situation.\n// (= He knows little about the situation.)\n\n// === 2. Only + 状语置于句首 → 部分倒装 ===\n// Only in this way can we solve the problem.\n// (= We can solve the problem only in this way.)\n//\n// Only when he is seriously ill does he go to see a doctor.\n// (= He goes to see a doctor only when he is seriously ill.)\n// 注意：Only + 主语不倒装 → Only he can solve this problem.\n\n// === 3. So/Neither/Nor 置于句首 ===\n// She likes reading. So do I. (= I also like reading.)\n// He can't speak French. Neither can I. (= I can't either.)\n// I don't know. Nor do I care. (= I don't care either.)\n\n// === 4. 方位副词置于句首 → 完全倒装 ===\n// Here comes the bus. (= The bus comes here.)\n// On the table lies a book. (= A book lies on the table.)\n// 注意：主语是代词时不倒装 → Here it comes. (不是 Here comes it.)\n\n// === 5. 省略if的虚拟条件句倒装 ===\n// Had I known (= If I had known), I would have helped you.\n// Were I you (= If I were you), I would accept the offer.\n\n// 【倒装识别与还原模板】\n// 第一步：看到否定词/Only/So在句首，识别为倒装句\n// 第二步：找到助动词/情态动词/be动词，将其移到主语后\n// 第三步：按正常语序（主语+谓语+宾语）重新理解句子\n// 第四步：注意时态和语态是否因倒装而变化",
          subPoints: [
            "完全倒装：谓语动词全部置于主语之前（如 Here comes the bus）",
            "部分倒装：助动词/情态动词置于主语之前",
            "否定词置于句首时的倒装",
            "Only + 状语置于句首时的倒装",
            "So/Neither/Nor 置于句首的倒装"
          ],
          examFreq: 3
        },
        {
          id: "sec5-p8",
          title: "强调句（Emphatic Sentence）",
          detail: "强调句在考研英语二中出现频率不高，但是阅读理解和翻译中的重要语法结构，准确识别强调句可以帮助正确理解句意。英语二中最常考查的强调句型是「It is/was + 被强调部分 + that/who + 句子其余部分」，该句型可以强调主语、宾语或状语，但不能强调谓语动词。判断一个句子是否为强调句的简便方法是「去掉It is/was...that」后，剩余部分仍能组成完整的句子。强调句与主语从句和定语从句的区别在于：去掉框架后，强调句仍为完整句子，而主语从句和定语从句则不能。另外，not...until...的强调形式「It is/was not until...that...」也是常考点。除了强调句型外，do/does/did + 动词原形也可以用于强调谓语动词（如 I do believe you）。在翻译强调句时，通常用「正是」「就是」等词来体现强调语气。常见错误包括：将强调句误认为定语从句或主语从句、强调句中误用when/where代替that、以及not...until强调句的结构不完整。建议掌握强调句的判断方法和各类强调句型的翻译方式。",
          codeExample: "// 【强调句核心结构】\n// It is/was + 被强调部分 + that/who + 其余部分\n\n// === 强调主语 ===\n// 原句：John broke the window yesterday.\n// 强调主语：It was John who/that broke the window yesterday.\n// 译文：正是约翰昨天打碎了窗户。\n\n// === 强调宾语 ===\n// 原句：John broke the window yesterday.\n// 强调宾语：It was the window that John broke yesterday.\n// 译文：约翰昨天打碎的是窗户。\n\n// === 强调状语 ===\n// 原句：John broke the window yesterday.\n// 强调时间状语：It was yesterday that John broke the window.\n// 译文：约翰正是在昨天打碎了窗户。\n\n// === not...until... 的强调形式 ===\n// 原句：I didn't realize the importance until I lost it.\n// 强调：It was not until I lost it that I realized the importance.\n// 译文：直到失去它之后，我才意识到它的重要性。\n\n// === do/does/did 强调谓语 ===\n// I do believe you. (我确实相信你)\n// He does work hard. (他确实工作努力)\n// She did come to the party. (她确实来了聚会)\n\n// 【强调句 vs 定语从句 vs 主语从句 辨析】\n// 强调句：It was in 2010 that he graduated.  (去掉It was...that → In 2010 he graduated. 完整)\n// 定语从句：It was 2010 when he graduated.   (去掉It was...when → 2010 he graduated. 不完整)\n// 主语从句：It is important that he studies hard. (去掉It is...that → important he studies hard. 不完整)\n// 判断标准：去掉 It is/was ... that 后是否仍为完整句子\n\n// 【强调句翻译方法】\n// 强调人：正是...（的人）\n// 强调物：就是/正是...（的事物）\n// 强调时间/地点/方式：正是在...（时间/地点/方式）",
          subPoints: [
            "强调主语、宾语、状语的结构",
            "not...until... 的强调形式：It is/was not until... that...",
            "do/does/did 用于强调谓语动词",
            "强调句与主语从句、定语从句的区分"
          ],
          examFreq: 3
        }
      ],
      ref: "黄皮书基础版 + 考研英语语法全书"
    }
  ]
};