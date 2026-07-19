var MATH2_DATA = {
  "meta": {
    "id": "math2",
    "title": "数学二",
    "subject": "数学二（高数78%+线代22%）",
    "totalScore": 150,
    "examDuration": 180,
    "examDate": "2026-12-19",
    "questionTypes": [
      {
        "type": "选择题",
        "count": 8,
        "scoreEach": "约4-5分",
        "total": 32
      },
      {
        "type": "填空题",
        "count": 6,
        "scoreEach": "约4-5分",
        "total": 24
      },
      {
        "type": "解答题",
        "count": 9,
        "scoreEach": "约10-11分",
        "total": 94
      }
    ],
    "textbooks": [
      {
        "author": "武忠祥",
        "title": "高等数学辅导讲义（基础篇）",
        "edition": "2027金榜时代",
        "isbn": ""
      },
      {
        "author": "武忠祥",
        "title": "高等数学辅导讲义（强化篇）",
        "edition": "2027金榜时代",
        "isbn": ""
      },
      {
        "author": "李永乐",
        "title": "线性代数辅导讲义",
        "edition": "2027金榜时代",
        "isbn": ""
      }
    ],
    "description": "涵盖高等数学（函数与极限、导数与微分、微分中值定理与导数应用、不定积分、定积分及其应用、多元函数微分学、二重积分、常微分方程）和线性代数（行列式、矩阵、向量、线性方程组、特征值与特征向量、二次型）全部考点",
    "note": "数二不考概率论与数理统计，不考空间解析几何与向量代数，不考三重积分、曲线积分与曲面积分"
  },
  "chapters": [
    {
      "id": "ch1",
      "num": 1,
      "title": "函数、极限、连续",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P1-P30", "li": "" },
      "sections": [
        {
          "title": "1.1 函数",
          "points": [
            {
              "title": "函数的概念与定义域",
              "detail": "函数是定义域D到值域的确定对应关系y=f(x)。求定义域规则：分母不为零、偶次根号下非负、对数真数大于零、arcsin/arccos定义域[-1,1]。复合函数定义域需逐层由外向内分析，考研常考分段函数定义域确定和抽象函数定义域推导。",
              "codeExample": "// 例：f(x)=ln(x-1)+1/sqrt(4-x^2)\n// 条件：x>1 且 -2<x<2 -> D=(1,2)",
              "examFreq": 4
            },
            {
              "title": "函数的有界性",
              "detail": "若存在正数M使|f(x)|<=M在区间I上成立则有界。是判断极限存在性的重要工具：有界变量乘无穷小量仍为无穷小。常见有界函数：sin(x)、cos(x)、arctan(x)。同一函数在不同区间上可能有不同有界性，如1/x在(0,1]上无界但在[1,+inf)上有界。",
              "codeExample": "// sin(x)有界：|sin(x)|<=1\n// 1/x在(0,1]无界，[1,+inf)有界\n// 有界x无穷小=无穷小",
              "examFreq": 4
            },
            {
              "title": "函数的单调性",
              "detail": "x1<x2时f(x1)<f(x2)则单调递增。复合函数单调性遵循同增异减原则：增复合增为增，增复合减为减。单调函数必存在反函数且单调性相同。考研中常用于证明不等式和判断方程根的个数，后续用导数判断单调性是最重要的应用。",
              "codeExample": "// 复合单调性（同增异减）：\n// 增x增=增，增x减=减\n// 常见递增：e^x, ln(x), x^3, arctan(x)",
              "examFreq": 4
            },
            {
              "title": "函数的周期性",
              "detail": "若f(x+T)=f(x)则T为周期。sin/cos周期2pi，tan/cot周期pi。f(ax+b)的周期=T/|a|。重要积分性质：周期函数在一个周期上的积分与起点无关。考研中周期性常与定积分计算结合，利用此性质可大幅简化计算。",
              "codeExample": "// 积分[a,a+T]f(x)dx = 积分[0,T]f(x)dx（与起点无关）\n// 积分[0,nT]f = n*积分[0,T]f\n// 例：积分[0,100pi]|sin x|dx = 100*2 = 200",
              "examFreq": 4
            },
            {
              "title": "函数的奇偶性",
              "detail": "定义域关于原点对称时f(-x)=f(x)为偶函数，f(-x)=-f(x)为奇函数。乘积法则：奇x奇=偶，偶x偶=偶，奇x偶=奇。考研最常考的是利用奇偶性简化对称区间上的定积分：奇函数积分为零，偶函数积分为二倍正半轴积分。",
              "codeExample": "// 奇函数：积分[-a,a]f(x)dx = 0\n// 偶函数：积分[-a,a]f(x)dx = 2*积分[0,a]f(x)dx\n// 例：积分[-1,1]x^3*cos(x)dx = 0（奇x偶=奇）",
              "examFreq": 4
            },
            {
              "title": "复合函数",
              "detail": "y=f(g(x))，内层值域与外层定义域有交集才能复合。分解时由外向内逐层进行。复合函数极限定理是换元法求极限的理论基础。考研中常与极限、连续性、可导性结合考查。",
              "codeExample": "// 分解：e^(sin(x^2)) = e^u, u=sin(v), v=x^2\n// 复合极限：令u=g(x)换元即可",
              "examFreq": 4
            },
            {
              "title": "反函数",
              "detail": "严格单调函数存在反函数，图像关于y=x对称。导数公式：(f^-1)'(y)=1/f'(x)。用于推导反三角函数导数。考研中反函数求导是常考内容。反函数的定义域等于原函数的值域。",
              "codeExample": "// (f^-1)'(y) = 1/f'(x) = 1/f'(f^-1(y))\n// 推导arctan(x)'：x=tan(y)->dx/dy=1+x^2->dy/dx=1/(1+x^2)",
              "examFreq": 4
            },
            {
              "title": "分段函数",
              "detail": "在不同范围用不同表达式。分段点处的极限、连续性、可导性分析是高频考点：必须分别求左右极限和左右导数。绝对值函数通常去绝对值化为分段函数处理，在考研中出现频率极高。",
              "codeExample": "// 分段点分析：\n// 连续：左极限=右极限=f(x0)\n// 可导：f'-(x0)=f'+(x0)\n// 例：{x^2,x<=0;sin(x),x>0} 连续但不可导",
              "examFreq": 4
            },
            {
              "title": "基本初等函数",
              "detail": "五类基本初等函数必须熟记其定义域、值域、单调性和图像。重点：e^x与ln(x)互为反函数；sin^2+cos^2=1等恒等式；反三角值域(arcsin:[-pi/2,pi/2]，arccos:[0,pi]，arctan:(-pi/2,pi/2))在定积分中经常用到。初等函数在定义域内连续。",
              "codeExample": "// 必背导数：(e^x)'=e^x, (ln x)'=1/x\n// (sin x)'=cos x, (cos x)'=-sin x\n// (arctan x)'=1/(1+x^2), (arcsin x)'=1/sqrt(1-x^2)",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P2-5",
            "li": ""
          },
          "examFreq": 4
        },
        {
          "title": "1.2 极限",
          "points": [
            {
              "title": "数列极限的定义",
              "detail": "对任意epsilon>0存在N使n>N时|xn-a|<epsilon。证明关键：适当放大|xn-a|简化后令<epsilon求N。理解定义对掌握极限本质至关重要，考研中概念辨析常考。",
              "codeExample": "// 证明lim 1/n=0：|1/n|<epsilon 取N=[1/epsilon]+1\n// 口诀：任给epsilon找N，放大化简是关键",
              "examFreq": 5
            },
            {
              "title": "函数极限的定义",
              "detail": "epsilon-delta：0<|x-x0|<delta时|f(x)-A|<epsilon，0<表示不要求f在x0有定义。极限存在充要条件是左极限=右极限。考研中主要用于概念辨析题。",
              "codeExample": "// lim(x->2)(3x-1)=5：|3x-6|=3|x-2|<epsilon 取delta=epsilon/3\n// 注意：lim f(x)=A 与 f(x0)是否=A无关！",
              "examFreq": 5
            },
            {
              "title": "左极限与右极限",
              "detail": "极限存在充要条件：左极限=右极限。是分段函数在分段点处判断极限的唯一标准。e^(1/x)在x->0、arctan(x)在x->+/-inf时必须区分左右。",
              "codeExample": "// e^(1/x)在x->0：右=+inf 左=0 -> 不存在\n// arctan(x)在x->inf：右=pi/2 左=-pi/2 -> 不存在",
              "examFreq": 5
            },
            {
              "title": "极限的四则运算",
              "detail": "各部分极限存在时：lim[f+-g]=lim f+-lim g，lim[fg]=lim f*lim g，lim[f/g]=lim f/lim g(B!=0)。未定式(0/0,inf-inf等)不能直接拆开。多项式x->inf时只保留最高次项，口诀：上下同阶比系数，分子低阶趋于0，分子高阶趋于inf。",
              "codeExample": "// 0/0先化简：lim(x->1)(x^2-1)/(x-1)=2\n// x->inf多项式：lim(3x^3+2x)/(x^3-x^2)=3",
              "examFreq": 5
            },
            {
              "title": "极限的两个准则",
              "detail": "单调有界：单调递增有上界则极限存在，常用于递推数列：证单调有界后设极限为a代入递推式求a。夹逼：g<=f<=h且lim g=lim h=A则lim f=A，常用于含n次幂和的极限。考研中两准则都是大题重要工具。",
              "codeExample": "// 夹逼例：lim(n->inf)Sum 1/sqrt(n^2+i) i=1到n\n// n/sqrt(n^2+n)<原式<n/sqrt(n^2+1)->1\n// 单调有界例：x(n+1)=(xn+1/xn)/2 -> 极限=1",
              "examFreq": 5
            },
            {
              "title": "两个重要极限",
              "detail": "第一个lim(x->0)sin(x)/x=1。第二个lim(1+1/x)^x=e。1^inf型万能公式：lim f^g=e^(lim g(f-1))。考研中1^inf型几乎每年必考。",
              "codeExample": "// 1^inf万能公式：lim f^g = e^(lim g(f-1))\n// 例：lim(x->0)(cos x)^(1/x^2) = e^(-1/2)\n// lim(x->inf)(1+3/x)^x = e^3",
              "examFreq": 5
            },
            {
              "title": "复合函数的极限",
              "detail": "若lim g(x)=u0且lim(u->u0)f(u)=A则lim f(g(x))=A，前提是f在u0连续或g(x)!=u0。是换元法求极限的理论基础。考研中常与等价无穷小替换结合使用。",
              "codeExample": "// 令u=g(x)换元\n// 例：lim(x->0)(e^(sin x)-1)/sin(x) = lim(u->0)(e^u-1)/u = 1",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P6-13",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "1.3 无穷小与无穷大",
          "points": [
            {
              "title": "无穷小的概念",
              "detail": "lim alpha=0则为无穷小（是变量不是很小的数，只有0是常数无穷小）。性质：有限个之和仍为无穷小，有界x无穷小=无穷小。核心结论：lim f=A当且仅当f=A+alpha(alpha为无穷小)，这是理解泰勒公式和微分的基础。",
              "codeExample": "// 有界x无穷小=无穷小：lim(x->0)x*sin(1/x)=0\n// lim f=A <=> f=A+o(1)",
              "examFreq": 5
            },
            {
              "title": "无穷大的概念",
              "detail": "与无穷小互为倒数关系。增长速度层次：ln(x)<<x^a<<e^x<<x!。考研中常见场景：分母->0而分子!=0。",
              "codeExample": "// lim f=inf -> lim 1/f=0\n// 增长速度：ln(x) << x^a << e^x << x!",
              "examFreq": 5
            },
            {
              "title": "无穷小的比较",
              "detail": "lim(alpha/beta)=0高阶o(beta)，=c!=0同阶，=1等价~beta，=c!=0且lim(alpha/beta^k)=c则为k阶。判断方法：洛必达或泰勒展开。考研核心考点，直接关系等价替换和泰勒公式的使用。",
              "codeExample": "// 用泰勒判断阶：tan(x)-sin(x)~x^3/2->3阶\n// 常见：sin~x(1阶)，1-cos~x^2/2(2阶)",
              "examFreq": 5
            },
            {
              "title": "常见等价无穷小替换",
              "detail": "核心公式（必须熟记）：sin~x, tan~x, arcsin~x, arctan~x, 1-cos~x^2/2, e^x-1~x, ln(1+x)~x, (1+x)^a-1~ax, a^x-1~x*ln(a)。替换原则：乘除可换，加减慎换。",
              "codeExample": "// 等价公式（x->0）：sin~x, tan~x, arcsin~x, arctan~x\n// 1-cos~x^2/2, e^x-1~x, ln(1+x)~x\n// (1+x)^a-1~ax, a^x-1~x*ln(a)",
              "examFreq": 5
            },
            {
              "title": "等价无穷小在极限计算中的应用",
              "detail": "乘除直接替换，加减若两项同阶需泰勒展开更高阶。武忠祥方法：若f~A,g~B且A与B不等价则f+-g~A+-B；若A~B则需更高阶展开。考研选择题中常见加减替换陷阱。",
              "codeExample": "// 例：lim(x->0)(e^x-1-sin(x))/x^2\n// 泰勒：e^x=1+x+x^2/2, sin(x)=x -> 分子=x^2/2 -> 极限=1/2",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P14-16",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "1.4 连续与间断点",
          "points": [
            {
              "title": "函数连续的定义",
              "detail": "三个等价条件：lim f=f(x0)，lim(Delta y)=0，epsilon-delta定义。初等函数在定义域内连续。考研中判断连续性就是在分段点处验证极限值=函数值。闭区间上连续函数必有界、有最值、满足零点定理和介值定理。",
              "codeExample": "// 分段点连续：左极限=右极限=f(x0)\n// 例：f(x)={(x^2-1)/(x-1),x!=1;a,x=1} 连续需a=2",
              "examFreq": 5
            },
            {
              "title": "间断点的分类",
              "detail": "第一类左右极限都存在：可去（相等但不=函数值或无定义），跳跃（不等）。第二类至少一侧不存在：无穷/振荡。判断步骤：先求左右极限再分类。考研常考求间断点并分类、含参数函数的间断点类型讨论。",
              "codeExample": "// 可去：左右极限相等!=f(x0)或无定义\n// 跳跃：左右极限存在但不等\n// 无穷：至少一侧=inf  振荡：sin(1/x)型",
              "examFreq": 5
            },
            {
              "title": "连续函数的运算",
              "detail": "和差积商仍连续（分母不为零处），复合函数连续，严格单调连续函数的反函数连续。各部分连续则整体连续，但分段点需单独验证。",
              "codeExample": "// f(x)=ln(x-1)+1/(x-2) 连续区间(1,2)U(2,+inf)\n// x=2为无穷间断点",
              "examFreq": 5
            },
            {
              "title": "闭区间上连续函数的性质",
              "detail": "零点定理：f(a)*f(b)<0则存在xi使f(xi)=0。配合单调性可确定根的唯一性（口诀：零点证存在，单调证唯一）。最值定理：闭区间上连续函数必有最大最小值。介值定理：连续函数能取到最大最小值之间的一切值。考研中零点定理是大题高频考点。",
              "codeExample": "// 例：证x^3+x-1=0在(0,1)有唯一根\n// f(0)=-1,f(1)=1->存在; f'>0->单调->唯一\n// 最值：比较驻点、不可导点、端点的函数值",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P17-23",
            "li": ""
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch2",
      "num": 2,
      "title": "导数与微分",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P31-P65", "li": "" },
      "sections": [
        {
          "title": "2.1 导数概念",
          "points": [
            {
              "title": "导数的定义",
              "detail": "f'(x0)=lim(Dx->0)[f(x0+Dx)-f(x0)]/Dx。等价形式：lim(x->x0)[f(x)-f(x0)]/(x-x0)。常见变式：lim[h->0][f(x0+ah)-f(x0+bh)]/h=(a-b)f'(x0)。是微分学基础，考研很多题本质考导数定义。",
              "codeExample": "// f'(x0)=lim[f(x0+h)-f(x0)]/h\n// 变式：[f(x0+2h)-f(x0-h)]/h=3f'(x0)",
              "examFreq": 5
            },
            {
              "title": "左导数与右导数",
              "detail": "可导充要条件：f'-(x0)=f'+(x0)。是分段函数可导性判断的核心工具。关键原则：先连续再可导（连续是可导的必要条件）。",
              "codeExample": "// 例：{x^2,x<=1;ax+b,x>1}在x=1可导\n// 连续：1=a+b；可导：2=a->a=2,b=-1",
              "examFreq": 5
            },
            {
              "title": "导数的几何意义",
              "detail": "f'(x0)为切线斜率。切线：y-f(x0)=f'(x0)(x-x0)。法线：y-f(x0)=(-1/f'(x0))(x-x0)。两曲线相切条件：f(x1)=g(x1)且f'(x1)=g'(x1)。",
              "codeExample": "// 切线：y-f(x0)=f'(x0)(x-x0)\n// 法线：y-f(x0)=-1/f'(x0)*(x-x0)\n// 相切：值相等且导数相等",
              "examFreq": 5
            },
            {
              "title": "导数的物理意义",
              "detail": "s'(t)为速度v(t)，s''(t)为加速度a(t)。导数的一般意义是变化率。理解变化率有助于理解微分方程的建立。",
              "codeExample": "// s(t)->v(t)=s'(t)->a(t)=s''(t)",
              "examFreq": 4
            },
            {
              "title": "函数可导与连续的关系",
              "detail": "可导=>连续，但连续=>/=>可导。证明：lim[f(x)-f(x0)]=f'(x0)*0=0。反例：|x|在x=0连续但不可导（左右导数不等）。一元函数中：可导=可微>连续。",
              "codeExample": "// |x|在x=0：连续但不可导（左右导数不等）\n// 可导=>连续，连续不=>可导\n// 一元：可导=可微>连续",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P24-28",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "2.2 求导法则",
          "points": [
            {
              "title": "基本求导公式与四则运算",
              "detail": "(u+-v)'=u'+-v'，(uv)'=u'v+uv'，(u/v)'=(u'v-uv')/v^2。必须熟记16个基本求导公式：e^x,lnx,sinx,cosx,tanx,cotx,secx,cscx,arcsinx,arccosx,arctanx的导数。考研中这些公式是所有求导题的基础。",
              "codeExample": "// (uv)'=u'v+uv', (u/v)'=(u'v-uv')/v^2\n// 必背：e^x'=e^x, ln'=1/x, sin'=cos, cos'=-sin\n// arctan'=1/(1+x^2), arcsin'=1/sqrt(1-x^2)",
              "examFreq": 5
            },
            {
              "title": "复合函数求导（链式法则）",
              "detail": "(f(g(x)))'=f'(g(x))*g'(x)。多层复合时由外向内逐层求导。考研中链式法则是最常用的求导方法。常见错误：漏掉内层求导。",
              "codeExample": "// (f(g(x)))' = f'(g(x)) * g'(x)\n// 例：(e^(sin(x^2)))' = e^(sin(x^2))*cos(x^2)*2x\n// 由外向内逐层求导，不要漏掉内层",
              "examFreq": 5
            },
            {
              "title": "隐函数求导法",
              "detail": "方程F(x,y)=0确定y=y(x)，对方程两边对x求导（y是x的函数），解出y'。也可以用公式y'=-Fx/Fy。考研中隐函数求导常出现在求切线方程和极值问题中。",
              "codeExample": "// 例：e^y+xy=e -> e^y*y'+y+xy'=0 -> y'=-(y)/(e^y+x)\n// 公式法：y'=-F'x/F'y（分子自变量，分母因变量）",
              "examFreq": 5
            },
            {
              "title": "参数方程求导",
              "detail": "x=phi(t),y=psi(t)则dy/dx=(dy/dt)/(dx/dt)=psi'(t)/phi'(t)。二阶导数d2y/dx2=d/dt(dy/dx)/(dx/dt)。考研中参数方程求导常与弧长、曲率等结合考查。注意二阶导数要对t求导再除以dx/dt。",
              "codeExample": "// dy/dx = (dy/dt)/(dx/dt) = psi'/phi'\n// d2y/dx2 = d/dt(dy/dx) / (dx/dt)\n// 例：x=t-sin(t),y=1-cos(t)\n// dy/dx = sin(t)/(1-cos(t)) = cot(t/2)",
              "examFreq": 5
            },
            {
              "title": "反函数求导",
              "detail": "(f^-1)'(y)=1/f'(x)。用于推导反三角函数导数：arctan'(x)=1/(1+x^2)，arcsin'(x)=1/sqrt(1-x^2)。",
              "codeExample": "// (f^-1)'(y) = 1/f'(x)\n// arctan'(x)=1/(1+x^2)\n// arcsin'(x)=1/sqrt(1-x^2)",
              "examFreq": 4
            },
            {
              "title": "高阶导数",
              "detail": "常见公式：(e^ax)^(n)=a^n*e^ax，(sin(ax))^(n)=a^n*sin(ax+n*pi/2)，(ln(x))^(n)=(-1)^(n-1)*(n-1)!/x^n，莱布尼茨公式(uv)^(n)=Sum(C(n,k)u^(n-k)v^(k))。考研中求n阶导数是选择题和填空题的常见题型。",
              "codeExample": "// (e^ax)^(n)=a^n*e^ax\n// (sin(ax))^(n)=a^n*sin(ax+n*pi/2)\n// 莱布尼茨：(uv)^(n)=Sum C(n,k)*u^(n-k)*v^(k)",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P29-36",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "2.3 微分的概念",
          "points": [
            {
              "title": "微分的定义与应用",
              "detail": "dy=f'(x)dx。微分是函数增量的线性主部：Delta y = f'(x0)Delta x + o(Delta x)。微分形式不变性：dy=f'(u)du无论u是自变量还是中间变量都成立。考研中微分常用于近似计算和误差估计，但出现频率不高。",
              "codeExample": "// dy = f'(x)dx\n// Delta y = dy + o(Delta x)\n// 微分形式不变性：dy=f'(u)du",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P37-38",
            "li": ""
          },
          "examFreq": 3
        }
      ]
    },
    {
      "id": "ch3",
      "num": 3,
      "title": "微分中值定理与导数的应用",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P66-P100", "li": "" },
      "sections": [
        {
          "title": "3.1 微分中值定理",
          "points": [
            {
              "title": "罗尔定理",
              "detail": "若f在[a,b]连续、(a,b)可导且f(a)=f(b)，则存在xi属于(a,b)使f'(xi)=0。几何意义：曲线上至少有一点的切线平行于x轴。考研中罗尔定理是最常考的中值定理，常用于证明含导数的等式和方程有根。构造辅助函数是核心技巧。",
              "codeExample": "// 条件：连续、可导、f(a)=f(b)\n// 结论：存在xi使f'(xi)=0\n// 构造辅助函数是核心技巧",
              "examFreq": 5
            },
            {
              "title": "拉格朗日中值定理",
              "detail": "若f在[a,b]连续、(a,b)可导，则存在xi属于(a,b)使f(b)-f(a)=f'(xi)(b-a)。是考研中最重要的中值定理，应用极其广泛：证等式、证不等式、求极限等。有限增量公式f(x+Dx)-f(x)=f'(x+theta*Dx)Dx(0<theta<1)。",
              "codeExample": "// f(b)-f(a) = f'(xi)(b-a)\n// 有限增量：f(x+Dx)-f(x) = f'(x+theta*Dx)*Dx\n// 是连接函数值与导数的桥梁",
              "examFreq": 5
            },
            {
              "title": "柯西中值定理",
              "detail": "若f,g在[a,b]连续、(a,b)可导且g'(x)不等于0，则存在xi使[f(b)-f(a)]/[g(b)-g(a)]=f'(xi)/g'(xi)。是洛必达法则的理论基础。考研中柯西中值定理出现频率较低但偶尔会考。",
              "codeExample": "// [f(b)-f(a)]/[g(b)-g(a)] = f'(xi)/g'(xi)\n// 是洛必达法则的理论基础\n// 注意分母不能用两个中值定理分别做",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P1-5",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "3.2 洛必达法则",
          "points": [
            {
              "title": "洛必达法则（0/0型和inf/inf型）",
              "detail": "lim(f/g)为0/0或inf/inf型时，lim(f/g)=lim(f'/g')（极限存在或为inf时）。使用条件：(1)必须是0/0或inf/inf型；(2)分子分母分别求导后极限存在或为inf。考研中洛必达法则是求未定式极限的核心工具，但必须结合等价替换和泰勒公式以提高效率。",
              "codeExample": "// 0/0或inf/inf型：lim(f/g) = lim(f'/g')\n// 条件：极限存在或为inf\n// 例：lim(x->0)(e^x-1)/x = lim(e^x/1) = 1",
              "examFreq": 5
            },
            {
              "title": "其他未定式的转化",
              "detail": "0*inf、inf-inf、1^inf、0^0、inf^0型需要先转化为0/0或inf/inf型再用洛必达。1^inf型用取对数法或万能公式e^(lim g(f-1))。0*inf型：将一个因子放到分母。inf-inf型：通分或有理化。考研中1^inf型几乎每年必考。",
              "codeExample": "// 1^inf万能公式：lim f^g = e^(lim g(f-1))\n// 0*inf：一个放分母\n// inf-inf：通分或有理化\n// 0^0,inf^0：取对数",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P6-10",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "3.3 函数的单调性与极值",
          "points": [
            {
              "title": "函数单调性的判别法",
              "detail": "f'(x)>0则f递增，f'(x)<0则f递减。注意f'(x)>0是严格递增的充分条件（非必要），如x^3在R上严格递增但x=0处f'=0。考研中单调性用于证明不等式和讨论方程根的个数，是最重要的导数应用之一。",
              "codeExample": "// f'>0 -> 递增, f'<0 -> 递减\n// f'>0是充分条件非必要（x^3递增但f'(0)=0）\n// 驻点和不可导点是单调性可能改变的点",
              "examFreq": 5
            },
            {
              "title": "函数的极值及其求法",
              "detail": "极值的必要条件：f在x0可导且x0是极值点则f'(x0)=0（驻点）。第一充分条件：f'在x0两侧变号则x0是极值点（左正右负极大，左负右正极小）。第二充分条件：f'(x0)=0且f''(x0)存在则f''(x0)<0极大、>0极小、=0不确定。考研中极值求法是必考内容。",
              "codeExample": "// 驻点：f'(x0)=0\n// 第一充分条件：f'两侧变号\n// 第二充分条件：f'(x0)=0, f''(x0)<0极大, >0极小\n// 搜索极值点：驻点+不可导点",
              "examFreq": 5
            },
            {
              "title": "最值问题（闭区间上的最值）",
              "detail": "闭区间上连续函数必有最大最小值。求法：比较驻点、不可导点、端点的函数值。实际应用题中，先建立目标函数，再求极值，最后判断是否为最值。考研中应用题常出现在解答题中。",
              "codeExample": "// 最值求法：比较驻点、不可导点、端点\n// f(驻点), f(不可导点), f(a), f(b) 中最大/最小\n// 应用题：建函数->求极值->判断最值",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P11-18",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "3.4 曲线的凹凸性与拐点",
          "points": [
            {
              "title": "凹凸性的定义与判别法",
              "detail": "f''(x)>0则曲线是凹的（下凸），f''(x)<0则曲线是凸的（上凸）。凹凸性是二阶导数的符号问题。注意f''(x)>0是凹的充分条件（非必要），但通常在考研中用f''(x)的符号来判断凹凸性已经足够。",
              "codeExample": "// f''(x)>0 -> 凹的，f''(x)<0 -> 凸的\n// 注意：f''(x)>0是充分条件非必要\n// 类似f'>0是严格递增的充分条件",
              "examFreq": 4
            },
            {
              "title": "拐点的定义与判别",
              "detail": "设f(x)在x0处连续，若f(x)在x0的两侧凹凸性不同，则称点(x0,f(x0))为曲线的拐点。寻找方法：先求f''(x)=0和f''(x)不存在的点，然后判断两侧f''(x)的符号是否改变。第二充分条件：f''(x0)=0且f'''(x0)不等于0则是拐点。注意拐点是曲线上的点(x0,f(x0))，极值点是x轴上的点x0。",
              "codeExample": "// 拐点判别：f''(x)在x0两侧变号则(x0,f(x0))是拐点\n// f''(x0)=0且f'''(x0)!=0 -> 拐点\n// 拐点是曲线上的点，极值点是x轴上的点",
              "examFreq": 5
            },
            {
              "title": "渐近线（水平、垂直、斜渐近线）",
              "detail": "水平渐近线：lim f(x)=a则y=a。垂直渐近线：lim f(x)=无穷大则x=x0（通常在无定义点处找）。斜渐近线：k=lim(f(x)/x)不等于0，b=lim(f(x)-kx)，则y=kx+b。同一方向最多一条水平或斜渐近线。考研中求渐近线几乎每年必考。",
              "codeExample": "// 水平：lim f(x)=a -> y=a\n// 垂直：lim f(x)=inf -> x=x0\n// 斜：k=lim(f(x)/x), b=lim(f(x)-kx) -> y=kx+b\n// 同一方向最多一条水平或斜渐近线",
              "examFreq": 5
            },
            {
              "title": "函数作图（综合应用）",
              "detail": "综合运用单调性、极值、凹凸性、拐点、渐近线等性质。步骤：确定定义域和奇偶性周期性；求一阶导和二阶导确定关键点；列表分析；求渐近线；描点连线。虽然不直接考作图，但其分析方法是很多大题的基础。",
              "codeExample": "// 作图步骤：定义域->求导->列表分析->渐近线->描点连线\n// 这是导数应用的综合体现\n// 掌握分析方法比画图更重要",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P19-25",
            "li": ""
          },
          "examFreq": 4
        },
        {
          "title": "3.5 不等式证明",
          "points": [
            {
              "title": "利用函数单调性证明不等式",
              "detail": "将要证的不等式变形为f(x)大于等于0，构造辅助函数，求导判断单调性，由端点值得出结论。当导数符号不易判断时，可再求导判断（二次求导法）。这是考研中最常用的不等式证明方法。",
              "codeExample": "// 证e^x>1+x+x^2/2(x>0)\n// F(x)=e^x-1-x-x^2/2, F(0)=0\n// F'=e^x-1-x, F''=e^x-1>0 -> F'>0 -> F>0",
              "examFreq": 5
            },
            {
              "title": "利用中值定理证明不等式",
              "detail": "当不等式涉及函数值差与自变量差之比时，用拉格朗日中值定理f(b)-f(a)=f'(xi)(b-a)，对f'(xi)进行放缩。关键是利用xi属于(a,b)来估计f'(xi)的范围。",
              "codeExample": "// |sin(a)-sin(b)|=|cos(xi)|*|a-b|<=|a-b|\n// 关键：利用xi属于(a,b)来放缩f'(xi)",
              "examFreq": 4
            },
            {
              "title": "利用泰勒公式证明不等式",
              "detail": "在适当点展开泰勒公式，利用余项符号来证明。展开点选在使某阶导数为零的点（端点或驻点）。当单调性和中值定理方法都难处理时，泰勒公式是最有力的工具。",
              "codeExample": "// e^x=1+x+x^2/2+余项>=1+x+x^2/2(x>=0)\n// 余项非负所以不等式成立",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P26-28",
            "li": ""
          },
          "examFreq": 4
        },
        {
          "title": "3.6 方程根的讨论",
          "points": [
            {
              "title": "方程根的个数讨论",
              "detail": "标准方法：求导确定单调区间和极值，求极值点函数值，用零点定理和单调性判断每个单调区间上是否有根。口诀：零点证存在，单调证唯一。含参数时需讨论参数取值对根的个数的影响。",
              "codeExample": "// 例：x^3-3x+a=0的根的个数\n// 极大值f(-1)=2+a, 极小值f(1)=a-2\n// -2<a<2->3根, a=+/-2->2根, |a|>2->1根\n// 口诀：零点证存在，单调证唯一",
              "examFreq": 5
            },
            {
              "title": "利用罗尔定理证明方程有根",
              "detail": "构造辅助函数F(x)使F'(x)等于要证等式中的表达式，用罗尔定理。常见构造方法：积分法、凑微分法、常数k法。例如证f'(xi)+f(xi)=0有根，构造F(x)=e^x*f(x)。这是考研证明题的重点。",
              "codeExample": "// 证f'(xi)+f(xi)=0 -> F(x)=e^x*f(x)\n// F'(x)=e^x(f'+f), F(0)=F(1)=0\n// 罗尔定理->存在xi使F'(xi)=0",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P29-31",
            "li": ""
          },
          "examFreq": 4
        }
      ]
    },
    {
      "id": "ch4",
      "num": 4,
      "title": "不定积分",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P101-P125", "li": "" },
      "sections": [
        {
          "title": "4.1 不定积分概念与性质",
          "points": [
            {
              "title": "原函数与不定积分的定义",
              "detail": "若F'(x)=f(x)在区间I上成立，则F(x)称为f(x)在I上的一个原函数。全体原函数F(x)+C称为不定积分，记为∫f(x)dx=F(x)+C。原函数存在定理：连续函数一定有原函数。但原函数存在不意味着能用初等函数表示（如∫e^(-x²)dx）。注意不定积分的结果中必须加+C。不定积分与导数互为逆运算：d(∫f(x)dx)=f(x)dx，∫F'(x)dx=F(x)+C。",
              "codeExample": "// F'(x) = f(x) → F(x)是f(x)的原函数\n// ∫f(x)dx = F(x) + C（C为任意常数）\n// 例：∫2x dx = x^2 + C\n// d(∫f(x)dx) = f(x)dx, ∫F'(x)dx = F(x) + C",
              "examFreq": 4
            },
            {
              "title": "不定积分的基本公式（24个）",
              "detail": "必须熟记的核心公式：∫x^a dx=x^(a+1)/(a+1)+C(a≠-1)；∫1/x dx=ln|x|+C；∫e^x dx=e^x+C；∫a^x dx=a^x/ln(a)+C；∫sin(x)dx=-cos(x)+C；∫cos(x)dx=sin(x)+C；∫sec²(x)dx=tan(x)+C；∫csc²(x)dx=-cot(x)+C；∫1/(1+x²)dx=arctan(x)+C；∫1/√(1-x²)dx=arcsin(x)+C。这些公式是所有积分方法的基础，必须倒背如流。特别要注意∫tan(x)dx=-ln|cos(x)|+C等也属于基本公式。",
              "codeExample": "// 必背公式（x→0时的等价也要一起记）：\n// ∫x^a dx = x^(a+1)/(a+1)+C, ∫1/x dx = ln|x|+C\n// ∫e^x dx = e^x+C, ∫sin(x)dx = -cos(x)+C\n// ∫cos(x)dx = sin(x)+C, ∫tan(x)dx = -ln|cos(x)|+C\n// ∫1/(1+x^2)dx = arctan(x)+C, ∫1/√(1-x²)dx = arcsin(x)+C",
              "examFreq": 5
            },
            {
              "title": "不定积分的线性性质",
              "detail": "∫[af(x)+bg(x)]dx=a∫f(x)dx+b∫g(x)dx。注意∫f(x)g(x)dx≠∫f(x)dx·∫g(x)dx，乘积不能拆开。线性性质最常用于将复杂积分拆分为若干简单积分的组合。考研中几乎每道积分题都要先用线性性质进行分解。",
              "codeExample": "// ∫[a*f(x)+b*g(x)]dx = a*∫f(x)dx + b*∫g(x)dx\n// 例：∫(3x²+2sin(x)-5)dx = x³-2cos(x)-5x+C\n// 注意：乘积不能拆开！只需写一个+C",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P49-51",
            "li": ""
          },
          "examFreq": 4
        },
        {
          "title": "4.2 换元积分法",
          "points": [
            {
              "title": "第一类换元法（凑微分法）",
              "detail": "核心思想：若被积函数可以写成f(g(x))g'(x)的形式，则令u=g(x)，du=g'(x)dx，原积分变为∫f(u)du。常见凑微分模式：∫f(ax+b)dx=(1/a)∫f(u)du；∫x*f(x²)dx=(1/2)∫f(u)du；∫f(sin(x))cos(x)dx=∫f(u)du；∫f(e^x)e^x dx=∫f(u)du。凑微分法是考研中最常用的积分方法，约60%的积分题都涉及凑微分。武忠祥老师强调必须通过大量练习来培养凑的敏感度。",
              "codeExample": "// 凑微分法：∫f(g(x))*g'(x)dx = ∫f(u)du, 令u=g(x)\n// 常见模式：x dx→(1/2)d(x²), e^x dx→d(e^x)\n//   cos(x)dx→d(sin(x)), 1/x dx→d(ln|x|)\n// 例：∫x*e^(x²)dx = (1/2)∫e^(x²)d(x²) = (1/2)e^(x²)+C\n// 例：∫tan(x)dx = -∫1/cos(x) d(cos(x)) = -ln|cos(x)|+C",
              "examFreq": 5
            },
            {
              "title": "第二类换元法",
              "detail": "三角换元：含√(a²-x²)令x=a*sin(t)；含√(a²+x²)令x=a*tan(t)；含√(x²-a²)令x=a*sec(t)。此外还有倒代换x=1/t（分母次数高于分子时）、根式换元√(ax+b)=t。换元后dx要换成φ'(t)dt，积分结果要回代为x的函数，通常需要画直角三角形帮助回代三角函数。考研中第二类换元法常与定积分换元结合使用。",
              "codeExample": "// 三角换元三类：\n// √(a²-x²)→x=a*sin(t), √(a²+x²)→x=a*tan(t), √(x²-a²)→x=a*sec(t)\n// 倒代换：x=1/t（分母次数高于分子）\n// 根式换元：令√(ax+b)=t, x=(t²-b)/a, dx=2t/a dt",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P52-56",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "4.3 分部积分法与有理函数积分",
          "points": [
            {
              "title": "分部积分公式与应用",
              "detail": "分部积分公式：∫u dv = uv - ∫v du。选u的原则（反对幂指三）：反三角>对数>幂>指数>三角，排在前面的选作u。例如∫x*e^x dx中x排在前，选u=x。分部积分有时需要多次使用或产生循环（如∫e^x*sin(x)dx需要用两次后解方程）。∫ln(x)dx和∫arctan(x)dx需要将1*dx看作dv。考研中分部积分法出现频率极高。",
              "codeExample": "// 分部积分：∫u dv = uv - ∫v du\n// 选u原则（反对幂指三）：反三角>对数>幂>指数>三角\n// 例：∫x*e^x dx, u=x: = (x-1)e^x+C\n// 例：∫ln(x)dx, u=ln(x): = x*ln(x)-x+C\n// 循环积分：∫e^x*sin(x)dx 需用两次后解方程",
              "examFreq": 5
            },
            {
              "title": "有理函数的积分",
              "detail": "步骤：(1)若分子次数≥分母次数，先做多项式除法；(2)将真分式分解为部分分式之和。部分分式类型：A/(x-a)→A*ln|x-a|；A/(x-a)²→-A/(x-a)；(Ax+B)/(x²+px+q)通过配方和凑微分来求。待定系数法求部分分式系数是关键步骤。考研中有理函数积分常结合换元法使用。",
              "codeExample": "// 部分分式分解→逐项积分\n// 例：∫1/(x²-1)dx = (1/2)∫[1/(x-1)-1/(x+1)]dx\n// = (1/2)(ln|x-1|-ln|x+1|)+C\n// 含x²+px+q的项：配方→凑微分→arctan",
              "examFreq": 4
            },
            {
              "title": "三角函数有理式的积分",
              "detail": "万能代换t=tan(x/2)可将任何三角有理式积分化为有理函数积分，但计算量大。更好的方法是用降幂公式sin²x=(1-cos2x)/2先化简再用凑微分。若R(-sin,cos)=-R(sin,cos)令u=cos(x)；若R(sin,-cos)=-R(sin,cos)令u=sin(x)。考研中三角有理式积分常通过降幂、倍角公式先化简。",
              "codeExample": "// 降幂：sin²x=(1-cos2x)/2, cos²x=(1+cos2x)/2\n// 万能代换t=tan(x/2)总有效但计算量大\n// 例：∫sin²(x)cos(x)dx, 令u=sin(x): = sin³(x)/3+C\n// 优先尝试降幂+凑微分",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P57-63",
            "li": ""
          },
          "examFreq": 4
        }
      ]
    },
    {
      "id": "ch5",
      "num": 5,
      "title": "定积分及其应用",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P126-P160", "li": "" },
      "sections": [
        {
          "title": "5.1 定积分概念与性质",
          "points": [
            {
              "title": "定积分的定义（黎曼积分）",
              "detail": "∫(a→b)f(x)dx定义为积分和的极限。几何意义：曲线y=f(x)与x轴围成区域的带符号面积。定积分是一个确定的数值，与积分变量记号无关。f(x)在[a,b]上可积的充分条件：连续或有界且只有有限个间断点。考研中定积分定义常用于将极限表示为定积分：lim(n→∞)(1/n)Σf(k/n)=∫(0→1)f(x)dx。",
              "codeExample": "// 定积分定义求极限：\n// lim(n→∞)(1/n)Σf(k/n) = ∫(0→1)f(x)dx\n// 例：lim(n→∞)(1/n)Σ(k/n)² = ∫(0→1)x²dx = 1/3\n// 几何意义：x轴上方为正面积，下方为负面积",
              "examFreq": 5
            },
            {
              "title": "定积分的性质",
              "detail": "线性性质、区间可加性、保号性（f≥0则∫f≥0）、估值定理m(b-a)≤∫f≤M(b-a)、积分中值定理∫f=f(ξ)(b-a)。保号性推论|∫f|≤∫|f|。考研中保号性和积分中值定理使用频率最高，常用于证明不等式。注意ξ可以取在开区间(a,b)内。",
              "codeExample": "// 积分中值定理：∫f = f(ξ)(b-a)\n// 区间可加：∫(a→b)f = ∫(a→c)f + ∫(c→b)f\n// 奇偶性：∫(-a→a)奇=0，∫(-a→a)偶=2∫(0→a)\n// 周期性：∫(0→nT)f = n*∫(0→T)f",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P64-68",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "5.2 微积分基本定理",
          "points": [
            {
              "title": "变限积分求导",
              "detail": "d/dx[∫(a→x)f(t)dt]=f(x)。推广：d/dx[∫(α(x)→β(x))f(t)dt]=f(β(x))β'(x)-f(α(x))α'(x)。当被积函数含有x时需要先将x提出积分号外或用变量替换消去。考研中变限积分求导几乎每年必考，是最重要的计算工具之一。",
              "codeExample": "// d/dx[∫(α(x)→β(x))f(t)dt] = f(β)*β' - f(α)*α'\n// 例：d/dx[∫(0→x²)sin(t)dt] = sin(x²)*2x = 2x*sin(x²)\n// 含x的被积函数：先提取x或变量替换再求导",
              "examFreq": 5
            },
            {
              "title": "牛顿-莱布尼茨公式",
              "detail": "∫(a→b)f(x)dx=F(b)-F(a)，其中F'(x)=f(x)。使用条件：f(x)在[a,b]上连续。若f(x)在积分区间内有间断点需要分段积分。含绝对值时必须先去绝对值分段积分。N-L公式是微积分中最核心的公式之一。",
              "codeExample": "// ∫(a→b)f(x)dx = F(b) - F(a)\n// 例：∫(0→π/2)sin(x)dx = [-cos(x)](0→π/2) = 1\n// 含绝对值：∫(-1→2)|x-1|dx = 5/2（需分段）",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P69-72",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "5.3 定积分的计算方法",
          "points": [
            {
              "title": "定积分的换元法",
              "detail": "令x=φ(t)则∫(a→b)f(x)dx=∫(α→β)f(φ(t))φ'(t)dt。换元必换限，不需要回代。奇偶函数性质：∫(-a→a)奇=0，∫(-a→a)偶=2∫(0→a)。对称代换t=a+b-x也很有用。Wallis公式：∫(0→π/2)sin^n(x)dx=(n-1)/n·I_(n-2)，I_0=π/2，I_1=1。考研中定积分换元法几乎每题都用到。",
              "codeExample": "// 换元必换限\n// 奇函数：∫(-a→a)f=0，偶函数：∫(-a→a)f=2∫(0→a)f\n// Wallis：I_n=(n-1)/n*I_(n-2), I_0=π/2, I_1=1\n// 对称代换：∫(a→b)f(x)dx = ∫(a→b)f(a+b-x)dx",
              "examFreq": 5
            },
            {
              "title": "定积分的分部积分法",
              "detail": "∫(a→b)u dv=[uv](a→b)-∫(a→b)v du。选u原则与不定积分类似（反对幂指三）。Wallis公式是重要结论，可避免重复计算。分部积分在含对数函数、反三角函数的定积分中特别有效。",
              "codeExample": "// ∫(a→b)u dv = [uv](a→b) - ∫(a→b)v du\n// Wallis常用值：I₂=π/4, I₃=2/3, I₄=3π/16, I₅=8/15",
              "examFreq": 5
            },
            {
              "title": "利用奇偶性和周期性简化",
              "detail": "f(x)+f(-x)=A则∫(-a→a)f(x)dx=Aa。周期T的函数∫(a→a+T)f=∫(0→T)f（与起点无关），∫(0→nT)f=n∫(0→T)f。乘积法则：奇×奇=偶，奇×偶=奇，偶×偶=偶。考研中这两个性质经常结合使用，是简化计算的核心工具。",
              "codeExample": "// 推广：f(x)+f(-x)=A → ∫(-a→a)f = Aa\n// 周期：∫(0→100π)|sin(x)|dx = 100*2 = 200\n// 乘积法则：奇×奇=偶，奇×偶=奇，偶×偶=偶",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P73-78",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "5.4 反常积分（广义积分）",
          "points": [
            {
              "title": "无穷区间上的反常积分",
              "detail": "∫(a→+∞)f(x)dx=lim(b→+∞)∫(a→b)f(x)dx。p-积分∫(1→+∞)1/x^p dx：p>1收敛(=1/(p-1))，p≤1发散。判断敛散性方法：直接计算、比较判别法、极限判别法。若f(x)~1/x^p(x→+∞)则p>1收敛。",
              "codeExample": "// p-积分：∫(1→+∞)1/x^p dx\n// p>1收敛(=1/(p-1))，p≤1发散\n// 例：∫(0→+∞)xe^(-x²)dx = 1/2\n// 判断方法：比较判别法、极限判别法、直接计算",
              "examFreq": 5
            },
            {
              "title": "无界函数的反常积分（瑕积分）",
              "detail": "f(x)在x=a处无界时∫(a→b)f(x)dx=lim(ε→0+)∫(a+ε→b)f(x)dx。p-积分∫(0→1)1/x^p dx：p<1收敛，p≥1发散。陷阱：将瑕积分当普通定积分计算是常见错误（如∫(-1→1)1/x²dx发散！x=0是瑕点）。重要原则：看到区间内有无定义点必须先判断是否为瑕积分。",
              "codeExample": "// 瑕积分：∫(0→1)1/x^p dx\n// p<1收敛，p≥1发散\n// 陷阱：∫(-1→1)1/x² dx发散！x=0是瑕点\n// 原则：区间内有无定义点→可能是瑕积分",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P79-82",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "5.5 定积分的应用",
          "points": [
            {
              "title": "平面图形面积",
              "detail": "直角坐标S=∫(a→b)|f(x)-g(x)|dx。极坐标S=(1/2)∫(α→β)r²(θ)dθ。有交点时必须分段积分。参数方程下S=∫|ψ(t)|φ'(t)dt。考研中面积问题是解答题高频考点。步骤：画图确定积分变量和区间，确定上下函数，列式计算。",
              "codeExample": "// 直角：S=∫|f-g|dx，极坐标：S=(1/2)∫r²dθ\n// 例：y=x²与y=x围成面积 = ∫(0→1)(x-x²)dx = 1/6\n// 有交点时必须分段积分！",
              "examFreq": 5
            },
            {
              "title": "旋转体体积",
              "detail": "绕x轴（圆盘法）Vx=π∫[f(x)]²dx。绕y轴（柱壳法）Vy=2π∫x|f(x)|dx。Washer法：V=π∫([f]²-[g]²)dx。绕y=k旋转：V=π∫([f-k]²-[g-k]²)dx。考研中旋转体体积是解答题高频考点，注意不要忘记π。",
              "codeExample": "// 圆盘法：V=π∫f(x)²dx（绕x轴）\n// 柱壳法：V=2π∫x*|f(x)|dx（绕y轴）\n// 例：y=x²,x=1绕x轴 V=π∫(0→1)x⁴dx=π/5",
              "examFreq": 5
            },
            {
              "title": "曲线弧长与曲率",
              "detail": "弧长：直角坐标s=∫√(1+y'²)dx；参数方程s=∫√(φ'²+ψ'²)dt；极坐标s=∫√(r²+r'²)dθ。曲率κ=|y''|/(1+y'²)^(3/2)，曲率半径R=1/κ。考研中弧长计算出现频率较高（选择题或填空题），曲率相对较少但也要掌握。",
              "codeExample": "// 弧长：s=∫√(1+(y')²)dx\n// 曲率：κ=|y''|/(1+(y')²)^(3/2), R=1/κ\n// 例：y=ln(cos(x))在[0,π/4]弧长=ln(√2+1)",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P83-90",
            "li": ""
          },
          "examFreq": 4
        }
      ]
    },
    {
      "id": "ch6",
      "num": 6,
      "title": "多元函数微分学",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P161-P185", "li": "" },
      "sections": [
        {
          "title": "6.1 多元函数的概念",
          "points": [
            {
              "title": "多元函数的定义域与极限",
              "detail": "二重极限lim((x,y)->(x0,y0))f(x,y)=A要求点P以任何方式趋近P0时f都趋近于A。判断二重极限不存在的方法：找两条不同路径使得极限值不同。例如f(x,y)=xy/(x^2+y^2)在(0,0)处沿y=kx趋近得k/(1+k^2)，与k有关，故极限不存在。注意二重极限存在比一元函数条件强得多。",
              "codeExample": "// 判断极限不存在：找两条路径极限不同\n// 例：f=xy/(x^2+y^2)，沿y=kx: f=k/(1+k^2) -> 不存在\n// 例：f=x^2y/(x^4+y^2)，沿y=kx->0，沿y=x^2->1/2 -> 不存在",
              "examFreq": 4
            },
            {
              "title": "多元函数的连续性",
              "detail": "lim f(x,y)=f(x0,y0)则连续。多元初等函数在其定义域内连续。注意多元函数中可偏导推不出连续（偏导数只反映沿坐标轴方向的变化）。关系链：偏导连续=>可微=>连续=>可偏导。考研中连续性常与偏导数、可微性结合考查。",
              "codeExample": "// 连续：lim f = f(x0,y0)\n// 关系链：偏导连续=>可微=>连续\n// 可偏导 ⇏ 连续，可偏导 ⇏ 可微\n// 例：f=xy/(x^2+y^2)在(0,0)偏导存在但不连续",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P91-94",
            "li": ""
          },
          "examFreq": 4
        },
        {
          "title": "6.2 偏导数与全微分",
          "points": [
            {
              "title": "偏导数的定义与计算",
              "detail": "f'x(x0,y0)=lim(Dx->0)[f(x0+Dx,y0)-f(x0,y0)]/Dx，即固定y对x求导。高阶偏导数f'xy先对x再对y。若f'xy和f'yx都连续则f'xy=f'yx。考研中偏导数计算是基础能力。对x偏导时y视为常数，反之亦然。",
              "codeExample": "// f'x：对x求导，y视为常数\n// f'y：对y求导，x视为常数\n// 混合偏导：f'xy = f'yx（连续时）\n// 例：z=x^y, z'x=yx^(y-1), z'y=x^y*ln(x)",
              "examFreq": 5
            },
            {
              "title": "全微分的概念与计算",
              "detail": "dz=f'x dx+f'y dy。可微的必要条件：偏导数f'x和f'y都存在。充分条件：偏导数在该点连续。关系链：偏导连续=>可微=>连续=>可偏导。考研中全微分的概念辨析很重要，特别是可偏导、连续、可微三者的关系。",
              "codeExample": "// dz = f'x*dx + f'y*dy\n// 关系：偏导连续=>可微=>连续=>可偏导\n// 例：z=e^(xy)+ln(x+y^2)\n// dz=(ye^(xy)+1/(x+y^2))dx+(xe^(xy)+2y/(x+y^2))dy",
              "examFreq": 5
            },
            {
              "title": "多元复合函数的链式法则",
              "detail": "设z=f(u,v)，u=phi(x,y)，v=psi(x,y)，则z'x=f'u*u'x+f'v*v'x。画树形图来确定链式法则结构：从z出发，沿每条到x的路径求偏导乘积再相加。全导数（一个自变量t）：dz/dt=f'x*dx/dt+f'y*dy/dt。关键要画对变量依赖图。",
              "codeExample": "// 链式法则（画树形图！）\n// z'x = f'u*u'x + f'v*v'x\n// z'y = f'u*u'y + f'v*v'y\n// 全导数：dz/dt = f'x*dx/dt + f'y*dy/dt",
              "examFreq": 5
            },
            {
              "title": "隐函数的偏导数",
              "detail": "F(x,y,z)=0确定z=z(x,y)，则z'x=-F'x/F'z，z'y=-F'y/F'z（F'z!=0）。分子是F对自变量的偏导，分母是F对因变量的偏导，前面加负号。也可以直接对方程两边求偏导。考研中隐函数求偏导常出现在求极值和切面方程中。",
              "codeExample": "// z'x = -F'x/F'z, z'y = -F'y/F'z\n// 例：e^z-xyz=0, F'x=-yz, F'z=e^z-xy\n// z'x = yz/(e^z-xy)\n// 记忆：分子对自变量，分母对因变量，加负号",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P95-102",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "6.3 多元函数的极值",
          "points": [
            {
              "title": "多元函数极值的必要条件",
              "detail": "极值点=>f'x=0且f'y=0（若偏导存在），这样的点称为驻点。驻点不一定是极值点（如xy的(0,0)是鞍点）。极值点也可能在偏导不存在的点。考研中多元极值的求法与一元类似：先求驻点和不可偏导点，再用充分条件判断。",
              "codeExample": "// 极值点 => f'x=f'y=0（驻点）\n// 但驻点不一定是极值点（鞍点）\n// 例：f=xy, 驻点(0,0), 沿y=x: f>0, 沿y=-x: f<0 -> 鞍点",
              "examFreq": 4
            },
            {
              "title": "AC-B^2判别法",
              "detail": "A=f''xx, B=f''xy, C=f''yy, D=AC-B^2。D>0,A<0=>极大值；D>0,A>0=>极小值；D<0=>鞍点；D=0=>不确定。考研中二元函数极值的标准工具。注意A是f''xx不是f''xy。",
              "codeExample": "// D=AC-B^2判别法：\n// D>0,A<0->极大, D>0,A>0->极小, D<0->鞍点\n// 例：f=x^3+y^3-3xy\n// 驻点(1,1): A=6,B=-3,C=6, D=27>0,A>0->极小值",
              "examFreq": 5
            },
            {
              "title": "条件极值与拉格朗日乘数法",
              "detail": "约束g(x,y)=0下求f(x,y)极值。构造L=f+lambda*g，解{f'x+lambda*g'x=0, f'y+lambda*g'y=0, g=0}。考研中常用于求最值问题。有时将约束代入目标函数化为一元极值更简单。注意拉格朗日法只给出可能的极值点，需比较函数值确定最值。",
              "codeExample": "// L = f(x,y) + lambda*g(x,y)\n// 解：f'x+lambda*g'x=0, f'y+lambda*g'y=0, g=0\n// 例：f=xy, x+y=1 -> x=y=1/2, f=1/4",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P103-108",
            "li": ""
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch7",
      "num": 7,
      "title": "二重积分",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P186-P210", "li": "" },
      "sections": [
        {
          "title": "7.1 二重积分的概念与性质",
          "points": [
            {
              "title": "二重积分的定义与几何意义",
              "detail": "f>=0时二重积分等于曲顶柱体体积。f=1时等于区域D的面积。性质与定积分类似：线性、区域可加、保号、估值、中值定理。数二不考三重积分，二重积分是唯一多元积分内容，必须高度重视。考研中二重积分计算是每年必考解答题（10-12分）。",
              "codeExample": "// 性质：线性、区域可加、保号性\n// 对称性：D关于y轴对称，f关于x奇->积分为0\n// D关于y=x对称：积分f(x,y)=积分f(y,x)\n// f=1时：积分值=D的面积",
              "examFreq": 5
            },
            {
              "title": "利用对称性简化二重积分",
              "detail": "D关于y轴对称：f(-x,y)=-f(x,y)则积分=0；f(-x,y)=f(x,y)则=2倍右半。D关于x轴对称类似。D关于y=x对称时交换x,y积分值不变。考研中几乎所有二重积分题都可先检查对称性。常见对称区域：圆域、矩形域、三角形域。",
              "codeExample": "// 对称性应用：\n// D关于y轴：f(-x,y)=-f -> 0, f(-x,y)=f -> 2*右半\n// D关于y=x：积分f(x,y)=积分f(y,x)\n// 例：x^2+y^2<=1, 积分(x+y^3) = 0+0 = 0",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P109-112",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "7.2 二重积分的计算",
          "points": [
            {
              "title": "直角坐标系下的计算",
              "detail": "先y后x：积分(a->b)dx积分(y1(x)->y2(x))f dy。选择积分顺序原则：先积分变量上下限简单、被积函数容易积出。当含e^(1/x^2)等积不出的函数时必须选对顺序。交换积分顺序是常见题型。关键步骤是画好积分区域图形。",
              "codeExample": "// 先y后x：积分(a->b)dx 积分(y1->y2)f dy\n// 先x后y：积分(c->d)dy 积分(x1->x2)f dx\n// 交换顺序：由积分限确定区域->画图->重新描述\n// 例：积分(0->1)dy积分(y->1)e^(x^2)dx 积不出->交换顺序",
              "examFreq": 5
            },
            {
              "title": "极坐标系下的计算",
              "detail": "x=r*cos(theta), y=r*sin(theta), dxdy=r*dr*dtheta（不要忘记r！）。通常先r后theta：积分(alpha->beta)dtheta积分(r1->r2)f*r dr。圆域、扇形或边界含x^2+y^2时极坐标首选。关键步骤：画图确定r和theta范围，不要忘记面积微元中的r。",
              "codeExample": "// 极坐标：dxdy = r*dr*dtheta（别忘r!）\n// 例：x^2+y^2<=R^2, 积分(x^2+y^2) = 积分(0->2pi)dtheta积分(0->R)r^3 dr\n// = 2pi * R^4/4 = pi*R^4/2\n// 圆形/扇形区域优先用极坐标",
              "examFreq": 5
            },
            {
              "title": "交换积分顺序",
              "detail": "步骤：由积分限写区域边界->画图->按新顺序描述->写新累次积分。主要目的：原顺序某个积分积不出来需要交换。交换后可能需要分段。考研中经常遇到给累次积分要求交换后计算的题目。",
              "codeExample": "// 交换顺序步骤：积分限->区域D->画图->新描述->新积分\n// 例：积分(0->1)dy积分(y->1)e^(x^2)dx\n// D: 0<=y<=x<=1 -> 交换：积分(0->1)dx积分(0->x)e^(x^2)dy = (e-1)/2",
              "examFreq": 5
            },
            {
              "title": "利用奇偶性和对称性计算",
              "detail": "D关于y轴对称时f关于x奇函数积分为零。D关于x轴对称时f关于y奇函数积分为零。D关于y=x对称时积分f(x,y)=积分f(y,x)。拆分后一部分利用奇偶性得零，另一部分利用对称性简化。原则：能用对称性简化的绝不直接硬算。",
              "codeExample": "// 对称性计算原则：\n// x的奇函数+D关于y轴对称 -> 0\n// y的奇函数+D关于x轴对称 -> 0\n// y=x对称：积分x^2 = 积分y^2 -> 可加和除以2",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P113-122",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "7.3 无界区域上的二重积分",
          "points": [
            {
              "title": "无界区域上二重积分",
              "detail": "常见类型：全平面、半平面、第一象限。取有界区域Dn计算再取极限。极坐标下的概率积分：积分e^(-(x^2+y^2))dxdy=pi，由此得积分e^(-x^2)dx=sqrt(pi)。考研中出现频率不高但概率积分是重要结论。",
              "codeExample": "// 概率积分：积分e^(-(x^2+y^2))dxdy（全平面）= pi\n// 推论：积分(-inf->+inf)e^(-x^2)dx = sqrt(pi)\n// 例：积分(1+x^2+y^2)^(-1)dxdy = pi",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P123",
            "li": ""
          },
          "examFreq": 3
        }
      ]
    },
    {
      "id": "ch8",
      "num": 8,
      "title": "常微分方程",
      "subject": "高等数学",
      "ref": { "wu": "基础篇P211-P240", "li": "" },
      "sections": [
        {
          "title": "8.1 基本概念",
          "points": [
            {
              "title": "微分方程的基本概念",
              "detail": "阶是最高阶导数的阶数。n阶方程通解含n个独立任意常数，特解不含。初始条件确定常数。考研中微分方程占高数部分较大比例，每年至少一道解答题（10分左右）。判断阶数和验证解是常见选择题题型。",
              "codeExample": "// 阶：最高阶导数的阶数\n// 通解：含n个独立常数（n阶方程）\n// 例：y'=2x -> y=x^2+C（通解），y(0)=1 -> y=x^2+1（特解）",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P124-125",
            "li": ""
          },
          "examFreq": 3
        },
        {
          "title": "8.2 一阶微分方程",
          "points": [
            {
              "title": "可分离变量的微分方程",
              "detail": "标准形式：dy/dx=f(x)g(y)。解法：分离为dy/g(y)=f(x)dx，两边积分。注意分离变量时可能丢失g(y)=0对应的解（常数解），需单独讨论。是最基本的一阶方程类型，很多其他类型最终都要化为可分离变量方程。",
              "codeExample": "// dy/dx = f(x)*g(y) -> dy/g(y) = f(x)dx -> 两边积分\n// 例：y'=xy -> dy/y=x dx -> y=Ce^(x^2/2)\n// 注意：检查g(y)=0是否有解",
              "examFreq": 5
            },
            {
              "title": "齐次方程",
              "detail": "标准形式：dy/dx=f(y/x)。解法：令u=y/x，则y=ux，y'=u+xu'，代入后分离变量。识别特征：方程中x和y的次数相同。有时需令X=x-a, Y=y-b化为齐次形式。",
              "codeExample": "// dy/dx = f(y/x) -> 令u=y/x\n// u + xu' = f(u) -> du/(f(u)-u) = dx/x\n// 识别：x和y同次数->可能是齐次方程",
              "examFreq": 4
            },
            {
              "title": "一阶线性微分方程",
              "detail": "y'+P(x)y=Q(x)。通解公式：y=e^(-积分P dx)[积分Q*e^(积分P dx)dx+C]，必须熟记。积分P dx不需要加常数。伯努利方程y'+Py=Qy^n可令z=y^(1-n)化为一阶线性。考研中出现频率最高的一阶方程类型。",
              "codeExample": "// y'+Py=Q -> y=e^(-积分P)[积分Q*e^(积分P)dx+C]\n// 例：y'+y/x=x^2 -> y=x^3/4+C/x\n// 伯努利：y'+Py=Qy^n, 令z=y^(1-n)",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P126-132",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "8.3 可降阶的高阶方程",
          "points": [
            {
              "title": "y^(n)=f(x)型",
              "detail": "直接积分n次。每次积分加一个独立常数。最简单的可降阶方程。常作为更复杂问题的一部分出现。注意n阶方程通解含n个独立常数。",
              "codeExample": "// y'''=e^x -> y''=e^x+C1 -> y'=e^x+C1*x+C2\n// -> y=e^x+C1*x^2/2+C2*x+C3\n// 每次积分加独立常数",
              "examFreq": 3
            },
            {
              "title": "y''=f(x,y')型（不显含y）",
              "detail": "令p=y'，则y''=p'=dp/dx，化为一阶方程p'=f(x,p)。解出p=p(x,C1)后再积分y=积分p dx+C2。识别特征：方程中不出现y。关键：p是x的函数，p'=dp/dx。",
              "codeExample": "// 令p=y', y''=p' -> p'=f(x,p)（一阶方程）\n// 例：y''=y'+x -> p'-p=x -> p=-x-1+C1*e^x\n// 识别：只有y',y''，没有y",
              "examFreq": 4
            },
            {
              "title": "y''=f(y,y')型（不显含x）",
              "detail": "令p=y'，利用链式法则y''=p*dp/dy，化为p*dp/dy=f(y,p)。解出p=p(y,C1)后由dy/dx=p(y,C1)再分离变量。识别特征：方程中不出现x。关键区别：不显含y用p'=dp/dx，不显含x用p*dp/dy。",
              "codeExample": "// 令p=y', y''=p*dp/dy -> p*dp/dy=f(y,p)\n// 例：y*y''-(y')^2=0 -> y=C2*e^(C1*x)\n// 区别：不显含y->p'=dp/dx; 不显含x->p*dp/dy",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "基础篇P133-135",
            "li": ""
          },
          "examFreq": 3
        },
        {
          "title": "8.4 二阶常系数线性微分方程",
          "points": [
            {
              "title": "二阶线性微分方程解的结构",
              "detail": "齐次通解y=C1y1+C2y2（y1,y2线性无关）。非齐次通解=齐次通解+非齐次特解。叠加原理：f1的特解+f2的特解=f1+f2的特解。考研中解的结构定理是理解特解求法的基础。",
              "codeExample": "// 齐次通解：y=C1*y1+C2*y2\n// 非齐次通解：y=Y（齐次通解）+ y*（特解）\n// 叠加：y''+py'+qy=f1+f2的特解=各自特解之和",
              "examFreq": 4
            },
            {
              "title": "常系数齐次方程的通解",
              "detail": "特征方程r^2+pr+q=0。r1!=r2实根：y=C1*e^(r1*x)+C2*e^(r2*x)。r1=r2重根：y=(C1+C2*x)*e^(rx)。r=a+/-bi复根：y=e^(ax)(C1*cos(bx)+C2*sin(bx))。步骤固定：写特征方程->求根->根据类型写通解。",
              "codeExample": "// r^2+pr+q=0\n// 不等实根：C1*e^(r1*x)+C2*e^(r2*x)\n// 重根r：(C1+C2*x)*e^(rx)\n// 复根a+/-bi：e^(ax)(C1*cos(bx)+C2*sin(bx))",
              "examFreq": 5
            },
            {
              "title": "非齐次方程的特解（待定系数法）",
              "detail": "f(x)=Pn(x)*e^(lambda*x)时设y*=x^k*Qn(x)*e^(lambda*x)，k由lambda是否为特征根决定（非根k=0，单根k=1，重根k=2）。f(x)=e^(ax)[Pcos(bx)+Qsin(bx)]时设y*=x^k*e^(ax)[Rcos(bx)+Ssin(bx)]。k的选取是最易错的地方。",
              "codeExample": "// f=Pn(x)*e^(lambda*x): y*=x^k*Qn(x)*e^(lambda*x)\n// k=0(非根), k=1(单根), k=2(重根)\n// f=e^(ax)[Pcos(bx)+Qsin(bx)]: \n// y*=x^k*e^(ax)[Rcos(bx)+Ssin(bx)]\n// k=0(非特征根), k=1(特征根)",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "基础篇P136-143",
            "li": ""
          },
          "examFreq": 5
        },
        {
          "title": "8.5 微分方程的应用",
          "points": [
            {
              "title": "微分方程的几何应用",
              "detail": "将几何条件转化为微分方程。常见类型：切线/法线条件（y-y0=f'(x0)(x-x0)）、曲率条件、面积/弧长条件。建立方程的关键是准确理解几何条件。常作为解答题，需先建方程再求解。常见的是切线问题和面积问题。",
              "codeExample": "// 切线：Y-y=f'(x)(X-x)\n// 截距条件->微分方程\n// 例：法线x轴截距=x+1 -> yy'=1 -> y^2=2x+C\n// 建立方程的关键：准确转化几何条件",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "基础篇P144-146",
            "li": ""
          },
          "examFreq": 4
        }
      ]
    },
    {
      "id": "ch9",
      "num": 9,
      "title": "行列式",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第1-25页" },
      "sections": [
        {
          "title": "9.1 行列式的定义与性质",
          "points": [
            {
              "title": "行列式的定义（逆序数定义）",
              "detail": "n阶行列式是n!项代数和，每项取自不同行不同列的n个元素之积，符号由列下标逆序数决定。2阶：ad-bc，3阶可用对角线法则。行列式=0则奇异（不可逆），!=0则非奇异（可逆）。理解定义有助于理解展开定理。",
              "codeExample": "// 2阶：|a b;c d| = ad-bc\n// 3阶对角线法则：主对角线-副对角线\n// |A|=0 -> 奇异矩阵（不可逆）\n// |A|!=0 -> 非奇异矩阵（可逆）",
              "examFreq": 4
            },
            {
              "title": "行列式的性质",
              "detail": "核心性质：转置不变|A^T|=|A|；互换两行变号；某行有公因子可提出；两行成比例则行列式=0；rj+=k*ri行列式不变（最常用化简工具）；可按行/列拆分。化上三角后等于对角线之积。性质(5)倍加变换是最常用的。",
              "codeExample": "// |A^T|=|A|, 互换变号, 提公因子\n// 两行成比例->0, rj+=k*ri不变（最重要！）\n// 上三角行列式=对角线之积\n// 常用技巧：全加到第一行、消零、提公因子",
              "examFreq": 5
            },
            {
              "title": "行列式按行（列）展开",
              "detail": "|A|=Sum aij*Aij，Aij=(-1)^(i+j)*Mij。重要：a(i1)*A(k1)+...=0(i!=k)。展开定理用于降阶计算和理论证明。选择零最多的行/列展开。范德蒙行列式=Prod(xi-xj)(i<j)。",
              "codeExample": "// Aij=(-1)^(i+j)*Mij（代数余子式）\n// a(i1)A(k1)+...+a(in)A(kn)=0(i!=k)\n// 范德蒙：|1 x x^2| = Prod(xi-xj)(i<j)\n// 选零最多的行/列展开",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P1-10"
          },
          "examFreq": 5
        },
        {
          "title": "9.2 行列式的计算",
          "points": [
            {
              "title": "行列式的计算方法总结",
              "detail": "常见方法：(1)初等变换法（化上三角，最常用）；(2)展开法（零多的行/列展开降阶）；(3)递推法（找Dn与D(n-1)关系解递推）；(4)加边法（升阶法）；(5)已知公式（范德蒙等）。数字行列式用初等变换，含字母可能需要展开或递推。",
              "codeExample": "// 数字行列式->初等变换化上三角\n// 含字母->展开法/递推法\n// 范德蒙型->直接用公式\n// 原则：先观察特点再选方法",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P11-15"
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch10",
      "num": 10,
      "title": "矩阵",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第26-55页" },
      "sections": [
        {
          "title": "10.1 矩阵的运算",
          "points": [
            {
              "title": "矩阵的加法、数乘与乘法",
              "detail": "乘法不满足交换律AB!=BA，但满足结合律和分配律。(AB)^T=B^T*A^T（顺序反转）。|AB|=|A||B|，|kA|=k^n|A|。AB=AC不能推出B=C（除非A可逆）。方阵幂运算A^m*A^n=A^(m+n)。",
              "codeExample": "// (AB)ij = Sum a(ik)*b(kj)\n// AB!=BA, (AB)^T=B^T*A^T\n// |AB|=|A||B|, |kA|=k^n|A|（n阶！）",
              "examFreq": 5
            },
            {
              "title": "逆矩阵与伴随矩阵",
              "detail": "A可逆<=>|A|!=0, A^(-1)=(1/|A|)A*。核心公式AA*=A*A=|A|E。A*=|A|A^(-1)（A可逆时）。2阶求逆：主对角换位副对角变号除以行列式。初等变换法求逆：(A|E)->(E|A^(-1))。伴随矩阵性质是高频考点。",
              "codeExample": "// A^(-1)=(1/|A|)A*, AA*=|A|E\n// 2阶：[a b;c d]^(-1) = 1/(ad-bc)*[d -b;-c a]\n// 求逆：(A|E)->(E|A^(-1))\n// r(A*)=n(r(A)=n), 1(r(A)=n-1), 0(r(A)<n-1)",
              "examFreq": 5
            },
            {
              "title": "初等变换与初等矩阵",
              "detail": "三种初等行变换对应三种初等矩阵E(i,j),E(i(k)),E(j,i(k))。左乘A行变换，右乘A列变换。A可逆<=>A=有限个初等矩阵的乘积。初等矩阵都可逆。求逆、求秩、解方程组都要用初等变换。",
              "codeExample": "// E(i,j)*A: 交换i,j行; A*E(i,j): 交换i,j列\n// E(i(k))^(-1)=E(i(1/k)), E(j,i(k))^(-1)=E(j,i(-k))\n// 求 A^(-1)B: (A|B)->(E|A^(-1)B)",
              "examFreq": 5
            },
            {
              "title": "矩阵的秩",
              "detail": "r(A)是A中非零子式的最高阶数=行阶梯形非零行数。性质：r(A)=r(A^T)；r(AB)<=min(r(A),r(B))；A可逆则r(AB)=r(B)。满秩方阵=可逆矩阵。Sylvester不等式：r(A)+r(B)-n<=r(AB)。求秩用初等行变换化阶梯形。",
              "codeExample": "// 求秩：初等行变换化阶梯形，数非零行\n// r(AB)<=min(r(A),r(B))\n// A可逆->r(AB)=r(B)\n// r(A*)=n(r=n), 1(r=n-1), 0(r<n-1)",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P16-38"
          },
          "examFreq": 5
        },
        {
          "title": "10.2 分块矩阵",
          "points": [
            {
              "title": "分块矩阵的运算",
              "detail": "分块对角矩阵行列式=各对角块行列式之积，可逆当且仅当每个对角块可逆。分块求逆：[A 0;C B]^(-1)=[A^(-1) 0;-B^(-1)CA^(-1) B^(-1)]。常用于求高阶矩阵的逆或行列式。",
              "codeExample": "// 分块对角：|A|=|A1|*|A2|, 各块分别求逆\n// [A 0;C B]^(-1)=[A^(-1) 0;-B^(-1)CA^(-1) B^(-1)]",
              "examFreq": 3
            }
          ],
          "ref": {
            "wu": "",
            "li": "P39-42"
          },
          "examFreq": 3
        }
      ]
    },
    {
      "id": "ch11",
      "num": 11,
      "title": "向量",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第56-75页" },
      "sections": [
        {
          "title": "11.1 向量组的线性相关与线性无关",
          "points": [
            {
              "title": "线性相关与线性无关的定义",
              "detail": "存在不全为零的k使Sum ki*ai=0则线性相关。等价条件：线性相关<=>某向量可由其余表示<=>r(A)<s。线性无关<=>r(A)=s。含零向量一定线性相关。个数>维数一定线性相关。判断方法：构造矩阵A，r(A)<s则相关。",
              "codeExample": "// 线性相关<=>存在不全零k使Sum ki*ai=0\n// <=> 某向量可由其余表示\n// <=> r(A) < s（向量个数）\n// 判断：构造A=[a1,...,as]，r(A)<s则相关",
              "examFreq": 5
            },
            {
              "title": "向量组的秩与极大线性无关组",
              "detail": "秩=矩阵列秩=行秩。极大线性无关组含向量个数=秩，不唯一但秩唯一。求法：向量按列排成矩阵，行变换化行最简形，主元列对应原向量。考研中求极大线性无关组并表出其余向量是常见大题。",
              "codeExample": "// 列向量排矩阵，行变换化行最简形\n// 主元列对应的原向量=极大线性无关组\n// 其余向量=极大无关组的线性组合",
              "examFreq": 5
            },
            {
              "title": "向量空间与正交化",
              "detail": "内积(a,b)=a^T*b，长度|a|=sqrt(a,a)，正交<=>内积=0。Schmidt正交化：逐步减去在已有正交基上的投影。正交矩阵Q^T*Q=E，|Q|=+/-1。考研中Schmidt正交化常与二次型结合考查。",
              "codeExample": "// Schmidt正交化：\n// b1=a1, b2=a2-(a2,b1)/(b1,b1)*b1\n// 正交矩阵：Q^T*Q=E, |Q|=+/-1\n// 实对称矩阵对角化时需要正交化",
              "examFreq": 4
            }
          ],
          "ref": {
            "wu": "",
            "li": "P43-58"
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch12",
      "num": 12,
      "title": "线性方程组",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第76-105页" },
      "sections": [
        {
          "title": "12.1 线性方程组的解的判定",
          "points": [
            {
              "title": "齐次线性方程组Ax=0的解",
              "detail": "总有零解。非零解<=>r(A)<n。基础解系含n-r(A)个线性无关解向量。通解=基础解系的线性组合。求法：行变换化行最简形，自由变量取标准基向量。m<n时一定有非零解。考研中必考内容。",
              "codeExample": "// Ax=0总有零解\n// 非零解<=>r(A)<n\n// 基础解系含n-r(A)个向量\n// 通解=c1*xi1+...+ck*xik",
              "examFreq": 5
            },
            {
              "title": "非齐次线性方程组Ax=b的解",
              "detail": "有解<=>r(A)=r(A|b)。唯一解<=>r(A)=r(A|b)=n，无穷多解<=>r(A)=r(A|b)<n。解的结构：通解=齐次通解+非齐次特解。克拉默法则：xi=Di/|A|。含参数时需讨论参数取值对解的情况的影响。",
              "codeExample": "// 有解<=>r(A)=r(A|b)\n// 唯一解：r=n, 无穷多解：r<n\n// 通解=齐次通解+特解\n// 克拉默法则：xi=Di/|A|（方阵且|A|!=0时）",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P59-78"
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch13",
      "num": 13,
      "title": "特征值与特征向量",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第106-130页" },
      "sections": [
        {
          "title": "13.1 特征值与特征向量的概念与计算",
          "points": [
            {
              "title": "特征值与特征向量的定义和性质",
              "detail": "Ax=lam*x(x!=0)。性质：Sum(lam_i)=tr(A)=Sum a(ii)，Prod(lam_i)=|A|。不同特征值对应特征向量线性无关。A可逆<=>所有lam!=0。lam是A的特征值则f(lam)是f(A)的特征值。各行元素之和相等则该和是一个特征值。",
              "codeExample": "// Ax=lam*x, |lam*E-A|=0\n// Sum(lam)=tr(A)=Sum(a(ii))\n// Prod(lam)=|A|\n// A可逆<=>所有lam!=0\n// 各行之和相等->该和是一个特征值",
              "examFreq": 5
            },
            {
              "title": "特征值与特征向量的计算",
              "detail": "步骤：(1)|lam*E-A|=0求特征值；(2)(lam*E-A)x=0求特征向量。一个特征值可对应多个特征向量（几何重数<=代数重数）。3阶矩阵特征值通常由因式分解求得。",
              "codeExample": "// 步骤：|lamE-A|=0->特征值, (lamE-A)x=0->特征向量\n// 几何重数<=代数重数\n// 例：[1 2;2 1]的特征值3(对应(1,1))和-1(对应(1,-1))",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P79-92"
          },
          "examFreq": 5
        },
        {
          "title": "13.2 矩阵的相似对角化",
          "points": [
            {
              "title": "相似矩阵的概念与性质",
              "detail": "P^(-1)AP=B则A~B。相似矩阵有相同特征值、行列式、迹、秩。但特征向量一般不同。相似是等价关系。判断相似需检查特征值和可对角化性。相同特征值不保证相似。",
              "codeExample": "// P^(-1)*A*P=B, A~B\n// 相同：特征值、行列式、迹、秩\n// 注意：相同特征值不保证相似\n// 实对称矩阵一定可以正交对角化",
              "examFreq": 4
            },
            {
              "title": "矩阵可对角化的条件",
              "detail": "A可对角化<=>A有n个线性无关特征向量<=>每个特征值几何重数=代数重数。n个不同特征值则一定可对角化。实对称矩阵一定正交对角化。步骤：求特征值->求特征向量->构造P->P^(-1)AP=diag。",
              "codeExample": "// 可对角化<=>n个线性无关特征向量\n// <=>几何重数=代数重数（每个特征值）\n// n个不同特征值->一定可对角化\n// 实对称矩阵->正交对角化（Schmidt+单位化）",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P93-105"
          },
          "examFreq": 5
        }
      ]
    },
    {
      "id": "ch14",
      "num": 14,
      "title": "二次型",
      "subject": "线性代数",
      "ref": { "wu": "", "li": "李永乐线代讲义 第131-155页" },
      "sections": [
        {
          "title": "14.1 二次型的概念与标准形",
          "points": [
            {
              "title": "二次型的矩阵表示与合同变换",
              "detail": "f(x1,...,xn)=x^TAx，A是实对称矩阵（交叉项系数平分）。合同：B=C^TAC（C可逆），保持秩和正惯性指数但不保持特征值。二次型的矩阵必须对称。从矩阵写二次型和从二次型写矩阵都要熟练。",
              "codeExample": "// f = x^T*A*x（A对称，交叉项系数平分）\n// 合同：B=C^T*A*C（保持秩和正惯性指数）\n// 例：f=x1^2+2x1x2+x2^2 -> A=[1 1;1 1]\n// 注意：A必须对称！",
              "examFreq": 5
            },
            {
              "title": "化二次型为标准形",
              "detail": "正交变换法：求A的特征值和正交特征向量，构造Q，x=Qy，f=lam1*y1^2+...+lamn*yn^2。配方法：逐步配方。正交变换保持几何形状，配方法计算量小。惯性定理：正负惯性指数唯一确定。正交变换法步骤：求特征值->求特征向量->正交化单位化->构造Q。",
              "codeExample": "// 正交变换：f->lam1*y1^2+...+lamn*yn^2\n// 配方法：逐步配方\n// 惯性定理：正负惯性指数唯一确定\n// p+q=r(A), p=正惯性指数, q=负惯性指数",
              "examFreq": 5
            },
            {
              "title": "正定二次型与正定矩阵",
              "detail": "f>0对一切x!=0则正定。判别法（等价）：(1)所有特征值>0；(2)所有顺序主子式>0（Sylvester）；(3)正惯性指数p=n；(4)A合同于E。A正定=>|A|>0且a(ii)>0（反之不成立）。A正定=>A^(-1)正定,kA正定(k>0),A+B正定。",
              "codeExample": "// 正定判别（等价条件）：\n// 1.所有特征值>0 2.所有顺序主子式>0\n// 3.p=n 4.合同于E\n// 例：[2 -1;-1 2], D1=2>0, D2=3>0 -> 正定\n// |A|>0不保证正定！",
              "examFreq": 5
            }
          ],
          "ref": {
            "wu": "",
            "li": "P106-120"
          },
          "examFreq": 5
        }
      ]
    }
  ]
};
