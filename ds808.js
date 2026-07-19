var DS808_DATA = {
  meta: {
    title: "数据结构与程序设计",
    subtitle: "西安石油大学 808 考研核心知识点",
    examInfo: "全国硕士研究生统一招生考试科目代码 808，满分 150 分，考试时间 180 分钟",
    bookInfo: "参考教材：《数据结构——使用C语言》（第5版）朱战立 编著，西安电子科技大学出版社",
    color: "#1a73e8",
  },
  chapters: [
    {
      id: "ch1",
      num: 1,
      title: "绪论",
      examRange: true,
      sections: [
        {
          title: "1.1 数据结构的基本概念",
          points: [
            {
              title: "数据、数据元素、数据项、数据对象的定义与区分",
              detail: "数据(Data)是所有能输入到计算机中并被计算机程序处理的符号的总称，包括数值型数据和非数值型数据（如文字、图像、声音等）。数据元素(Data Element)是数据的基本单位，在程序中通常作为一个整体来处理，一个数据元素可由若干个数据项组成。数据项(Data Item)是构成数据元素的不可分割的最小单位，例如学生记录中的学号、姓名、成绩等。数据对象(Data Object)是性质相同的数据元素的集合，是数据的一个子集。四者的层级关系为：数据 > 数据对象 > 数据元素 > 数据项。考试中常以选择题形式考察四者的包含关系和区分，尤其注意数据元素与数据项的边界——数据元素是整体，数据项是构成这个整体的零件。",
              codeExample: "// 示例：学生信息管理系统\n// 数据 = 所有可被计算机处理的符号\n// 数据对象 = 所有学生记录的集合\n// 数据元素 = 一条学生记录\n// 数据项 = 学号、姓名、年龄等\n\ntypedef struct {\n    char id[20];        // 数据项：学号（关键字）\n    char name[50];      // 数据项：姓名\n    int age;            // 数据项：年龄\n    float score;        // 数据项：成绩\n} Student;             // 数据元素：一个学生记录\n\n// Student stu[100];  // 数据对象：100个学生记录的集合",
              examFreq: 4
            },
            {
              title: "数据结构三要素：逻辑结构、存储结构、数据运算",
              detail: "数据结构(Data Structure)是相互之间存在一种或多种特定关系的数据元素的集合，包含三个要素：(1)逻辑结构——数据元素之间的逻辑关系，与存储无关，包括集合、线性、树形、图状四种；(2)存储结构（物理结构）——数据结构在计算机中的表示，包括顺序、链式、索引、散列四种方式；(3)数据运算——施加在数据上的操作，如插入、删除、查找、排序等。三要素中逻辑结构是核心，存储结构是逻辑结构的物理实现，数据运算则是逻辑结构上定义的操作集合。考试常考三要素的区分以及逻辑结构与存储结构的对应关系，尤其注意：同一逻辑结构可以有多种存储结构实现，不同存储结构下同一运算的效率可能差异很大。",
              codeExample: "// 以线性表为例说明三要素\n// 逻辑结构：线性结构（一对一关系）\n// 存储结构：顺序存储 或 链式存储\n// 数据运算：插入、删除、查找、遍历等\n\n// 顺序存储的线性表\ntypedef struct {\n    int data[MAXSIZE];\n    int length;\n} SqList;\n\n// 链式存储的线性表\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} LinkList;",
              examFreq: 4
            },
            {
              title: "逻辑结构四种基本类型：集合结构、线性结构、树形结构、图状结构",
              detail: "逻辑结构是数据元素之间的逻辑关系，与计算机存储无关。四种基本类型：(1)集合结构——数据元素之间除了同属于一个集合外没有其他关系，元素之间无序、无关联；(2)线性结构——数据元素之间是一对一的关系，除首尾元素外每个元素有且仅有一个前驱和一个后继，如数组、链表；(3)树形结构——数据元素之间是一对多的关系，具有明显的层次特征，如家族谱、组织机构图；(4)图状结构——数据元素之间是多对多的关系，任意两个元素之间都可能存在关联，如交通网络、社交网络。考试中常给出具体场景让考生判断属于哪种逻辑结构，注意树形结构的一对多与图状结构的多对多的区别。",
              codeExample: "// 四种逻辑结构示意\n// 集合结构：{a, b, c, d} —— 元素间无特定关系\n\n// 线性结构：a -> b -> c -> d —— 一对一\nint linear[] = {10, 20, 30, 40, 50};\n\n// 树形结构：一对多层次关系\n//     A\n//    / \\\\\n//   B   C\n\n// 图状结构：多对多网状关系\n//  A -- B\n//  |    |\n//  C -- D",
              examFreq: 4
            },
            {
              title: "存储结构四种方式：顺序存储、链式存储、索引存储、散列存储",
              detail: "存储结构（物理结构）是逻辑结构在计算机内存中的映射。四种方式：(1)顺序存储——用一组地址连续的存储单元依次存储数据元素，逻辑上相邻的元素在物理上也相邻，支持随机存取但插入删除需移动大量元素；(2)链式存储——用一组任意的存储单元存储数据元素，通过指针表示元素之间的逻辑关系，插入删除灵活但失去随机存取特性；(3)索引存储——在数据元素之外附加一个索引表，索引项包含关键字和地址信息，查找效率高但需要额外存储索引表空间；(4)散列存储——根据元素的关键字直接通过哈希函数计算存储地址，查找效率最高但可能产生冲突。考试常考不同存储方式的特点比较，尤其是顺序存储与链式存储的优缺点对比。",
              codeExample: "// 顺序存储示例：连续内存\ntypedef struct {\n    int data[MAXSIZE];\n    int length;\n} SqList;\n// 特点：随机存取O(1)，插入/删除需移动元素O(n)\n\n// 链式存储示例：通过指针链接\ntypedef struct Node {\n    int data;           // 数据域\n    struct Node *next;  // 指针域\n} LinkNode;\n// 特点：插入/删除O(1)（已知位置），查找O(n)",
              examFreq: 4
            },
            {
              title: "数据类型与抽象数据类型(ADT)的基本概念",
              detail: "数据类型(Data Type)是一组性质相同的值的集合以及定义在该集合上的一组操作的总称，分为原子类型（不可再分，如int、char）和结构类型（可以再分，如struct）。抽象数据类型(ADT)是指一个数学模型以及定义在该模型上的一组操作，它只强调数据的逻辑特性和操作语义，不涉及数据的存储结构和具体实现细节。ADT的核心在于抽象二字——将数据和操作封装为一个整体，对外只暴露接口而隐藏实现。C语言中没有直接的ADT语法支持，通常用结构体定义数据组织形式，用函数声明定义操作接口来模拟ADT。理解ADT是学习数据结构的基础。",
              codeExample: "// C语言模拟ADT示例：复数类型\ntypedef struct {\n    float real;    // 实部\n    float imag;    // 虚部\n} Complex;\n\n// 操作声明\nComplex Create(float r, float i);\nComplex Add(Complex a, Complex b);\nfloat GetReal(Complex c);\n\n// ADT形式：\n// ADT Complex {\n//   数据：D = {r, i | r, i属于实数}\n//   关系：S = {<r, i>}\n//   操作：Create, Add, GetReal, GetImag\n// }",
              examFreq: 4
            }
          ],
          keyPoints: "重点掌握逻辑结构的四种基本类型及存储结构的分类，能根据实际问题选择合适的逻辑结构和存储结构",
          refPages: "P1-P15",
          examFreq: 4
        },
        {
          title: "1.2 抽象数据类型",
          points: [
            {
              title: "ADT的定义：数据模型及其上的一组操作",
              detail: "抽象数据类型(ADT)由一个数据模型和定义在该模型上的一组操作组成。数据模型描述了数据的逻辑结构和数据元素之间的相互关系，操作则规定了可以对数据执行哪些处理。ADT的定义独立于计算机，独立于具体编程语言，独立于存储结构和实现算法，它只是一个逻辑上的概念框架。ADT的三要素可以形式化表示为三元组(D, S, P)，其中D是数据对象，S是数据对象上关系集合，P是基本操作集合。ADT是连接数学模型和程序实现的桥梁——先用ADT描述做什么，再用具体的存储结构和算法实现怎么做。",
              codeExample: "// ADT定义示例（形式化描述）\n// ADT Triplet {\n//   数据对象：D = {e1, e2, e3 | ei属于ElemType}\n//   数据关系：S = {<e1, e2>, <e2, e3>}\n//   基本操作：\n//     InitTriplet(&T, v1, v2, v3)\n//     Get(T, i, &e)\n//     Put(&T, i, e)\n//     Max(T, &e)\n//     Min(T, &e)\n// }",
              examFreq: 2
            },
            {
              title: "ADT的表示形式：D_S = (D, R, P)",
              detail: "ADT的形式化表示采用三元组 D_S = (D, R, P)，其中D(Data)代表数据对象的有限集合，R(Relation)代表数据对象上关系集合，P(Operation)代表对数据对象的基本操作集合。D定义了ADT处理的数据范围，R定义了数据元素之间的逻辑联系（即逻辑结构），P定义了用户可以调用的操作接口。这种三元组表示法将数据结构的是什么与能做什么严格区分开来。在教材中，每个数据结构都先用这种三元组形式给出ADT定义，再分别讨论不同的存储实现方式。考试中可能要求考生用三元组形式写出某个ADT的定义。",
              codeExample: "// 线性表的ADT定义（三元组形式）\n// ADT List {\n//   D = {ai | ai 属于 ElemType, i=1,2,...,n, n>=0}\n//   R = {<ai-1, ai> | ai-1, ai 属于 D, i=2,...,n}\n//   P = {\n//     InitList(&L)          // 初始化\n//     ListLength(L)          // 求长度\n//     GetElem(L, i, &e)     // 取第i个元素\n//     ListInsert(&L, i, e)   // 在第i个位置插入\n//     ListDelete(&L, i, &e)  // 删除第i个元素\n//   }\n// }",
              examFreq: 2
            },
            {
              title: "ADT与数据类型的区别与联系",
              detail: "数据类型是高级程序设计语言中已经实现的数据表示机制（如int、float、struct），它隐含了具体的存储表示和操作实现。而ADT是更高层次的抽象，只描述数据的逻辑特征和操作的外部行为，不涉及具体的存储表示和实现算法。二者之间的联系：ADT可以通过某种数据类型来实现，数据类型是实现ADT的工具。区别：数据类型与具体语言和机器相关，而ADT与语言无关；数据类型的操作通常是语言内建的，ADT的操作需要程序员自己实现。C语言中，通常用struct定义数据结构（对应ADT的D和R），用函数实现操作（对应ADT的P）。",
              codeExample: "// 数据类型：语言内建（如int）\nint a = 10;    // 编译器已经定义了存储和运算\nint b = a + 5; // 加法是语言内建操作\n\n// ADT：需要程序员自己定义和实现\ntypedef struct {  // 对应ADT的D和R\n    int data[MAXSIZE];\n    int length;\n} SqList;\n\nvoid InitList(SqList *L) { L->length = 0; }\nint ListLength(SqList L) { return L.length; }\n// 数据类型是ADT的具体实现手段",
              examFreq: 2
            },
            {
              title: "ADT的C语言表示方法（类型定义+函数声明）",
              detail: "C语言没有面向对象的语法特性，表示ADT需要两个部分：(1)用结构体(typedef struct)定义数据的存储组织形式，体现ADT的数据对象D和关系R；(2)用函数原型声明定义操作接口，体现ADT的操作集合P。函数声明通常放在头文件(.h)中，函数实现放在源文件(.c)中。这种数据定义+函数声明的模式是C语言实现信息封装和信息隐藏的基本手段。考试中常要求根据ADT描述写出C语言的结构体定义和函数声明。",
              codeExample: "// 头文件 SeqList.h\n#define MAXSIZE 100\ntypedef int ElemType;\n\ntypedef struct {\n    ElemType data[MAXSIZE];\n    int length;\n} SqList;\n\nvoid InitList(SqList *L);\nint ListLength(SqList L);\nint GetElem(SqList L, int i, ElemType *e);\nint LocateElem(SqList L, ElemType e);\nint ListInsert(SqList *L, int i, ElemType e);\nint ListDelete(SqList *L, int i, ElemType *e);",
              examFreq: 2
            }
          ],
          keyPoints: "理解ADT的定义三元组，能够用C语言描述简单ADT",
          refPages: "P15-P20",
          examFreq: 2
        },
        {
          title: "1.3 算法与时间复杂度",
          points: [
            {
              title: "算法的五大特性：有穷性、确定性、可行性、输入、输出",
              detail: "算法(Algorithm)是对特定问题求解步骤的一种描述，是指令的有限序列。五个特性：(1)有穷性——算法必须在有限步之后终止，注意算法与程序的区别：程序可以是无限循环的（如操作系统），但算法必须终止；(2)确定性——每条指令含义明确，相同输入得出相同输出，不存在二义性；(3)可行性——每一步操作都可以通过基本运算有限次执行实现；(4)输入——一个算法有零个或多个输入；(5)输出——一个算法有一个或多个输出。考试常考五大特性的辨析，尤其注意有穷性与确定性的区别。",
              codeExample: "// 合法算法示例（满足五大特性）\nint Sum(int n) {\n    int sum = 0;       // 确定性：每步含义明确\n    for (int i = 1; i <= n; i++) {  // 有穷性：循环n次终止\n        sum += i;      // 可行性：加法是基本运算\n    }\n    return sum;        // 输出：返回求和结果\n}\n// 输入：n（1个输入），输出：sum（1个输出）",
              examFreq: 5
            },
            {
              title: "时间复杂度的渐近表示：O(1)、O(n)、O(n^2)、O(logn)、O(nlogn)、O(2^n)",
              detail: "时间复杂度用大O记号表示算法执行时间与问题规模n的增长关系，反映算法的效率趋势而非精确时间。常见复杂度从低到高：O(1) < O(logn) < O(n) < O(nlogn) < O(n^2) < O(n^3) < O(2^n)。O(1)是常数阶，表示执行时间与n无关；O(logn)常见于每次将问题规模减半的算法（如二分查找）；O(n)是线性阶，常见于单层遍历；O(nlogn)常见于分治策略算法（如归并排序）；O(n^2)常见于嵌套循环（如冒泡排序）；O(2^n)是指数阶，实际中基本不可用。大O记号只保留最高阶项并去掉系数。",
              codeExample: "// 常见时间复杂度的代码模式\n// O(1) 常数阶\nint x = a[0] + a[n-1];\n\n// O(logn) 对数阶：每次减半\nint i = 1;\nwhile (i <= n) i *= 2;\n\n// O(n) 线性阶：单层循环\nfor (int j = 0; j < n; j++) sum += a[j];\n\n// O(n^2) 平方阶：嵌套循环\nfor (int j = 0; j < n; j++)\n    for (int k = 0; k < n; k++) count++;",
              examFreq: 5
            },
            {
              title: "最好、最坏、平均时间复杂度的区分与计算",
              detail: "对于同一个算法，由于输入数据的不同分布，实际执行时间可能不同：(1)最好时间复杂度(Best Case)——最理想的输入情况，如顺序查找目标在第一个位置，O(1)；(2)最坏时间复杂度(Worst Case)——最不利的输入情况，如顺序查找目标在最后一个或不存在，O(n)；(3)平均时间复杂度(Average Case)——对所有可能输入取数学期望。除非特别说明，通常说的时间复杂度指的是最坏或平均时间复杂度。考试中常考三者的区分，需要能对具体算法分析出最好、最坏和平均情况下的复杂度。",
              codeExample: "// 顺序查找：分析三种时间复杂度\nint Search(int a[], int n, int key) {\n    for (int i = 0; i < n; i++)\n        if (a[i] == key) return i;\n    return -1;\n}\n// 最好：key在a[0]，比较1次 -> O(1)\n// 最坏：key在末尾或不存在，比较n次 -> O(n)\n// 平均：等概率 (1+2+...+n)/n = (n+1)/2 -> O(n)",
              examFreq: 5
            },
            {
              title: "空间复杂度的概念与计算方法",
              detail: "空间复杂度(Space Complexity)是算法执行过程中所需的辅助存储空间的量度，记作S(n)，用大O记号表示。空间复杂度只计算算法额外使用的辅助空间，不包括输入数据本身占用的空间。原地排序算法（如冒泡排序）的辅助空间为O(1)；归并排序需要O(n)的辅助数组；递归算法的空间复杂度取决于递归深度，如快速排序平均递归深度为O(logn)，最坏为O(n)。计算方法：统计算法中声明的所有与n相关的辅助变量和数组，取最高阶项。",
              codeExample: "// O(1) 空间复杂度\nvoid swap(int *a, int *b) {\n    int temp = *a; *a = *b; *b = temp;\n}\n\n// O(n) 空间复杂度（辅助数组）\nvoid Merge(int A[], int B[], int n) {\n    int temp[MAXSIZE]; // O(n)辅助空间\n}\n\n// O(n) 递归栈空间\nvoid QuickSort(int a[], int low, int high) {\n    if (low < high) {\n        int pivot = Partition(a, low, high);\n        QuickSort(a, low, pivot-1);\n        QuickSort(a, pivot+1, high);\n    }\n}",
              examFreq: 5
            },
            {
              title: "常见代码片段的时间复杂度分析（单层循环、嵌套循环、递归）",
              detail: "时间复杂度分析的基本方法：计算基本语句执行次数关于n的表达式，然后用大O记号简化。(1)单层循环：循环体执行次数即为复杂度；(2)嵌套循环：外层m次、内层n次则为O(m*n)；(3)递归：建立递推关系式求解，如T(n)=T(n-1)+O(1)为O(n)，T(n)=2T(n/2)+O(n)为O(nlogn)；(4)循环变量非每次增1：如i从1开始每次i*=2，循环次数为log2(n)，视为O(logn)。分析技巧：先确定基本语句，建立执行次数表达式，最后用大O简化。",
              codeExample: "// 示例1：嵌套循环 -> O(n^2)\nfor (i = 0; i < n; i++)\n    for (j = 0; j < n; j++) x++;\n\n// 示例2：i每次乘2 -> O(logn)\nfor (i = 1; i < n; i *= 2) sum++;\n\n// 示例3：外层n内层递减 -> O(n^2)\nfor (i = 0; i < n; i++)\n    for (j = i; j < n; j++) x++;\n// 总共 n+(n-1)+...+1 = n(n+1)/2 -> O(n^2)",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握时间复杂度的分析与计算，特别是嵌套循环和递归函数的复杂度推导",
          refPages: "P20-P30",
          examFreq: 5
        }
      ]
    },
    {
      id: "ch2",
      num: 2,
      title: "线性表",
      examRange: true,
      sections: [
        {
          title: "2.1 线性表ADT",
          points: [
            {
              title: "线性表的定义：n个数据元素的有限序列",
              detail: "线性表(Linear List)是由n(n>=0)个数据元素a1,a2,...,an组成的有限序列。当n=0时称为空表。线性表的特征是：除第一个元素没有前驱、最后一个元素没有后继外，其余每个元素有且仅有一个直接前驱和一个直接后继，即元素之间是一对一的线性关系。线性表中的元素可以是任意类型，同一表中的元素类型相同。线性表是一种最基本的、最常用的数据结构，后续的栈、队列、串都可以看作是线性表的特例或推广。理解线性表的定义是学习顺序表和链表的基础。",
              codeExample: "// 线性表的抽象描述\n// 线性表 L = (a1, a2, a3, ..., an)\n// a1无前驱，an无后继\n// ai的前驱是a(i-1)，后继是a(i+1) (1<i<n)\n\n// 示例：\n// 学生名单：(\"张三\", \"李四\", \"王五\")\n// 字母序列：(\"A\", \"B\", \"C\", ..., \"Z\")\n// n=0时为空表",
              examFreq: 3
            },
            {
              title: "线性表的基本操作：InitList、Length、Get、Locate、Insert、Delete、Empty等",
              detail: "线性表的基本操作构成ADT操作集合P，主要包括：(1)InitList(&L)初始化空表；(2)ListEmpty(L)判断是否为空表；(3)ListLength(L)返回元素个数；(4)GetElem(L, i, &e)用e返回第i个元素的值；(5)LocateElem(L, e)查找第一个值与e相等的元素位置；(6)ListInsert(&L, i, e)在第i个位置前插入新元素e；(7)ListDelete(&L, i, &e)删除第i个元素并用e返回其值。这些操作定义了线性表的行为接口，不同的存储结构（顺序、链式）对这些操作的实现效率不同。",
              codeExample: "// 线性表基本操作的函数声明\nvoid InitList(SqList *L);\nint  ListEmpty(SqList L);\nint  ListLength(SqList L);\nint  GetElem(SqList L, int i, ElemType *e);\nint  LocateElem(SqList L, ElemType e);\nint  ListInsert(SqList *L, int i, ElemType e);\nint  ListDelete(SqList *L, int i, ElemType *e);\n\n// 操作语义示例\n// L = (1, 3, 5, 7, 9)\n// ListInsert(&L, 3, 4) -> L = (1, 3, 4, 5, 7, 9)\n// ListDelete(&L, 2, &e) -> e=3, L=(1,4,5,7,9)",
              examFreq: 3
            },
            {
              title: "线性表的前驱与后继关系",
              detail: "线性表中元素之间的逻辑关系表现为前驱和后继关系。对于线性表(a1,a2,...,an)，ai的直接前驱是a(i-1)(2<=i<=n)，直接后继是a(i+1)(1<=i<=n-1)。a1是表头元素，没有前驱；an是表尾元素，没有后继。前驱和后继描述的是逻辑上的相邻关系，与物理存储位置无关。在顺序存储中前驱后继物理位置也相邻；在链式存储中通过指针连接，物理位置可能不相邻。理解前驱后继关系对理解链表操作的指针变化至关重要。",
              codeExample: "// 前驱后继关系示意\n// 线性表 L = (a1, a2, a3, a4, a5)\n// a1 <-> a2 <-> a3 <-> a4 <-> a5\n// a1 没有前驱（第一个元素）\n// a5 没有后继（最后一个元素）\n//\n// 在链式存储中，通过指针体现：\n// a1->next = &a2; a2->next = &a3;",
              examFreq: 3
            },
            {
              title: "线性表的特点：除首尾元素外，每个元素有且仅有一个前驱和后继",
              detail: "线性表的核心结构特征是一对一的线性关系，具体表现为：(1)存在唯一的一个没有前驱的第一个元素；(2)存在唯一的一个没有后继的最后一个元素；(3)除第一个元素外每个元素有且仅有一个直接前驱；(4)除最后一个元素外每个元素有且仅有一个直接后继。这四个特征中任一条不满足的都不是线性表。例如循环链表虽然在物理上首尾相连，但逻辑上仍满足线性关系。考试中常以判断题形式考察这些特征。",
              codeExample: "// 线性表特征验证\n// (1,2,3,4,5) -> 是线性表（每个元素恰好一个前驱一个后继）\n// 集合{a,b,c} -> 不是线性表（元素间无前后关系）\n// 树 A(B,C) -> 不是线性表（A有两个后继，一对多）\n// 循环链表 a->b->c->a -> 是线性表（每个元素仍只有一个前驱一个后继）",
              examFreq: 3
            }
          ],
          keyPoints: "掌握线性表ADT的定义和所有基本操作的语义",
          refPages: "P31-P35",
          examFreq: 3
        },
        {
          title: "2.2 顺序表示",
          points: [
            {
              title: "顺序表的存储结构：用一段连续的存储单元依次存储线性表的数据元素",
              detail: "顺序表(Sequential List)用一组地址连续的存储单元依次存储线性表中的数据元素。逻辑上相邻的两个元素在物理位置上也相邻。在C语言中用结构体封装数组首地址和当前长度两个信息。第i个元素的存储地址：LOC(ai) = LOC(a1) + (i-1) * sizeof(ElemType)，因此顺序表支持随机存取，可以在O(1)时间内访问任意位置的元素。顺序表的容量需要预先分配，可能造成空间浪费或溢出。适合元素数量变化不大、频繁进行查找操作的应用场景。",
              codeExample: "// 顺序表的C语言定义\ntypedef struct {\n    ElemType data[MAXSIZE]; // 数组存储数据元素\n    int length;             // 当前线性表长度\n} SqList;\n\n// 存储示意：\n// data[0] data[1] data[2] ... data[length-1] ... data[MAXSIZE-1]\n//   a1      a2      a3          an           未使用空间\n//\n// 地址计算：LOC(a_i) = LOC(a_1) + (i-1) * sizeof(ElemType)\n// 随机存取：GetElem只需 data[i-1] 即O(1)",
              examFreq: 5
            },
            {
              title: "顺序表的C语言实现（结构体定义、初始化、判空、求长度）",
              detail: "顺序表用结构体实现，包含数据数组data和当前长度length两个字段。初始化将length设为0表示空表。判空检查length是否等于0。求长度直接返回length值。三个操作的时间复杂度都是O(1)。特别注意：数组下标从0开始，而线性表位序从1开始，所以第i个元素对应data[i-1]；length表示已存储元素个数，最大不超过MAXSIZE；在C语言中使用指针参数来修改结构体内容。",
              codeExample: "// 顺序表基本操作实现\nvoid InitList(SqList *L) {\n    L->length = 0;\n}\n\nint ListEmpty(SqList L) {\n    return L.length == 0;\n}\n\nint ListLength(SqList L) {\n    return L.length;\n}\n\nint GetElem(SqList L, int i, ElemType *e) {\n    if (i < 1 || i > L.length) return 0;\n    *e = L.data[i - 1]; // 注意下标从0开始\n    return 1;\n}",
              examFreq: 5
            },
            {
              title: "插入操作的时间复杂度O(n)及元素移动分析",
              detail: "顺序表插入操作ListInsert(&L, i, e)在第i个位置插入元素e，需要先将第i个到第n个元素依次后移一位（从后往前移动避免覆盖），然后将e放入data[i-1]位置，最后length加1。移动元素个数取决于插入位置：在表尾插入移动0次，在表头插入移动n次，在第i个位置插入移动n-i+1个元素。等概率假设下平均移动次数为n/2，时间复杂度O(n)。插入前需检查表是否已满及位置是否合法(1<=i<=n+1)。",
              codeExample: "// 顺序表插入操作实现\nint ListInsert(SqList *L, int i, ElemType e) {\n    if (L->length >= MAXSIZE) return 0;\n    if (i < 1 || i > L->length + 1) return 0;\n    // 从第n个元素开始依次后移到第i个位置\n    for (int j = L->length - 1; j >= i - 1; j--) {\n        L->data[j + 1] = L->data[j]; // 后移\n    }\n    L->data[i - 1] = e; // 插入新元素\n    L->length++;\n    return 1;\n}\n// 插入位置i=1: 移动n次（最多）\n// 插入位置i=n+1: 移动0次（最少）\n// 平均移动次数 = n/2 -> O(n)",
              examFreq: 5
            },
            {
              title: "删除操作的时间复杂度O(n)及元素移动分析",
              detail: "顺序表删除操作ListDelete(&L, i, &e)删除第i个位置元素，先保存被删元素值，然后将第i+1个到第n个元素依次前移一位（从前往后移动），最后length减1。移动元素个数取决于删除位置：删除表尾元素移动0次，删除表头元素移动n-1次，删除第i个元素移动n-i个元素。等概率假设下平均移动次数为(n-1)/2，时间复杂度O(n)。插入和删除是顺序表效率的瓶颈，当频繁进行插入和删除时应考虑使用链式存储。",
              codeExample: "// 顺序表删除操作实现\nint ListDelete(SqList *L, int i, ElemType *e) {\n    if (L->length == 0) return 0;\n    if (i < 1 || i > L->length) return 0;\n    *e = L->data[i - 1]; // 保存被删除元素\n    for (int j = i; j < L->length; j++) {\n        L->data[j - 1] = L->data[j]; // 前移\n    }\n    L->length--;\n    return 1;\n}\n// 删除位置i=1: 移动n-1次（最多）\n// 删除位置i=n: 移动0次（最少）\n// 平均移动次数 = (n-1)/2 -> O(n)",
              examFreq: 5
            },
            {
              title: "按值查找和按序号查找操作",
              detail: "顺序表支持两种查找方式：(1)按序号查找GetElem(L, i, &e)直接通过下标访问data[i-1]，时间复杂度O(1)，体现顺序存储的随机存取特性；(2)按值查找LocateElem(L, e)从第一个元素开始逐个比较，找到第一个值等于e的元素返回其位序，未找到返回0，时间复杂度O(n)。等概率假设下成功的平均比较次数为(n+1)/2。如果线性表是有序的，可以用二分查找将效率提高到O(logn)。顺序表按序号查找是最快的O(1)，但按值查找和链表一样需要遍历。",
              codeExample: "// 按值查找实现\nint LocateElem(SqList L, ElemType e) {\n    for (int i = 0; i < L.length; i++) {\n        if (L.data[i] == e)\n            return i + 1; // 返回位序\n    }\n    return 0;\n}\n\n// 按序号查找（随机存取O(1)）\nint GetElem(SqList L, int i, ElemType *e) {\n    if (i < 1 || i > L.length) return 0;\n    *e = L.data[i - 1];\n    return 1;\n}",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握顺序表插入和删除操作的实现过程，理解元素移动次数与插入/删除位置的关系",
          refPages: "P35-P48",
          examFreq: 5
        },
        {
          title: "2.3 链式表示",
          points: [
            {
              title: "单链表的存储结构：数据域data + 指针域next",
              detail: "单链表(Singly Linked List)通过一组任意的存储单元存储线性表数据元素。每个结点(Node)由数据域data和指针域next组成。最后一个结点的next为NULL。通常在最前面增加一个不存储数据的头结点(Header Node)，其next指向第一个数据结点。头结点使表头插入删除操作不需要特殊处理，统一了空表和非空表的操作逻辑。单链表不支持随机存取，访问第i个元素必须从头结点开始遍历O(n)。",
              codeExample: "// 单链表的结点定义\ntypedef struct Node {\n    ElemType data;        // 数据域\n    struct Node *next;    // 指针域\n} LNode, *LinkList;\n\n// 带头结点的单链表结构：\n// [头结点] -> [a1] -> [a2] -> ... -> [an] -> NULL\n//   L      data   data           data\n\n// 空表：L->next = NULL\n// L->next指向第一个数据结点",
              examFreq: 5
            },
            {
              title: "单链表的创建：头插法建表与尾插法建表",
              detail: "创建单链表有两种基本方法：(1)头插法——每次将新结点插入到头结点之后（表头位置），建表后元素顺序与输入顺序相反。核心操作：s->next = L->next; L->next = s;。(2)尾插法——每次将新结点插入到链表尾部，保持元素顺序与输入顺序一致。需要尾指针r始终指向最后一个结点：r->next = s; r = s;。两种方法时间复杂度均为O(n)。头插法常用于链表逆置。考试中常考两种建表法的指针操作步骤。",
              codeExample: "// 头插法建表（结果序列与输入逆序）\nLinkList CreateList_Head(int a[], int n) {\n    LinkList L = (LinkList)malloc(sizeof(LNode));\n    L->next = NULL;\n    for (int i = 0; i < n; i++) {\n        LNode *s = (LNode *)malloc(sizeof(LNode));\n        s->data = a[i];\n        s->next = L->next; // 新结点指向原首元结点\n        L->next = s;        // 头结点指向新结点\n    }\n    return L;\n}\n// 输入1,2,3,4,5 -> 链表 5->4->3->2->1",
              examFreq: 5
            },
            {
              title: "单链表的插入和删除操作（注意头结点的作用）",
              detail: "插入操作ListInsert(&L, i, e)：找到第i-1个结点p，创建新结点s，修改指针s->next = p->next; p->next = s;。注意指针修改顺序不能反，否则丢失后续链。删除操作ListDelete(&L, i, &e)：找到第i-1个结点p，q = p->next保存待删除结点，p->next = q->next，free(q)。由于有头结点，在第一个位置插入和删除不需要特殊处理。时间复杂度：查找第i-1个结点O(n)，指针修改O(1)，总O(n)。",
              codeExample: "// 按位序插入（带头结点）\nint ListInsert(LinkList *L, int i, ElemType e) {\n    if (i < 1) return 0;\n    LNode *p = *L; int j = 0;\n    while (p && j < i - 1) { p = p->next; j++; }\n    if (!p) return 0;\n    LNode *s = (LNode *)malloc(sizeof(LNode));\n    s->data = e;\n    s->next = p->next; // (1)新结点指向后继\n    p->next = s;         // (2)前驱指向新结点\n    // 注意：(1)(2)顺序不能反！\n    return 1;\n}\n\n// 删除操作\nint ListDelete(LinkList *L, int i, ElemType *e) {\n    LNode *p = *L; int j = 0;\n    while (p && j < i - 1) { p = p->next; j++; }\n    if (!p || !p->next) return 0;\n    LNode *q = p->next;\n    *e = q->data;\n    p->next = q->next;\n    free(q);\n    return 1;\n}",
              examFreq: 5
            },
            {
              title: "循环单链表的结构特点及判空条件",
              detail: "循环单链表(Circular Linked List)将最后一个结点的next指针指向头结点（而不是NULL），形成环状结构。判空条件是L->next==L（头结点的next指向自己），而不是L->next==NULL。从任何结点出发都可以遍历整个链表。如果经常在表尾操作，可以让尾指针rear指向最后结点，rear->next就是头结点，表尾插入也是O(1)。循环单链表的遍历终止条件从NULL变成头结点地址。",
              codeExample: "// 循环单链表初始化\nLinkList CreateCircularList() {\n    LinkList L = (LinkList)malloc(sizeof(LNode));\n    L->next = L; // 头结点next指向自身\n    return L;\n}\n\n// 判空：L->next == L（不是NULL！）\nint ListEmpty_C(LinkList L) {\n    return (L->next == L);\n}\n\n// 结构：[头结点] <-> [a1] <-> [a2] <-> [a3]\n//  尾结点next指向头结点",
              examFreq: 5
            },
            {
              title: "循环双向链表的结构特点、插入和删除操作",
              detail: "双向链表每个结点包含data、prior（前驱指针）和next（后继指针）三个域。循环双向链表中头结点prior指向尾结点，尾结点next指向头结点。满足p->next->prior == p且p->prior->next == p。插入操作需修改四个指针：s->next = p->next; s->prior = p; p->next->prior = s; p->next = s;。删除需修改两个指针：p->prior->next = p->next; p->next->prior = p->prior;。双向链表使向后和向前遍历都O(n)，已知结点位置插入删除O(1)。指针操作是考研高频考点。",
              codeExample: "// 双向链表结点定义\ntypedef struct DNode {\n    ElemType data;\n    struct DNode *prior;\n    struct DNode *next;\n} DNode, *DLinkList;\n\n// 插入：在结点p之后插入s\nvoid DListInsert(DNode *p, DNode *s) {\n    s->next = p->next;\n    s->prior = p;\n    p->next->prior = s;\n    p->next = s;\n}\n\n// 删除：删除结点p\nvoid DListDelete(DNode *p) {\n    p->prior->next = p->next;\n    p->next->prior = p->prior;\n    free(p);\n}\n// 核心关系：p->next->prior == p == p->prior->next",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握单链表的头插法/尾插法建表、插入和删除操作的指针变化过程，双向链表的指针操作是常考点",
          refPages: "P48-P68",
          examFreq: 5
        },
        {
          title: "2.4 静态链表",
          points: [
            {
              title: "静态链表的存储结构：用数组模拟链表，每个元素包含data和next（游标）",
              detail: "静态链表(Static Linked List)用一维数组模拟链表，每个数组元素包含数据域data和游标域next（整型，存储下一个元素的数组下标）。不使用动态内存分配，而是在数组中预分配连续空间。下标为0的元素通常作为头结点，next域指向第一个数据元素的数组下标。空闲结点也用链表管理形成备用链表。适用于不支持指针的语言或不方便使用动态内存的场景。",
              codeExample: "typedef struct {\n    ElemType data;  // 数据域\n    int next;       // 游标域（数组下标，-1表示NULL）\n} SNode;\n\ntypedef struct {\n    SNode nodes[MAXSIZE];\n    int head;  // 头结点下标\n    int av;    // 备用链表头指针\n} SLinkList;\n\n// 示例（下标0~9）：\n// [0] head next=3 -> [3] a1 next=1\n//                     [1] a2 next=5\n//                     [5] a3 next=-1",
              examFreq: 2
            },
            {
              title: "静态链表的初始化、插入、删除操作",
              detail: "初始化将所有数组元素通过next域链接成备用链表，av指向第一个可用位置。插入操作先从备用链表分配一个结点（取av当前指向位置，av后移），修改游标完成插入。删除操作将结点归还备用链表（修改游标将被删结点插入备用链表头部）。操作逻辑与动态链表完全相同，只是指针换成整数下标。时间复杂度O(n)（主要花在查找位置上）。",
              codeExample: "// 从备用链表分配结点（类似malloc）\nint MallocNode(SLinkList *space) {\n    int i = space->av;\n    if (i != -1) space->av = space->nodes[i].next;\n    return i;\n}\n\n// 归还结点给备用链表（类似free）\nvoid FreeNode(SLinkList *space, int k) {\n    space->nodes[k].next = space->av;\n    space->av = k;\n}\n\n// 插入步骤：\n// 1. 遍历到第i-1个元素位置p\n// 2. 从备用链表分配新结点s\n// 3. nodes[s].next = nodes[p].next\n// 4. nodes[p].next = s",
              examFreq: 2
            },
            {
              title: "静态链表与动态链表的比较",
              detail: "共同点：以结点为单位存储数据，通过指针/游标表示逻辑关系，插入删除不需移动大量元素。不同点：(1)存储空间——静态链表预先分配固定大小数组；动态链表用malloc动态分配可变大小；(2)指针实现——静态用数组下标（游标）；动态用内存地址（真实指针）；(3)内存管理——静态需自行管理备用链表；动态由系统管理malloc/free；(4)容量——静态固定不可扩展；动态灵活。考试中常考二者从存储分配、操作效率、适用场景等方面的对比。",
              codeExample: "// 对比总结\n// | 特性     | 静态链表          | 动态链表           |\n// |---------|-------------------|--------------------|\n// | 存储分配 | 预先分配（数组）   | 动态分配(malloc)   |\n// | 指针     | 游标（数组下标）   | 内存地址（指针）   |\n// | 空间管理 | 备用链表          | 系统malloc/free    |\n// | 容量     | 固定              | 可动态增长         |",
              examFreq: 2
            },
            {
              title: "静态链表的优缺点及适用场景",
              detail: "优点：(1)插入删除不需要移动元素，只需修改游标；(2)不需要频繁malloc/free，减少内存碎片；(3)结合了顺序存储和链式存储的优点。缺点：(1)需要预分配最大空间，可能浪费；(2)容量受数组大小限制不能动态扩展；(3)维护备用链表增加管理复杂度。适用场景：不支持指针操作的语言环境（如某些嵌入式系统）、需要频繁插入删除但不方便动态内存管理的场景。",
              codeExample: "// 适用场景示例：嵌入式系统任务队列\ntypedef struct {\n    int task_id;\n    int priority;\n    int next;\n} TaskNode;\n\nTaskNode taskPool[MAX_TASKS];\nint taskHead = -1;  // 就绪队列头\nint taskAvail = 0;  // 备用链表头\n\nvoid InitTaskPool() {\n    for (int i = 0; i < MAX_TASKS - 1; i++)\n        taskPool[i].next = i + 1;\n    taskPool[MAX_TASKS - 1].next = -1;\n    taskAvail = 0;\n    taskHead = -1;\n}",
              examFreq: 2
            }
          ],
          keyPoints: "理解静态链表的游标机制，了解其在不支持指针语言中的替代作用",
          refPages: "P68-P73",
          examFreq: 2
        },
        {
          title: "2.5 应用举例",
          points: [
            {
              title: "一元多项式的表示：系数和指数的链式存储",
              detail: "一元多项式P(x)=p1*x^e1+p2*x^e2+...+pn*x^en可用链表表示。每个结点包含coef（系数）、exp（指数）和next（指针域），按指数递增（或递减）排列。系数为0的项不存储。特别适合稀疏多项式（非零项远少于最大可能项数），空间利用率高。例如3x^4+5x^2+1表示为三个结点：(3,4)->(5,2)->(1,0)。一元多项式是线性表链式存储的经典应用。",
              codeExample: "// 多项式结点定义\ntypedef struct PolyNode {\n    float coef;              // 系数\n    int exp;                 // 指数\n    struct PolyNode *next;\n} PolyNode, *Polynomial;\n\n// P(x) = 3x^4 + 5x^2 + 1\n// 链表：(coef=3,exp=4) -> (coef=5,exp=2) -> (coef=1,exp=0) -> NULL",
              examFreq: 3
            },
            {
              title: "一元多项式相加的算法实现",
              detail: "两个多项式相加算法核心是逐项比较指数：设两个指针p和q分别指向两个多项式当前项，比较p->exp和q->exp：(1)p->exp > q->exp，将p结点加入结果链表，p后移；(2)p->exp < q->exp，将q结点加入结果链表，q后移；(3)p->exp == q->exp，系数相加，不为0则创建新结点，两者都后移；(4)最后将剩余部分直接链接到结果链表末尾。时间复杂度O(m+n)。",
              codeExample: "// 多项式相加（就地算法）\nvoid AddPoly(Polynomial pa, Polynomial pb) {\n    Polynomial p = pa->next, q = pb->next, pre = pa, temp;\n    while (p && q) {\n        if (p->exp > q->exp) {\n            pre = p; p = p->next;\n        } else if (p->exp < q->exp) {\n            temp = q->next;\n            q->next = p; pre->next = q; pre = q;\n            q = temp;\n        } else {\n            p->coef += q->coef;\n            if (p->coef == 0) {\n                pre->next = p->next;\n                temp = p; p = p->next; free(temp);\n            } else { pre = p; p = p->next; }\n            temp = q; q = q->next; free(temp);\n        }\n    }\n    if (q) pre->next = q;\n}",
              examFreq: 3
            },
            {
              title: "多项式相加中的结点合并与删除操作",
              detail: "指数相等时需要合并系数：(1)系数相加结果不为0——直接修改当前结点系数值；(2)系数相加结果为0——从链表中删除当前结点并释放内存。删除操作是标准的链表删除——修改前驱next指针跳过被删除结点，然后free释放。这是多项式相加算法的难点，需要仔细处理指针变化，避免内存泄漏或指针错误。",
              codeExample: "// 合并关键逻辑\n// 情况1：系数相加不为0\np->coef += q->coef;\npre = p; p = p->next;\ntemp = q; q = q->next; free(temp);\n\n// 情况2：系数相加为0，删除p结点\npre->next = p->next;\ntemp = p; p = p->next; free(temp);\ntemp = q; q = q->next; free(temp);\n\n// 删除四步：1.修改前驱指针 2.保存结点 3.当前后移 4.释放",
              examFreq: 3
            },
            {
              title: "有序链表的合并算法",
              detail: "有序链表合并是将两个递增有序单链表合并为一个仍保持有序的新链表。两个指针分别指向两个链表当前结点，每次选择较小的结点加入结果链表，对应指针后移，直到一个链表遍历完毕，将另一个剩余部分直接链接到末尾。时间复杂度O(m+n)，空间复杂度O(1)（就地合并）。有序链表合并是归并排序的核心操作，考研常考的编程题。",
              codeExample: "// 两个递增有序链表合并\nLinkList MergeList(LinkList La, LinkList Lb) {\n    LinkList Lc = La;\n    LNode *pa = La->next, *pb = Lb->next, *pc = Lc;\n    while (pa && pb) {\n        if (pa->data <= pb->data) {\n            pc->next = pa; pc = pa; pa = pa->next;\n        } else {\n            pc->next = pb; pc = pb; pb = pb->next;\n        }\n    }\n    pc->next = pa ? pa : pb;\n    free(Lb);\n    return Lc;\n}",
              examFreq: 3
            }
          ],
          keyPoints: "掌握一元多项式相加的链表实现，理解指针操作的逻辑",
          refPages: "P73-P80",
          examFreq: 3
        }
      ]
    },
    {
      id: "ch3",
      num: 3,
      title: "栈和队列",
      examRange: true,
      sections: [
        {
          title: "3.1 栈",
          points: [
            {
              title: "栈的定义：后进先出(LIFO)的线性表",
              detail: "栈(Stack)限定仅在表尾进行插入和删除操作的线性表。允许插入和删除的一端称为栈顶(Top)，另一端称为栈底(Bottom)。核心特性是后进先出(LIFO)——最后压入栈的元素最先被弹出。栈是操作受限的线性表，操作简单高效。应用广泛：函数调用、递归实现、表达式求值、括号匹配等。类比：叠放的盘子、弹夹中的子弹。",
              codeExample: "// 栈的LIFO特性示意\n// Push(a), Push(b), Push(c), Push(d)\n// 栈顶\n// |  d  | <- Top，最先Pop\n// |  c  |\n// |  b  |\n// |  a  | <- Bottom\n// Pop()顺序：d, c, b, a（与入栈顺序相反）",
              examFreq: 4
            },
            {
              title: "顺序栈的实现：栈顶指针top、判空判满、入栈出栈",
              detail: "顺序栈用数组实现，设栈顶指针top（数组下标）。约定top指向栈顶元素时：判空top==-1，判满top==MAXSIZE-1。入栈Push：先判满，top++，data[top]=e。出栈Pop：先判空，e=data[top]，top--。入栈出栈时间复杂度均为O(1)。",
              codeExample: "// 顺序栈定义与操作\ntypedef struct {\n    ElemType data[MAXSIZE];\n    int top;  // 栈顶指针，-1表示空栈\n} SqStack;\n\nvoid InitStack(SqStack *S) { S->top = -1; }\nint StackEmpty(SqStack S) { return S.top == -1; }\nint StackFull(SqStack S) { return S.top == MAXSIZE-1; }\n\nint Push(SqStack *S, ElemType e) {\n    if (S->top == MAXSIZE - 1) return 0;\n    S->top++; S->data[S->top] = e;\n    return 1;\n}\n\nint Pop(SqStack *S, ElemType *e) {\n    if (S->top == -1) return 0;\n    *e = S->data[S->top]; S->top--;\n    return 1;\n}",
              examFreq: 4
            },
            {
              title: "链栈的实现：栈顶在链表头部、入栈出栈操作",
              detail: "链栈用单链表实现，所有操作限定在链表头部进行。不需要头结点。栈顶指针top就是链表头指针。入栈相当于头插法：s->next = top; top = s;。出栈相当于删除第一个结点：p=top; top=top->next; free(p);。判空top==NULL。不存在栈满问题（只要内存够）。时间复杂度均为O(1)。",
              codeExample: "// 链栈定义与操作\ntypedef struct StackNode {\n    ElemType data;\n    struct StackNode *next;\n} StackNode, *LinkStack;\n\nvoid InitStack(LinkStack *top) { *top = NULL; }\nint StackEmpty(LinkStack top) { return top == NULL; }\n\nint Push(LinkStack *top, ElemType e) {\n    StackNode *s = (StackNode *)malloc(sizeof(StackNode));\n    if (!s) return 0;\n    s->data = e;\n    s->next = *top; // 新结点指向原栈顶\n    *top = s;        // 更新栈顶\n    return 1;\n}\n\nint Pop(LinkStack *top, ElemType *e) {\n    if (*top == NULL) return 0;\n    StackNode *p = *top;\n    *e = p->data; *top = p->next; free(p);\n    return 1;\n}",
              examFreq: 4
            },
            {
              title: "栈的基本操作：Push、Pop、Top、Empty、Init",
              detail: "栈的基本操作：(1)InitStack(&S)初始化空栈；(2)StackEmpty(S)判空；(3)Push(&S,e)入栈；(4)Pop(&S,&e)出栈；(5)GetTop(S,&e)取栈顶但不弹出。所有基本操作时间复杂度O(1)。栈操作只能在栈顶进行，不能访问中间元素。考研中常考给定一系列Push和Pop操作求栈状态或输出序列。",
              codeExample: "// 操作序列示例\n// Push(1), Push(2), Push(3) -> 栈:[1,2,3] top=3\n// GetTop -> 3（不弹出）\n// Pop -> 3, 栈:[1,2]\n// Push(4) -> 栈:[1,2,4]\n// Pop -> 4, Pop -> 2, Pop -> 1\n// 输出序列: 3, 4, 2, 1",
              examFreq: 4
            }
          ],
          keyPoints: "掌握顺序栈的判空判满条件，链栈的入栈出栈指针操作",
          refPages: "P81-P95",
          examFreq: 4
        },
        {
          title: "3.2 栈的应用",
          points: [
            {
              title: "括号匹配算法：利用栈检查括号是否配对",
              detail: "括号匹配是栈的经典应用。算法思想：依次扫描每个字符，遇到左括号压入栈，遇到右括号检查栈顶是否是对应左括号——是则弹出（匹配成功），不是或栈空则匹配失败。扫描结束后栈空则全部匹配成功。支持多种括号嵌套，时间复杂度O(n)。考研常考手动模拟栈的变化过程。",
              codeExample: "// 括号匹配算法\nint BracketMatch(char str[]) {\n    SqStack S; InitStack(&S);\n    for (int i = 0; str[i] != '\\0'; i++) {\n        if (str[i]=='(' || str[i]=='[' || str[i]=='{') {\n            Push(&S, str[i]);\n        } else if (str[i]==')' || str[i]==']' || str[i]=='') {\n            if (StackEmpty(S)) return 0;\n            ElemType top; Pop(&S, &top);\n            if ((str[i]==')' && top!='(') ||\n                (str[i]==']' && top!='[') ||\n                (str[i]=='')) return 0;\n        }\n    }\n    return StackEmpty(S);\n}",
              examFreq: 5
            },
            {
              title: "表达式求值：中缀表达式转后缀表达式、后缀表达式求值",
              detail: "中缀表达式转后缀算法：初始化运算符栈，扫描中缀表达式：操作数直接输出；运算符弹出栈中优先级不低于它的运算符输出，然后入栈；左括号入栈；右括号弹出输出直到左括号。后缀表达式求值：初始化操作数栈，操作数入栈，运算符弹出两个操作数计算后结果入栈，栈顶即为结果。这两个算法是栈应用的高频考点。",
              codeExample: "// 中缀转后缀示例\n// 中缀: a + b * c - (d + e)\n// a->输出a, +->栈:[+], b->输出ab\n// *->栈:[+,*], c->输出abc\n// -->弹出*弹出+输出,栈:[-]\n// (->栈:[-,(], d->输出abcd\n// +->栈:[-,(,+], e->输出abcde\n// )->弹出+输出,栈:[-]\n// 结束:弹出-输出\n// 结果: a b c * + d e + -",
              examFreq: 5
            },
            {
              title: "数制转换：十进制转任意进制的栈实现",
              detail: "十进制转任意进制方法：反复除以基数d取余数，余数入栈，最后全部出栈得到正确顺序（先得的余数是低位，后得的是高位，出栈即高位在前）。时间复杂度O(log_d(N))。",
              codeExample: "// 十进制转任意进制\nvoid Convert(int N, int d) {\n    SqStack S; InitStack(&S);\n    while (N > 0) {\n        Push(&S, N % d); // 余数入栈\n        N = N / d;\n    }\n    while (!StackEmpty(S)) {\n        ElemType e; Pop(&S, &e);\n        printf(\"%d\", e);\n    }\n}\n// Convert(1348, 8) -> 输出 2504\n// 1348%8=4(入), 168%8=0, 21%8=5, 2%8=2\n// 出栈: 2,5,0,4 -> 2504",
              examFreq: 5
            },
            {
              title: "递归的栈实现原理：递归调用与系统栈的关系",
              detail: "递归函数的执行本质是系统栈的入栈出栈过程。每次递归调用在栈顶创建新栈帧，保存局部变量、参数、返回地址；递归返回时栈帧出栈恢复上层环境。递归深度等于栈的最大深度。层次过深可能导致栈溢出。理解递归与栈的关系对分析递归算法的时间和空间复杂度非常重要——递归的空间复杂度等于最大递归深度对应的栈空间。",
              codeExample: "// 阶乘递归：栈变化\n// int fact(int n) {\n//     if (n <= 1) return 1;\n//     return n * fact(n - 1);\n// }\n// fact(4) 的栈变化：\n// Push: fact(4) n=4, 等待4*fact(3)\n// Push: fact(3) n=3, 等待3*fact(2)\n// Push: fact(2) n=2, 等待2*fact(1)\n// Push: fact(1) n=1, return 1（出口）\n// Pop:  fact(1)->1, fact(2)->2, fact(3)->6, fact(4)->24",
              examFreq: 5
            },
            {
              title: "迷宫求解：利用栈实现回溯搜索",
              detail: "迷宫求解采用回溯法。从入口出发，每到一个位置将当前位置信息压入栈中，尝试某方向前进；如果所有方向都不通（死路），从栈中弹出上一个位置（回溯）尝试其他方向；如此反复直到找到出口或栈空（无解）。栈中始终保存从入口到当前位置的路径。最坏情况需要遍历所有可达位置。体现了栈在保存状态和回退方面的独特优势。",
              codeExample: "// 迷宫求解核心逻辑\n// while (!StackEmpty(S)) {\n//     GetTop(S, &cur);\n//     if (cur == exit) { 找到出口; return; }\n//     for (四个方向) {\n//         if (可通行 && 未访问) {\n//             Push(S, 新位置); 标记已访问; break;\n//         }\n//     }\n//     if (所有方向不可行) Pop(S, &cur); // 回溯\n// }",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握中缀转后缀的算法和后缀表达式求值，理解递归与栈的关系",
          refPages: "P95-P110",
          examFreq: 5
        },
        {
          title: "3.3 队列",
          points: [
            {
              title: "队列的定义：先进先出(FIFO)的线性表",
              detail: "队列(Queue)限定只在一端插入（入队/Enqueue），在另一端删除（出队/Dequeue）。插入端为队尾(Rear)，删除端为队头(Front)。核心特性是先进先出(FIFO)——最先入队的最先出队。与栈的LIFO相反。类比：排队买票。应用：操作系统进程调度、打印队列、BFS广度优先搜索等。",
              codeExample: "// 队列FIFO特性\n// Enqueue(a), Enqueue(b), Enqueue(c)\n// 队头     队尾\n// | a | b | c |\n// Dequeue() -> a, b, c（与入队顺序相同）",
              examFreq: 5
            },
            {
              title: "顺序队列的\"假溢出\"问题",
              detail: "顺序队列用数组实现时，队头front和队尾rear不断后移，可能出现rear到达数组末尾但front前面仍有空闲空间的情况——逻辑上未满但rear不能再后移无法入队，这就是假溢出。解决方法是使用循环队列。理解假溢出原因是掌握循环队列的前提。",
              codeExample: "// 假溢出示意（MAXSIZE=5）\n// 初始：front=0, rear=0\n// Enqueue(a,b,c): front=0, rear=3 [a|b|c| | ]\n// Dequeue(a,b): front=2, rear=3 [ | |c| | ]\n// Enqueue(d,e): front=2, rear=5 [ | |c|d|e]\n// rear==MAXSIZE但a,b位置是空的！这就是假溢出",
              examFreq: 5
            },
            {
              title: "循环队列的实现：队头指针front、队尾指针rear",
              detail: "循环队列将数组首尾连接形成环状。front指向队头元素，rear指向队尾元素的下一个位置。入队rear=(rear+1)%MAXSIZE，出队front=(front+1)%MAXSIZE。通过取模运算实现地址循环，是循环队列的核心技巧。",
              codeExample: "typedef struct {\n    ElemType data[MAXSIZE];\n    int front; // 队头指针\n    int rear;  // 队尾指针（指向下一个位置）\n} SqQueue;\n\nint EnQueue(SqQueue *Q, ElemType e) {\n    if ((Q->rear+1)%MAXSIZE == Q->front) return 0;\n    Q->data[Q->rear] = e;\n    Q->rear = (Q->rear + 1) % MAXSIZE;\n    return 1;\n}\n\nint DeQueue(SqQueue *Q, ElemType *e) {\n    if (Q->front == Q->rear) return 0;\n    *e = Q->data[Q->front];\n    Q->front = (Q->front + 1) % MAXSIZE;\n    return 1;\n}",
              examFreq: 5
            },
            {
              title: "循环队列的判空条件：front == rear",
              detail: "判空条件front==rear。初始时front和rear都为0（空），经过操作后front追上rear时重新为空。但front==rear也可能是队满（rear追上front绕了一圈），所以单凭此条件无法区分。常用解决方法是牺牲一个存储单元——rear的下一个位置是front时认为队满，front==rear只表示队空。",
              codeExample: "int QueueEmpty(SqQueue Q) {\n    return Q.front == Q.rear; // 队空\n}\n// front==rear在任何位置都表示队空",
              examFreq: 5
            },
            {
              title: "循环队列的判满条件：(rear+1) % MaxSize == front（牺牲一个存储单元）",
              detail: "牺牲一个存储单元时，最多存储MAXSIZE-1个元素。判满(rear+1)%MAXSIZE==front，即rear的下一个位置恰好是front。浪费一个单元但实现简单。队列元素个数计算：(rear-front+MAXSIZE)%MAXSIZE。另一种方法是用size变量记录元素个数，不浪费空间。",
              codeExample: "int QueueFull(SqQueue Q) {\n    return (Q.rear + 1) % MAXSIZE == Q.front;\n}\n\nint QueueLength(SqQueue Q) {\n    return (Q.rear - Q.front + MAXSIZE) % MAXSIZE;\n}\n\n// 示例（MAXSIZE=5，最多4个元素）：\n// 入队a,b,c,d: front=0, rear=4 -> 队满\n// 出队a: front=1, rear=4 -> 未满，可入队",
              examFreq: 5
            },
            {
              title: "链队列的实现及操作",
              detail: "链队列用单链表实现，头指针front和尾指针rear。设置不存储数据的头结点。入队rear->next=s; rear=s;。出队p=front->next; front->next=p->next; 若p是尾结点则rear=front; free(p);。判空front==rear。不存在假溢出问题，入队出队O(1)。",
              codeExample: "typedef struct QNode {\n    ElemType data;\n    struct QNode *next;\n} QNode;\ntypedef struct {\n    QNode *front;\n    QNode *rear;\n} LinkQueue;\n\nvoid InitQueue(LinkQueue *Q) {\n    Q->front = Q->rear = (QNode*)malloc(sizeof(QNode));\n    Q->front->next = NULL;\n}\n\nint EnQueue(LinkQueue *Q, ElemType e) {\n    QNode *s = (QNode*)malloc(sizeof(QNode));\n    s->data = e; s->next = NULL;\n    Q->rear->next = s; Q->rear = s;\n    return 1;\n}\n\nint DeQueue(LinkQueue *Q, ElemType *e) {\n    if (Q->front == Q->rear) return 0;\n    QNode *p = Q->front->next;\n    *e = p->data;\n    Q->front->next = p->next;\n    if (p == Q->rear) Q->rear = Q->front;\n    free(p); return 1;\n}",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握循环队列的判空判满条件及入队出队操作，注意取模运算",
          refPages: "P110-P125",
          examFreq: 5
        },
        {
          title: "3.4 优先级队列",
          points: [
            {
              title: "优先级队列的概念：出队顺序由优先级决定",
              detail: "优先级队列(Priority Queue)中每个元素有优先级，出队顺序按优先级而非入队先后。优先级最高的最先出队，同优先级按入队顺序FIFO。可用有序数组（插入O(n)出队O(1)）、无序数组（插入O(1)出队O(n)）或堆（插入出队均O(logn)）实现。广泛应用于OS进程调度、Dijkstra算法、哈夫曼树构造。",
              codeExample: "// 优先级队列简单实现（有序数组）\ntypedef struct {\n    ElemType data[MAXSIZE];\n    int priority[MAXSIZE];\n    int length;\n} PQueue;\n\n// 入队（按优先级有序插入）\nint EnPQueue(PQueue *Q, ElemType e, int pri) {\n    int i = Q->length - 1;\n    while (i >= 0 && Q->priority[i] > pri) {\n        Q->data[i+1] = Q->data[i];\n        Q->priority[i+1] = Q->priority[i];\n        i--;\n    }\n    Q->data[i+1] = e; Q->priority[i+1] = pri;\n    Q->length++; return 1;\n}",
              examFreq: 2
            },
            {
              title: "优先级队列的存储方式",
              detail: "三种存储方式：(1)无序数组/链表——入队O(1)出队O(n)；(2)有序数组/链表——入队O(n)出队O(1)；(3)堆——入队出队均O(logn)。入队频繁出队少时无序方式优；出队频繁时有序方式优；都频繁时堆最优。",
              codeExample: "// 复杂度对比\n// | 实现     | 入队   | 出队   |\n// |---------|--------|--------|\n// | 无序数组 | O(1)   | O(n)   |\n// | 有序数组 | O(n)   | O(1)   |\n// | 堆       | O(logn)| O(logn)|",
              examFreq: 2
            },
            {
              title: "优先级队列的基本操作",
              detail: "基本操作：InitPQueue初始化、PQueueEmpty判空、EnPQueue入队（携带优先级参数）、DePQueue出队（最高优先级）、GetHead获取队头但不出队。与普通队列不同的是入队需携带优先级，出队不遵循FIFO而是Highest Priority First。",
              codeExample: "// 操作示例\nPQueue Q; InitPQueue(&Q);\nEnPQueue(&Q, 'A', 3);  // A优先级3\nEnPQueue(&Q, 'B', 1);  // B优先级1（最高）\nEnPQueue(&Q, 'C', 2);  // C优先级2\n// 出队顺序：B(1), C(2), A(3)——不是入队顺序A,B,C",
              examFreq: 2
            },
            {
              title: "优先级队列的应用场景",
              detail: "应用场景：(1)OS进程调度——CPU选择最高优先级就绪进程；(2)任务调度——紧急任务优先；(3)Dijkstra最短路径——选距离最小顶点；(4)哈夫曼树构造——选两个最小权值结点；(5)事件驱动模拟——按时间先后处理。",
              codeExample: "// 应用举例\n// Dijkstra: 每次DeQueue取最小距离顶点\n// 哈夫曼: 每次DeQueue两次取最小权值，合并后EnQueue\n// OS: 就绪队列就是优先级队列",
              examFreq: 2
            }
          ],
          keyPoints: "理解优先级队列与普通队列的区别，了解其基本实现思路",
          refPages: "P125-P130",
          examFreq: 2
        }
      ]
    },
    {
      id: "ch4",
      num: 4,
      title: "串",
      examRange: true,
      sections: [
        {
          title: "4.1 串概述",
          points: [
            {
              title: "串的定义：由零个或多个字符组成的有限序列",
              detail: "串(String)是由零个或多个字符组成的有限序列S=a1a2...an(n>=0)。串是特殊的线性表，数据元素都是字符。含零个字符的串为空串。串中任意连续字符序列为子串。串与线性表最大区别：线性表操作以单个元素为对象，串操作通常以子串为对象（查找子串、替换子串等）。",
              codeExample: "// S = \"abcdefgh\"\n// 串长n=8\n// 子串：\"abc\"(位置1), \"def\"(位置4), S本身, \"\"(空串)",
              examFreq: 2
            },
            {
              title: "串的基本术语：串长、空串、空白串、子串、主串、位置",
              detail: "串长是字符个数。空串长度为0记为\"\"。空白串由空格组成长度大于0。子串是主串中任意连续字符序列。位置是字符在串中的序号（从1开始）。注意区分空串和空白串，子串必须是连续的。",
              codeExample: "// 术语辨析\n// S = \"Data Structure\"\n// 串长14, 空串\"\", 空白串\"   \"(长度3)\n// 子串:\"Data\"(位置1~4), \"Stru\"(位置6~9)\n// \"a t\"不是子串（不连续）",
              examFreq: 2
            },
            {
              title: "串的基本操作：StrAssign、StrCopy、StrLength、Compare、Concat、SubString、Index、Replace",
              detail: "基本操作：StrAssign赋值、StrCopy复制、StrLength求长、StrCompare比较（字典序）、Concat连接、SubString求子串、Index定位子串、Replace替换子串。其中Index（模式匹配）是最重要最复杂的操作。",
              codeExample: "// 操作语义\n// Concat(T,\"Hello \",\"World\") -> T=\"Hello World\"\n// SubString(Sub,\"Hello World\",2,3) -> Sub=\"ell\"\n// Index(\"Hello World\",\"World\",1) -> 7\n// Replace(\"abcabc\",\"bc\",\"12\") -> \"a12a12\"",
              examFreq: 2
            },
            {
              title: "串与线性表的关系",
              detail: "串是数据元素为字符的线性表。区别：(1)元素类型单一（都是字符）；(2)操作以子串为单位而非单个元素；(3)有特殊存储方式（堆存储、块链存储）。可以看作以子串为操作单位的字符线性表。",
              codeExample: "// 线性表: a1, a2, ..., an（任意类型）\n// 串: 'c1', 'c2', ..., 'cn'（限定字符）\n// 线性表Insert(L,i,e) vs 串StrInsert(S,pos,T)",
              examFreq: 2
            }
          ],
          keyPoints: "掌握串的基本概念和常用操作的定义",
          refPages: "P131-P138",
          examFreq: 2
        },
        {
          title: "4.2 串的存储结构",
          points: [
            {
              title: "串的顺序存储：定长顺序存储（以'\\0'结尾）",
              detail: "用连续存储单元存储字符序列，类似C语言字符数组，以\\0结尾。优点是随机存取O(1)、实现简单；缺点是串长必须预先确定、连接插入可能超出长度导致截断。适合短串和长度固定的场景。",
              codeExample: "#define MAXSTRLEN 256\ntypedef char SString[MAXSTRLEN + 1]; // +1给\\0\n\nvoid StrAssign(SString T, char *chars) {\n    int i = 0;\n    while (chars[i] != '\\0' && i < MAXSTRLEN) {\n        T[i] = chars[i]; i++;\n    }\n    T[i] = '\\0';\n}",
              examFreq: 2
            },
            {
              title: "堆存储：按实际长度分配空间，需记录串长",
              detail: "运行时根据实际长度动态分配内存。包含字符数据首地址和串长两个信息。克服了定长存储的长度限制，空间利用率高。是实际应用中最常用的方式，C++的string类基于此。",
              codeExample: "typedef struct {\n    char *ch;   // 串首地址（动态分配）\n    int length; // 串长\n} HString;\n\nint StrAssign(HString *T, char *chars) {\n    int len = 0;\n    while (chars[len] != '\\0') len++;\n    if (!len) { T->ch = NULL; T->length = 0; return 1; }\n    T->ch = (char *)malloc(len + 1);\n    for (int i = 0; i < len; i++) T->ch[i] = chars[i];\n    T->ch[len] = '\\0'; T->length = len;\n    return 1;\n}",
              examFreq: 2
            },
            {
              title: "块链存储：每个结点存放多个字符，适合长串操作",
              detail: "将串分成若干块，每块含多个字符，块间通过指针链接。块大小影响效率——太大接近顺序存储，太小指针占比过高。适合超长串如文本编辑器大文档，但实际应用中不如堆存储常用。",
              codeExample: "#define BLOCK_SIZE 4\ntypedef struct BlockNode {\n    char ch[BLOCK_SIZE];\n    int tag; // 实际字符数\n    struct BlockNode *next;\n} BlockNode, *BlockString;\n\n// \"ABCDEFGHIJK\" -> [ABCD]->[EFGH]->[IJK ]->NULL",
              examFreq: 2
            },
            {
              title: "三种存储方式的比较与适用场景",
              detail: "定长顺序存储：简单高效随机存取O(1)，但长度受限，适合短串。堆存储：灵活高效长度不限空间利用率高，适合通用文本处理。块链存储：兼顾插入删除效率和灵活性，适合超长串频繁编辑，实现复杂。",
              codeExample: "// | 特性   | 定长  | 堆    | 块链  |\n// |-------|------|------|------|\n// | 长度限制 | 固定 | 动态 | 动态 |\n// | 随机存取 | O(1) | O(1) | O(n/b)|\n// | 典型应用 | C字符串 | C++string | 编辑器|",
              examFreq: 2
            }
          ],
          keyPoints: "理解不同存储结构的特点，堆存储结构是重点",
          refPages: "P138-P145",
          examFreq: 2
        },
        {
          title: "4.3 串的基本操作实现",
          points: [
            {
              title: "串的连接操作Concat的实现",
              detail: "将串S1和S2首尾相连形成新串T。定长存储需检查总长度是否超MAXSTRLEN：不超直接复制，超则截断。堆存储更简单：分配S1.length+S2.length大小空间，先复制S1再复制S2。时间复杂度O(S1.length+S2.length)。",
              codeExample: "// 定长顺序存储的连接\nint Concat(SString T, SString S1, SString S2) {\n    int len1 = 0, len2 = 0;\n    while (S1[len1]) len1++;\n    while (S2[len2]) len2++;\n    if (len1 + len2 <= MAXSTRLEN) {\n        for (int i = 0; i < len1; i++) T[i] = S1[i];\n        for (int i = 0; i < len2; i++) T[len1+i] = S2[i];\n        T[len1+len2] = '\\0'; return 1;\n    }\n    // 截断处理（略）\n    return 0;\n}",
              examFreq: 2
            },
            {
              title: "求子串操作SubString的实现",
              detail: "从串S的第pos个位置开始截取长度为len的字符序列。需检查参数合法性：1<=pos<=length(S)，0<=len<=length(S)-pos+1。将S[pos-1]开始的len个字符复制到Sub。时间复杂度O(len)。",
              codeExample: "int SubString(SString Sub, SString S, int pos, int len) {\n    int sLen = 0; while(S[sLen]) sLen++;\n    if (pos<1 || pos>sLen || len<0 || len>sLen-pos+1) return 0;\n    for (int i = 0; i < len; i++)\n        Sub[i] = S[pos - 1 + i]; // 位序转下标\n    Sub[len] = '\\0';\n    return 1;\n}",
              examFreq: 2
            },
            {
              title: "串的插入和删除操作",
              detail: "插入StrInsert在S的第pos位置前插入T，需将pos后的字符后移T.length位再复制T，可能截断。删除StrDelete从第pos位置删除len个字符，后面的前移。都需要移动大量字符，时间复杂度O(n)。",
              codeExample: "int StrInsert(SString S, int pos, SString T) {\n    int sLen=0, tLen=0;\n    while(S[sLen]) sLen++; while(T[tLen]) tLen++;\n    if (sLen+tLen > MAXSTRLEN) return 0;\n    for (int i = sLen; i >= pos; i--)\n        S[i+tLen-1] = S[i-1]; // 后移\n    for (int i = 0; i < tLen; i++)\n        S[pos-1+i] = T[i]; // 插入\n    S[sLen+tLen] = '\\0';\n    return 1;\n}",
              examFreq: 2
            },
            {
              title: "串的替换操作Replace",
              detail: "将主串S中所有与T匹配的子串替换为V。核心是反复用Index查找T的位置，每找到一个就替换。注意T和V长度不同时主串长度会变化。可能产生连续替换导致无限循环的边界情况（如S=aaa,T=aa,V=aaa）。",
              codeExample: "// 替换核心逻辑（仅替换第一个匹配）\nint Replace(HString *S, HString T, HString V) {\n    int pos = Index(*S, T, 1);\n    if (pos == 0) return 0;\n    int newLen = S->length - T.length + V.length;\n    // 重新分配空间并拼接：pos前部分+V+pos+T.length后部分\n    // （具体实现略）\n    return 1;\n}",
              examFreq: 2
            }
          ],
          keyPoints: "掌握串的基本操作在不同存储结构下的实现方法",
          refPages: "P145-P152",
          examFreq: 2
        },
        {
          title: "4.4 模式匹配",
          points: [
            {
              title: "BF算法（朴素模式匹配）：主串与模式串逐位比较，时间复杂度O(m*n)",
              detail: "BF算法是最简单的模式匹配算法。从主串第一个字符开始与模式串逐位比较，匹配则继续，不匹配则主串指针回溯到起始下一位置，模式串指针回到开头。最好O(n)，最坏O(m*n)。主串指针反复回溯是效率低下的根本原因。",
              codeExample: "// BF算法实现\nint BFIndex(SString S, SString T, int pos) {\n    int i = pos - 1, j = 0;\n    while (S[i] && T[j]) {\n        if (S[i] == T[j]) { i++; j++; }\n        else { i = i - j + 1; j = 0; }\n    }\n    if (!T[j]) return i - j + 1; // 匹配成功\n    return 0;\n}",
              examFreq: 5
            },
            {
              title: "KMP算法的基本思想：利用已匹配信息避免主串指针回溯",
              detail: "KMP算法核心：匹配失配时主串指针不回溯，利用已匹配信息将模式串尽可能右滑到合适位置继续匹配。预先计算next数组，当第j个字符失配时模式串指针移到next[j]位置。总时间复杂度O(m+n)，消除了主串回溯，对长主串效率大幅提高。",
              codeExample: "// KMP核心思想示意\n// S: a b a b c a b c a c\n// T: a b c a c\n//          ^失配(i=2,j=2)\n// BF: 主串回溯到i=1重新比较\n// KMP: 主串不回溯(i=2)，模式串滑到next[2]继续",
              examFreq: 5
            },
            {
              title: "next数组的定义与手工计算方法",
              detail: "next数组定义：next[0]=-1，next[j]表示T的第j个字符失配时模式串应滑到的位置。计算方法：找T[0..j-1]中最长相等前后缀长度k，next[j]=k。手工计算逐个分析前后缀匹配情况。这是考研高频必考题。",
              codeExample: "// 手工计算示例\n// T: a b a a b c a c\n// j:  0 1 2 3 4 5 6 7\n// next: -1 0 0 1 1 2 0 1\n//\n// next[0]=-1(固定)\n// next[1]=0(无前后缀)\n// next[2]=0(\"ab\"前缀a!=后缀b)\n// next[3]=1(\"aba\"前缀a==后缀a)\n// next[4]=1(\"abaa\"前缀a==后缀a)\n// next[5]=2(\"abaab\"前缀ab==后缀ab)\n// next[6]=0(\"abaabc\"无相等前后缀)\n// next[7]=1(\"abaabca\"前缀a==后缀a)",
              examFreq: 5
            },
            {
              title: "KMP算法的时间复杂度O(m+n)",
              detail: "总时间复杂度O(m+n)：计算next数组O(m)，匹配过程O(n)。next数组用递推方式高效计算。匹配过程中主串指针i只增不减，j根据next数组跳跃，j的总移动次数不超过2n。最坏情况也是线性的，比BF的O(m*n)显著改善。",
              codeExample: "// KMP匹配实现\nint KMPIndex(SString S, SString T, int pos) {\n    int i = pos - 1, j = 0;\n    int next[MAXSTRLEN];\n    GetNext(T, next);\n    while (S[i] && (j == -1 || S[i] != T[j])) {\n        if (j == -1 || S[i] == T[j]) { i++; j++; }\n        else j = next[j];\n    }\n    if (!T[j]) return i - j + 1;\n    return 0;\n}",
              examFreq: 5
            },
            {
              title: "nextval数组的优化（next数组的改进）",
              detail: "当T[j]==T[next[j]]时，失配用T[next[j]]与主串比较一定也失配，造成无意义重复。nextval优化：T[j]==T[next[j]]则nextval[j]=nextval[next[j]]；T[j]!=T[next[j]]则nextval[j]=next[j]。手工计算nextval先算next数组，再从前往后逐步优化。",
              codeExample: "// nextval计算示例\n// T: a b a a b c a c\n// j:    0 1 2 3 4 5 6 7\n// next: -1 0 0 1 1 2 0 1\n// nextval:-1 0-1 0 2 0 1\n//\n// nextval[2]: T[2]=a, T[next[2]]=T[0]=a, 相等\n//   -> nextval[2] = nextval[0] = -1\n// nextval[3]: T[3]=a, T[next[3]]=T[1]=b, 不等\n//   -> nextval[3] = next[3] = 1\n// 依此类推...",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握KMP算法中next数组的计算过程和匹配过程，这是高频考点",
          refPages: "P152-P170",
          examFreq: 5
        }
      ]
    },
    {
      id: "ch5",
      num: 5,
      title: "数组",
      examRange: true,
      sections: [
        {
          title: "5.1 数组概述",
          points: [
            {
              title: "数组的定义：n维数组是线性表的推广",
              detail: "n维数组可以看作是线性表的推广：一维数组是线性表，二维数组是以一维数组为数据元素的线性表，三维数组是以二维数组为数据元素的线性表，依此类推。数组一旦定义，其维数和维界（各维的大小）就固定不变，因此数组的基本操作主要是元素的存取和修改，不涉及插入和删除操作。数组适合处理具有多维结构特征的数据，如矩阵、棋盘、图像像素等。",
              codeExample: "// 二维数组可看作线性表的推广\n// 一维数组: a[0], a[1], ..., a[n-1]\n// 二维数组: 以一维数组为元素的线性表\n//   A[0] = {a00, a01, ..., a0(n-1)}\n//   A[1] = {a10, a11, ..., a1(n-1)}\n//   ...\n//   A[m-1] = {a(m-1)0, ..., a(m-1)(n-1)}",
              examFreq: 3
            },
            {
              title: "数组的顺序存储结构：行优先序与列优先序",
              detail: "多维数组只能按某种次序映射到一维存储空间中存储，有两种映射方式：(1)行优先序(Row-major)——先存完第一行再存第二行，C语言和Pascal采用此方式；(2)列优先序(Column-major)——先存完第一列再存第二列，Fortran采用此方式。不同的存储顺序决定了同一数组元素在不同语言中地址计算公式的差异。考试中常考行优先和列优先存储下地址计算的区别。",
              codeExample: "// 行优先存储（C语言）：\n// a[2][3]: 按行存储为 a00,a01,a02,a10,a11,a12\n//\n// 列优先存储（Fortran）：\n// a[2][3]: 按列存储为 a00,a10,a01,a11,a02,a12\n//\n// C语言中 a[i][j] 的存储顺序取决于行优先",
              examFreq: 3
            },
            {
              title: "数组元素地址计算公式：LOC(a_{i,j}) = LOC(a_{0,0}) + (i * n + j) * L",
              detail: "行优先存储下，二维数组a[m][n]中元素a[i][j]的地址公式：LOC(aij) = LOC(a00) + (i*n + j)*L，其中n是每行元素个数，L是每个元素占用的字节数。列优先存储下：LOC(aij) = LOC(a00) + (j*m + i)*L，其中m是总行数。地址计算是考研选择题的高频考点，需要能根据行优先或列优先快速计算任意元素的地址。",
              codeExample: "// 行优先地址计算\n// LOC(a[i][j]) = LOC(a[0][0]) + (i * n + j) * L\n// 其中 n=列数, L=元素大小\n\n// 示例：int a[4][5]，每个int占4字节，a[0][0]地址=1000\n// 求 a[2][3] 的地址\n// LOC = 1000 + (2*5 + 3) * 4 = 1000 + 13*4 = 1052\n\n// 列优先：LOC = 1000 + (3*4 + 2) * 4 = 1000 + 56 = 1056",
              examFreq: 3
            },
            {
              title: "数组的随机存取特性",
              detail: "数组采用顺序存储结构，所有元素存放在一段连续的内存空间中。由于每个元素的大小相同且地址计算公式是确定性的（仅依赖下标和起始地址），因此可以在O(1)时间内访问任意位置的元素，这就是随机存取特性。随机存取是数组相比链表的最大优势——链表访问第i个元素需要从头遍历O(n)，而数组直接通过下标计算地址O(1)。",
              codeExample: "// 随机存取：通过下标直接计算地址\nint a[100];\na[50] = 42;    // O(1)直接定位，无需遍历\nint x = a[25];  // O(1)直接读取\n\n// 对比：链表访问第i个元素需要O(n)\n// 这就是数组随机存取的优势",
              examFreq: 3
            }
          ],
          keyPoints: "掌握二维数组在行优先和列优先存储下的地址计算公式",
          refPages: "P171-P178",
          examFreq: 3
        },
        {
          title: "5.2 动态数组",
          points: [
            {
              title: "动态数组的概念：运行时确定大小",
              detail: "动态数组在运行时才确定数组的大小，通过动态内存分配函数（如C语言的malloc）在堆上分配内存。与静态数组（编译时确定大小）相比，动态数组更灵活，可以根据实际需要分配恰好够用的空间。动态数组通常用指针指向动态分配的内存块，并额外记录数组的当前大小和已分配的容量。",
              codeExample: "// 动态数组定义\ntypedef struct {\n    int *data;    // 动态分配的数组指针\n    int size;     // 当前元素个数\n    int capacity; // 已分配容量\n} DynamicArray;\n\nDynamicArray arr;\narr.data = (int *)malloc(100 * sizeof(int));\narr.capacity = 100;\narr.size = 0;",
              examFreq: 1
            },
            {
              title: "动态数组的内存分配（malloc/realloc）",
              detail: "使用malloc在堆上分配初始内存，当空间不足时使用realloc扩展。realloc可能原地扩展或重新分配更大空间并复制原有数据。需要注意：realloc后原指针可能失效，必须使用返回的新指针。每次扩容都有数据复制的开销。",
              codeExample: "// 初始分配\narr.data = (int *)malloc(100 * sizeof(int));\n\n// 扩容（当size==capacity时）\nif (arr.size == arr.capacity) {\n    arr.data = (int *)realloc(arr.data,\n        arr.capacity * 2 * sizeof(int)); // 容量翻倍\n    arr.capacity *= 2;\n}\n\n// 使用后释放\nfree(arr.data);",
              examFreq: 1
            },
            {
              title: "动态数组的扩容策略",
              detail: "常见扩容策略有：(1)固定增量——每次增加固定大小（如100个元素），简单但频繁扩容；(2)倍增策略——每次容量翻倍（如x2），摊还分析下每次操作的均摊时间为O(1)；(3)按需分配——恰好分配所需大小。倍增策略是最常用的，C++的vector、Java的ArrayList都采用此策略。倍增策略的时间复杂度分析需用摊还分析(Amortized Analysis)。",
              codeExample: "// 倍增扩容策略\nvoid Append(DynamicArray *arr, int val) {\n    if (arr->size == arr->capacity) {\n        int newCap = arr->capacity * 2;\n        arr->data = (int *)realloc(arr->data,\n            newCap * sizeof(int));\n        arr->capacity = newCap;\n    }\n    arr->data[arr->size++] = val;\n}\n// 摊还分析：n次插入总O(n)，均摊每次O(1)",
              examFreq: 1
            }
          ],
          keyPoints: "了解动态数组的基本实现原理",
          refPages: "P178-P182",
          examFreq: 1
        },
        {
          title: "5.3 特殊矩阵压缩存储",
          points: [
            {
              title: "对称矩阵：只存储下三角（含主对角线），a_{i,j}与a_{j,i}共享空间",
              detail: "对称矩阵满足aij=aji，只需存储下三角（含主对角线）的n(n+1)/2个元素。将这些元素按行优先存入一维数组B[k]，原矩阵中aij在B中的映射关系取决于i和j的大小关系。压缩存储节省约一半空间，是空间换时间的典型应用。考试中常考具体的映射公式推导。",
              codeExample: "// 对称矩阵压缩存储\n// 原矩阵：\n// a00 a01 a02\n// a01 a11 a12  -> 只存下三角\n// a02 a12 a22\n//\n// 一维数组B: a00 a01 a11 a02 a12 a22\n// 下标:       0   1   2   3   4   5\n//\n// i>=j时（下三角）：k = i*(i+1)/2 + j\n// i<j时（上三角）：k = j*(j+1)/2 + i（利用对称性）",
              examFreq: 5
            },
            {
              title: "对称矩阵的存储映射公式：k = i*(i+1)/2 + j（i>=j时）",
              detail: "对称矩阵下三角元素aij(i>=j)映射到一维数组B的下标k = i*(i+1)/2 + j。公式含义：前i行（第0到i-1行）共有1+2+...+i=i(i+1)/2个元素，加上第i行前j个元素。上三角元素aij(i<j)利用对称性aij=aji，用aji的映射公式。考试中常给出具体矩阵和下标，要求计算对应的一维数组下标k值。",
              codeExample: "// 映射公式应用示例（4x4对称矩阵）\n// B = [a00, a10, a11, a20, a21, a22, a30, a31, a32, a33]\n// k =   0     1     2     3     4     5     6     7     8     9\n\n// 验证 a21(i=2,j=1): k = 2*3/2 + 1 = 4, B[4]=a21 (正确)\n// 验证 a12(i=1,j=2): i<j, 用对称性 a12=a21\n//   k = 2*3/2 + 1 = 4, B[4]=a21=a12 (正确)\n// 验证 a30(i=3,j=0): k = 3*4/2 + 0 = 6, B[6]=a30 (正确)",
              examFreq: 5
            },
            {
              title: "三角矩阵：上三角矩阵和下三角矩阵的压缩存储",
              detail: "下三角矩阵——主对角线以上（不含主对角线）的元素全为同一常数c，只需存储下三角n(n+1)/2个元素和常数c。上三角矩阵——主对角线以下全为常数c，只需存储上三角n(n+1)/2个元素和常数c。存储方式与对称矩阵类似，但需要额外一个位置存储常数c。考试中常考上三角矩阵的映射公式推导。",
              codeExample: "// 上三角矩阵压缩（i<=j时为有效元素）\n// 一维数组B存储顺序：\n// 第0行: a00 a01 a02 ... a0(n-1)  (n个)\n// 第1行: a11 a12 ... a1(n-1)      (n-1个)\n// ...\n// 映射公式（i<=j时）：\n// k = i*(2n-i+1)/2 + (j-i)\n// 常数c存储在B的最后一个位置",
              examFreq: 5
            },
            {
              title: "三对角矩阵（带状矩阵）的存储映射公式：k = 2i + j",
              detail: "三对角矩阵的非零元素集中在三条对角线上：主对角线和紧邻主对角线的上下各一条副对角线。除三条对角线外的元素全为0。非零元素总数为3n-2（首尾行各2个，中间行各3个）。将非零元素按行优先存入一维数组B，映射公式k=2i+j（假设i,j从0开始）。对于带宽更大的带状矩阵，映射公式需要相应调整。",
              codeExample: "// 三对角矩阵（n=4）：\n// a00 a01  0   0\n// a10 a11 a12  0\n//  0  a21 a22 a23\n//  0   0  a32 a33\n//\n// B按行存储: a00 a01 a10 a11 a12 a21 a22 a23 a32 a33\n// k =           0   1   2   3   4   5   6   7   8   9\n//\n// 映射公式：k = 2i + j\n// 验证 a11(i=1,j=1): k=2+1=3, B[3]=a11 (正确)\n// 验证 a21(i=2,j=1): k=4+1=5, B[5]=a21 (正确)",
              examFreq: 5
            },
            {
              title: "压缩存储的地址计算与还原",
              detail: "压缩存储后，给定一维数组下标k可以还原出原矩阵的行列下标(i,j)，也可以从(i,j)计算k。这个双向映射关系是考试的核心考点。还原时需要根据具体矩阵类型和映射公式进行反推。实际编程中，通常定义一个访问函数get(i,j)来隐藏压缩存储的细节。",
              codeExample: "// 访问函数封装（对称矩阵）\nint GetSymmetric(int B[], int n, int i, int j) {\n    int k;\n    if (i >= j)\n        k = i * (i + 1) / 2 + j;  // 下三角\n    else\n        k = j * (j + 1) / 2 + i;  // 利用对称性\n    return B[k];\n}\n// 使用者无需关心压缩存储细节\n// aij = GetSymmetric(B, n, i, j);",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握对称矩阵、三角矩阵、三对角矩阵的压缩存储映射公式，能推导下标对应关系",
          refPages: "P182-P192",
          examFreq: 5
        },
        {
          title: "5.4 稀疏矩阵",
          points: [
            {
              title: "稀疏矩阵的定义：非零元素远少于零元素的矩阵",
              detail: "稀疏矩阵(Sparse Matrix)是非零元素个数远少于总元素个数的矩阵，通常非零元素占比小于5%时称为稀疏矩阵。将稀疏矩阵中所有零元素都存储会造成极大的空间浪费，因此需要特殊的存储方式只存储非零元素。稀疏矩阵在科学计算（有限元分析）、图论（邻接矩阵表示稀疏图）、推荐系统等领域广泛存在。",
              codeExample: "// 稀疏矩阵示例\n// 0  0  3  0  0\n// 0  5  0  0  0\n// 0  0  0  7  0\n// 8  0  0  0  0\n//\n// 总元素20个，非零元素3个\n// 非零占比 3/20 = 15%（可视为稀疏）",
              examFreq: 4
            },
            {
              title: "三元组表表示：行号、列号、元素值",
              detail: "三元组表(Triple Table)将稀疏矩阵的每个非零元素表示为一个三元组(row, col, value)，按行优先序存放在一个数组中。三元组表通常还包括总行数、总列数和非零元素个数等信息。优点是只存储非零元素，空间利用率高；缺点是插入删除需要移动大量元素，适合非零元素位置不频繁变化的场景。",
              codeExample: "// 三元组表定义\ntypedef struct {\n    int row;   // 行号\n    int col;   // 列号\n    int value; // 非零元素值\n} Triple;\n\ntypedef struct {\n    Triple data[MAXSIZE]; // 三元组数组\n    int rows;             // 总行数\n    int cols;             // 总列数\n    int num;              // 非零元素个数\n} TSMatrix;\n\n// 上面稀疏矩阵的三元组表：\n// (0,2,3) (1,1,5) (2,3,7) (3,0,8)",
              examFreq: 4
            },
            {
              title: "三元组表的转置算法（按列序递增转置）",
              detail: "简单转置算法：对三元组表按列号从小到大扫描，每扫描到一列就将该列的所有元素转置（交换行列号）后依次放入新三元组表。需要对每列遍历整个三元组表，时间复杂度O(cols*num)，cols为列数，num为非零元素个数。当列数远大于非零元素个数时效率较低。理解简单转置算法是掌握快速转置的基础。",
              codeExample: "// 简单转置算法\nvoid Transpose(TSMatrix M, TSMatrix *T) {\n    T->rows = M.cols; T->cols = M.rows;\n    T->num = M.num;\n    if (M.num == 0) return;\n    int q = 0; // T中当前存放位置\n    for (int col = 0; col < M.cols; col++) {\n        for (int p = 0; p < M.num; p++) {\n            if (M.data[p].col == col) {\n                T->data[q].row = M.data[p].col;\n                T->data[q].col = M.data[p].row;\n                T->data[q].value = M.data[p].value;\n                q++;\n            }\n        }\n    }\n}\n// 时间复杂度: O(cols * num)",
              examFreq: 4
            },
            {
              title: "快速转置算法：先统计每列非零元素个数，再计算位置",
              detail: "快速转置算法分三步：(1)统计原矩阵每列非零元素个数num[col]；(2)计算每列第一个非零元素在转置后三元组表中的起始位置cpot[col]，cpot[0]=0，cpot[col]=cpot[col-1]+num[col-1]；(3)对原三元组表每个元素，根据其列号直接放到转置后表的对应位置cpot[col]，然后cpot[col]++。时间复杂度O(cols+num)，显著优于简单转置的O(cols*num)。快速转置是考研必考的算法。",
              codeExample: "// 快速转置算法\nvoid FastTranspose(TSMatrix M, TSMatrix *T) {\n    T->rows = M.cols; T->cols = M.rows; T->num = M.num;\n    int num[MAXCOL] = {0}, cpot[MAXCOL] = {0};\n    // 第1步：统计每列非零个数\n    for (int i = 0; i < M.num; i++) num[M.data[i].col]++;\n    // 第2步：计算每列起始位置\n    cpot[0] = 0;\n    for (int col = 1; col < M.cols; col++)\n        cpot[col] = cpot[col-1] + num[col-1];\n    // 第3步：直接定位转置\n    for (int i = 0; i < M.num; i++) {\n        int col = M.data[i].col;\n        int q = cpot[col];\n        T->data[q].row = M.data[i].col;\n        T->data[q].col = M.data[i].row;\n        T->data[q].value = M.data[i].value;\n        cpot[col]++;\n    }\n}",
              examFreq: 4
            },
            {
              title: "十字链表表示：行链表和列链表的交叉结构",
              detail: "十字链表(Orthogonal List)是稀疏矩阵的链式存储结构。每个非零元素用一个结点表示，包含row、col、value和两个指针域right（指向同行下一非零元素）和down（指向同列下一非零元素）。此外，每行有一个行头指针（通过right链接该行所有非零元素），每列有一个列头指针（通过down链接该列所有非零元素），形成行链表和列链表的交叉结构。十字链表适合非零元素位置频繁变化的操作（如矩阵加法）。",
              codeExample: "// 十字链表结点定义\ntypedef struct OLNode {\n    int row, col;          // 行列号\n    int value;             // 非零元素值\n    struct OLNode *right;  // 行指针（指向同行下一非零）\n    struct OLNode *down;   // 列指针（指向同列下一非零）\n} OLNode;\n\ntypedef struct {\n    OLNode *rhead[MAXROW]; // 行头指针数组\n    OLNode *chead[MAXCOL]; // 列头指针数组\n    int rows, cols, num;   // 行数、列数、非零元素个数\n} CrossList;\n// 每个非零元素同时属于一个行链表和一个列链表",
              examFreq: 4
            }
          ],
          keyPoints: "重点掌握三元组表的转置算法（特别是快速转置）和十字链表的结构",
          refPages: "P192-P200",
          examFreq: 4
        }
      ]
    },
    {
      id: "ch6",
      num: 6,
      title: "递归算法",
      examRange: true,
      sections: [
        {
          title: "6.1 递归概念",
          points: [
            {
              title: "递归的定义：函数直接或间接调用自身",
              detail: "递归(Recursion)是函数直接调用自身（直接递归）或通过其他函数间接调用自身（间接递归）的编程技术。递归的本质是将复杂问题分解为规模更小的同类子问题。递归必须有终止条件（递归出口），否则会无限递归导致栈溢出。递归是算法设计的重要方法，很多经典问题（树遍历、排序、查找）都有自然的递归解法。",
              codeExample: "// 直接递归\nint fact(int n) {\n    if (n <= 1) return 1;   // 递归出口\n    return n * fact(n - 1); // 直接调用自身\n}\n\n// 间接递归\nvoid A() { B(); }\nvoid B() { A(); } // A调B,B调A",
              examFreq: 2
            },
            {
              title: "递归的两个基本要素：递归体（递归调用）和递归出口（终止条件）",
              detail: "递归的两个必要组成部分：(1)递归体（递归调用）——函数中调用自身处理规模更小的子问题，使问题规模逐步缩小；(2)递归出口（终止条件）——定义递归终止的条件和返回值，防止无限递归。缺少任一要素都会导致递归失败：没有递归体则不成其为递归，没有递归出口会导致栈溢出。编写递归函数时首先确定递归出口（最小规模问题的解），再确定递归体（如何将大问题分解并利用子问题的解）。",
              codeExample: "// 递归两要素示例：阶乘\nint fact(int n) {\n    if (n <= 1) return 1;   // 递归出口：n<=1时直接返回\n    return n * fact(n - 1); // 递归体：n*f(n-1)\n}\n\n// 递归出口保证了递归会终止\n// 递归体使问题规模从n缩小到n-1",
              examFreq: 2
            },
            {
              title: "递归的分类：直接递归与间接递归",
              detail: "直接递归——函数在自己的函数体中直接调用自身。间接递归——函数A调用函数B，函数B又调用函数A（可能经过多个中间函数），形成调用环。间接递归比直接递归更难理解和调试。考研中主要考察直接递归，间接递归了解即可。间接递归在实际编程中应尽量避免。",
              codeExample: "// 直接递归\nvoid DirectRec(int n) {\n    if (n <= 0) return;\n    printf(\"%d \", n);\n    DirectRec(n - 1); // 直接调用自身\n}\n\n// 间接递归\nvoid FuncA(int n) {\n    if (n <= 0) return;\n    FuncB(n - 1); // 调用B\n}\nvoid FuncB(int n) {\n    FuncA(n - 1); // 又调用A\n}",
              examFreq: 2
            },
            {
              title: "递归问题的典型特征：问题可分解为规模更小的同类子问题",
              detail: "适合用递归求解的问题具有以下特征：(1)问题可以分解为若干个规模更小的同类子问题；(2)子问题的解可以组合得到原问题的解；(3)存在最小规模的基本情况可以直接求解。典型的递归问题包括：阶乘、斐波那契数列、汉诺塔、树的遍历、图的DFS、归并排序、快速排序等。如果问题不具备自相似性（即子问题与原问题结构不同），则不适合用递归求解。",
              codeExample: "// 递归问题特征判断\n// 适合递归：\n// - 阶乘：n! = n * (n-1)!  —— 子问题(n-1)!与n!结构相同\n// - 二分查找：在大区间查找 = 比较中间元素 + 在子区间查找\n// - 树遍历：遍历整棵树 = 访问根 + 遍历左右子树\n\n// 不适合递归：\n// - 求n个数的最大值——子问题与原问题结构不同\n//   （可以用递归但不如迭代直观）",
              examFreq: 2
            }
          ],
          keyPoints: "理解递归的基本概念，能够识别适合用递归求解的问题",
          refPages: "P201-P208",
          examFreq: 2
        },
        {
          title: "6.2 执行过程",
          points: [
            {
              title: "递归工作栈：保存每次递归调用的返回地址、局部变量和参数",
              detail: "递归工作栈是系统为实现递归调用而自动维护的栈。每次递归调用时，系统在栈顶创建一个栈帧（活动记录），包含：函数参数、局部变量、返回地址等。递归返回时，栈帧出栈，恢复上层执行环境。栈的最大深度等于最大递归层数。理解递归工作栈的运作是理解递归执行过程的关键，也是理解递转非递归转换的基础。",
              codeExample: "// fact(3) 的递归工作栈变化\n// 调用：fact(3)\n// 入栈: [fact(3): n=3, 返回地址A]\n// 入栈: [fact(3)] [fact(2): n=2, 返回地址B]\n// 入栈: [fact(3)] [fact(2)] [fact(1): n=1, 返回地址C]\n//          fact(1)到达出口，返回1\n// 出栈: [fact(3)] [fact(2)] -> 计算2*1=2\n// 出栈: [fact(3)] -> 计算3*2=6\n// 出栈: (空) -> 返回6",
              examFreq: 3
            },
            {
              title: "递归调用的入栈与出栈过程",
              detail: "入栈过程：每当函数被调用（递归或非递归），系统在栈顶分配新栈帧保存当前状态，跳转到函数体开始执行。出栈过程：函数执行完毕遇到return语句或函数结束，系统回收栈帧，根据保存的返回地址跳回调用者继续执行。递归调用的入栈出栈是层层嵌套的——入栈时逐层深入，出栈时逐层返回。栈的后进先出特性与递归的层层调用/返回完美匹配。",
              codeExample: "// 斐波那契递归的入栈出栈\n// fib(4)\n//   入栈fib(4)\n//   入栈fib(3)\n//     入栈fib(2)\n//       入栈fib(1) -> 出栈返回1\n//       入栈fib(0) -> 出栈返回0\n//     出栈fib(2)=1\n//     入栈fib(1) -> 出栈返回1\n//   出栈fib(3)=2\n//   入栈fib(2)\n//     入栈fib(1) -> 出栈返回1\n//     入栈fib(0) -> 出栈返回0\n//   出栈fib(2)=1\n// 出栈fib(4)=3",
              examFreq: 3
            },
            {
              title: "递归树：用树形结构表示递归调用层次",
              detail: "递归树是用树形结构可视化递归调用过程的方法。树的根结点代表初始调用，每个内部结点代表一次递归调用，叶结点代表递归出口。递归树能清晰展示：(1)递归调用的分支结构；(2)总递归调用次数；(3)哪些子问题被重复计算。例如斐波那契递归的递归树展示出大量重复计算，这也是为什么朴素的递归斐波那契效率低。递归树是分析递归算法时间复杂度的重要工具。",
              codeExample: "// fib(4) 的递归树\n//              fib(4)\n//             /      \\\\\n//         fib(3)    fib(2)\n//        /    \\\\       /   \\\\\n//    fib(2) fib(1) fib(1) fib(0)\n//    /   \\\\\n// fib(1) fib(0)\n//\n// 叶结点数=9，即递归调用总次数=9\n// 大量重复：fib(2)被计算了2次，fib(1)被计算了3次",
              examFreq: 3
            },
            {
              title: "递归深度与栈空间的关系",
              detail: "递归深度是当前递归调用嵌套的层数，等于递归工作栈中栈帧的个数。最大递归深度决定了所需的栈空间大小——每次递归调用需要分配一个栈帧，栈帧大小由函数的局部变量和参数决定。递归算法的空间复杂度=最大递归深度 x 栈帧大小。例如快速排序平均递归深度O(logn)，最坏O(n)；归并排序递归深度O(logn)。递归过深可能导致栈溢出(Stack Overflow)，这是递归算法的实际限制。",
              codeExample: "// 空间复杂度分析\n// 递归空间 = 最大递归深度 * 栈帧大小\n//\n// fact(n): 递归深度n, 栈帧O(1) -> 空间O(n)\n// 二分查找: 递归深度logn, 栈帧O(1) -> 空间O(logn)\n// 快速排序: 平均深度logn -> O(logn)\n//           最坏深度n -> O(n)\n// 归并排序: 递归深度logn -> O(logn)\n//           但需要O(n)辅助数组",
              examFreq: 3
            }
          ],
          keyPoints: "重点理解递归工作栈的运作机制，能用递归树分析递归调用过程",
          refPages: "P208-P218",
          examFreq: 3
        },
        {
          title: "6.3 递归设计方法",
          points: [
            {
              title: "分治法：将问题分解为若干子问题，递归求解后合并",
              detail: "分治法(Divide and Conquer)的三个步骤：(1)分解(Divide)——将原问题分成若干个规模更小的子问题；(2)解决(Conquer)——递归地求解各子问题，子问题足够小时直接求解；(3)合并(Combine)——将子问题的解组合成原问题的解。分治法适合子问题独立且结构相同的问题。典型应用：归并排序T(n)=2T(n/2)+O(n)->O(nlogn)、快速排序、二分查找、大整数乘法等。分治法的效率取决于分解方式和合并代价。",
              codeExample: "// 分治法模板\nint DivideAndConquer(Problem p) {\n    if (p.size <= threshold) // 问题足够小\n        return SolveDirectly(p); // 直接求解\n    // 分解\n    sub1, sub2 = Split(p);\n    // 递归解决子问题\n    result1 = DivideAndConquer(sub1);\n    result2 = DivideAndConquer(sub2);\n    // 合并\n    return Merge(result1, result2);\n}",
              examFreq: 4
            },
            {
              title: "回溯法：在解空间树上搜索，不满足条件则回退",
              detail: "回溯法(Backtracking)是一种系统的搜索方法，在解空间树上进行深度优先搜索，当发现当前路径不可能得到解时，回退（回溯）到上一个分支点尝试其他路径。回溯法用栈（或递归）实现，核心操作是前进（选择一个分支深入）和回退（撤销选择返回上一层）。回溯法能找到所有解或最优解，但最坏情况需要遍历整个解空间树。典型应用：八皇后问题、子集和问题、图的着色问题、迷宫求解等。",
              codeExample: "// 回溯法模板（N皇后问题）\nint queens[MAX_N];\nvoid NQueens(int row, int n) {\n    if (row == n) { 输出解; return; }\n    for (int col = 0; col < n; col++) {\n        if (IsSafe(row, col)) {\n            queens[row] = col; // 做选择\n            NQueens(row + 1, n); // 前进到下一行\n            queens[row] = -1; // 撤销选择（回溯）\n        }\n    }\n}\n// 核心思想：试一试，不行就退回来换一条路",
              examFreq: 4
            },
            {
              title: "分治法的典型应用：归并排序、快速排序、二分查找",
              detail: "归并排序——将数组分成两半递归排序后合并，T(n)=2T(n/2)+O(n)->O(nlogn)，稳定。快速排序——选取pivot将数组分为两部分递归排序，平均O(nlogn)，最坏O(n^2)，不稳定。二分查找——每次比较中间元素将查找范围减半，T(n)=T(n/2)+O(1)->O(logn)，要求有序表。这三个算法都是分治法的经典应用，考研必考。",
              codeExample: "// 归并排序（分治）\nvoid MergeSort(int a[], int low, int high) {\n    if (low < high) {\n        int mid = (low + high) / 2;\n        MergeSort(a, low, mid);      // 分：左半\n        MergeSort(a, mid+1, high);    // 分：右半\n        Merge(a, low, mid, high);     // 治：合并\n    }\n}\n\n// 二分查找（分治）\nint BinarySearch(int a[], int low, int high, int key) {\n    if (low > high) return -1;\n    int mid = (low + high) / 2;\n    if (a[mid] == key) return mid;\n    if (key < a[mid]) return BinarySearch(a, low, mid-1, key);\n    return BinarySearch(a, mid+1, high, key);\n}",
              examFreq: 4
            },
            {
              title: "回溯法的典型应用：八皇后问题、子集和问题",
              detail: "八皇后问题——在8x8棋盘上放置8个皇后使它们互不攻击（同行同列同对角线不共存）。回溯法逐行放置皇后，每行尝试所有列，检查是否冲突，不冲突则进入下一行，冲突则尝试其他列或回溯。子集和问题——给定n个正整数和目标值S，找出所有子集使其元素之和等于S。回溯法对每个元素做选择（选或不选），累加和等于S时记录解，超过S时剪枝回溯。回溯法的核心是剪枝——尽早发现不可能的路径避免无效搜索。",
              codeExample: "// N皇后核心判断\nint IsSafe(int row, int col) {\n    for (int i = 0; i < row; i++) {\n        if (queens[i] == col ||  // 同列\n            abs(queens[i]-col) == row-i) // 同对角线\n            return 0;\n    }\n    return 1;\n}\n\n// 子集和回溯\nvoid SubSetSum(int a[], int n, int S, int idx, int sum) {\n    if (sum == S) { 输出解; return; }\n    if (sum > S || idx >= n) return; // 剪枝\n    SubSetSum(a, n, S, idx+1, sum);        // 不选a[idx]\n    SubSetSum(a, n, S, idx+1, sum+a[idx]);  // 选a[idx]\n}",
              examFreq: 4
            }
          ],
          keyPoints: "掌握分治法和回溯法的基本思想，能将其应用于具体问题",
          refPages: "P218-P228",
          examFreq: 4
        },
        {
          title: "6.4 递归与运行时栈",
          points: [
            {
              title: "系统栈在递归调用中的作用",
              detail: "系统栈（运行时栈）是操作系统为每个线程分配的固定大小内存区域，用于管理函数的调用和返回。递归调用时，系统自动在栈上分配和释放栈帧。栈空间有限（通常几MB），递归过深会耗尽栈空间导致栈溢出。系统栈的作用不仅是保存递归状态，还管理着所有函数调用（包括非递归调用），是程序执行的基础设施。",
              codeExample: "// 栈帧的组成\n// +--------------------+\n// | 函数参数           |\n// | 返回地址           |\n// | 保存的寄存器       |\n// | 局部变量           |\n// +--------------------+\n//\n// 栈溢出原因：\n// 1. 递归层次过深\n// 2. 局部变量过大（如大数组）\n// 3. 缺少递归出口（死递归）",
              examFreq: 2
            },
            {
              title: "活动记录（栈帧）的组成：参数、返回地址、局部变量",
              detail: "活动记录/栈帧包含：(1)函数的形参值（或实参的地址）；(2)返回地址——函数执行完毕后应该返回到哪里继续执行；(3)保存的寄存器值——调用者的寄存器状态；(4)函数的局部变量。栈帧的大小在编译时确定（取决于参数和局部变量的数量和类型），每次函数调用分配相同大小的栈帧。递归函数每层调用创建的栈帧结构相同但参数和局部变量值不同。",
              codeExample: "// fact(3)的各层栈帧\n// 栈帧3: n=3, 返回地址=main中的位置\n// 栈帧2: n=2, 返回地址=fact中fact(2)调用后的位置\n// 栈帧1: n=1, 返回地址=fact中fact(1)调用后的位置\n//\n// 每层栈帧大小相同（都只有一个int参数n）\n// 3层总共占用 3 * sizeof(栈帧) 的栈空间",
              examFreq: 2
            },
            {
              title: "递归到非递归的转换思路",
              detail: "递归转非递归的基本思路是：用程序员自己维护的栈替代系统栈。转换步骤：(1)确定递归体的逻辑——在递归调用点之前执行什么、之后执行什么；(2)用循环+栈模拟递归过程：将需要保存的状态压入栈，循环处理直到栈空；(3)递归出口对应循环的终止条件。尾递归（递归调用是函数的最后一步）可以直接转换为循环，不需要栈。一般递归转换后的非递归版本通常更高效（减少函数调用开销），但代码可读性降低。",
              codeExample: "// 尾递归转循环（阶乘）\n// 原递归：\n// int fact(int n) {\n//     if (n<=1) return 1;\n//     return n * fact(n-1); // 不是尾递归\n// }\n\n// 转为循环：\nint fact_iter(int n) {\n    int result = 1;\n    for (int i = 2; i <= n; i++)\n        result *= i;\n    return result;\n}\n// 循环版本不使用栈，空间O(1)",
              examFreq: 2
            },
            {
              title: "尾递归及其优化",
              detail: "尾递归(Tail Recursion)是递归调用作为函数最后一步操作（return后面紧跟递归调用）的递归形式。尾递归可以直接转换为循环而不需要栈，因为递归返回后不需要做任何其他操作。编译器可以对尾递归进行优化（尾调用优化TCO），将递归调用转化为跳转，使栈空间保持O(1)。阶乘的普通递归不是尾递归（return n*fact(n-1)在递归返回后还要乘以n），但可以改写为尾递归形式（增加一个累积参数）。",
              codeExample: "// 阶乘的尾递归形式\nint fact_tail(int n, int acc) {\n    if (n <= 1) return acc;\n    return fact_tail(n - 1, n * acc); // 尾递归调用\n}\n// 调用：fact_tail(5, 1) -> 120\n\n// 等价循环：\nint fact_tail_iter(int n, int acc) {\n    while (n > 1) {\n        acc = n * acc;\n        n--;\n    }\n    return acc;\n}",
              examFreq: 2
            }
          ],
          keyPoints: "理解递归调用时系统栈的变化，了解递归转非递归的基本方法",
          refPages: "P228-P234",
          examFreq: 2
        },
        {
          title: "6.5 递归时间效率分析",
          points: [
            {
              title: "递归算法时间复杂度的分析方法：递推关系式",
              detail: "分析递归算法时间复杂度的基本方法是建立递推关系式(Recurrence Relation)。设T(n)表示问题规模为n时的执行时间，分析递归调用产生子问题的规模和数量，以及合并子问题解的代价，建立方程。例如归并排序：T(n) = 2T(n/2) + O(n)——分为2个规模为n/2的子问题，合并代价O(n)。建立递推关系式后用展开法、代入法或主定理求解。",
              codeExample: "// 常见递推关系式\n// 1. T(n) = T(n-1) + O(1)\n//    展开：T(n) = T(n-1) + T(n-2) + ... + T(1) + O(1)\n//    = O(n)\n//    例：线性递归（阶乘）\n\n// 2. T(n) = 2T(n/2) + O(n)\n//    解：T(n) = O(nlogn)\n//    例：归并排序\n\n// 3. T(n) = T(n/2) + O(1)\n//    解：T(n) = O(logn)\n//    例：二分查找",
              examFreq: 3
            },
            {
              title: "常见递推关系的求解：T(n) = T(n-1) + O(1)、T(n) = 2T(n/2) + O(n)等",
              detail: "常见递推关系及其解：(1)T(n)=T(n-1)+O(1)->O(n)，每层递归只产生一个子问题，递归n层；(2)T(n)=T(n/2)+O(1)->O(logn)，每层将问题规模减半，递归logn层；(3)T(n)=2T(n/2)+O(n)->O(nlogn)，每层分两个子问题，每层合并O(n)，共logn层；(4)T(n)=T(n-1)+O(n)->O(n^2)，如选择排序；(5)T(n)=2T(n/2)+O(1)->O(n)，如遍历完全二叉树。掌握这些基本模式可以快速分析大多数递归算法的复杂度。",
              codeExample: "// 递推求解示例\n// T(n) = 2T(n/2) + cn\n// 展开法：\n// T(n) = 2[T(n/4) + c*n/2] + cn = 4T(n/4) + 2cn\n//      = 8T(n/8) + 3cn\n//      = ...\n//      = 2^k * T(n/2^k) + k*cn\n// 当n/2^k=1时，k=logn\n// T(n) = n*T(1) + cn*logn = O(nlogn)",
              examFreq: 3
            },
            {
              title: "递归树法分析时间复杂度",
              detail: "递归树法是将递推关系展开为树形结构，逐层计算每层的代价，然后求和得到总代价。每一层对应递归的一次展开，叶结点对应递归出口。计算方法：(1)画出递归树（根是T(n)，子树是T(子问题规模)）；(2)计算每层所有结点的代价之和；(3)计算总层数（递归深度）；(4)求所有层代价之和。递归树法直观易懂，适合分析分治算法。",
              codeExample: "// 递归树法分析 T(n)=2T(n/2)+cn\n//\n//              cn            <- 第0层: cn\n//           /       \\\\\n//     cn/2       cn/2          <- 第1层: 2*(cn/2) = cn\n//     /   \\\\      /   \\\\\n//  cn/4  cn/4  cn/4  cn/4      <- 第2层: 4*(cn/4) = cn\n//\n//  每层代价都是cn，共logn层\n//  总代价 = cn * logn = O(nlogn)",
              examFreq: 3
            },
            {
              title: "主定理(Master Theorem)的简单应用",
              detail: "主定理提供了形如T(n)=aT(n/b)+f(n)的递推关系的直接解法，其中a>=1, b>1。根据f(n)与n^(log_b(a))的比较关系分三种情况：(1)若f(n)=O(n^(log_b(a)-e))，则T(n)=O(n^(log_b(a)))；(2)若f(n)=O(n^(log_b(a))*log^k(n))，则T(n)=O(n^(log_b(a))*log^(k+1)(n))；(3)若f(n)=O(n^(log_b(a)+e))，则T(n)=O(f(n))。考研中掌握基本情况即可，能判断T(n)=2T(n/2)+O(n)属于情况(2)得O(nlogn)。",
              codeExample: "// 主定理应用\n// T(n) = 2T(n/2) + O(n)\n// a=2, b=2, f(n)=O(n)\n// n^log_2(2) = n^1 = n\n// f(n) = O(n^1 * log^0 n) -> 情况(2)\n// T(n) = O(n * logn) = O(nlogn)\n//\n// T(n) = 4T(n/2) + O(n)\n// a=4, b=2, f(n)=O(n)\n// n^log_2(4) = n^2\n// f(n) = O(n^(2-1)) -> 情况(1)\n// T(n) = O(n^2)",
              examFreq: 3
            }
          ],
          keyPoints: "掌握用递推关系式分析递归算法时间复杂度的方法",
          refPages: "P234-P240",
          examFreq: 3
        }
      ]
    },
    {
      id: "ch8",
      num: 8,
      title: "树和二叉树",
      examRange: true,
      sections: [
        {
          title: "8.1 树的基本概念",
          points: [
            {
              title: "树的定义：n个结点的有限集合",
              detail: "树(Tree)是n(n>=0)个结点的有限集合。当n=0时为空树。非空树满足：(1)有且仅有一个特定的称为根(Root)的结点；(2)当n>1时，其余结点可分为m(m>0)个互不相交的有限集合T1,T2,...,Tm，其中每个集合本身又是一棵树，称为根的子树(SubTree)。树的定义是递归的——树由根和子树构成，子树也是树。树表示数据元素之间的层次关系（一对多），是数据库（B树）、文件系统、编译器（语法树）等领域的基础数据结构。",
              codeExample: "// 树的递归定义\n// Tree = { Root, SubTree1, SubTree2, ..., SubTreem }\n// 每个子树也是一棵树\n\n// 示例：\n//       A          <- 根结点\n//      / \\\\\n//     B   C        <- A的子树\n//    /|\\   \\\\\n//   D E F   G\n//  {D,E,F}是B的子树，{G}是C的子树",
              examFreq: 3
            },
            {
              title: "基本术语：根结点、叶子结点、分支结点、内部结点",
              detail: "树的基本术语：根结点(Root)——没有前驱结点的唯一结点；叶子结点(Leaf)——度为0的结点，没有子树（也叫终端结点）；分支结点——度大于0的结点（也叫非终端结点）；内部结点——除根结点外的所有分支结点。注意区分：叶子结点是度为0的结点，内部结点不包括根结点，分支结点包括根结点（如果根有子树的话）。这些术语在后续二叉树学习中经常使用，必须准确区分。",
              codeExample: "// 术语示例\n//       A          <- 根结点（度为2，也是分支结点）\n//      / \\\\\n//     B   C        <- B,C是分支结点\n//    /|\\   \\\\\n//   D E F   G\n//   ^ ^ ^   ^\n//  D,E,F,G是叶子结点（度为0）\n//  B,C是内部结点（非根的分支结点）",
              examFreq: 3
            },
            {
              title: "结点的度、树的度、深度/高度、层次",
              detail: "结点的度(Degree)——该结点拥有的子树个数；树的度——树中所有结点的度的最大值；深度/高度——树中结点的最大层次数，根结点在第1层（有些教材从0开始）；层次(Level)——从根结点开始定义，根为第1层，根的子树根为第2层，以此类推。结点的深度是从根到该结点的路径上的边数（或层数），高度是从该结点到最深叶子的路径上的边数。树的深度等于树的高度。考试常考查根据树的结构计算度和深度。",
              codeExample: "// 示例：\n//       A         <- 第1层\n//      / \\\\\n//     B   C       <- 第2层\n//    / \\\\   \\\\\n//   D   E   F     <- 第3层\n//\n// A的度=2, B的度=2, C的度=1\n// D,E,F的度=0\n// 树的度=max(2,2,1,0,0,0)=2\n// 树的深度=3",
              examFreq: 3
            },
            {
              title: "有序树与无序树、森林的概念",
              detail: "有序树——树中每个结点的各子树从左到右是有次序的（不能互换），互换后成为不同的树。无序树——子树之间没有次序关系。森林(Forest)——m(m>=0)棵互不相交的树的集合。森林与树的转换关系：给森林加一个根结点就变成一棵树，删去树的根结点就变成森林。二叉树是有序树（左右子树有区别）。在存储和算法处理中，一般讨论的都是有序树。考试中常考有序树与无序树的区别。",
              codeExample: "// 有序树 vs 无序树\n// 有序树：\n//     A        和     A    是不同的树\n//    / \\\\            / \\\\\n//   B   C          C   B\n// (左子树B，右子树C)\n//\n// 无序树：\n//     A        和     A    是相同的树\n//    / \\\\            / \\\\\n//   B   C          C   B\n// (B和C没有左右之分)\n//\n// 森林：{T1, T2, T3} 三棵互不相交的树",
              examFreq: 3
            }
          ],
          keyPoints: "掌握树的各项基本术语定义，能准确区分各种概念",
          refPages: "P241-P250",
          examFreq: 3
        },
        {
          title: "8.2 二叉树",
          points: [
            {
              title: "二叉树的定义与五种基本形态",
              detail: "二叉树(Binary Tree)是n(n>=0)个结点的有限集合，或者为空集，或者由一个根结点和两棵分别称为左子树和右子树的互不相交的二叉树组成。注意：二叉树不是树的特殊情况——树中子树没有左右之分，而二叉树有左右子树的区别。五种基本形态：(1)空二叉树；(2)仅有根结点；(3)根结点+左子树；(4)根结点+右子树；(5)根结点+左子树+右子树。二叉树的有序性是其与一般树的根本区别。",
              codeExample: "// 二叉树五种基本形态\n// 1. 空: (empty)\n// 2. 只有根:   A\n// 3. 根+左:   A    4. 根+右:  A\n//             /                \\\\\n//            B                  B\n// 5. 根+左+右:  A\n//               / \\\\\n//              B   C\n//\n// 注意： 和 是不同的二叉树",
              examFreq: 5
            },
            {
              title: "性质1：第i层最多有2^{i-1}个结点",
              detail: "二叉树性质1：第i层(i>=1)上最多有2^(i-1)个结点。证明方法：数学归纳法。第1层最多1个结点=2^0；假设第i层最多2^(i-1)个，由于二叉树每个结点最多有2个子树，第i+1层最多2*2^(i-1)=2^i个结点。这个性质给出了二叉树每层结点的上限，是推导其他性质的基础。考试中常利用此性质判断给定的树是否可能为二叉树。",
              codeExample: "// 性质1验证\n// 二叉树第1层: 最多 2^0 = 1 个\n// 二叉树第2层: 最多 2^1 = 2 个\n// 二叉树第3层: 最多 2^2 = 4 个\n// ...\n// 二叉树第i层: 最多 2^(i-1) 个\n//\n// 反例：第2层有3个结点的不是二叉树",
              examFreq: 5
            },
            {
              title: "性质2：深度为k的二叉树最多有2^k - 1个结点",
              detail: "性质2：深度为k的二叉树最多有2^k-1个结点(k>=1)。推导：将前k层的最大结点数求和=2^0+2^1+...+2^(k-1)=2^k-1。当结点数恰好等于2^k-1时，该二叉树是满二叉树。这个性质常用于估算二叉树的最大规模。",
              codeExample: "// 深度为1: 最多 2^1-1 = 1 个\n// 深度为2: 最多 2^2-1 = 3 个\n// 深度为3: 最多 2^3-1 = 7 个\n// 深度为4: 最多 2^4-1 = 15 个\n// 深度为k: 最多 2^k-1 个",
              examFreq: 5
            },
            {
              title: "性质3：n_0 = n_2 + 1（叶子结点数等于度为2的结点数加1）",
              detail: "性质3：设度为0的结点数为n0，度为2的结点数为n2，则n0=n2+1。证明：设度为1的结点数为n1，总结点数n=n0+n1+n2。从边的角度看：n个结点的二叉树有n-1条边（每个结点除根外都有一个入边），而度为0的结点贡献0条出边，度为1的贡献1条，度为2的贡献2条，所以n-1=0*n0+1*n1+2*n2=n1+2n2。将n=n0+n1+n2代入得n0-1=n2，即n0=n2+1。这是考研最高频考点之一。",
              codeExample: "// 性质3应用\n// 已知二叉树有n0=5个叶子结点\n// 则 n2 = n0 - 1 = 4\n//\n// 反过来：\n// 已知 n2=3, 则 n0 = n2 + 1 = 4\n//\n// 证明要点：\n// 总结点 n = n0 + n1 + n2\n// 总边数 = n - 1 = n1 + 2*n2\n// 两式联立: n0 = n2 + 1",
              examFreq: 5
            },
            {
              title: "性质4：具有n个结点的完全二叉树深度为floor(log_2(n))+1",
              detail: "性质4：具有n个结点的完全二叉树的深度为floor(log2(n))+1（或ceil(log2(n+1))）。推导：深度为k的完全二叉树最少有2^(k-1)个结点（前k-1层满），最多有2^k-1个结点（满二叉树）。因此2^(k-1)<=n<=2^k-1，取对数得k-1<=log2(n)<k，所以k=floor(log2(n))+1。此性质用于根据结点数快速判断完全二叉树的深度。",
              codeExample: "// 性质4验证\n// n=1:  depth = floor(log2(1))+1 = 0+1 = 1\n// n=2:  depth = floor(log2(2))+1 = 1+1 = 2\n// n=3:  depth = floor(log2(3))+1 = 1+1 = 2\n// n=4~7: depth = floor(log2(4..7))+1 = 2+1 = 3\n// n=8~15: depth = 3+1 = 4",
              examFreq: 5
            },
            {
              title: "性质5：完全二叉树的顺序存储下标关系",
              detail: "性质5：对完全二叉树从上到下从左到右编号（根为1），结点i的左孩子为2i，右孩子为2i+1，父结点为floor(i/2)。如果采用数组下标从0开始，则左孩子为2i+1，右孩子为2i+2，父结点为floor((i-1)/2)。这是完全二叉树可以用数组高效存储的理论基础——通过下标计算直接找到父子关系，不需要指针。",
              codeExample: "// 数组下标从0开始：\n//       A(0)\n//      / \\\\\n//    B(1)  C(2)\n//   / \\\\\n// D(3) E(4)\n//\n// i的左孩子 = 2*i + 1: B(1)->D(3), B(1)->E(4)\n// i的右孩子 = 2*i + 2: B(1)->E(4), C(2)->无\n// i的父结点 = (i-1)/2:  D(3)->B(1), E(4)->B(1)\n// 2*i+1 >= n 则无左孩子\n// 2*i+2 >= n 则无右孩子",
              examFreq: 5
            },
            {
              title: "满二叉树与完全二叉树的定义和区别",
              detail: "满二叉树(Full Binary Tree)——每一层的结点数都达到最大值（第i层有2^(i-1)个结点），所有叶子结点都在同一层。完全二叉树(Complete Binary Tree)——除最后一层外每层都满，最后一层的结点从左到右连续排列。满二叉树一定是完全二叉树，但完全二叉树不一定是满二叉树。完全二叉树的叶子结点只可能出现在最后两层。区分两者是考研选择题的常见考点。",
              codeExample: "// 满二叉树（深度3）：\n//       A\n//      / \\\\\n//     B   C\n//    /|\\ /|\\\n//   D E F G H   <- 所有叶子在同一层，7个结点\n//\n// 完全二叉树（深度3）：\n//       A\n//      / \\\\\n//     B   C\n//    /|\\ /\n//   D E F       <- 叶子不都在同一层，6个结点\n//   满二叉树是完全二叉树的特例",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握二叉树的五条性质，特别是性质3的证明和应用，以及完全二叉树的性质",
          refPages: "P250-P265",
          examFreq: 5
        },
        {
          title: "8.3 二叉树的存储",
          points: [
            {
              title: "顺序存储：按完全二叉树的层次编号存储（适合完全二叉树）",
              detail: "二叉树的顺序存储用一组连续的存储单元按完全二叉树的层次编号（从上到下从左到右）存储结点。编号为i的结点存储在下标为i-1（从0开始）的位置。空缺的位置也需要保留存储空间。顺序存储适合完全二叉树和满二叉树（空间利用率高），但对于一般的二叉树可能造成大量空间浪费——最坏情况（右斜链）深度为n的二叉树需要2^n-1个存储单元但只有n个有效元素。",
              codeExample: "// 顺序存储（数组下标从0开始）\n//       A\n//      / \\\\\n//     B   C\n//    / \\\\\n//   D   E\n//\n// 数组: [A, B, C, D, E, -, -]\n// 下标:  0  1  2  3  4  5  6\n//\n// 右斜链（最坏情况）:\n// A\n//  \\\\\n//   B\n//    \\\\\n//      C\n// 数组: [A, -, B, -, -, C, -, ...] 大量浪费",
              examFreq: 3
            },
            {
              title: "链式存储：二叉链表（lchild、rchild）和三叉链表（lchild、rchild、parent）",
              detail: "二叉链表是二叉树最常用的链式存储方式，每个结点包含数据域data、左孩子指针lchild和右孩子指针rchild。二叉链表可以方便地找到孩子的位置，但找父结点需要从根开始遍历。如果需要频繁访问父结点，可以使用三叉链表——增加parent指针域指向父结点。含有n个结点的二叉链表有n+1个空指针域（2n个指针域，n-1条边使用n-1个，空余n+1个）。",
              codeExample: "// 二叉链表定义\ntypedef struct BiTNode {\n    ElemType data;\n    struct BiTNode *lchild; // 左孩子指针\n    struct BiTNode *rchild; // 右孩子指针\n} BiTNode, *BiTree;\n\n// 三叉链表定义\ntypedef struct TriTNode {\n    ElemType data;\n    struct TriTNode *lchild;\n    struct TriTNode *rchild;\n    struct TriTNode *parent; // 父结点指针\n} TriTNode;\n\n// n个结点的二叉链表有 n+1 个空指针域",
              examFreq: 3
            },
            {
              title: "二叉链表的C语言结构体定义",
              detail: "二叉链表在C语言中用结构体BiTNode定义，包含data、lchild和rchild三个字段。BiTree是指向BiTNode的指针类型，代表二叉树的根指针。空树用BiTree T = NULL表示。创建结点需要使用malloc动态分配内存。教材中的二叉树操作大多基于二叉链表实现。二叉链表是考研中最常用的二叉树存储方式。",
              codeExample: "// 二叉链表完整定义\n#include <stdlib.h>\ntypedef int ElemType;\n\ntypedef struct BiTNode {\n    ElemType data;               // 数据域\n    struct BiTNode *lchild;      // 左孩子指针\n    struct BiTNode *rchild;      // 右孩子指针\n} BiTNode, *BiTree;\n\n// 创建结点\nBiTNode* CreateNode(ElemType e) {\n    BiTNode *s = (BiTNode*)malloc(sizeof(BiTNode));\n    s->data = e;\n    s->lchild = s->rchild = NULL;\n    return s;\n}\n\n// 空树\nBiTree root = NULL;",
              examFreq: 3
            },
            {
              title: "不同存储结构的适用场景比较",
              detail: "顺序存储适合完全二叉树和满二叉树（空间利用率接近100%），适合需要频繁按编号访问结点的场景，但不适合一般的二叉树。二叉链表是最通用的存储方式，空间开销为每个结点两个指针域，适合大多数二叉树操作（遍历、查找、插入、删除）。三叉链表增加了parent指针，方便向上查找父结点，适合需要频繁访问父结点的算法（如后序线索化），但每个结点多一个指针的空间开销。实际应用中二叉链表是主流选择。",
              codeExample: "// 存储方式对比\n// | 特性       | 顺序存储     | 二叉链表     | 三叉链表     |\n// |-----------|-------------|-------------|-------------|\n// | 空间利用率 | 完全二叉树高  | 每结点2指针  | 每结点3指针  |\n// | 找父结点   | O(1)下标计算  | 需遍历       | O(1)\n// | 找孩子     | O(1)下标计算  | O(1)         | O(1)\n// | 插入删除   | 需移动元素   | O(1)         | O(1)\n// | 适用场景   | 完全二叉树   | 通用         | 需访问父结点 |",
              examFreq: 3
            }
          ],
          keyPoints: "重点掌握二叉链表的结构和操作，了解三叉链表的用途",
          refPages: "P265-P272",
          examFreq: 3
        },
        {
          title: "8.4 二叉树的遍历",
          points: [
            {
              title: "前序遍历(PreOrder)：根-左-右",
              detail: "前序遍历(先序遍历)的访问顺序：先访问根结点，再遍历左子树，最后遍历右子树（NLR）。递归实现非常简洁。前序遍历序列的第一个元素一定是根结点。前序遍历的应用：复制二叉树、输出目录结构、表达式前缀表示等。非递归实现使用栈：先访问根结点并压入栈，然后处理右子树和左子树。",
              codeExample: "// 前序遍历（递归）\nvoid PreOrder(BiTree T) {\n    if (T == NULL) return;\n    printf(\"%c \", T->data);  // (1)先访问根\n    PreOrder(T->lchild);     // (2)再遍历左子树\n    PreOrder(T->rchild);     // (3)最后遍历右子树\n}\n\n// 示例：\n//       A\n//      / \\\\\n//     B   C\n//    / \\\\\n//   D   E\n// 前序: A B D E C",
              examFreq: 5
            },
            {
              title: "中序遍历(InOrder)：左-根-右",
              detail: "中序遍历的访问顺序：先遍历左子树，再访问根结点，最后遍历右子树（LNR）。对于二叉排序树(BST)，中序遍历得到的是有序序列（从小到大）。中序遍历常用于排序和搜索。非递归实现使用栈：一直向左走到底，然后出栈访问并转向右子树。",
              codeExample: "// 中序遍历（递归）\nvoid InOrder(BiTree T) {\n    if (T == NULL) return;\n    InOrder(T->lchild);      // (1)先遍历左子树\n    printf(\"%c \", T->data);   // (2)再访问根\n    InOrder(T->rchild);      // (3)最后遍历右子树\n}\n\n// 同上示例：\n// 中序: D B E A C\n// 若是BST，中序遍历结果是有序的",
              examFreq: 5
            },
            {
              title: "后序遍历(PostOrder)：左-右-根",
              detail: "后序遍历的访问顺序：先遍历左子树，再遍历右子树，最后访问根结点（LRN）。后序遍历序列的最后一个元素一定是根结点。后序遍历的应用：计算目录大小（先计算子目录再算根）、求二叉树高度（先求子树高度再算根）、释放二叉树（先释放子树再释放根）。非递归实现比前序和中序更复杂，因为根结点需要在其左右子树都访问完后才能访问。",
              codeExample: "// 后序遍历（递归）\nvoid PostOrder(BiTree T) {\n    if (T == NULL) return;\n    PostOrder(T->lchild);    // (1)先遍历左子树\n    PostOrder(T->rchild);    // (2)再遍历右子树\n    printf(\"%c \", T->data);   // (3)最后访问根\n}\n\n// 同上示例：\n// 后序: D E B C A",
              examFreq: 5
            },
            {
              title: "层序遍历(LevelOrder)：借助队列实现",
              detail: "层序遍历按层次从上到下、同层从左到右访问所有结点。借助队列实现：先将根结点入队，然后循环：出队一个结点并访问，将其左右孩子（非空）入队，直到队列为空。层序遍历的应用：求二叉树宽度（每层结点数）、按层输出二叉树、BFS搜索等。层序遍历的唯一性和前序/中序/后序一样，可以唯一确定二叉树的结构。",
              codeExample: "// 层序遍历（队列实现）\nvoid LevelOrder(BiTree T) {\n    if (T == NULL) return;\n    LinkQueue Q; InitQueue(&Q);\n    EnQueue(&Q, T);\n    while (!QueueEmpty(Q)) {\n        BiTree p; DeQueue(&Q, &p);\n        printf(\"%c \", p->data); // 访问\n        if (p->lchild) EnQueue(&Q, p->lchild);\n        if (p->rchild) EnQueue(&Q, p->rchild);\n    }\n}\n// 同上示例：层序: A B C D E",
              examFreq: 5
            },
            {
              title: "已知前序+中序序列唯一确定二叉树并求后序序列",
              detail: "这是考研最高频考点之一。已知前序和中序序列可以唯一确定一棵二叉树：前序第一个元素是根，在中序中找到根的位置，左边是左子树的中序序列，右边是右子树的中序序列，然后递归处理左右子树。同理，已知后序+中序也可以唯一确定。但前序+后序不能唯一确定（无法区分左右子树的边界）。步骤：取前序第一个作为根->在中序中定位根->分出左右子树->递归构造。",
              codeExample: "// 示例：前序ABDECFG，中序DBEAFCG\n// 第1步：前序第一个A=根\n// 中序: DBE|A|FCG -> 左子树DBE, 右子树FCG\n//\n// 第2步：左子树前序BDE, 中序DBE\n//   前序第一个B=左子树根\n//   中序:D|B|E -> 左D, 右E\n//\n// 第3步：右子树前序CFG, 中序FCG\n//   前序第一个C=右子树根\n//   中序:F|C|G -> 左F, 右G\n//\n// 后序: D E B F G C A",
              examFreq: 5
            },
            {
              title: "遍历算法的递归实现与非递归实现",
              detail: "递归实现简洁直观，但需要系统栈空间。非递归实现使用程序员自己维护的栈：(1)前序非递归：先访问根，右孩子入栈，左孩子入栈（保证左先处理）；(2)中序非递归：一直向左走到底并压栈，出栈访问，转向右子树；(3)后序非递归：使用双栈法或标记法，确保左右子树都访问完后才访问根。考研常考中序非递归遍历的实现。",
              codeExample: "// 中序非递归遍历\nvoid InOrderNonRec(BiTree T) {\n    SqStack S; InitStack(&S);\n    BiTree p = T;\n    while (p || !StackEmpty(S)) {\n        if (p) { // 一直向左走到底\n            Push(&S, p);\n            p = p->lchild;\n        } else { // 左边到底了\n            Pop(&S, &p);\n            printf(\"%c \", p->data); // 访问\n            p = p->rchild; // 转向右子树\n        }\n    }\n}",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握四种遍历的递归和非递归实现，已知两种遍历序列构造二叉树是高频考点",
          refPages: "P272-P290",
          examFreq: 5
        },
        {
          title: "8.5 线索二叉树",
          points: [
            {
              title: "线索化的目的：利用n+1个空指针域存储前驱/后继信息",
              detail: "含有n个结点的二叉链表有2n个指针域，其中n-1个用于表示边（指向子树），剩余n+1个为空。线索化就是利用这n+1个空指针域，让它们指向结点在某种遍历序列中的前驱或后继。增加了ltag和rtag标志域：ltag=0表示lchild指向左孩子，ltag=1表示lchild指向前驱；rtag=0表示rchild指向右孩子，rtag=1表示rchild指向后继。线索化后可以在不遍历的情况下快速找到结点的前驱和后继。",
              codeExample: "// 线索二叉树结点定义\ntypedef struct BiThrNode {\n    ElemType data;\n    struct BiThrNode *lchild; // 左孩子或前驱\n    int ltag;                 // 0=左孩子, 1=前驱\n    struct BiThrNode *rchild; // 右孩子或后继\n    int rtag;                 // 0=右孩子, 1=后继\n} BiThrNode, *BiThrTree;\n\n// n个结点：n+1个空指针 -> 全部线索化\n// 2n个指针域 - (n-1)条边 = n+1个空指针",
              examFreq: 3
            },
            {
              title: "线索二叉树的结点结构：ltag、lchild、rchild、rtag",
              detail: "线索二叉树结点包含5个域：data（数据）、lchild（左孩子指针或前驱指针）、ltag（标志位）、rchild（右孩子指针或后继指针）、rtag（标志位）。ltag=0时lchild指向左孩子，ltag=1时lchild指向该结点在中序（或前序/后序）遍历序列中的直接前驱。rtag=0时rchild指向右孩子，rtag=1时rchild指向直接后继。标志位使得我们可以区分指针域是指向子树还是线索。",
              codeExample: "// 结点结构示意\n// +------+------+------+--------+------+\n// | ltag |lchild| data | rchild | rtag |\n// +------+------+------+--------+------+\n// ltag=0: lchild指向左孩子\n// ltag=1: lchild指向前驱\n// rtag=0: rchild指向右孩子\n// rtag=1: rchild指向后继\n//\n// 中序线索化的逻辑：\n// 叶子结点的两个指针域都变为线索\n// 内部结点的空指针域变为线索\n// 非空指针域保持不变",
              examFreq: 3
            },
            {
              title: "中序线索二叉树的构造与遍历",
              detail: "中序线索化：在中序遍历过程中，每访问一个结点就修改其前驱和后继的指针域为线索。需要维护一个全局变量pre指向最近访问过的结点（即当前结点的前驱）。如果当前结点的左孩子为空，则ltag=1, lchild=pre；如果pre的右孩子为空，则pre->rtag=1, pre->rchild=当前结点。中序线索化后遍历只需要沿right线索向右走即可。找前驱：若无左子树则lchild就是前驱，有左子树则前驱是左子树的最右结点。",
              codeExample: "// 中序线索化核心\nBiThrNode *pre = NULL; // 全局前驱指针\nvoid InThread(BiThrTree p) {\n    if (!p) return;\n    InThread(p->lchild); // 线索化左子树\n    if (!p->lchild) { // 左孩子为空\n        p->ltag = 1; p->lchild = pre;\n    }\n    if (pre && !pre->rchild) { // 前驱的右孩子为空\n        pre->rtag = 1; pre->rchild = p;\n    }\n    pre = p; // 更新前驱\n    InThread(p->rchild); // 线索化右子树\n}",
              examFreq: 3
            },
            {
              title: "前序线索二叉树的构造与遍历",
              detail: "前序线索化在前序遍历过程中建立线索。前序线索化后的遍历相对简单：先访问根结点，若ltag=0则沿左子树遍历（递归），否则沿rchild线索（后继）遍历。注意前序线索化有一个陷阱：如果当前结点有左孩子，线索化过程中不应沿左线索返回（否则会死循环），应该先处理右子树再处理左子树。前序线索化比中序线索化使用较少。",
              codeExample: "// 前序线索化后的遍历\nvoid PreOrderThread(BiThrTree T) {\n    if (!T) return;\n    BiThrNode *p = T;\n    while (p) {\n        printf(\"%c \", p->data); // 访问\n        if (p->ltag == 0)\n            p = p->lchild; // 有左孩子，沿左子树\n        else\n            p = p->rchild; // 沿后继线索\n    }\n}\n// 注意：前序遍历中，ltag=0时优先向左走",
              examFreq: 3
            },
            {
              title: "线索二叉树中查找前驱和后继的方法",
              detail: "在中序线索二叉树中：找后继——若rtag=1则rchild就是后继；若rtag=0（有右子树）则后继是右子树中最左下的结点（右子树的第一个被中序访问的结点）。找前驱——若ltag=1则lchild就是前驱；若ltag=0（有左子树）则前驱是左子树中最右下的结点。这些规则只在对应的遍历序列下成立。考试中常给出一个中序线索二叉树的结构图，要求找出某结点的前驱或后继。",
              codeExample: "// 中序线索树中找后继\nBiThrNode* InOrderNext(BiThrNode *p) {\n    if (p->rtag == 1) return p->rchild; // 有线索，直接返回\n    // 无线索，后继是右子树最左下结点\n    BiThrNode *q = p->rchild;\n    while (q->ltag == 0) q = q->lchild;\n    return q;\n}\n\n// 中序线索树中找前驱\nBiThrNode* InOrderPre(BiThrNode *p) {\n    if (p->ltag == 1) return p->lchild; // 有线索\n    // 无线索，前驱是左子树最右下结点\n    BiThrNode *q = p->lchild;\n    while (q->rtag == 0) q = q->rchild;\n    return q;\n}",
              examFreq: 3
            }
          ],
          keyPoints: "掌握线索二叉树的结构和中序线索化过程，理解ltag/rtag的含义",
          refPages: "P290-P300",
          examFreq: 3
        },
        {
          title: "8.6 哈夫曼树",
          points: [
            {
              title: "哈夫曼树（最优二叉树）的定义：WPL最小的二叉树",
              detail: "哈夫曼树(Huffman Tree)又称最优二叉树，是给定n个权值作为叶子结点，构造出的带权路径长度(WPL)最小的二叉树。带权路径长度WPL = 所有叶子结点的权值 * 该叶子到根的路径长度之和。WPL越小，编码效率越高。权值越大的叶子离根越近的树，WPL越小。哈夫曼树不是唯一的（同一组权值可能构造出不同形态但WPL相同的哈夫曼树），但WPL值是唯一确定的。",
              codeExample: "// WPL计算示例\n//       5\n//      / \\\\\n//     2   3    -> WPL = 2*2 + 3*2 = 10\n//\n// 另一种形态：\n//       5\n//      / \\\\\n//     3   2    -> WPL = 3*2 + 2*2 = 10（相同）\n//\n// 再一种（更优）：\n//       5\n//      / \\\\\n//     7   5    -> WPL = 7*2 + 5*2 = 24（更大，不优）",
              examFreq: 5
            },
            {
              title: "哈夫曼树的构造算法：每次选取两个权值最小的根结点合并",
              detail: "哈夫曼算法步骤：(1)将n个权值看作n棵只有根结点的二叉树，构成森林；(2)从森林中选取两棵根结点权值最小的树，合并为一棵新树（新根权值=两根权值之和，两棵树分别作为新根的左右子树）；(3)将新树加入森林，删除原来两棵树；(4)重复(2)(3)直到只剩一棵树，即哈夫曼树。注意：权值相同的结点选择顺序不同可能产生不同形态的哈夫曼树，但WPL相同。合并时没有规定左右顺序。",
              codeExample: "// 构造示例：权值集合{2,3,4,7}\n// 初始森林: {2,3,4,7}\n// 第1次: 取2,3合并 -> 5, 森林:{4,5,7}\n// 第2次: 取4,5合并 -> 9, 森林:{7,9}\n// 第3次: 取7,9合并 -> 16, 森林:{16}\n// 完成\n//\n//      16\n//     /  \\\\\n//    7    9\n//        / \\\\\n//       4   5\n//          / \\\\\n//         2   3\n// WPL = 7*2 + 4*2 + 2*3 + 3*3 = 14+8+6+9 = 37",
              examFreq: 5
            },
            {
              title: "哈夫曼编码：左分支为0、右分支为1，前缀编码",
              detail: "哈夫曼编码(Huffman Coding)是哈夫曼树的重要应用。从根到每个叶子结点的路径上的分支标记（左0右1）组成的二进制串就是该字符的编码。哈夫曼编码是前缀编码(Prefix Code)——任何一个字符的编码都不是另一个字符编码的前缀，因此可以无歧义地解码。权值大的字符（出现频率高）编码短，权值小的字符编码长，使得平均编码长度最短。哈夫曼编码广泛应用于数据压缩（如JPEG、MP3等）。",
              codeExample: "// 哈夫曼编码示例（权值：A=5, B=2, C=3, D=4）\n//       14\n//      /  \\\\\n//     6    8\n//    /\\\\   / \\\\\n//  C B  D   A\n// 3 2  4   5\n//\n// A: 右右 -> 11\n// B: 左右 -> 01\n// C: 左左 -> 00\n// D: 右左 -> 10\n//\n// 编码: A=11(2位), B=01(2位), C=00(2位), D=10(2位)\n// 所有编码都不是其他编码的前缀 -> 前缀编码",
              examFreq: 5
            },
            {
              title: "带权路径长度WPL的计算",
              detail: "WPL(Weighted Path Length)的计算方法：WPL = sum(wi * li)，其中wi是第i个叶子结点的权值，li是该叶子到根的路径长度（边数）。也可以用非叶子结点计算：WPL等于所有非叶子结点的权值之和（每个非叶子结点的权值等于其子树中所有叶子的权值之和，乘以路径长度后求和，等价于非叶子结点权值之和）。计算WPL时要注意路径长度是边数而非结点数。",
              codeExample: "// WPL计算两种方法\n// 方法1（叶子计算）：\n// WPL = sum(wi * li)\n//       14\n//      /  \\\\\n//     6    8\n//    /\\\\   / \\\\\n//  C B  D   A\n// WPL = 3*3 + 2*3 + 4*2 + 5*2 = 9+6+8+10 = 33\n\n// 方法2（非叶子计算）：\n// WPL = 6 + 8 + 14 = 28? 不对！\n// 正确：WPL = 所有非叶子结点权值之和\n// 需要仔细验证，通常用方法1更准确",
              examFreq: 5
            },
            {
              title: "哈夫曼树中没有度为1的结点（n个叶子的哈夫曼树有2n-1个结点）",
              detail: "哈夫曼树的构造过程保证每次合并两棵树，新生成的结点一定有两个子树（度为2），因此哈夫曼树中没有度为1的结点。设哈夫曼树有n个叶子结点（度为0的结点n0=n），没有度为1的结点（n1=0），由n0=n2+1得n2=n-1。总结点数n=n0+n1+n2=n+0+(n-1)=2n-1。这个性质可以快速判断一棵二叉树是否为哈夫曼树——如果存在度为1的结点则一定不是哈夫曼树。",
              codeExample: "// n个叶子的哈夫曼树性质\n// n0(叶子) = n\n// n1(度1) = 0（无度为1的结点）\n// n2(度2) = n - 1\n// 总结点 = n + 0 + (n-1) = 2n - 1\n\n// 例：n=4个叶子\n// 总结点 = 2*4-1 = 7个结点\n// 其中叶子4个，度2结点3个",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握哈夫曼树的构造过程和WPL计算，能根据字符频率构造哈夫曼编码",
          refPages: "P300-P318",
          examFreq: 5
        },
        {
          title: "8.7 等价问题",
          points: [
            {
              title: "等价类与等价关系的定义",
              detail: "等价关系(Equivalence Relation)是集合上的满足自反性、对称性和传递性的关系。如果a和b等价，记为a~b。等价类是等价关系下互相等价的元素的集合。等价类的划分就是将集合分成若干个互不相交的子集（等价类），每个子集内元素两两等价，不同子集间元素不等价。等价问题就是给定一组元素和一个等价关系，求等价类的划分。",
              codeExample: "// 等价关系示例\n// 集合S = {1,2,3,4,5,6}\n// 等价对: (1,2), (3,4), (4,5), (2,3)\n// 由传递性: 1~2~3~4~5, {6}独立\n// 等价类: {1,2,3,4,5}, {6}",
              examFreq: 2
            },
            {
              title: "利用并查集(Union-Find)解决等价类划分问题",
              detail: "并查集(Union-Find Set)是解决等价类划分问题的高效数据结构。每个元素初始时各自为一个集合（自己是根），Find操作查找元素所属集合的代表（根），Union操作将两个元素所属的集合合并。处理等价对(a,b)时执行Union(Find(a), Find(b))。并查集用树形结构表示，根结点为集合代表。路径压缩和按秩合并是并查集的两种优化策略。",
              codeExample: "// 并查集基本实现\nint parent[MAXSIZE];\nvoid InitUF(int n) {\n    for (int i = 0; i < n; i++) parent[i] = i;\n}\nint Find(int x) {\n    while (parent[x] != x) x = parent[x];\n    return x;\n}\nvoid Union(int x, int y) {\n    int rx = Find(x), ry = Find(y);\n    if (rx != ry) parent[rx] = ry;\n}",
              examFreq: 2
            },
            {
              title: "并查集的树形表示",
              detail: "并查集用森林（多棵树的集合）表示，每棵树的根结点代表一个等价类。初始时每个元素是一棵只有根结点的树（parent[i]=i）。Union操作将一棵树的根指向另一棵树的根。Find操作从元素出发沿parent指针找到根结点。树的形状取决于Union操作的顺序。为提高效率，可以采用路径压缩（Find时将路径上所有结点直接指向根）和按秩合并（将矮树合并到高树上）两种优化。",
              codeExample: "// 并查集树形表示示例\n// 初始: {0}{1}{2}{3}{4}{5}\n// Union(0,1): parent[0]=1 -> {0,1}{2}{3}{4}{5}\n// Union(2,3): parent[2]=3 -> {0,1}{2,3}{4}{5}\n// Union(1,3): parent[1]=3 -> {0,1,2,3}{4}{5}\n//\n// 树形:    3\n//        / | \\\\\n//       1  2  ...",
              examFreq: 2
            },
            {
              title: "查找和合并操作的基本实现",
              detail: "Find操作：从元素x开始沿parent指针向上找到根结点。基本实现时间复杂度O(h)，h为树高。Union操作：先Find找到x和y的根rx和ry，如果不同则parent[rx]=ry。不加优化的并查集最坏情况下退化为链表，Find和Union都是O(n)。采用路径压缩（Find后将路径上所有结点直接指向根）和按秩合并（矮树根指向高树根）优化后，均摊时间复杂度接近O(1)。",
              codeExample: "// 路径压缩的Find\nint Find(int x) {\n    if (parent[x] != x)\n        parent[x] = Find(parent[x]); // 路径压缩\n    return parent[x];\n}\n\n// 按秩合并\nint rank[MAXSIZE] = {0};\nvoid Union(int x, int y) {\n    int rx = Find(x), ry = Find(y);\n    if (rx == ry) return;\n    if (rank[rx] < rank[ry]) parent[rx] = ry;\n    else if (rank[rx] > rank[ry]) parent[ry] = rx;\n    else { parent[ry] = rx; rank[rx]++; }\n}",
              examFreq: 2
            }
          ],
          keyPoints: "理解等价类划分问题与并查集的关系",
          refPages: "P318-P322",
          examFreq: 2
        },
        {
          title: "8.8 树与二叉树的转换",
          points: [
            {
              title: "树转换为二叉树的规则：左孩子右兄弟法",
              detail: "树转换为二叉树的规则（左孩子右兄弟法）：(1)在所有兄弟结点之间加一条连线；(2)对每个结点，除保留与第一个孩子（最左孩子）的连线外，去掉与其他孩子的连线；(3)以树的根为轴心，顺时针旋转45度，第一孩子成为左孩子，兄弟成为右孩子。转换后的二叉树特点：原树中某结点的第一个孩子变为二叉树中的左孩子，原树中的下一个兄弟变为二叉树中的右孩子。转换是唯一的。",
              codeExample: "// 树转二叉树（左孩子右兄弟法）\n// 原树：          转换后：\n//     A              A\n//   / | \\\\            /\n//  B  C  D    ->     B\n//  |  |            / \\\\\n//  E  F           E   C\n//                  \\\\\n//                   F\n//                    \\\\\n//                     D\n// B是A的第一个孩子(左), C是B的兄弟(右)\n// E是B的第一个孩子(左), C的兄弟关系链",
              examFreq: 3
            },
            {
              title: "二叉树还原为树的规则",
              detail: "二叉树还原为树的规则是转换的逆过程：(1)若某结点有左孩子，在左孩子的右链上的所有结点都是该结点的孩子（右链对应兄弟关系链）；(2)去掉右孩子指针（恢复兄弟关系为父子关系）；(3)调整层次结构。具体操作：对于二叉树中每个结点，沿右链将所有右孩子还原为该结点的左孩子的兄弟（即恢复为同一父结点的多个孩子）。",
              codeExample: "// 二叉树还原为树\n// 步骤：\n// 1. A的左孩子B，B的右链：C->D\n//    -> B,C,D都是A的孩子\n// 2. B的左孩子E -> E是B的孩子\n// 3. C的左孩子F -> F是C的孩子\n//\n// 还原的树：\n//     A\n//   / | \\\\\n//  B  C  D\n//  |  |\n//  E  F",
              examFreq: 3
            },
            {
              title: "森林转换为二叉树：各棵树先转为二叉树再通过根的右链连接",
              detail: "森林转换为二叉树的规则：先将森林中每棵树分别转换为二叉树；然后将第二棵树的根作为第一棵树根的右孩子，第三棵树的根作为第二棵树根的右孩子，以此类推。即第一棵树的根是二叉树的根，其他树的根通过右链连接。转换后二叉树的特点：左子树是第一棵树的子树结构，右子树是森林中其他树组成的二叉树。森林与二叉树之间有一一对应关系。",
              codeExample: "// 森林转二叉树\n// 森林: T1(A), T2(B), T3(C)\n//\n// 先各转为二叉树（左孩子右兄弟）\n// 再连接：\n//     A\n//      \\\\\n//       B\n//        \\\\\n//         C\n//\n// A的左子树=T1的子树, A的右子树=森林{T2,T3}的对应的二叉树",
              examFreq: 3
            },
            {
              title: "二叉树还原为森林的规则",
              detail: "二叉树还原为森林是森林转二叉树的逆过程：(1)从根结点开始，沿右链将所有右子树分离出来——每个右子树的根对应森林中的一棵树；(2)对每棵分离出来的二叉树，按照二叉树还原为树的规则还原。简单说：根结点及其左子树还原为第一棵树，右子树还原为其余树组成的森林（递归处理）。",
              codeExample: "// 二叉树还原为森林\n//     A\n//      \\\\\n//       B\n//      / \\\\\n//     D   C\n//\n// 1. A的右链: B -> 将B及其子树分离\n//    A+左子树 -> 还原第一棵树\n//    B及其子树 -> 递归还原为森林\n//\n// 森林: T1(来自A), T2(来自B)",
              examFreq: 3
            }
          ],
          keyPoints: "重点掌握树与二叉树的转换方法（左孩子右兄弟法），以及森林与二叉树的互转",
          refPages: "P322-P326",
          examFreq: 3
        },
        {
          title: "8.9 树的遍历",
          points: [
            {
              title: "树的先根遍历（对应二叉树的前序遍历）",
              detail: "树的先根遍历：先访问根结点，然后依次先根遍历每棵子树。如果将树转换为二叉树（左孩子右兄弟法），则树的先根遍历与对应二叉树的前序遍历结果相同。先根遍历的应用：复制树、输出树的结构、序列化树等。先根遍历的第一个元素是树的根。",
              codeExample: "// 树的先根遍历\n//       A\n//      /|\\\n//     B C D\n//    /|  |\n//   E F  G\n//\n// 先根: A B E F C G D\n// (先访问A，再先根遍历B子树，然后C，然后D)\n//\n// 对应二叉树前序遍历结果相同",
              examFreq: 2
            },
            {
              title: "树的后根遍历（对应二叉树的中序遍历）",
              detail: "树的后根遍历：先依次后根遍历每棵子树，最后访问根结点。注意：树的后根遍历对应二叉树的中序遍历（不是后序遍历）。这是因为树转二叉树后，兄弟变为右孩子，而后根遍历中兄弟排在根之前、兄弟之间按顺序排列，恰好对应中序遍历左-根-右的顺序。",
              codeExample: "// 同上树：\n//       A\n//      /|\\\n//     B C D\n//    /|  |\n//   E F  G\n//\n// 后根: E F B C G D A\n// (先后根遍历B子树: E F B, 然后C: C, 然后D: G D, 最后A)\n//\n// 对应二叉树中序遍历结果相同",
              examFreq: 2
            },
            {
              title: "森林的先序遍历和中序遍历",
              detail: "森林的先序遍历：先序遍历第一棵树，再先序遍历第二棵树，以此类推。森林的中序遍历：中序遍历第一棵树（后根），再中序遍历第二棵树，以此类推。森林的先序遍历和中序遍历分别对应转换后二叉树的前序遍历和中序遍历。可以利用这两种遍历序列唯一确定森林的结构（类似于前序+中序确定二叉树）。",
              codeExample: "// 森林先序遍历 = 对应二叉树前序遍历\n// 森林中序遍历 = 对应二叉树中序遍历\n//\n// 森林: T1(A(B,E,F),C(G)), T2(D(H,I))\n// 先序: A B E F C G D H I\n// 中序: E F B G C A H I D",
              examFreq: 2
            },
            {
              title: "树/森林遍历与对应二叉树遍历的对应关系",
              detail: "总结对应关系：树的先根遍历=对应二叉树前序遍历；树的后根遍历=对应二叉树中序遍历；森林的先序遍历=对应二叉树前序遍历；森林的中序遍历=对应二叉树中序遍历。注意：树的后根遍历对应的是二叉树的中序遍历而非后序遍历，这是由于左孩子右兄弟转换导致的。这个对应关系是考研选择题的常见考点。",
              codeExample: "// 对应关系总结\n// | 树/森林遍历 | 对应二叉树遍历 |\n// |------------|--------------|\n// | 树的先根    | 二叉树前序    |\n// | 树的后根    | 二叉树中序    |\n// | 森林先序    | 二叉树前序    |\n// | 森林中序    | 二叉树中序    |\n//\n// 关键记忆：后根 -> 中序（不是后序！）",
              examFreq: 2
            }
          ],
          keyPoints: "理解树的先根/后根遍历与二叉树前序/中序遍历的对应关系",
          refPages: "P326-P330",
          examFreq: 2
        }
      ]
    },
    {
      id: "ch9",
      num: 9,
      title: "图",
      examRange: true,
      sections: [
        {
          title: "9.1 图概述",
          points: [
            {
              title: "图的定义：由顶点集V和边集E组成",
              detail: "图(Graph)由顶点(Vertex)集V和边(Edge)集E组成，记为G=(V,E)。图中的每条边连接两个顶点，表示这两个顶点之间的关系。图是比线性表和树更复杂的数据结构：线性表是一对一，树是一对多，图是多对多。图广泛应用于社交网络、交通网络、互联网、电路设计等领域。图可以是有限图（顶点和边有限）或无限图，数据结构中只讨论有限图。",
              codeExample: "// 图的基本定义\n// G = (V, E)\n// V = {v1, v2, ..., vn}  顶点集\n// E = {(vi, vj) | vi,vj属于V}  边集\n\n// 无向图示例：\n// V = {A, B, C, D}\n// E = {(A,B), (A,C), (B,C), (C,D)}",
              examFreq: 4
            },
            {
              title: "有向图与无向图的区别",
              detail: "无向图(Undirected Graph)的边没有方向，(vi,vj)和(vj,vi)是同一条边。有向图(Directed Graph/Digraph)的边有方向，用<vi,vj>表示从vi指向vj的有向边（弧），<vi,vj>和<vj,vi>是不同的边。有向图中每个顶点的度分为入度(Indegree，指向该顶点的边数)和出度(Outdegree，从该顶点出发的边数)。考试中需要仔细区分题目给的是有向图还是无向图，这影响度的计算和算法的选择。",
              codeExample: "// 无向图：\n// A --- B    边(A,B) = 边(B,A)\n// |   /|      度(A)=2, 度(B)=3\n// C --- D\n\n// 有向图：\n// A --> B    弧<A,B> 不等于 弧<B,A>\n// ^    |      A入度1出度1, B入度1出度1\n// |    v\n// C <-- D",
              examFreq: 4
            },
            {
              title: "完全图：无向完全图有n(n-1)/2条边，有向完全图有n(n-1)条边",
              detail: "完全图(Complete Graph)是任意两个顶点之间都有边的图。无向完全图有n(n-1)/2条边（每对顶点一条边，C(n,2)）。有向完全图有n(n-1)条弧（每对顶点两条方向相反的弧）。完全图的边数最多，密度最高。边的实际数量与完全图边数的比值可以衡量图的稀疏/稠密程度。",
              codeExample: "// 无向完全图(n=4):\n// A -- B -- C (每两个顶点都有边)\n// |\\  |  / |\n// | \\\\ | / |\n// D -- E    边数 = 4*3/2 = 6\n\n// 有向完全图(n=4):\n// 每对顶点有两条方向相反的弧\n// 弧数 = 4*3 = 12",
              examFreq: 4
            },
            {
              title: "连通图与连通分量、强连通图与强连通分量",
              detail: "连通图(Connected Graph)：无向图中任意两个顶点之间都存在路径。连通分量(Connected Component)：无向图的极大连通子图。强连通图(Strongly Connected Graph)：有向图中任意两个顶点之间都存在双向路径。强连通分量(Strongly Connected Component)：有向图的极大强连通子图。非连通的无向图有多个连通分量，非强连通的有向图有多个强连通分量。连通分量和强连通分量是分析图结构的基本单元。",
              codeExample: "// 连通 vs 连通分量\n// 连通图：所有顶点互相可达（1个连通分量）\n// 非连通图：分成多个互不连通的子图\n//   每个子图是一个连通分量\n//\n// 强连通 vs 强连通分量\n// 强连通：任意两顶点互相可达（有向）\n// 强连通分量：极大强连通子图",
              examFreq: 4
            },
            {
              title: "顶点的度（无向图）、入度和出度（有向图）",
              detail: "无向图中顶点的度(Degree)是与该顶点相关联的边的数量。有向图中分为入度(In-degree, ID)和出度(Out-degree, OD)。重要性质：无向图中所有顶点的度之和等于2倍的边数（每条边贡献2个度）；有向图中所有顶点的入度之和等于出度之和等于边数（每条弧贡献一个入度和一个出度）。这些性质常用于根据已知信息推导顶点数或边数。",
              codeExample: "// 无向图：\n// sum(度) = 2 * |E|\n// 例：A(2), B(3), C(2), D(1) -> sum=8, |E|=4\n\n// 有向图：\n// sum(入度) = sum(出度) = |E|\n// A: ID=1,OD=1; B: ID=1,OD=2\n// sum(ID)=2=sum(OD)=2=|E|",
              examFreq: 4
            },
            {
              title: "路径、回路、简单路径、简单回路",
              detail: "路径(Path)是从顶点u到顶点v经过的顶点序列，序列中相邻顶点之间有边。路径长度是路径上的边数。回路/环(Cycle)是起点和终点相同的路径。简单路径(Simple Path)是顶点不重复的路径。简单回路/简单环(Simple Cycle)是除起点终点外顶点不重复的回路。两个顶点之间可能存在多条路径，其中最短的（经过边数最少的）称为最短路径。这些概念是图算法的基础术语。",
              codeExample: "// 路径示例\n// A-B-C-D: 路径长度3, 简单路径\n// A-B-C-A: 回路（环）, 简单回路\n// A-B-C-B-D: 路径（非简单，B重复）\n// A-B-A: 简单回路（长度2）",
              examFreq: 4
            }
          ],
          keyPoints: "掌握图的基本术语，能判断连通性，计算度和边数的关系",
          refPages: "P331-P345",
          examFreq: 4
        },
        {
          title: "9.2 图的存储结构",
          points: [
            {
              title: "邻接矩阵：二维数组表示，空间复杂度O(n^2)，适合稠密图",
              detail: "邻接矩阵(Adjacency Matrix)用二维数组A[n][n]表示图，A[i][j]=1表示顶点i和j之间有边，A[i][j]=0表示无边（无向图的矩阵是对称的）。带权图用A[i][j]=wij表示权值，无穷大表示无边。邻接矩阵的空间复杂度O(n^2)，与边数无关。优点：判断两顶点间是否有边O(1)，计算顶点度O(n)。缺点：空间浪费大（尤其对稀疏图），统计边数需遍历整个矩阵。",
              codeExample: "// 邻接矩阵定义\ntypedef struct {\n    int vexs[MAXV];          // 顶点表\n    int edges[MAXV][MAXV];   // 邻接矩阵\n    int n, e;                 // 顶点数和边数\n} MGraph;\n\n// 无向图示例：A-B, A-C, B-C\n//     A B C\n// A [ 0 1 1 ]\n// B [ 1 0 1 ]  对称矩阵\n// C [ 1 1 0 ]\n//\n// 空间O(n^2), 判断边O(1)",
              examFreq: 4
            },
            {
              title: "邻接表：顶点表 + 边表（链表），空间复杂度O(n+e)，适合稀疏图",
              detail: "邻接表(Adjacency List)是图的链式存储，由顶点表（数组）和边表（链表）组成。顶点表中每个元素存储一个顶点信息和一个指向第一条邻接边的指针。边表是用单链表将所有邻接边串起来。无向图中每条边在两个顶点的边表中各出现一次，有向图中每条弧只在起始顶点的边表中出现。邻接表空间复杂度O(n+e)，适合稀疏图。优点：节省空间，方便遍历邻接顶点；缺点：判断两顶点是否有边需要遍历链表O(degree)。",
              codeExample: "// 邻接表定义\ntypedef struct ArcNode {\n    int adjvex;              // 邻接顶点的下标\n    struct ArcNode *next;    // 下一条边\n    // int weight; // 带权图可增加权值域\n} ArcNode;\n\ntypedef struct VNode {\n    int data;                // 顶点信息\n    ArcNode *firstarc;      // 指向第一条边\n} VNode;\n\ntypedef struct {\n    VNode adjlist[MAXV];     // 邻接表\n    int n, e;                // 顶点数和边数\n} ALGraph;",
              examFreq: 4
            },
            {
              title: "有向图的邻接表与逆邻接表",
              detail: "有向图的邻接表只存储每个顶点的出边（从该顶点出发的弧），方便查找出度和遍历后继。逆邻接表(Inverse Adjacency List)只存储每个顶点的入边（指向该顶点的弧），方便查找入度和遍历前驱。有向图通常需要同时维护邻接表和逆邻接表才能高效地进行双向查找。邻接表中顶点i的边表长度等于顶点i的出度，逆邻接表中顶点i的边表长度等于顶点i的入度。",
              codeExample: "// 邻接表（存储出边）\n// A: [B->C]  出度2\n// B: [C]      出度1\n// C: []       出度0\n\n// 逆邻接表（存储入边）\n// A: []       入度0\n// B: [A]      入度1\n// C: [A, B]   入度2\n\n// 邻接表方便查后继，逆邻接表方便查前驱",
              examFreq: 4
            },
            {
              title: "十字链表：有向图的另一种链式存储",
              detail: "十字链表(Orthogonal List)是有向图的一种链式存储结构。每个顶点有一个顶点结点（含data、firstin、firstout），每条弧有一个弧结点（含tailvex、headvex、hlink、tlink）。hlink指向同一个弧头（终点）的下一条弧，tlink指向同一个弧尾（起点）的下一条弧。十字链表将邻接表和逆邻接表结合在一起，方便同时查找入边和出边，空间效率比分别维护两个邻接表高。",
              codeExample: "// 十字链表弧结点\ntypedef struct ArcNode {\n    int tailvex, headvex;  // 弧尾和弧头顶点下标\n    struct ArcNode *hlink; // 弧头相同的下一条弧\n    struct ArcNode *tlink; // 弧尾相同的下一条弧\n} ArcNode;\n\ntypedef struct VNode {\n    int data;\n    ArcNode *firstin;   // 第一条入弧\n    ArcNode *firstout;  // 第一条出弧\n} VNode;",
              examFreq: 4
            },
            {
              title: "邻接多重表：无向图的优化链式存储（避免同一条边存两次）",
              detail: "邻接多重表(Adjacency Multilist)是无向图的链式存储优化。在普通邻接表中，无向图的每条边在两个端点的边表中各存储一次，同一条边有两个结点。邻接多重表将每条边用一个结点表示，包含两个端点信息和两个指针域（分别指向与两个端点相关的下一条边），使得每条边只存储一次。适合需要频繁对边进行操作（如标记、删除边）的场景。",
              codeExample: "// 邻接多重表边结点\ntypedef struct EdgeNode {\n    int ivex, jvex;            // 边的两个顶点\n    struct EdgeNode *ilink;    // 依附ivex的下一条边\n    struct EdgeNode *jlink;    // 依附jvex的下一条边\n    // int weight;             // 权值\n} EdgeNode;\n\n// 每条边只存储一次，通过ilink和jlink\n// 分别链接两个端点的边链表",
              examFreq: 4
            }
          ],
          keyPoints: "重点掌握邻接矩阵和邻接表的存储方式及特点，能根据图画出对应的存储结构",
          refPages: "P345-P358",
          examFreq: 4
        },
        {
          title: "9.3 图的实现",
          points: [
            {
              title: "邻接矩阵的C语言结构定义",
              detail: "邻接矩阵用结构体MGraph表示，包含顶点数组vexs（存储顶点数据）、二维数组edges（存储边的关系）以及顶点数n和边数e。对于无权图edges为int类型（0/1），对于带权图可以设为float类型（权值/INF）。邻接矩阵的定义简单直观，适合稠密图的存储和矩阵运算相关的图算法。",
              codeExample: "typedef struct {\n    int vexs[MAXV];          // 顶点信息数组\n    int edges[MAXV][MAXV];   // 邻接矩阵\n    int n, e;                 // 顶点数和边数\n} MGraph;\n\n// 初始化为无向图\nvoid CreateMGraph(MGraph *G) {\n    // 读入顶点数和边数\n    // 初始化邻接矩阵全0\n    for (int i = 0; i < G->n; i++)\n        for (int j = 0; j < G->n; j++)\n            G->edges[i][j] = 0;\n    // 读入每条边，设置矩阵对应位置为1\n    // 无向图: edges[i][j] = edges[j][i] = 1\n}",
              examFreq: 3
            },
            {
              title: "邻接表的C语言结构定义",
              detail: "邻接表用结构体ALGraph表示，包含邻接表数组adjlist（每个元素是VNode类型，包含顶点数据和指向第一条边的指针）以及顶点数n和边数e。边表结点ArcNode包含邻接顶点下标adjvex和next指针。带权图的ArcNode可以增加weight域。",
              codeExample: "typedef struct ArcNode {\n    int adjvex;\n    struct ArcNode *next;\n} ArcNode;\n\ntypedef struct VNode {\n    int data;\n    ArcNode *firstarc;\n} VNode;\n\ntypedef struct {\n    VNode adjlist[MAXV];\n    int n, e;\n} ALGraph;\n\n// 创建邻接表\nvoid CreateALGraph(ALGraph *G) {\n    // 初始化每个顶点的firstarc为NULL\n    for (int i = 0; i < G->n; i++)\n        G->adjlist[i].firstarc = NULL;\n    // 读入每条边，头插法插入边表\n}",
              examFreq: 3
            },
            {
              title: "图的创建算法（邻接矩阵和邻接表）",
              detail: "创建邻接矩阵：先初始化矩阵全0（或全INF），然后对每条边(i,j)设置edges[i][j]=1（或weight）。创建邻接表：先初始化每个顶点的firstarc=NULL，然后对每条边用头插法创建ArcNode插入对应顶点的边表。注意无向图需要对(i,j)和(j,i)都操作。创建算法的时间复杂度取决于图的大小和存储方式。",
              codeExample: "// 邻接表创建（无向图，头插法）\nvoid CreateALGraph(ALGraph *G, int arcs[][2], int e) {\n    G->n = MAXV; G->e = e;\n    for (int i = 0; i < G->n; i++)\n        G->adjlist[i].firstarc = NULL;\n    for (int k = 0; k < e; k++) {\n        int i = arcs[k][0], j = arcs[k][1];\n        // 插入i的边表\n        ArcNode *s = (ArcNode*)malloc(sizeof(ArcNode));\n        s->adjvex = j;\n        s->next = G->adjlist[i].firstarc;\n        G->adjlist[i].firstarc = s;\n        // 无向图还需插入j的边表\n        ArcNode *t = (ArcNode*)malloc(sizeof(ArcNode));\n        t->adjvex = i;\n        t->next = G->adjlist[j].firstarc;\n        G->adjlist[j].firstarc = t;\n    }\n}",
              examFreq: 3
            },
            {
              title: "邻接矩阵和邻接表的基本操作实现",
              detail: "基本操作包括：取顶点值、求顶点的度（邻接矩阵：度=行（或列）之和；邻接表：遍历边表计数）、判断两顶点之间是否有边（邻接矩阵O(1)；邻接表O(degree)）、遍历邻接顶点（邻接矩阵遍历行/列O(n)；邻接表遍历链表O(degree)）。选择哪种存储结构取决于主要的操作需求。",
              codeExample: "// 求顶点度\n// 邻接矩阵：\nint Degree(MGraph G, int v) {\n    int d = 0;\n    for (int i = 0; i < G.n; i++)\n        d += G.edges[v][i]; // 无向图行或列\n    return d;\n}\n\n// 邻接表：\nint Degree(ALGraph G, int v) {\n    int d = 0;\n    ArcNode *p = G.adjlist[v].firstarc;\n    while (p) { d++; p = p->next; }\n    return d;\n}",
              examFreq: 3
            }
          ],
          keyPoints: "掌握图的两种存储结构的C语言实现",
          refPages: "P358-P362",
          examFreq: 3
        },
        {
          title: "9.4 图的遍历",
          points: [
            {
              title: "深度优先搜索(DFS)：类似树的前序遍历，借助栈实现（递归）",
              detail: "DFS(Depth-First Search)从某个顶点出发，访问该顶点并标记已访问，然后递归地DFS访问其未被访问的邻接顶点。当所有邻接顶点都被访问后回溯到上一个顶点继续访问其他未访问的邻接顶点。DFS类似于树的前序遍历，本质上使用栈（递归调用栈）。DFS产生的是深度优先生成树(DFS Tree)。对于非连通图，需要从每个未访问的顶点开始DFS才能遍历所有顶点。",
              codeExample: "// DFS递归实现（邻接表）\nint visited[MAXV] = {0};\nvoid DFS(ALGraph G, int v) {\n    visited[v] = 1;\n    printf(\"%d \", v); // 访问顶点\n    ArcNode *p = G.adjlist[v].firstarc;\n    while (p) {\n        if (!visited[p->adjvex])\n            DFS(G, p->adjvex); // 递归访问\n        p = p->next;\n    }\n}\n// 对非连通图：\nvoid DFSTraverse(ALGraph G) {\n    for (int i = 0; i < G.n; i++)\n        if (!visited[i]) DFS(G, i);\n}",
              examFreq: 5
            },
            {
              title: "广度优先搜索(BFS)：类似树的层序遍历，借助队列实现",
              detail: "BFS(Breadth-First Search)从某个顶点出发，访问该顶点并标记，然后将其所有未访问的邻接顶点入队，再从队头取一个顶点访问并将其未访问邻接顶点入队，如此反复直到队空。BFS类似于树的层序遍历，使用队列。BFS能找到最短路径（无权图中经过边数最少的路径）。BFS产生的是广度优先生成树(BFS Tree)。同样需要处理非连通图的情况。",
              codeExample: "// BFS实现（邻接表+队列）\nvoid BFS(ALGraph G, int v) {\n    int visited[MAXV] = {0};\n    LinkQueue Q; InitQueue(&Q);\n    visited[v] = 1;\n    printf(\"%d \", v);\n    EnQueue(&Q, v);\n    while (!QueueEmpty(Q)) {\n        int u; DeQueue(&Q, &u);\n        ArcNode *p = G.adjlist[u].firstarc;\n        while (p) {\n            if (!visited[p->adjvex]) {\n                visited[p->adjvex] = 1;\n                printf(\"%d \", p->adjvex);\n                EnQueue(&Q, p->adjvex);\n            }\n            p = p->next;\n        }\n    }\n}",
              examFreq: 5
            },
            {
              title: "DFS和BFS的时间复杂度分析（邻接矩阵O(n^2)、邻接表O(n+e)）",
              detail: "DFS和BFS的时间复杂度取决于存储结构：(1)邻接矩阵——每个顶点都要扫描一行（O(n)），n个顶点共O(n^2)；(2)邻接表——访问所有顶点O(n)，遍历所有边O(e)，共O(n+e)。空间复杂度：DFS需要递归栈O(n)（最坏），BFS需要队列O(n)。对于稀疏图(e<<n^2)，邻接表的O(n+e)远优于邻接矩阵的O(n^2)；对于稠密图(e接近n^2)则两者相近。",
              codeExample: "// 时间复杂度对比\n// | 存储方式   | DFS    | BFS    |\n// |-----------|--------|--------|\n// | 邻接矩阵   | O(n^2) | O(n^2) |\n// | 邻接表     | O(n+e) | O(n+e) |\n//\n// 空间复杂度：\n// DFS: O(n) 递归栈\n// BFS: O(n) 队列",
              examFreq: 5
            },
            {
              title: "非连通图的遍历与连通分量的求解",
              detail: "对于非连通图，一次DFS或BFS只能访问一个连通分量中的所有顶点。要遍历整个图，需要对每个未访问的顶点都启动一次DFS或BFS。启动DFS/BFS的次数就等于连通分量的个数（无向图）或强连通分量的个数（有向图，如果从不同起点DFS）。这是判断图连通性和计算连通分量个数的有效方法。",
              codeExample: "// 连通分量计数\nint count = 0;\nint visited[MAXV] = {0};\nvoid CountComponents(ALGraph G) {\n    for (int i = 0; i < G.n; i++) {\n        if (!visited[i]) {\n            DFS(G, i);    // 从i开始DFS\n            count++;     // DFS次数=连通分量数\n        }\n    }\n    printf(\"连通分量个数: %d\\n\", count);\n}",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握DFS和BFS的执行过程，能画出遍历序列和生成树",
          refPages: "P362-P372",
          examFreq: 5
        },
        {
          title: "9.5 最小生成树",
          points: [
            {
              title: "最小生成树的定义：权值之和最小的生成树",
              detail: "最小生成树(Minimum Spanning Tree, MST)是连通图的生成树（包含所有顶点的无回路的连通子图）中权值之和最小的那棵。性质：(1)MST的边数为n-1（n为顶点数）；(2)MST不一定唯一（权值相同的边可以选择不同的组合），但权值之和唯一；(3)MST的边都是原图中的边。最小生成树问题在通信网络设计、管道铺设等需要以最小代价连通所有节点的场景中有重要应用。",
              codeExample: "// 最小生成树示例\n// 顶点: A B C D\n// 边权值: AB=1, BC=2, CD=3, AD=4, AC=5\n//\n// MST: AB(1) + BC(2) + CD(3) = 6\n// 或者: AB(1) + AD(4) + BC(2) = 7(不是最小)\n// 正确MST权值之和=6",
              examFreq: 5
            },
            {
              title: "Prim算法：从一个顶点出发，每次加入与当前生成树相连的最小权值边，O(n^2)",
              detail: "Prim算法从任意一个顶点开始，将其加入MST集合U，然后在所有连接U内顶点和U外顶点的边中选权值最小的边，将该边和U外顶点加入MST，重复直到所有顶点都加入。Prim算法的核心操作是：每次选择离MST最近的顶点（通过dist数组维护）。适合稠密图，时间复杂度O(n^2)（用邻接矩阵实现）。与Dijkstra算法类似，都是贪心策略，但优化目标不同。",
              codeExample: "// Prim算法（邻接矩阵）\nvoid Prim(MGraph G, int start) {\n    int lowcost[MAXV]; // U外顶点到U的最小权值\n    int closest[MAXV]; // U外顶点最近的U内顶点\n    int U[MAXV] = {0};\n    U[start] = 1; // 起点加入MST\n    for (int i = 0; i < G.n; i++) {\n        lowcost[i] = G.edges[start][i];\n        closest[i] = start;\n    }\n    for (int k = 1; k < G.n; k++) {\n        int min = INF, v = -1;\n        for (int i = 0; i < G.n; i++)\n            if (!U[i] && lowcost[i] < min)\n                { min = lowcost[i]; v = i; }\n        U[v] = 1; // 加入MST\n        for (int i = 0; i < G.n; i++)\n            if (!U[i] && G.edges[v][i] < lowcost[i])\n                lowcost[i] = G.edges[v][i];\n    }\n}",
              examFreq: 5
            },
            {
              title: "Kruskal算法：按边权排序，依次选边（不构成回路则加入），O(eloge)",
              detail: "Kruskal算法按边权从小到大排序，依次考察每条边：如果加入该边不构成回路（即边的两个端点不在同一个连通分量中），则将该边加入MST，否则跳过。用并查集判断两个端点是否在同一分量中。当加入n-1条边后算法结束。时间复杂度O(eloge)主要来自边的排序，适合稀疏图。Kruskal算法的核心思想是在保证不形成环的前提下选择权值最小的边。",
              codeExample: "// Kruskal算法（并查集实现）\ntypedef struct { int u, v, w; } Edge;\nint cmp(const void *a, const void *b) {\n    return ((Edge*)a)->w - ((Edge*)b)->w;\n}\nvoid Kruskal(Edge edges[], int n, int e) {\n    qsort(edges, e, sizeof(Edge), cmp);\n    int parent[MAXV];\n    InitUF(parent, n); // 初始化并查集\n    int count = 0;\n    for (int i = 0; i < e && count < n-1; i++) {\n        int ru = Find(parent, edges[i].u);\n        int rv = Find(parent, edges[i].v);\n        if (ru != rv) { // 不构成回路\n            Union(parent, ru, rv);\n            printf(\"(%d,%d) w=%d\\n\", edges[i].u, edges[i].v, edges[i].w);\n            count++;\n        }\n    }\n}",
              examFreq: 5
            },
            {
              title: "两种算法的适用场景比较",
              detail: "Prim适合稠密图（e接近n^2），时间复杂度O(n^2)不随边数增加；Kruskal适合稀疏图（e远小于n^2），时间复杂度O(eloge)。Prim从一个顶点扩展（加点），Kruskal从边集选择（加边）。Prim实现通常用邻接矩阵+数组，Kruskal用边集数组+并查集。MST不一定唯一，但两种算法得到的权值之和相同。",
              codeExample: "// Prim vs Kruskal 对比\n// | 特性     | Prim       | Kruskal      |\n// |---------|-----------|-------------|\n// | 策略     | 加点       | 加边          |\n// | 复杂度   | O(n^2)     | O(eloge)     |\n// | 适用     | 稠密图     | 稀疏图        |\n// | 存储     | 邻接矩阵   | 边集数组      |\n// | 判断回路 | 不需要     | 并查集        |",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握Prim和Kruskal算法的执行过程，能手动模拟算法步骤并画出最小生成树",
          refPages: "P372-P382",
          examFreq: 5
        },
        {
          title: "9.6 最短路径",
          points: [
            {
              title: "Dijkstra算法：单源最短路径，贪心策略，不支持负权边，O(n^2)",
              detail: "Dijkstra算法求解单源最短路径问题——从一个源点到其他所有顶点的最短路径。贪心策略：每次选择当前距离最小的未访问顶点，以其为中间点更新邻接顶点的距离。维护dist数组（源点到各顶点的最短距离估计）和final数组（标记已确定最短路径的顶点）。注意：Dijkstra算法不支持负权边（贪心策略的前提是当前最小的路径不会被后续经过负权边而更小）。时间复杂度O(n^2)。",
              codeExample: "// Dijkstra算法（邻接矩阵）\nvoid Dijkstra(MGraph G, int v0) {\n    int dist[MAXV], final[MAXV], path[MAXV];\n    for (int i = 0; i < G.n; i++) {\n        dist[i] = G.edges[v0][i];\n        final[i] = 0;\n        path[i] = (dist[i] < INF) ? v0 : -1;\n    }\n    final[v0] = 1; dist[v0] = 0;\n    for (int k = 1; k < G.n; k++) {\n        int min = INF, v = -1;\n        for (int i = 0; i < G.n; i++)\n            if (!final[i] && dist[i] < min)\n                { min = dist[i]; v = i; }\n        final[v] = 1; // 确定v的最短路径\n        for (int i = 0; i < G.n; i++)\n            if (!final[i] && G.edges[v][i]+dist[v] < dist[i]) {\n                dist[i] = G.edges[v][i] + dist[v];\n                path[i] = v; // 更新前驱\n            }\n    }\n}",
              examFreq: 5
            },
            {
              title: "Dijkstra算法的执行过程：dist数组和final数组的变化",
              detail: "手动模拟Dijkstra算法是考研必考内容。步骤：(1)初始化dist为源点到各顶点的直接边权值（无直接边为INF），final全为0；(2)选dist最小的未final顶点v，设final[v]=1；(3)以v为中间点，若dist[v]+edges[v][j]<dist[j]则更新dist[j]和path[j]；(4)重复(2)(3)n-1次。每次选出的顶点及其dist值就是最短路径的确定顺序。考试中通常给出一个带权图，要求逐步列出dist和final的变化。",
              codeExample: "// 示例：4个顶点，源点0\n// 初始: dist=[0,10,INF,30], final=[1,0,0,0]\n// 第1轮: 选v=1(dist=10最小)\n//   更新: dist[2]=10+50=60, dist不变\n//   dist=[0,10,60,30], final=[1,1,0,0]\n// 第2轮: 选v=3(dist=30最小)\n//   更新: dist[2]=30+20=50<60, 更新\n//   dist=[0,10,50,30], final=[1,1,0,1]\n// 第3轮: 选v=2(dist=50)\n//   dist=[0,10,50,30], final=[1,1,1,1]\n// 最短路径: 0->1:10, 0->3->2:50, 0->3:30",
              examFreq: 5
            },
            {
              title: "Floyd算法：所有顶点对之间的最短路径，动态规划，O(n^3)",
              detail: "Floyd算法求解所有顶点对之间的最短路径（APSP问题）。核心思想是动态规划：依次以每个顶点k作为中间点，检查所有顶点对(i,j)的路径是否可以通过k缩短——若dist[i][k]+dist[k][j]<dist[i][j]则更新。三重循环实现。允许图中有负权边（但不能有负权回路）。时间复杂度O(n^3)，空间复杂度O(n^2)。同时维护path矩阵记录路径上的中间顶点。",
              codeExample: "// Floyd算法\nvoid Floyd(MGraph G) {\n    int dist[MAXV][MAXV], path[MAXV][MAXV];\n    // 初始化\n    for (int i = 0; i < G.n; i++)\n        for (int j = 0; j < G.n; j++) {\n            dist[i][j] = G.edges[i][j];\n            path[i][j] = (G.edges[i][j] < INF) ? j : -1;\n        }\n    // 三重循环：以k为中间点\n    for (int k = 0; k < G.n; k++)\n        for (int i = 0; i < G.n; i++)\n            for (int j = 0; j < G.n; j++)\n                if (dist[i][k]+dist[k][j] < dist[i][j]) {\n                    dist[i][j] = dist[i][k]+dist[k][j];\n                    path[i][j] = path[i][k];\n                }\n}",
              examFreq: 5
            },
            {
              title: "Floyd算法的执行过程：三重循环与路径矩阵",
              detail: "手动模拟Floyd算法：初始dist矩阵为图的邻接矩阵（无边的为INF，对角线为0）。外层循环k=0到n-1，每次以顶点k为中间点更新dist[i][j]。对于每个(i,j)，如果dist[i][k]+dist[k][j]<dist[i][j]则更新dist[i][j]并记录path[i][j]=path[i][k]。最终dist矩阵存储所有顶点对的最短路径长度。考研中常给出图要求写出每轮k之后dist矩阵的变化，或者通过path矩阵还原最短路径。",
              codeExample: "// Floyd执行过程示例（3个顶点）\n// 初始dist:\n//   0  5  INF\n//   INF 0  3\n//   2  INF 0\n// k=0(中间点0): 检查所有(i,j)\n//   dist[2][1] = dist[2][0]+dist[0][1] = 2+5 = 7 < INF -> 更新\n// k=1(中间点1): 检查所有(i,j)\n//   dist[0][2] = dist[0][1]+dist[1][2] = 5+3 = 8 < INF -> 更新\n//   dist[2][2] = 7+3 = 10 > 0 -> 不更新\n// k=2(中间点2): 检查所有(i,j)\n//   dist[1][0] = 3+2 = 5 < INF -> 更新\n// 最终最短路径矩阵确定",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握Dijkstra算法的手动模拟过程，Floyd算法的迭代更新思想",
          refPages: "P382-P390",
          examFreq: 5
        },
        {
          title: "9.7 拓扑排序",
          points: [
            {
              title: "AOV网（顶点活动网）：用顶点表示活动，用边表示先后关系",
              detail: "AOV网(Activity On Vertex network)用顶点表示活动（任务），用有向边表示活动之间的先后约束关系。若存在边<vi,vj>，则活动vi必须在活动vj之前完成。AOV网不应存在有向回路——有回路意味着存在循环依赖，这些活动无法执行。拓扑排序可以检测AOV网中是否存在回路。",
              codeExample: "// AOV网示例（课程先修关系）\n// C1 -> C3 -> C5\n// C1 -> C2 -> C4 -> C5\n// C2 -> C3\n//\n// C1必须在C2,C3之前\n// C2必须在C3,C4之前\n// C3,C4必须在C5之前",
              examFreq: 4
            },
            {
              title: "拓扑排序的定义与步骤：每次选入度为0的顶点输出并删除相关边",
              detail: "拓扑排序(Topological Sort)是对有向无回路图(DAG)的所有顶点排成一个线性序列，使得对图中每条边<vi,vj>，vi在序列中出现在vj之前。算法步骤：(1)选一个入度为0的顶点输出；(2)从图中删除该顶点及其所有出边（邻接顶点的入度减1）；(3)重复直到所有顶点都输出或图中没有入度为0的顶点。如果所有顶点都输出了，则拓扑排序成功（无回路）；如果还有未输出顶点但找不到入度为0的顶点，则图中有回路。",
              codeExample: "// 拓扑排序步骤\n// AOV网: C1->C2, C1->C3, C2->C4, C3->C4, C4->C5\n// 入度: C1=0, C2=1, C3=1, C4=2, C5=1\n//\n// 第1步: 选C1(入度0), 输出C1\n//   删除C1的出边: C2入度->0, C3入度->0\n// 第2步: 选C2(入度0), 输出C2\n//   删除C2的出边: C4入度->1\n// 第3步: 选C3(入度0), 输出C3\n//   删除C3的出边: C4入度->0\n// 第4步: 选C4(入度0), 输出C4\n//   删除C4的出边: C5入度->0\n// 第5步: 选C5(入度0), 输出C5\n// 拓扑序列: C1 C2 C3 C4 C5",
              examFreq: 4
            },
            {
              title: "拓扑排序的DFS实现",
              detail: "拓扑排序也可以用DFS实现：对每个未访问的顶点执行DFS，在DFS返回（访问完所有邻接顶点）时将该顶点压入栈。DFS完成后将栈中元素依次弹出就是拓扑序列（逆后序就是拓扑序列）。DFS方法的实质是在后序位置记录顶点。如果DFS过程中发现有已访问但未完成（在当前递归路径上）的顶点被再次访问，则图中有回路。DFS方法的时间复杂度与BFS方法相同。",
              codeExample: "// 拓扑排序DFS实现\nint visited[MAXV]; // 0=未访问, 1=访问中, 2=已完成\nSqStack S;\nvoid TopoSort_DFS(ALGraph G) {\n    InitStack(&S);\n    for (int i = 0; i < G.n; i++) visited[i] = 0;\n    for (int i = 0; i < G.n; i++)\n        if (!visited[i]) DFS_Topo(G, i);\n    // 弹出栈就是拓扑序列\n    while (!StackEmpty(S)) {\n        int v; Pop(&S, &v);\n        printf(\"%d \", v);\n    }\n}\nvoid DFS_Topo(ALGraph G, int v) {\n    visited[v] = 1;\n    ArcNode *p = G.adjlist[v].firstarc;\n    while (p) {\n        if (!visited[p->adjvex])\n            DFS_Topo(G, p->adjvex);\n        p = p->next;\n    }\n    Push(&S, v); // 后序位置入栈\n}",
              examFreq: 4
            },
            {
              title: "拓扑排序的唯一性条件",
              detail: "拓扑排序不唯一——在任何一步如果有多个入度为0的顶点，选择不同的顶点会产生不同的拓扑序列。拓扑排序唯一的条件是：在每一步都只有一个入度为0的顶点可选（即任何两个有先后关系的顶点之间有唯一的路径连接）。如果拓扑序列唯一，说明图的拓扑结构是严格有序的链式结构。考试中常考判断拓扑排序是否唯一的条件。",
              codeExample: "// 唯一性判断\n// 示例1: A->B->C 只有一个入度为0的顶点A\n// 每步都只有唯一选择 -> 拓扑排序唯一: A B C\n//\n// 示例2: A->C, B->C 第一步有A和B两个入度为0\n// 选择A: A B C, 选择B: B A C -> 不唯一\n//\n// 唯一性条件：每一步只有一个入度为0的顶点",
              examFreq: 4
            },
            {
              title: "利用拓扑排序检测有向图中是否有回路",
              detail: "拓扑排序可以检测有向图是否存在回路：如果拓扑排序完成后输出的顶点数小于图中的顶点总数n，则图中有回路。这是因为回路中的所有顶点入度永远不为0（回路中每个顶点都有前驱），永远不会被选中输出。这是检测有向图回路的重要方法。",
              codeExample: "// 回路检测\nint TopoSort_Check(ALGraph G) {\n    int inDegree[MAXV];\n    // 计算入度...\n    int count = 0; // 计数输出的顶点\n    LinkQueue Q; InitQueue(&Q);\n    for (int i = 0; i < G.n; i++)\n        if (inDegree[i] == 0) EnQueue(&Q, i);\n    while (!QueueEmpty(Q)) {\n        int v; DeQueue(&Q, &v);\n        count++; // 输出一个顶点\n        // 更新邻接顶点入度...\n    }\n    if (count < G.n) printf(\"图中有回路！\\n\");\n    else printf(\"图中无回路\\n\");\n    return count == G.n;\n}",
              examFreq: 4
            }
          ],
          keyPoints: "掌握拓扑排序的算法过程，能对给定的AOV网求拓扑序列",
          refPages: "P390-P395",
          examFreq: 4
        },
        {
          title: "9.8 关键路径",
          points: [
            {
              title: "AOE网（边活动网）：用边表示活动，权值表示活动持续时间",
              detail: "AOE网(Activity On Edge network)用顶点表示事件(Event)，用有向边表示活动(Activity)，边的权值表示活动持续的时间。AOE网用于分析工程项目的进度安排。AOE网只有一个入度为0的源点(Source，表示工程开始)和一个出度为0的汇点(Sink，表示工程结束)。AOE网中不应有回路（否则工程无法完成）。关键路径分析帮助确定哪些活动是影响工程总工期的关键活动。",
              codeExample: "// AOE网示例\n// 事件: V1(开始), V2, V3, V4(结束)\n// 活动: a1(V1->V2, 6), a2(V1->V3, 4)\n//        a3(V2->V3, 2), a4(V2->V4, 5)\n//        a5(V3->V4, 7)\n//\n// V1 --a1(6)--> V2 --a3(2)--> V3\n//  |                |              |\n//  a2(4)           a4(5)         a5(7)\n//  v                v              v\n//  V3 <-------------+-------------> V4",
              examFreq: 5
            },
            {
              title: "事件的最早发生时间ve(j)和最迟发生时间vl(j)",
              detail: "ve(j)——事件j的最早发生时间，从源点出发正向推导，ve(j)=max(ve(i)+dut(<i,j>))对所有<i,j>。源点ve=0。vl(j)——事件j的最迟发生时间，从汇点逆向推导，vl(j)=min(vl(k)-dut(<j,k>))对所有<j,k>。汇点vl=ve。事件的ve和vl是计算活动时间余量的基础。考试中常考手动计算所有事件的ve和vl值。",
              codeExample: "// 计算ve（正推）和vl（逆推）\n// 例：V1->V2(6), V1->V3(4), V2->V3(2), V2->V4(5), V3->V4(7)\n//\n// ve正推（拓扑排序顺序）:\n// ve(V1) = 0\n// ve(V2) = ve(V1)+6 = 6\n// ve(V3) = max(ve(V1)+4, ve(V2)+2) = max(4,8) = 8\n// ve(V4) = max(ve(V2)+5, ve(V3)+7) = max(11,15) = 15\n//\n// vl逆推（逆拓扑排序顺序）:\n// vl(V4) = ve(V4) = 15\n// vl(V3) = vl(V4)-7 = 8\n// vl(V2) = min(vl(V3)-2, vl(V4)-5) = min(6,10) = 6\n// vl(V1) = min(vl(V2)-6, vl(V3)-4) = min(0,4) = 0",
              examFreq: 5
            },
            {
              title: "活动的最早开始时间e(i)和最迟开始时间l(i)",
              detail: "活动ai由边<i,j>表示，其最早开始时间e(i)=ve(i)，即前置事件i的最早发生时间。最迟开始时间l(i)=vl(j)-dut(<i,j>)，即后置事件j的最迟发生时间减去活动持续时间。活动的松弛时间(时间余量)=l(i)-e(i)。若松弛时间为0，则该活动为关键活动。",
              codeExample: "// 计算e和l\n// a1(V1->V2, 6): e=ve(V1)=0, l=vl(V2)-6=0, 余量=0 -> 关键\n// a2(V1->V3, 4): e=ve(V1)=0, l=vl(V3)-4=4, 余量=4 -> 非关键\n// a3(V2->V3, 2): e=ve(V2)=6, l=vl(V3)-2=6, 余量=0 -> 关键\n// a4(V2->V4, 5): e=ve(V2)=6, l=vl(V4)-5=10, 余量=4 -> 非关键\n// a5(V3->V4, 7): e=ve(V3)=8, l=vl(V4)-7=8, 余量=0 -> 关键",
              examFreq: 5
            },
            {
              title: "关键活动：e(i) == l(i)的活动",
              detail: "关键活动(Critical Activity)是松弛时间l(i)-e(i)=0的活动，即最早开始时间和最迟开始时间相同。关键活动没有时间余量——必须按计划时间开始和完成，否则会延迟整个工程的工期。缩短非关键活动的持续时间不会缩短工程总工期（只要不超过松弛时间）。缩短关键活动的持续时间可以缩短工程总工期。",
              codeExample: "// 关键活动判断\n// e(i)==l(i) -> 关键活动\n//\n// 上面示例中：\n// a1(V1->V2): 0==0 -> 关键活动\n// a3(V2->V3): 6==6 -> 关键活动\n// a5(V3->V4): 8==8 -> 关键活动\n// a2, a4 不是关键活动",
              examFreq: 5
            },
            {
              title: "关键路径：由关键活动组成的路径（最长路径）",
              detail: "关键路径(Critical Path)是从源点到汇点由关键活动组成的路径，其长度等于工程的最短完成时间（所有路径中最长的路径）。关键路径可能不止一条。缩短关键路径上的关键活动可以缩短工期，但缩短到一定程度后可能使其他路径成为新的关键路径。关键路径问题是AOE网分析的核心，考试中常考完整的计算过程：正推求ve，逆推求vl，计算e和l，找出关键活动，画出关键路径。",
              codeExample: "// 关键路径总结\n// 1. 正推求所有事件的ve\n// 2. 逆推求所有事件的vl\n// 3. 计算每条边的e和l\n// 4. e==l的边为关键活动\n// 5. 关键活动组成关键路径\n//\n// 上面示例的关键路径：\n// V1 ->a1-> V2 ->a3-> V3 ->a5-> V4\n// 路径长度: 6+2+7 = 15（=ve(V4)，工程最短工期）",
              examFreq: 5
            },
            {
              title: "关键路径的计算步骤",
              detail: "完整计算步骤：(1)求各事件的ve——按拓扑序从源点正推，ve(j)=max(ve(i)+w(i,j))；(2)求各事件的vl——按逆拓扑序从汇点逆推，vl(i)=min(vl(j)-w(i,j))；(3)求各活动的e(i)=ve(i)和l(i)=vl(j)-w(i,j)；(4)找e(i)==l(i)的活动为关键活动；(5)由关键活动组成关键路径。注意：必须先有拓扑排序才能正确正推和逆推。考试中通常给出AOE网，要求完整计算并标出关键路径。",
              codeExample: "// 计算步骤总结\n// Step 1: 拓扑排序，确定正推和逆推顺序\n// Step 2: 正推求ve(源点ve=0)\n// Step 3: vl(汇点)=ve(汇点)，逆推求vl\n// Step 4: e(i)=ve(i), l(i)=vl(j)-w(i,j)\n// Step 5: 关键活动: e(i)==l(i)\n// Step 6: 关键路径 = 关键活动组成的路径\n//\n// 工程最短工期 = ve(汇点) = 关键路径长度",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握关键路径的计算过程：正推求ve，逆推求vl，计算e和l，找出关键活动",
          refPages: "P395-P400",
          examFreq: 5
        }
      ]
    },
    {
      id: "ch10",
      num: 10,
      title: "排序",
      examRange: true,
      sections: [
        {
          title: "10.1 基本概念",
          points: [
            {
              title: "排序的定义：将一组数据按关键字递增（或递减）重新排列",
              detail: "排序(Sorting)是将一组数据按关键字递增（升序）或递减（降序）的顺序重新排列，使序列变为有序序列。排序的依据是关键字（可以是单个字段或多个字段的组合）。排序是计算机科学中研究最广泛的基本操作之一，是数据库查询、搜索引擎、数据分析等应用的基础。考研中主要讨论内部排序（数据全部在内存中）。",
              codeExample: "// 排序示例\n// 原序列: {49, 38, 65, 97, 76, 13, 27, 49}\n// 升序排序后: {13, 27, 38, 49, 49, 65, 76, 97}\n// 降序排序后: {97, 76, 65, 49, 49, 38, 27, 13}",
              examFreq: 3
            },
            {
              title: "排序算法的稳定性：相等关键字元素排序后相对位置不变",
              detail: "稳定性(Stability)：如果排序前两个关键字相等的元素在排序后相对位置不变，则该排序算法是稳定的，否则是不稳定的。例如{3(a), 3(b), 1}排序后若为{1, 3(a), 3(b)}则稳定，若为{1, 3(b), 3(a)}则不稳定。稳定性的意义：多关键字排序时，稳定的排序可以保持前一轮排序的结果。不稳定的排序算法不一定比稳定的差，稳定性只是一个特性。考试中常考各排序算法的稳定性判断。",
              codeExample: "// 稳定性示例\n// 序列: {3(a), 1, 3(b)}\n// 稳定排序: {1, 3(a), 3(b)}  -- 3(a)仍在3(b)前\n// 不稳定排序: {1, 3(b), 3(a)} -- 3(a)和3(b)交换了\n//\n// 稳定的排序: 冒泡、插入、归并、基数\n// 不稳定的排序: 选择、希尔、快速、堆",
              examFreq: 3
            },
            {
              title: "内部排序与外部排序的区别",
              detail: "内部排序(Internal Sorting)——排序过程中所有数据都在内存中，适合数据量较小的情况。外部排序(External Sorting)——数据量太大无法全部装入内存，需要在内存和外存之间进行数据交换，通常涉及多路归并。考研808主要考查内部排序算法。外部排序的时间效率主要受磁盘I/O次数的影响。本教材重点讨论内部排序。",
              codeExample: "// 内部排序 vs 外部排序\n// 内部排序: 数据全在内存, n较小\n//   时间复杂度: 比较次数+移动次数\n//   算法: 插入/选择/交换/归并/基数\n//\n// 外部排序: 数据在内存+外存, n很大\n//   时间复杂度: 磁盘I/O次数+内排序时间\n//   算法: 多路归并排序",
              examFreq: 3
            },
            {
              title: "排序算法的评价指标：时间复杂度、空间复杂度、稳定性",
              detail: "排序算法的三维评价指标：(1)时间复杂度——包括比较次数和移动次数，最好/最坏/平均情况；(2)空间复杂度——需要的辅助空间大小；(3)稳定性——是否保持相等元素的相对顺序。此外还需考虑：算法的简单性（是否容易实现）、对输入数据的适应性（是否对某些特殊输入表现很差）、是否为原地排序（空间O(1)）。选择排序算法时需要综合考虑这些因素。",
              codeExample: "// 评价指标汇总（后续各节详述）\n// 排序算法 | 时间(平均) | 时间(最坏) | 空间 | 稳定\n// 冒泡     | O(n^2)     | O(n^2)     | O(1) | 稳定\n// 插入     | O(n^2)     | O(n^2)     | O(1) | 稳定\n// 选择     | O(n^2)     | O(n^2)     | O(1) | 不稳定\n// 希尔     | O(n^1.3)   | O(n^2)     | O(1) | 不稳定\n// 快速     | O(nlogn)   | O(n^2)     | O(logn)| 不稳定\n// 堆排序   | O(nlogn)   | O(nlogn)   | O(1) | 不稳定\n// 归并     | O(nlogn)   | O(nlogn)   | O(n)  | 稳定\n// 基数     | O(d(n+r))  | O(d(n+r))  | O(r) | 稳定",
              examFreq: 3
            }
          ],
          keyPoints: "掌握排序的基本概念，能判断排序算法的稳定性",
          refPages: "P401-P405",
          examFreq: 3
        },
        {
          title: "10.2 插入排序",
          points: [
            {
              title: "直接插入排序：将待排元素插入到已排好的序列中，时间复杂度O(n^2)，稳定",
              detail: "直接插入排序(Insertion Sort)将数组分为已排好的前缀和未排序的后缀。每次取未排序部分的第一个元素，在已排好部分中从后向前找到合适位置插入。最好情况（已有序）只需比较n-1次O(n)；最坏情况（逆序）比较和移动均为n(n-1)/2次O(n^2)；平均O(n^2)。直接插入排序是稳定的（遇到相等元素不移动），适合基本有序和小规模数据。",
              codeExample: "// 直接插入排序实现\nvoid InsertSort(int a[], int n) {\n    for (int i = 1; i < n; i++) {\n        int temp = a[i]; // 待插入元素\n        int j = i - 1;\n        // 从后向前找插入位置\n        while (j >= 0 && a[j] > temp) {\n            a[j + 1] = a[j]; // 元素后移\n            j--;\n        }\n        a[j + 1] = temp; // 插入\n    }\n}\n// 稳定：a[j] > temp（严格大于才移动，等于不移动）",
              examFreq: 4
            },
            {
              title: "直接插入排序的最好/最坏/平均情况分析",
              detail: "最好情况：序列已有序，每次只需要比较1次（a[i]与前一个元素比较），总比较n-1次，移动0次，O(n)。最坏情况：序列逆序，每次都要比较i次并移动i个元素，总比较和移动均为n(n-1)/2，O(n^2)。平均情况：期望比较和移动约为n^2/4，O(n^2)。直接插入排序对基本有序的序列效率很高，接近O(n)。",
              codeExample: "// 三种情况对比\n// 最好(已有序): 比较=O(n), 移动=0\n//   [1,2,3,4,5] -> 每次比较1次，不需要移动\n//\n// 最坏(逆序): 比较=O(n^2), 移动=O(n^2)\n//   [5,4,3,2,1] -> 每次比较i次，移动i个\n//\n// 平均: 比较=O(n^2), 移动=O(n^2)\n//   总比较/移动约为 n^2/4",
              examFreq: 4
            },
            {
              title: "希尔排序（缩小增量排序）：按增量分组进行插入排序",
              detail: "希尔排序(Shell Sort)是插入排序的改进。按增量d将数组分成d组，每组内部进行直接插入排序。然后缩小增量重复以上过程，直到d=1（此时就是一次普通的直接插入排序，但此时序列已基本有序）。增量的选择影响效率，常用序列为d=n/2, n/4, ..., 1（Shell增量）。希尔排序利用了直接插入排序对基本有序序列效率高的特点。希尔排序的时间复杂度约O(n^1.3)，取决于增量序列的选择。",
              codeExample: "// 希尔排序实现\ntypedef struct { int val; int orig; } SortItem;\nvoid ShellSort(int a[], int n) {\n    for (int d = n / 2; d >= 1; d /= 2) { // 增量递减\n        for (int i = d; i < n; i++) {\n            int temp = a[i];\n            int j = i;\n            // 组内插入排序（跨d个位置比较）\n            while (j >= d && a[j - d] > temp) {\n                a[j] = a[j - d];\n                j -= d;\n            }\n            a[j] = temp;\n        }\n    }\n}",
              examFreq: 4
            },
            {
              title: "希尔排序的增量选择与时间复杂度分析（约O(n^{1.3})）",
              detail: "增量序列的选择对希尔排序效率影响很大。常见的增量序列：Shell增量(d=n/2, n/4, ..., 1)时间复杂度约O(n^2)；Hibbard增量(2^k-1)时间复杂度约O(n^1.5)；Sedgewick增量时间复杂度约O(n^1.3)。教材中通常使用简单的Shell增量。希尔排序在最坏情况下仍为O(n^2)（如某些特定的增量序列），但实践中表现优异。希尔排序的性能分析理论上很复杂，至今没有精确的公式。",
              codeExample: "// 增量序列对比\n// Shell增量: n/2, n/4, ..., 1  -> O(n^2) 最坏\n// Hibbard: 1,3,7,15,...,2^k-1  -> O(n^1.5)\n// Sedgewick: 更复杂 -> O(n^1.3)\n//\n// 示例(n=8):\n// Shell增量: d=4, d=2, d=1\n// d=4: 比较0-4, 1-5, 2-6, 3-7\n// d=2: 比较0-2-4-6, 1-3-5-7\n// d=1: 普通插入排序",
              examFreq: 4
            },
            {
              title: "希尔排序是不稳定的",
              detail: "希尔排序是不稳定排序。原因：分组插入排序时，相隔d个位置的元素之间进行比较和移动，可能改变相等元素的相对顺序。例如{3(a),2,3(b)}，d=2时3(b)可能与前面的元素交换位置，导致3(a)和3(b)的顺序改变。稳定性只在直接插入排序中成立（d=1），d>1时不保证。",
              codeExample: "// 不稳定示例\n// 序列: {3(a), 2, 3(b), 1}\n// d=2: 分为{3(a),3(b)}和{2,1}两组\n// 第一组: 3(a)和3(b)已经有序\n// 第二组: 2>1, 交换 -> {1, 2}\n// 合并: {3(a), 1, 3(b), 2}\n// 注意：3(a)和3(b)的相对位置没变(此例)\n// 但更复杂的输入可能破坏稳定性\n// 一般认为希尔排序是不稳定的",
              examFreq: 4
            }
          ],
          keyPoints: "掌握直接插入排序的过程和希尔排序的分组排序思想",
          refPages: "P405-P415",
          examFreq: 4
        },
        {
          title: "10.3 选择排序",
          points: [
            {
              title: "直接选择排序：每次选最小元素放到已排序列末尾，O(n^2)，不稳定",
              detail: "直接选择排序(Selection Sort)每趟从无序区选出最小元素，与无序区的第一个元素交换，有序区增加一个。比较次数固定为n(n-1)/2（不受输入数据影响），移动次数最好0次（已有序），最坏3(n-1)次，平均O(n)。直接选择排序不稳定——例如{5(a),5(b),2}第一趟选2与5(a)交换，5(a)跑到5(b)后面。时间复杂度O(n^2)。",
              codeExample: "// 直接选择排序\nvoid SelectSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int min = i;\n        for (int j = i + 1; j < n; j++)\n            if (a[j] < a[min]) min = j;\n        // 交换a[i]和a[min]\n        if (min != i) {\n            int temp = a[i];\n            a[i] = a[min];\n            a[min] = temp;\n        }\n    }\n}\n// 比较次数固定: n(n-1)/2\n// 不稳定: 交换可能破坏相等元素相对位置",
              examFreq: 5
            },
            {
              title: "直接选择排序的比较次数固定为n(n-1)/2",
              detail: "直接选择排序无论输入数据的初始状态如何，每趟都要遍历整个无序区来找最小元素。第1趟比较n-1次，第2趟n-2次，...，第n-1趟1次。总比较次数=(n-1)+(n-2)+...+1=n(n-1)/2。比较次数与数据分布无关，始终为O(n^2)。移动次数最少为0（已有序），最多为3(n-1)（每次交换3次赋值）。",
              codeExample: "// 比较次数分析\n// 第1趟: 比较n-1次\n// 第2趟: 比较n-2次\n// ...\n// 第n-1趟: 比较1次\n// 总比较 = (n-1)+(n-2)+...+1 = n(n-1)/2\n//\n// 移动次数:\n// 最好: 0（已有序，min==i每次成立）\n// 最坏: 3(n-1)（每次都需交换）",
              examFreq: 5
            },
            {
              title: "堆排序：利用完全二叉树的性质进行排序",
              detail: "堆排序(Heap Sort)利用堆(Heap)数据结构进行排序。堆是完全二叉树，满足堆性质——大根堆(Max-Heap)中每个结点的值>=其左右孩子的值，小根堆(Min-Heap)反之。堆排序的基本思想：将数组建成大根堆，堆顶是最大元素，取出堆顶放到数组末尾，对剩余元素重新调整为堆，重复直到所有元素排好。堆排序分为建堆和n-1次堆调整两个阶段。",
              codeExample: "// 大根堆性质\n// A[i] >= A[2i+1] 且 A[i] >= A[2i+2]\n// 堆顶A[0]是最大元素\n\n// 堆排序思路：\n// 1. 建大根堆 -> A[0]是最大元素\n// 2. A[0]与A[n-1]交换 -> 最大元素到位\n// 3. 对A[0..n-2]重新调整为堆\n// 4. 重复直到所有元素到位",
              examFreq: 5
            },
            {
              title: "堆的定义：大根堆（父>=子）和小根堆（父<=子）",
              detail: "大根堆(Max-Heap)满足A[i]>=A[2i+1]且A[i]>=A[2i+2]（i从0开始），即父结点值不小于孩子结点值。小根堆(Min-Heap)满足A[i]<=A[2i+1]且A[i]<=A[2i+2]。堆的性质只保证父子关系，不保证左右子树之间的大小关系（兄弟之间无序）。堆用数组存储，逻辑上对应完全二叉树。堆排序使用大根堆（从小到大排序）。",
              codeExample: "// 大根堆示例\n// 数组: [97, 76, 65, 49, 49, 38, 27, 13]\n//\n//        97\n//       /  \\\\\n//      76   65\n//     /|\\   / \\\\\n//   49 49 38 27 13\n//\n// 每个父结点 >= 子结点\n// 根结点97是最大值\n\n// 小根堆示例\n// 数组: [13, 27, 38, 49, 49, 65, 76, 97]\n// 根结点13是最小值",
              examFreq: 5
            },
            {
              title: "堆排序的步骤：建堆O(n) + n-1次调整O(logn)，总时间复杂度O(nlogn)",
              detail: "堆排序分两步：(1)建堆——从最后一个非叶子结点(n/2-1)开始，自底向上对每个子树进行下滤(Heapify/Adjust)调整，使整棵树满足堆性质。建堆时间复杂度O(n)（不是O(nlogn)！）。(2)排序——执行n-1次：取堆顶（最大值）与堆末尾交换，堆大小减1，对新的堆顶执行下滤调整。每次调整O(logn)，总排序阶段O(nlogn)。总时间O(nlogn)，空间O(1)（原地排序）。",
              codeExample: "// 堆排序完整实现\nvoid HeapAdjust(int a[], int i, int n) {\n    int temp = a[i];\n    for (int child = 2*i+1; child < n; child *= 2) {\n        if (child+1 < n && a[child+1] > a[child])\n            child++; // 选较大的孩子\n        if (temp >= a[child]) break;\n        a[i] = a[child]; i = child; // 下滤\n    }\n    a[i] = temp;\n}\n\nvoid HeapSort(int a[], int n) {\n    // 建堆: 从最后一个非叶子结点开始\n    for (int i = n/2-1; i >= 0; i--)\n        HeapAdjust(a, i, n);\n    // 排序: n-1次取出堆顶\n    for (int i = n-1; i > 0; i--) {\n        int temp = a[0]; a[0] = a[i]; a[i] = temp;\n        HeapAdjust(a, 0, i); // 重新调整\n    }\n}",
              examFreq: 5
            },
            {
              title: "堆排序是不稳定的",
              detail: "堆排序是不稳定的。原因：堆调整过程中，元素可能被跨距离移动，可能改变相等元素的相对顺序。例如大根堆中如果存在多个相同的值，下滤时选择较大的孩子（如果两个孩子相等则选择右孩子），可能改变顺序。",
              codeExample: "// 不稳定示例\n// {5(a), 5(b), 3, 1}\n// 建大根堆后: {5(a), 5(b), 3, 1}（可能）\n// 排序过程中堆调整可能交换5(a)和5(b)\n// 相对位置改变 -> 不稳定",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握堆排序的建堆过程和堆调整过程，能手动模拟堆排序每一步",
          refPages: "P415-P428",
          examFreq: 5
        },
        {
          title: "10.4 交换排序",
          points: [
            {
              title: "冒泡排序：相邻元素比较交换，每趟将最大元素\"冒泡\"到末尾，O(n^2)，稳定",
              detail: "冒泡排序(Bubble Sort)从前往后遍历，比较相邻元素，如果前者大于后者则交换。每趟将一个最大元素像气泡一样浮到数组末尾。执行n-1趟后排序完成。最好情况（已有序）：1趟扫描无交换即结束O(n)。最坏情况（逆序）：比较n(n-1)/2次O(n^2)。冒泡排序是稳定的（相邻相等元素不交换）。",
              codeExample: "// 冒泡排序实现\nvoid BubbleSort(int a[], int n) {\n    int flag; // 优化标志位\n    for (int i = 0; i < n - 1; i++) {\n        flag = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) { // 相邻比较\n                int temp = a[j];\n                a[j] = a[j + 1];\n                a[j + 1] = temp;\n                flag = 1;\n            }\n        }\n        if (!flag) break; // 无交换，已有序\n    }\n}\n// 稳定：a[j] > a[j+1]（严格大于才交换）",
              examFreq: 5
            },
            {
              title: "冒泡排序的优化：设置标志位提前终止",
              detail: "优化的冒泡排序设置一个flag标志位，每趟扫描中如果没有发生任何交换，说明数组已经有序，可以提前终止排序。这个优化使最好情况的时间复杂度从O(n^2)降低到O(n)（只需1趟扫描）。其他优化还有记录最后一次交换的位置（下一趟只需扫描到该位置）。考研中常考标志位优化的原理。",
              codeExample: "// 优化原理\n// 第1趟扫描: 有交换 -> flag=1\n// 第2趟扫描: 有交换 -> flag=1\n// 第3趟扫描: 无交换 -> flag=0 -> break\n//\n// 已有序序列只需1趟: O(n)\n// 逆序序列需要n-1趟: O(n^2)",
              examFreq: 5
            },
            {
              title: "快速排序：选取基准元素(pivot)，划分后递归排序，平均O(nlogn)，最坏O(n^2)",
              detail: "快速排序(Quick Sort)采用分治策略：选取一个基准元素(pivot)，将数组分为两部分——小于pivot的在左边，大于pivot的在右边，然后递归排序左右两部分。划分(Partition)是核心操作。平均时间复杂度O(nlogn)，最坏O(n^2)（当每次选到最大或最小元素作为pivot时退化为n层递归）。空间复杂度O(logn)（递归栈）。是实际应用中最快的内部排序算法之一。",
              codeExample: "// 快速排序\nvoid QuickSort(int a[], int low, int high) {\n    if (low < high) {\n        int pivot = Partition(a, low, high);\n        QuickSort(a, low, pivot - 1);  // 左半部分\n        QuickSort(a, pivot + 1, high); // 右半部分\n    }\n}\n\nint Partition(int a[], int low, int high) {\n    int pivot = a[low]; // 选第一个元素为基准\n    while (low < high) {\n        while (low < high && a[high] >= pivot) high--;\n        a[low] = a[high];\n        while (low < high && a[low] <= pivot) low++;\n        a[high] = a[low];\n    }\n    a[low] = pivot;\n    return low;\n}",
              examFreq: 5
            },
            {
              title: "快速排序的划分过程（Partition）",
              detail: "Partition操作：选pivot（通常选第一个元素a[low]），设两个指针low和high从两端向中间扫描。high从右向左找小于pivot的元素移到low位置，low从左向右找大于pivot的元素移到high位置，直到low==high，将pivot放到最终位置。一趟Partition后pivot到达了它在有序序列中的最终位置。Partition的时间复杂度O(n)。",
              codeExample: "// Partition手动模拟\n// 序列: [49, 38, 65, 97, 76, 13, 27, 49]\n// pivot=49, low=0, high=7\n//\n// high--: 49<=49, 继续; 27<49 -> a[0]=27, high=6\n// low++: 38<=49; 65>49 -> a[6]=65, low=2\n// high--: 97>=49; 76>=49; 13<49 -> a[2]=13, high=5\n// low++: 49<=49, low=3=high -> 放置pivot\n// a[3] = 49\n//\n// 结果: [27,38,13,49,76,97,65,49]\n// pivot(49)到了最终位置下标3",
              examFreq: 5
            },
            {
              title: "快速排序是不稳定的",
              detail: "快速排序是不稳定的。原因：Partition操作中元素的跨距离移动可能改变相等元素的相对顺序。例如{5(a),3,5(b),1}，pivot=5(a)，Partition过程中5(b)可能被移到5(a)的左边。不稳定性是快速排序的已知缺点，但不影响其实际应用中的优秀性能。",
              codeExample: "// 不稳定示例\n// {5(a), 3, 5(b), 1}\n// pivot = 5(a)\n// Partition后: {1, 3, 5(a), 5(b)}? \n// 实际: {1, 3, 5(b), 5(a)}\n// 5(b)可能在5(a)前面 -> 不稳定",
              examFreq: 5
            },
            {
              title: "快速排序的优化：随机选取基准、三数取中法",
              detail: "快速排序最坏情况是每次选到极值，退化为O(n^2)。优化策略：(1)随机选取pivot——从数组中随机选一个元素作为基准，避免对特定输入的退化；(2)三数取中法(Median-of-Three)——取首元素、尾元素和中间元素的中位数作为pivot；(3)小数组切换插入排序——当递归到小规模子数组时用直接插入排序。这些优化使快速排序在绝大多数情况下保持O(nlogn)的性能。",
              codeExample: "// 三数取中法\nint MedianOf3(int a[], int low, int high) {\n    int mid = (low + high) / 2;\n    // 排序三个元素\n    if (a[low] > a[mid]) swap(a+low, a+mid);\n    if (a[low] > a[high]) swap(a+low, a+high);\n    if (a[mid] > a[high]) swap(a+mid, a+high);\n    // a[mid]是中位数，放到low位置作为pivot\n    swap(a+low, a+mid);\n    return a[low];\n}\n// 这样选出的pivot更接近中位数\n// 分区更均匀，避免最坏情况",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握快速排序的划分过程和递归树分析，能手动模拟每一趟排序结果",
          refPages: "P428-P440",
          examFreq: 5
        },
        {
          title: "10.5 归并排序",
          points: [
            {
              title: "归并排序的基本思想：将两个有序子序列合并为一个有序序列",
              detail: "归并排序(Merge Sort)采用分治策略：将数组分成两半分别排序（递归），然后将两个有序子序列合并(merge)为一个有序序列。合并操作是核心——用两个指针分别指向两个子序列的开头，每次取较小的元素放入结果数组。归并排序是一种稳定的排序方法。时间复杂度恒为O(nlogn)（最好最坏平均都一样），空间复杂度O(n)（需要辅助数组）。",
              codeExample: "// 归并排序\nvoid MergeSort(int a[], int low, int high) {\n    if (low < high) {\n        int mid = (low + high) / 2;\n        MergeSort(a, low, mid);\n        MergeSort(a, mid + 1, high);\n        Merge(a, low, mid, high);\n    }\n}\n\nvoid Merge(int a[], int low, int mid, int high) {\n    int b[MAXSIZE]; // 辅助数组\n    int i = low, j = mid + 1, k = 0;\n    while (i <= mid && j <= high) {\n        if (a[i] <= a[j]) b[k++] = a[i++]; // 稳定\n        else b[k++] = a[j++];\n    }\n    while (i <= mid) b[k++] = a[i++];\n    while (j <= high) b[k++] = a[j++];\n    for (i = low, k = 0; i <= high; i++, k++)\n        a[i] = b[k]; // 复制回原数组\n}",
              examFreq: 4
            },
            {
              title: "二路归并排序的递归实现",
              detail: "二路归并排序的递归过程：不断将数组二分直到每个子数组只有一个元素（天然有序），然后两两合并。递归树是一棵完全二叉树，高度logn，每层的合并操作总代价为O(n)，所以总时间O(nlogn)。递归深度logn，空间除了辅助数组O(n)外还需要递归栈O(logn)。",
              codeExample: "// 递归过程示意（n=8）\n// [49,38,65,97,76,13,27,49]\n//\n// 分: [49,38,65,97] [76,13,27,49]\n//     [49,38] [65,97] [76,13] [27,49]\n//     [49] [38] [65] [97] [76] [13] [27] [49]\n//\n// 合: [38,49] [65,97] [13,76] [27,49]\n//     [38,49,65,97] [13,27,49,76]\n//     [13,27,38,49,49,65,76,97]",
              examFreq: 4
            },
            {
              title: "归并排序的时间复杂度O(nlogn)，空间复杂度O(n)",
              detail: "归并排序的时间复杂度：T(n)=2T(n/2)+O(n)->O(nlogn)。递推展开：每层O(n)，共logn层，总O(nlogn)。注意：归并排序的最好、最坏、平均时间复杂度都是O(nlogn)——不受输入数据分布影响，因为无论数据是否有序，合并操作都必须比较所有元素。空间复杂度O(n)（辅助数组），这也是归并排序相比快排的缺点之一。",
              codeExample: "// 时间复杂度分析\n// T(n) = 2T(n/2) + cn\n// 展开图：\n//             cn        层0\n//          /       \\\\\n//   cn/2        cn/2     层1\n//   / \\          / \\\\\n// cn/4 cn/4  cn/4 cn/4   层2\n// ...\n// logn层，每层总代价cn\n// 总代价 = cn * logn = O(nlogn)\n\n// 空间：辅助数组 O(n) + 递归栈 O(logn)",
              examFreq: 4
            },
            {
              title: "归并排序是稳定的",
              detail: "归并排序是稳定的。在合并操作中，当两个子序列的当前元素相等时，优先取左子序列的元素（a[i]<=a[j]而不是a[i]<a[j]），这样可以保持相等元素在原序列中的相对顺序。稳定性是归并排序的重要特性，使其在需要保持原始顺序的多关键字排序场景中有优势。",
              codeExample: "// 稳定性的关键：合并时的比较条件\nif (a[i] <= a[j])  // <= 保证稳定性\n    b[k++] = a[i++]; // 相等时取左边的\nelse\n    b[k++] = a[j++];\n\n// 如果用 < 代替 <=：\n// {3(a), 3(b)} 可能变为 {3(b), 3(a)} 不稳定",
              examFreq: 4
            },
            {
              title: "归并排序的迭代实现",
              detail: "归并排序也可以用迭代（非递归）实现：从长度为1的子序列开始，两两合并为长度为2的子序列，再两两合并为长度为4的子序列，直到整个数组有序。迭代实现消除了递归调用的开销，空间效率略高。时间复杂度仍为O(nlogn)。迭代实现更适合链表的排序（链表合并不需要额外空间）。",
              codeExample: "// 归并排序迭代实现\nvoid MergeSort_Iter(int a[], int n) {\n    int b[MAXSIZE];\n    for (int len = 1; len < n; len *= 2) {\n        for (int i = 0; i < n; i += 2 * len) {\n            int low = i;\n            int mid = (i + len - 1 < n) ? i + len - 1 : n - 1;\n            int high = (i + 2 * len - 1 < n) ? i + 2 * len - 1 : n - 1;\n            Merge_to(a, b, low, mid, high);\n        }\n        // 交换a和b（交替使用两个数组）\n    }\n}",
              examFreq: 4
            }
          ],
          keyPoints: "掌握归并排序的合并过程和递归/迭代实现",
          refPages: "P440-P448",
          examFreq: 4
        },
        {
          title: "10.6 基数排序",
          points: [
            {
              title: "基数排序的基本思想：按关键字各位分别排序（多关键字排序）",
              detail: "基数排序(Radix Sort)是一种非比较排序算法。基本思想是将待排序的关键字拆分为多个位（个位、十位、百位...），从最低位（LSD）或最高位（MSD）开始，对每一位分别进行稳定的排序（通常用计数排序/桶排序）。从最低位开始的方法更常用（LSD方式），因为它不需要递归。基数排序不通过比较元素大小来排序，因此可以突破基于比较的O(nlogn)下界。",
              codeExample: "// 基数排序示例（LSD，3位数）\n// 原序列: 329, 457, 657, 839, 436, 720, 355\n//\n// 第1趟（个位）:\n// 720, 355, 436, 457, 657, 329, 839\n//\n// 第2趟（十位）:\n// 720, 329, 436, 839, 355, 457, 657\n//\n// 第3趟（百位）:\n// 329, 355, 436, 457, 657, 720, 839\n//\n// 每趟使用稳定的桶排序",
              examFreq: 3
            },
            {
              title: "MSD（最高位优先）和LSD（最低位优先）两种方式",
              detail: "LSD(Least Significant Digit)——从最低位开始排序到最高位，每趟使用稳定的排序方法。LSD不需要递归，实现简单。MSD(Most Significant Digit)——从最高位开始排序，同一高位值的元素按次高位递归排序。MSD需要递归实现，较为复杂。LSD方式更常用，且效率相同。无论LSD还是MSD，对每一位的排序必须是稳定的，否则高位的排序结果会被低位破坏。",
              codeExample: "// LSD vs MSD\n// LSD: 个位 -> 十位 -> 百位 -> ...\n// 优点：简单，不用递归，每趟独立处理\n//\n// MSD: 百位 -> 十位 -> 个位 -> ...\n// 优点：可以提前终止（高几位就区分了）\n// 缺点：需要递归\n//\n// 考研主要考LSD方式",
              examFreq: 3
            },
            {
              title: "基数排序借助\"分配\"和\"收集\"操作实现",
              detail: "基数排序的每一趟通过分配和收集两个步骤完成。分配：将当前位的值相同的元素放到同一个桶中（0号桶到9号桶，共10个桶）。收集：按桶号从小到大将各桶中的元素依次取出，形成新的序列。分配和收集利用队列或链表实现。d趟分配-收集后序列有序。基数排序的空间复杂度O(n+r)，r是基数（十进制为10）。",
              codeExample: "// 分配和收集示例（LSD第1趟，个位）\n// 原序列: 329, 457, 657, 839, 436, 720, 355\n//\n// 分配（按个位分到桶中）:\n// 桶0: 720\n// 桶5: 355\n// 桶6: 436\n// 桶7: 457, 657\n// 桶9: 329, 839\n//\n// 收集（按桶号0-9取出）:\n// 720, 355, 436, 457, 657, 329, 839",
              examFreq: 3
            },
            {
              title: "基数排序的时间复杂度O(d(n+r))，其中d为位数，r为基数",
              detail: "基数排序的时间复杂度为O(d(n+r))，其中d是关键字的最大位数，n是元素个数，r是基数（十进制r=10）。每趟分配和收集的时间为O(n+r)，共d趟。基数排序的效率与n和d有关。当d较小时（如整数排序d不超过10），基数排序效率很高。空间复杂度O(n+r)（r个桶和临时数组）。",
              codeExample: "// 复杂度分析\n// d趟，每趟O(n+r)\n// 总时间: O(d(n+r))\n//\n// 例：n=1000个3位数（十进制）\n// d=3, r=10\n// 时间: O(3*(1000+10)) = O(3010)\n// 空间: O(1000+10) = O(1010)\n//\n// 对比快排O(nlogn) = O(1000*10) = O(10000)\n// 基数排序在此情况下更快",
              examFreq: 3
            },
            {
              title: "基数排序是稳定的",
              detail: "基数排序是稳定的。每一趟的分配和收集过程保持相等元素的相对顺序——同一桶中的元素按放入桶的先后顺序取出，而放入桶的顺序是由上一趟的排序结果决定的。稳定性是基数排序正确性的前提——LSD方式中，低位排序的正确性依赖于高位排序不破坏低位已排好的相等元素的顺序。",
              codeExample: "// 稳定性保证\n// 分配时按顺序放入桶中（先进先出）\n// 收集时按桶号顺序取出\n// 同一桶内保持放入时的相对顺序\n//\n// 例：{329(a), 839(b)} -> 按个位9分配到同一桶\n// 桶9中: 329(a), 839(b) -> 取出时顺序不变",
              examFreq: 3
            }
          ],
          keyPoints: "理解基数排序的分配-收集过程，了解LSD方式的实现",
          refPages: "P448-P453",
          examFreq: 3
        },
        {
          title: "10.7 性能比较",
          points: [
            {
              title: "各排序算法时间复杂度汇总表：O(1)、O(n)、O(n^2)、O(nlogn)、O(n^{1.3})",
              detail: "时间复杂度汇总：冒泡/插入/选择O(n^2)，希尔约O(n^1.3)，快速/堆/归并O(nlogn)，基数O(d(n+r))。O(n^2)的算法适合小规模数据，O(nlogn)适合大规模数据。基于比较的排序算法的理论下界是O(nlogn)（由决策树模型证明），堆排序、归并排序、快速排序都达到了这个下界。",
              codeExample: "// 时间复杂度汇总表\n// 排序     | 最好     | 平均     | 最坏\n// 冒泡     | O(n)     | O(n^2)   | O(n^2)\n// 插入     | O(n)     | O(n^2)   | O(n^2)\n// 选择     | O(n^2)   | O(n^2)   | O(n^2)\n// 希尔     | O(nlogn) | O(n^1.3) | O(n^2)\n// 快速     | O(nlogn) | O(nlogn) | O(n^2)\n// 堆排序   | O(nlogn) | O(nlogn) | O(nlogn)\n// 归并     | O(nlogn) | O(nlogn) | O(nlogn)\n// 基数     | O(d(n+r))| O(d(n+r))| O(d(n+r))",
              examFreq: 4
            },
            {
              title: "各排序算法空间复杂度比较",
              detail: "空间复杂度：冒泡/插入/选择/希尔/堆排序为O(1)（原地排序），快速排序O(logn)（递归栈），归并排序O(n)（辅助数组），基数排序O(n+r)（桶空间）。原地排序不需要额外存储空间（或只需要常数空间），适合内存受限的场景。",
              codeExample: "// 空间复杂度\n// O(1): 冒泡、插入、选择、希尔、堆排序\n// O(logn): 快速排序（递归栈）\n// O(n): 归并排序（辅助数组）\n// O(r): 基数排序（桶空间）\n//\n// 原地排序：空间复杂度O(1)的排序",
              examFreq: 4
            },
            {
              title: "各排序算法稳定性比较",
              detail: "稳定的排序：冒泡排序、直接插入排序、归并排序、基数排序。不稳定的排序：简单选择排序、希尔排序、快速排序、堆排序。稳定性不是评价排序好坏的标准，但在某些应用场景（如多关键字排序）中稳定性很重要。",
              codeExample: "// 稳定性\n// 稳定: 冒泡、插入、归并、基数\n// 不稳定: 选择、希尔、快速、堆\n//\n// 记忆技巧：不稳定排序的首字母\n// S(选择) S(希尔) Q(快速) H(堆) = SSHQ",
              examFreq: 4
            },
            {
              title: "基于比较的排序算法时间复杂度下界O(nlogn)",
              detail: "基于比较的排序算法通过比较元素对的大小来确定排序顺序。决策树模型证明：n个元素有n!种排列，每次比较产生两种结果（小于或大于），决策树的深度至少为log2(n!)。由Stirling公式log2(n!)≈nlog2(n)，因此基于比较的排序算法时间复杂度下界为O(nlogn)。要突破这个下界必须使用非比较排序（如基数排序）。",
              codeExample: "// 下界证明（决策树模型）\n// n个元素有n!种可能的排列\n// 每次比较将可能性减半\n// 要区分所有排列需要至少log2(n!)次比较\n// log2(n!) = n*log2(n) - n*log2(e) + O(logn)\n//         = O(nlogn)\n//\n// 所以基于比较的排序至少O(nlogn)\n// 堆排序、归并、快排都达到了下界",
              examFreq: 4
            },
            {
              title: "不同场景下排序算法的选择策略",
              detail: "选择排序算法需要考虑：(1)数据规模n——小规模(n<50)用简单排序O(n^2)，大规模用O(nlogn)；(2)初始状态——基本有序用插入/冒泡，随机用快排；(3)稳定性需求——需要稳定选归并/基数；(4)内存限制——O(1)空间选堆排序；(5)是否链表——链表排序选归并（链表的归并不需要额外空间）。实际工程中，许多标准库的排序使用混合策略（如小数组用插入排序+大数组用快排/归并）。",
              codeExample: "// 选择策略\n// n小(<50): 插入排序\n// n大, 基本有序: 插入/冒泡\n// n大, 随机: 快速排序\n// 需要稳定: 归并排序\n// 内存受限: 堆排序\n// 链表: 归并排序（不需要O(n)辅助空间）\n// 关键字位数少: 基数排序",
              examFreq: 4
            }
          ],
          keyPoints: "重点掌握排序算法综合比较表，能在选择题和简答题中准确对比各算法性能",
          refPages: "P453-P460",
          examFreq: 4
        }
      ]
    },
    {
      id: "ch11",
      num: 11,
      title: "查找",
      examRange: true,
      sections: [
        {
          title: "11.1 基本概念",
          points: [
            {
              title: "查找表：由同一类型数据元素构成的集合",
              detail: "查找表(Search Table)是由同一类型数据元素（或记录）构成的集合。查找表的基本操作包括：查询某个特定元素是否在表中、检索某个特定元素的属性、在表中插入或删除元素。查找表分为静态查找表（仅做查找操作）和动态查找表（查找过程中可以插入和删除元素）。查找表是查找算法的操作对象，其组织方式（存储结构）直接影响查找效率。",
              codeExample: "// 静态查找表：仅查找，不修改\n// 如：字典、电话簿、参数表\n//\n// 动态查找表：查找+插入+删除\n// 如：数据库索引、搜索引擎索引",
              examFreq: 4
            },
            {
              title: "关键字：数据元素中某个数据项的值，用于唯一标识元素",
              detail: "关键字(Key)是数据元素中某个数据项（或数据项组合）的值，用于唯一标识一个数据元素。主关键字(Primary Key)能唯一标识一个元素（如学号、身份证号），次关键字(Secondary Key)可能对应多个元素（如姓名、年龄）。查找操作就是根据给定值在查找表中确定关键字等于给定值的记录。关键字的概念与数据库中的键概念一致。",
              codeExample: "// 示例：学生记录\n// {学号:2024001, 姓名:张三, 年龄:20}\n//\n// 主关键字：学号（唯一）\n// 次关键字：姓名（可能重名）、年龄（很多人同龄）\n//\n// 查找：给定学号2024001，找到张三的记录",
              examFreq: 4
            },
            {
              title: "查找操作：根据给定值在查找表中确定关键字等于给定值的记录",
              detail: "查找操作的核心是：给定一个值K，在查找表中寻找关键字等于K的记录。如果找到，返回该记录的位置或内容（查找成功）；如果未找到，返回失败信息（查找失败）。查找操作的效率用平均查找长度(ASL)来衡量。查找是数据处理中最频繁的操作之一，数据库查询、搜索引擎、编译器的符号表管理等都需要高效的查找算法。",
              codeExample: "// 查找操作语义\n// 输入：查找表L, 给定值K\n// 输出：\n//   成功 -> 返回记录的位置/内容\n//   失败 -> 返回\"未找到\"信息\n//\n// 查找效率取决于：\n// 1. 查找表的组织方式（存储结构）\n// 2. 查找算法的选择\n// 3. 数据的分布特征",
              examFreq: 4
            },
            {
              title: "平均查找长度(ASL)：查找过程中关键字比较次数的期望值",
              detail: "平均查找长度(Average Search Length, ASL)是查找过程中关键字比较次数的数学期望。ASL = sum(Pi * Ci)，其中Pi是查找第i个元素的概率，Ci是找到第i个元素所需的比较次数。ASL越小，查找效率越高。ASL是评价查找算法性能的核心指标，类似于排序算法的时间复杂度。考试中常要求计算具体查找算法的ASL值（成功和失败两种情况）。",
              codeExample: "// ASL计算公式\n// ASL = P1*C1 + P2*C2 + ... + Pn*Cn\n//     = sum(Pi * Ci)\n//\n// Pi: 查找第i个元素的概率\n// Ci: 找到第i个元素的比较次数\n//\n// 等概率假设下: Pi = 1/n (i=1,2,...,n)",
              examFreq: 4
            },
            {
              title: "ASL的计算公式：ASL = Sum(P_i * C_i)",
              detail: "等概率假设下Pi=1/n，ASL=(C1+C2+...+Cn)/n。对于不同查找方法Ci的值不同：顺序查找Ci=i（第i个位置需要比较i次），折半查找Ci取决于判定树的结构。ASL分为成功查找ASL和失败查找ASL：成功ASL假设查找的元素一定在表中，失败ASL假设查找的元素不在表中。考研中常要求分别计算成功和失败的ASL。",
              codeExample: "// 顺序查找（等概率成功）\n// Ci = i (第i个位置比较i次)\n// ASL = (1+2+...+n)/n = (n+1)/2\n//\n// 例: n=10, ASL = (10+1)/2 = 5.5\n//\n// 失败查找: 比较n次确定不在表中\n// ASL(失败) = n",
              examFreq: 4
            }
          ],
          keyPoints: "掌握ASL的概念和计算方法，这是查找章节的核心评价指标",
          refPages: "P461-P465",
          examFreq: 4
        },
        {
          title: "11.2 静态查找",
          points: [
            {
              title: "顺序查找：从头到尾逐个比较，时间复杂度O(n)",
              detail: "顺序查找(Sequential Search)从表的第一个元素开始逐个与给定值比较，直到找到匹配元素或遍历完整个表。可以在顺序表或链表上进行，对数据无序要求。最好情况O(1)（第一个元素就匹配），最坏O(n)（最后一个或不在表中），平均O(n)。可以设置哨兵简化循环（将给定值放在数组末尾作为哨兵，免去每次循环的越界检查）。",
              codeExample: "// 顺序查找实现\nint SeqSearch(int a[], int n, int key) {\n    int i;\n    for (i = 0; i < n; i++) {\n        if (a[i] == key) return i; // 找到\n    }\n    return -1; // 未找到\n}\n\n// 带哨兵的顺序查找\nint SeqSearch_Sentry(int a[], int n, int key) {\n    a[n] = key; // 哨兵放在末尾\n    int i = 0;\n    while (a[i] != key) i++;\n    if (i < n) return i; // 找到\n    return -1; // 哨兵位置=未找到\n}",
              examFreq: 5
            },
            {
              title: "顺序查找的ASL计算：成功时(1+2+...+n)/n = (n+1)/2",
              detail: "顺序查找等概率成功时，第i个元素需要比较i次，ASL=(1+2+...+n)/n=(n+1)/2=O(n)。失败时需要比较n次（遍历完整个表），ASL=n。如果各元素的查找概率不等且已知，ASL=min需要将查找概率高的元素放在表的前面。顺序查找的ASL不依赖于数据的初始排列，是O(n)级别的。",
              codeExample: "// ASL计算\n// 成功ASL = (1+2+...+n)/n = n(n+1)/(2n) = (n+1)/2\n// 例: n=10 -> ASL = 11/2 = 5.5\n//\n// 失败ASL = n (比较n次后确定不存在)\n// 例: n=10 -> ASL = 10",
              examFreq: 5
            },
            {
              title: "带哨兵的顺序查找优化",
              detail: "哨兵(Sentinel)优化：在数组末尾（下标n）放置待查找的key值作为哨兵，查找循环从i=0开始向后比较a[i]!=key，当遇到哨兵时循环自然终止（a[n]==key一定成立）。这样循环中不需要每次检查i<n的越界条件，减少了一半的比较操作。虽然时间复杂度仍为O(n)，但常数因子更小。",
              codeExample: "// 带哨兵 vs 不带哨兵\n// 不带哨兵：每次循环检查两个条件\n//   while (i < n && a[i] != key) i++;\n//\n// 带哨兵：每次循环只检查一个条件\n//   a[n] = key;\n//   while (a[i] != key) i++;\n//\n// 查找成功时效率相同\n// 查找失败时：\n//   不带哨兵: 比较n次+越界检查n次 = 2n次\n//   带哨兵: 比较n+1次",
              examFreq: 5
            },
            {
              title: "折半查找（二分查找）：有序表上的高效查找，时间复杂度O(logn)",
              detail: "折半查找(Binary Search)要求查找表是有序的（升序或降序）。算法：设low和high分别指向查找区间的两端，取mid=(low+high)/2，比较a[mid]与key：(1)a[mid]==key则查找成功；(2)key<a[mid]则在左半区间[low,mid-1]继续；(3)key>a[mid]则在右半区间[mid+1,high]继续。每比较一次区间缩小一半，时间复杂度O(logn)。折半查找只适用于顺序存储的有序表（不能用于链表）。",
              codeExample: "// 折半查找实现\nint BinarySearch(int a[], int n, int key) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = (low + high) / 2;\n        if (a[mid] == key) return mid;     // 找到\n        else if (key < a[mid]) high = mid - 1; // 左半\n        else low = mid + 1;                // 右半\n    }\n    return -1; // 未找到\n}\n// 每次区间减半: O(logn)",
              examFreq: 5
            },
            {
              title: "折半查找的判定树及其构造方法",
              detail: "折半查找的判定树(Decision Tree)是将折半查找过程中mid的选择用二叉树表示。根结点是第一次的mid，左子树是左半区间的判定树，右子树是右半区间的判定树。n个元素的判定树是一棵扩展二叉树（有n个内部结点和n+1个外部结点/失败结点）。对于n=10的有序表，判定树的构造：mid依次为4,1,7,0,2,5,8,3,6,9。判定树是计算ASL的重要工具。",
              codeExample: "// 判定树构造（n=10，下标0~9）\n// 第1次: mid=(0+9)/2=4\n//   左区间[0,3]: mid=(0+3)/2=1\n//     左[0,0]: mid=0  右[2,3]: mid=2\n//       左[3,3]: mid=3\n//   右区间[5,9]: mid=(5+9)/2=7\n//     左[5,6]: mid=5 右[8,9]: mid=8\n//       右[6,6]:mid=6  右[9,9]:mid=9\n//\n//        4\n//       / \\\\\n//      1     7\n//     /|\\   /|\\\n//    0 2  3 5  8\n//          \\    \\\\\n//           6   9",
              examFreq: 5
            },
            {
              title: "折半查找的ASL计算：利用判定树求成功和失败时的ASL",
              detail: "成功ASL：利用判定树，每个内部结点的层次就是查找该元素所需的比较次数。ASL=所有内部结点层次之和/n。失败ASL：每个外部结点（失败结点）的层次就是失败查找所需的比较次数。ASL=所有外部结点层次之和/(n+1)。对于n=10的判定树，成功ASL=(1*1+2*2+3*4+4*2)/10=29/10=2.9。失败ASL=(3*4+4*7)/11=40/11约3.64。",
              codeExample: "// ASL计算示例（n=10）\n// 判定树各层内部结点数:\n// 第1层: 1个(4) -> 比较1次\n// 第2层: 2个(1,7) -> 比较2次\n// 第3层: 4个(0,2,3,5,8) -> 注意有5个在第3层？\n// 实际: 第3层4个, 第4层2个\n//\n// 成功ASL = (1+2*2+3*4+4*2)/10 = 29/10 = 2.9\n//\n// n个元素的折半查找ASL(成功):\n// ASL 约等于 log2(n+1) - 1",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握折半查找的过程、判定树构造和ASL计算，判定树相关的计算是高频考点",
          refPages: "P465-P480",
          examFreq: 5
        },
        {
          title: "11.3 动态查找",
          points: [
            {
              title: "二叉排序树(BST)的定义：左子树<根<右子树",
              detail: "二叉排序树(Binary Search Tree, BST)或称二叉搜索树，是一棵二叉树，满足：(1)若左子树不空，则左子树上所有结点的值均小于根结点的值；(2)若右子树不空，则右子树上所有结点的值均大于根结点的值；(3)左右子树也分别是BST。BST的中序遍历得到有序序列。BST既支持高效的查找（O(logn)平均），又支持动态的插入和删除。BST是动态查找表的典型实现。",
              codeExample: "// BST定义与性质\ntypedef struct BSTNode {\n    int key;\n    struct BSTNode *lchild, *rchild;\n} BSTNode, *BSTree;\n\n// BST性质:\n// 左子树所有结点 < 根 < 右子树所有结点\n// 中序遍历结果是有序序列\n//\n// 示例:\n//       5\n//      / \\\\\n//     3   8\n//    / \\\\n//   1   4\n// 中序: 1 3 4 5 8（有序）",
              examFreq: 5
            },
            {
              title: "BST的查找、插入和删除操作",
              detail: "查找：从根开始，key小于当前结点走左子树，大于走右子树，等于则找到。插入：先查找插入位置（找到空位置），创建新结点插入。删除：分三种情况处理——叶子直接删除；只有左或右子树用子树替代；有左右子树用中序前驱（左子树最大值）或中序后继（右子树最小值）替代后删除替代结点。BST的查找/插入时间取决于树的高度，平均O(logn)，最坏O(n)（退化为链）。",
              codeExample: "// BST查找\nBSTNode* BST_Search(BSTree T, int key) {\n    while (T && T->key != key) {\n        if (key < T->key) T = T->lchild;\n        else T = T->rchild;\n    }\n    return T;\n}\n\n// BST插入\nvoid BST_Insert(BSTree *T, int key) {\n    if (!*T) {\n        *T = (BSTNode*)malloc(sizeof(BSTNode));\n        (*T)->key = key;\n        (*T)->lchild = (*T)->rchild = NULL;\n        return;\n    }\n    if (key < (*T)->key) BST_Insert(&(*T)->lchild, key);\n    else if (key > (*T)->key) BST_Insert(&(*T)->rchild, key);\n}",
              examFreq: 5
            },
            {
              title: "BST删除结点的三种情况：叶子/仅有左或右子树/有两个子树",
              detail: "删除是BST最复杂的操作，分三种情况：(1)叶子结点——直接删除即可，其父结点的相应指针置NULL；(2)仅有左子树或右子树——用其唯一的子树替代该结点（子树接到父结点上）；(3)有左右两个子树——用该结点的中序前驱（左子树最右下的结点）或中序后继（右子树最左下的结点）替代该结点的值，然后删除前驱/后继结点（前驱/后继最多有一个子树，退化为情况1或2）。考试中常考手动模拟BST的删除过程。",
              codeExample: "// BST删除实现\nvoid BST_Delete(BSTree *T, int key) {\n    if (!*T) return;\n    if (key < (*T)->key) BST_Delete(&(*T)->lchild, key);\n    else if (key > (*T)->key) BST_Delete(&(*T)->rchild, key);\n    else { // 找到要删除的结点\n        if (!(*T)->rchild) { // 无右子树或叶子\n            BSTNode *temp = *T;\n            *T = (*T)->lchild;\n            free(temp);\n        } else if (!(*T)->lchild) { // 无左子树\n            BSTNode *temp = *T;\n            *T = (*T)->rchild;\n            free(temp);\n        } else { // 有两个子树\n            // 用中序前驱替代\n            BSTNode *pre = (*T)->lchild;\n            while (pre->rchild) pre = pre->rchild;\n            (*T)->key = pre->key;\n            BST_Delete(&(*T)->lchild, pre->key);\n        }\n    }\n}",
              examFreq: 5
            },
            {
              title: "平衡二叉树(AVL树)的定义：任意结点左右子树高度差不超过1",
              detail: "平衡二叉树(AVL Tree)是自平衡的二叉排序树，由Adelson-Velsky和Landis提出。定义：任意结点的左子树和右子树的高度差的绝对值不超过1（称为平衡因子BF=左子树高度-右子树高度，BF∈{-1,0,1}）。AVL树保证了树的高度始终为O(logn)，从而保证了查找/插入/删除的时间复杂度为O(logn)。AVL树是BST的改进，通过旋转操作维持平衡。",
              codeExample: "// AVL树结点定义\ntypedef struct AVLNode {\n    int key;\n    int bf; // 平衡因子 = 左子树高度 - 右子树高度\n    struct AVLNode *lchild, *rchild;\n} AVLNode;\n\n// AVL树性质:\n// 对每个结点: |BF| <= 1\n// 即左子树高度和右子树高度差不超过1\n//\n// 示例（平衡的BST）:\n//       8 (BF=0)\n//      / \\\\\n//     4   10\n//    /\\   /\\\n//   2 6 9  12\n// 所有BF ∈ {-1,0,1}",
              examFreq: 5
            },
            {
              title: "AVL树的四种旋转调整：LL、RR、LR、RL",
              detail: "AVL树在插入或删除后可能失去平衡（某结点|BF|>1），需要通过旋转恢复平衡。四种旋转：(1)LL旋转——在左子树的左子树上插入导致不平衡，右旋一次。(2)RR旋转——在右子树的右子树上插入导致不平衡，左旋一次。(3)LR旋转——在左子树的右子树上插入导致不平衡，先左旋左子树再右旋根。(4)RL旋转——在右子树的左子树上插入导致不平衡，先右旋右子树再左旋根。旋转操作只改变指针不改变中序序列。这是考研必考内容。",
              codeExample: "// LL旋转（右旋）\n// 失衡:    C(BF=2)          旋转后:  A(BF=0)\n//         /       \\                / \\\\\n//     A(BF=1)  C_r            A_l    C\n//     / \\                      /      / \\\\\n//   A_l  A_r                 ...    A_r   C_r\n//\n// RR旋转（左旋）：与LL对称\n//\n// LR旋转：先左旋A，再右旋C\n//\n// RL旋转：先右旋C，再左旋A",
              examFreq: 5
            },
            {
              title: "AVL树的查找/插入/删除的时间复杂度O(logn)",
              detail: "AVL树的高度始终为O(logn)（n个结点的AVL树高度不超过1.44*log2(n+2)），因此查找、插入、删除的时间复杂度均为O(logn)。插入最多需要O(logn)次比较加O(1)次旋转。删除最多需要O(logn)次比较加O(logn)次旋转（删除后可能需要沿路径向上多次旋转）。AVL树的性能稳定，适合查找操作频繁且需要动态更新的场景。",
              codeExample: "// 性能分析\n// 查找: O(logn) - 与BST相同，但最坏情况保证\n// 插入: O(logn) - 查找位置O(logn) + 旋转O(1)\n// 删除: O(logn) - 查找位置O(logn) + 旋转O(logn)\n//\n// 对比BST:\n// BST最坏O(n)（退化为链）\n// AVL最坏O(logn)（保持平衡）",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握BST的操作和AVL树的四种旋转调整，能手动构造和调整平衡二叉树",
          refPages: "P480-P495",
          examFreq: 5
        },
        {
          title: "11.4 哈希查找",
          points: [
            {
              title: "哈希查找的基本思想：根据关键字直接计算存储地址",
              detail: "哈希查找(Hash Search)的基本思想：根据关键字key，通过一个函数H(key)（哈希函数/散列函数）直接计算出该元素在存储结构中的地址。理想情况下，查找时间为O(1)。哈希查找不需要比较关键字（无冲突时），直接通过计算得到位置。哈希查找的核心问题是哈希函数的设计和冲突处理。",
              codeExample: "// 哈希查找基本流程\n// 1. 创建哈希表:\n//    H(key) = key % m（m为表长）\n//    将元素存入计算得到的地址\n//\n// 2. 查找:\n//    addr = H(key)\n//    如果HashTable[addr].key == key -> 找到\n//    否则按冲突处理方法继续探测\n\n// 理想情况：O(1)查找",
              examFreq: 5
            },
            {
              title: "哈希函数的构造方法：直接定址法、除留余数法、数字分析法、平方取中法",
              detail: "常用哈希函数构造方法：(1)直接定址法——H(key)=key或H(key)=a*key+b，适合关键字分布连续的情况；(2)除留余数法——H(key)=key%p，p取不大于表长的最大素数，最常用；(3)数字分析法——取关键字的若干位组合作为哈希值，适合已知关键字分布的情况；(4)平方取中法——取key^2的中间几位作为哈希值。考研中最常考的是除留余数法。",
              codeExample: "// 除留余数法示例\n// 表长m=11, p=11（最大素数<=m）\n// H(key) = key % 11\n//\n// key: 19 01 23 14 55 68 11 82 36\n// H:   8  1  1  3  0  2  0  5  3\n//\n// 冲突: 01和23都映射到位置1\n//        19和82都映射到位置8\n//\n// p的选择很重要：\n// p取素数可以减少冲突",
              examFreq: 5
            },
            {
              title: "除留余数法：H(key) = key % p（p取不大于表长的最大素数）",
              detail: "除留余数法(Division Method)是最常用的哈希函数，H(key)=key mod p。p的选择至关重要：(1)p应为素数，避免p是关键字基数的幂的倍数（否则同余关系导致冲突集中）；(2)p取不大于表长m的最大素数。例如m=12时取p=11，m=100时取p=97。p选择得当可以大大减少冲突的概率。",
              codeExample: "// p选择示例\n// m=12 -> p=11\n// m=100 -> p=97\n// m=1000 -> p=997\n// m=10000 -> p=9973\n//\n// 为什么p要是素数？\n// 若p=10，key=123和key=3的H值分别为3和3\n// 尾数相同的key全冲突\n// 素数可以避免这种规律性冲突",
              examFreq: 5
            },
            {
              title: "冲突处理——开放定址法：线性探测、二次探测、双重哈希",
              detail: "开放定址法(Open Addressing)——冲突时在哈希表中按某种探测序列寻找下一个空位置。三种探测方式：(1)线性探测(Linear Probing)——di=1,2,3,...，顺序查找下一个空位，简单但容易产生聚集现象；(2)二次探测(Quadratic Probing)——di=1^2,(-1)^2,2^2,(-2)^2,...，减少聚集但可能探测不到所有位置；(3)双重哈希(Double Hashing)——di=i*h2(key)，使用第二个哈希函数确定步长。装填因子alpha=n/m影响探测效率。",
              codeExample: "// 线性探测示例\n// m=11, H(key)=key%11\n// 插入: 19->8, 01->1, 23->1(冲突)->2, 14->3\n// 55->0, 68->2(冲突)->3(冲突)->4\n// 11->0(冲突)->1(冲突)->5\n// 82->5(冲突)->6, 36->3(冲突)->4->5->6->7\n//\n// 哈希表:\n// 地址: 0   1   2   3   4   5   6   7   8   9   10\n// 元素: 55  01  23  14  68  11  82  36  19  -  -\n//\n// 聚集现象: 相邻地址都被占用，\n// 新冲突要探测很远",
              examFreq: 5
            },
            {
              title: "冲突处理——链地址法：将同义词用链表链接",
              detail: "链地址法(Separate Chaining)——将所有冲突的同义词（哈希值相同的元素）用链表链接。哈希表的每个位置存储一个链表的头指针。查找时先计算H(key)，然后在对应链表中顺序查找。链地址法不会产生聚集现象，适合装填因子较大的情况，删除操作简单（直接从链表中删除结点）。缺点是每个结点需要额外的指针域空间。",
              codeExample: "// 链地址法示例\n// m=7, H(key)=key%7\n// 插入: 14->0, 23->2, 9->2, 36->1, 55->6\n//\n// 地址 0: [14]\n// 地址 1: [36]\n// 地址 2: [23] -> [9]\n// 地址 3: []\n// 地址 4: []\n// 地址 5: []\n// 地址 6: [55]\n//\n// 23和9冲突(H值都是2)，用链表链接\n// 查找key=9: 先H(9)=2，再在链表[23]->[9]中查找",
              examFreq: 5
            },
            {
              title: "哈希表的ASL分析：成功查找和失败查找的ASL计算",
              detail: "ASL计算需要先列出每个元素的探测次数（或链表中的位置）。(1)成功ASL=sum(每个元素的查找比较次数)/n。线性探测法中元素的比较次数等于从哈希地址到实际位置的探测步数加1。链地址法中比较次数等于元素在链表中的位置。(2)失败ASL：线性探测法中计算从每个地址出发探测到空位的平均步数；链地址法中计算空链表的概率和平均比较次数。装填因子alpha=n/m越大，冲突越多，ASL越大。",
              codeExample: "// 线性探测ASL计算示例\n// 表: 55 01 23 14 68 11 82 36 19 - -\n//      0  1  2  3  4  5  6  7  8  9  10\n//\n// 每个元素的比较次数:\n// 55: H=0, 比较1次\n// 01: H=1, 比较1次\n// 23: H=1, 冲突->2, 比较2次\n// 14: H=3, 比较1次\n// 68: H=2, 冲突->3->4, 比较3次\n// 11: H=0, 冲突->1->2->3->4->5, 比较6次\n// 82: H=5, 冲突->6, 比较2次\n// 36: H=3, 冲突->4->5->6->7, 比较5次\n// 19: H=8, 比较1次\n//\n// ASL(成功) = (1+1+2+1+3+6+2+5+1)/9 = 22/9 约 2.44",
              examFreq: 5
            },
            {
              title: "装填因子alpha = n/m 对ASL的影响",
              detail: "装填因子(Load Factor)alpha=n/m是表中已存元素个数n与表长m的比值。alpha越大，冲突概率越高，ASL越大。线性探测法的ASL与alpha的关系：ASL(成功)约为(1+1/(1-alpha))/2，ASL(失败)约为1/(1-alpha)^2/2。链地址法的ASL：ASL(成功)约为1+alpha/2，ASL(失败)约为alpha+e^(-alpha)。通常建议alpha不超过0.75（线性探测不超过0.5）。考试中常给定alpha要求计算ASL的近似值。",
              codeExample: "// alpha与ASL的关系（线性探测）\n// alpha=0.5: ASL(成功)约1.4, ASL(失败)约2.5\n// alpha=0.75: ASL(成功)约2.0, ASL(失败)约8.5\n// alpha=0.9: ASL(成功)约5.5, ASL(失败)约50.5\n//\n// alpha与ASL的关系（链地址法）\n// alpha=0.5: ASL(成功)约1.25, ASL(失败)约1.5\n// alpha=0.75: ASL(成功)约1.38, ASL(失败)约2.0\n// alpha=0.9: ASL(成功)约1.45, ASL(失败)约2.5\n//\n// 建议: alpha <= 0.75(链地址), alpha <= 0.5(线性探测)",
              examFreq: 5
            }
          ],
          keyPoints: "重点掌握除留余数法构造哈希函数、线性探测和链地址法处理冲突，能计算哈希表的ASL",
          refPages: "P495-P510",
          examFreq: 5
        }
      ]
    }
  ]
};