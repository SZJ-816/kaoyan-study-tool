var CLANGUAGE_DATA = {
  meta: {
    title: 'C语言程序设计基础',
    subtitle: '数据结构前置知识',
    examInfo: '808数据结构与程序设计考试中，算法题需用C/C++实现',
    bookInfo: 'C语言是808考试编程语言基础，需熟练掌握',
    color: '#8b5cf6'
  },
  chapters: [
    {
      id: 'cl-ch1',
      num: 1,
      title: 'C语言基础语法',
      examRange: true,
      sections: [
        {
          title: '1.1 数据类型与变量',
          points: [
            {
              title: '基本数据类型',
              detail: 'C语言的基本数据类型包括整型(int)、字符型(char)、浮点型(float/double)和空类型(void)。整型又分为short(短整型,通常2字节)、int(整型,通常4字节)、long(长整型,4或8字节)，不同编译器和平台下占用字节数可能不同，可用sizeof运算符查看。字符型char本质上是1字节的整数，存储的是字符的ASCII码值，例如\'A\'的值是65。浮点型分为单精度float(4字节,约6-7位有效数字)和双精度double(8字节,约15-16位有效数字)。在数据结构中，int用于表示元素个数、下标索引等，char常用于表示字符数据，double用于需要高精度的计算场景。',
              codeExample: 'int a = 10;          // 整型，通常4字节\nchar ch = \'A\';       // 字符型，1字节，本质存储ASCII码65\nfloat f = 3.14f;     // 单精度浮点，4字节，注意f后缀\ndouble d = 3.14159;  // 双精度浮点，8字节\nlong l = 100000L;    // 长整型\nshort s = 32767;     // 短整型，范围-32768~32767\nunsigned int u = 42; // 无符号整型，范围0~4294967295\n\n// 在数据结构中的典型用途\nint n = 10;          // 表示线性表长度\nint i = 0;           // 用于循环控制变量\nint data = 100;      // 存储结点的数据域',
              examFreq: 5
            },
            {
              title: '变量的声明与初始化',
              detail: '变量声明指定变量的类型和名称。C语言要求变量必须先声明后使用。声明可以在函数开头(传统C89风格)或任何语句位置(C99及以后)。变量可以在声明时同时初始化赋值，未初始化的局部变量的值是不确定的(垃圾值)，而全局变量和静态变量默认初始化为0。在数据结构编程中，良好的变量命名习惯和及时初始化能有效避免难以调试的错误。常见错误包括：使用未初始化的变量、变量名拼写错误、在错误的作用域中声明变量等。',
              codeExample: '// 变量声明与初始化\nint length;          // 声明，未初始化(值不确定)\nint length = 0;      // 声明并初始化为0\nint i, j, k;         // 同时声明多个同类型变量\nint a = 1, b = 2;    // 同时声明并初始化\n\n// 数据结构中的典型变量声明\nint data[100];       // 声明数组，元素值未初始化\nint *p = NULL;       // 声明指针并初始化为空\nint count = 0;       // 计数器，务必初始化为0\nint maxVal = -99999; // 求最大值时初始化为极小值\nint minVal = 99999;  // 求最小值时初始化为极大值\n\n// C99允许在for循环中声明变量\nfor (int i = 0; i < n; i++) {\n    // i只在for循环作用域内有效\n}',
              examFreq: 5
            },
            {
              title: '常量与宏定义常量',
              detail: 'C语言中常量是程序运行期间不能被修改的值。常量分为字面常量(如10、3.14、\'a\')和符号常量。符号常量通常用#define宏定义或const关键字定义。#define是预处理器指令，只是简单的文本替换，没有类型检查；const定义的是有类型的常量，编译器会进行类型检查。在数据结构中，常用于定义数组的最大容量、特殊标志值(如-1表示查找失败)等。考试中常考#define与const的区别。',
              codeExample: '// 方式一：#define宏定义常量(预处理阶段替换)\n#define MAXSIZE 100      // 线性表最大长度\n#define OK 1             // 操作成功标志\n#define ERROR 0          // 操作失败标志\n#define OVERFLOW -2      // 内存溢出标志\n#define TRUE 1\n#define FALSE 0\n\n// 方式二：const关键字(编译阶段检查类型)\nconst int MAXSIZE = 100;\nconst double PI = 3.14159265;\n\n// 字面常量\nint a = 10;         // 整型常量\ndouble b = 3.14;    // 浮点常量\nchar c = \'A\';      // 字符常量\nchar *s = "hello";  // 字符串常量(存储在只读区)\n\n// 数据结构中的典型用法\n#define ElemType int    // 用宏定义数据元素类型，方便修改\nElemType data[MAXSIZE]; // 使用宏定义的类型和大小',
              examFreq: 4
            },
            {
              title: 'sizeof运算符与数据类型大小',
              detail: 'sizeof是C语言的运算符(不是函数)，用于获取数据类型或变量所占的字节数。它在编译时求值，结果类型为size_t(无符号整型)。在数据结构中，sizeof非常重要：计算数组长度(数组总字节数/单个元素字节数)、动态内存分配时指定大小、结构体对齐分析等。常见考点：指针大小(32位系统4字节，64位系统8字节，与指向的类型无关)、结构体大小(考虑内存对齐)、数组与指针的sizeof区别。',
              codeExample: '// 基本数据类型的大小\nprintf("%lu\\n", sizeof(int));      // 通常输出4\nprintf("%lu\\n", sizeof(char));     // 一定输出1\nprintf("%lu\\n", sizeof(double));   // 通常输出8\nprintf("%lu\\n", sizeof(float));    // 通常输出4\nprintf("%lu\\n", sizeof(long));     // 4或8\n\n// 指针大小(与所指类型无关，与平台有关)\nint *p;\nchar *q;\nprintf("%lu\\n", sizeof(p));  // 32位:4, 64位:8\nprintf("%lu\\n", sizeof(q));  // 与p相同\n\n// 数组的sizeof(重点考点)\nint arr[10];\nprintf("%lu\\n", sizeof(arr));    // 40 = 10 * 4\nprintf("%lu\\n", sizeof(arr[0])); // 4\nint len = sizeof(arr) / sizeof(arr[0]); // 计算数组长度=10\n\n// 用sizeof计算动态内存分配大小\nint *p = (int *)malloc(100 * sizeof(int)); // 分配400字节',
              examFreq: 5
            }
          ],
          keyPoints: '重点掌握基本数据类型的字节大小、变量初始化规则、#define与const的区别、sizeof运算符(特别是数组和指针的sizeof差异)',
          refPages: 'P1-P15',
          examFreq: 5
        },
        {
          title: '1.2 运算符与表达式',
          points: [
            {
              title: '算术运算符与自增自减',
              detail: 'C语言算术运算符包括+(加)、-(减)、*(乘)、/(除)、%(取模/取余)。除法运算中，两个整数相除结果仍为整数(截断小数部分)，浮点数相除才得到浮点结果。取模运算%只能用于整数。自增(++)和自减(--)运算符分为前置(++i)和后置(i++)两种形式：前置是先自增再使用，后置是先使用再自增。在数据结构中，++/--常用于循环控制、指针移动，而%常用于循环队列(求模运算实现环形索引)。',
              codeExample: '// 除法与取模\nint a = 7 / 2;     // a = 3(整数除法，截断小数)\ndouble b = 7.0 / 2; // b = 3.5(浮点除法)\nint c = 7 % 2;     // c = 1(取模运算)\n\n// 自增自减的区别\nint i = 5;\nint a = ++i;  // 先i=6，再a=6 (前置：先加后用)\nint j = 5;\nint b = j++;  // 先b=5，再j=6 (后置：先用后加)\n\n// 数据结构中的应用：循环队列\nint rear = 0, front = 0, maxsize = 10;\nrear = (rear + 1) % maxsize;  // 循环移动rear指针\nfront = (front + 1) % maxsize; // 循环移动front指针\n\n// 注意：不要在一个表达式中对同一变量多次使用++/--\n// int k = i++ + ++i; // 未定义行为，严禁使用',
              examFreq: 5
            },
            {
              title: '关系运算符与逻辑运算符',
              detail: '关系运算符包括==(等于)、!=(不等于)、>(大于)、<(小于)、>=(大于等于)、<=(小于等于)，运算结果为int类型，真为1，假为0。逻辑运算符包括&&(逻辑与)、||(逻辑或)、!(逻辑非)，操作数和结果均为int。C语言中，非零值为真，零值为假。短路求值特性：对于&&，若左操作数为假则不再计算右操作数；对于||，若左操作数为真则不再计算右操作数。在数据结构中，关系和逻辑运算广泛用于条件判断、边界检查等。',
              codeExample: '// 关系运算符\nint a = 5, b = 3;\nprintf("%d\\n", a > b);    // 1(真)\nprintf("%d\\n", a == b);   // 0(假)\nprintf("%d\\n", a != b);   // 1(真)\n\n// 逻辑运算符(注意短路求值)\nint x = 0, y = 10;\nif (x != 0 && y / x > 2) {\n    // x=0时，&&短路，不会执行y/x，避免了除零错误\n}\n\nif (x == 0 || y > 5) {\n    // x=0为真，||短路，不计算y>5，条件成立\n}\n\n// 数据结构中的应用：边界检查\nint i = 5, n = 10;\nif (i >= 0 && i < n) {\n    // 下标越界检查，必须先检查i>=0\n    printf("合法下标\\n");\n}\n\n// 常见错误：= 和 == 混淆\nif (a = 0) { ... }  // 这是赋值，条件永远为假！\nif (a == 0) { ... } // 这才是比较',
              examFreq: 5
            },
            {
              title: '位运算符',
              detail: 'C语言提供6种位运算符：&(按位与)、|(按位或)、^(按位异或)、~(按位取反)、<<(左移)、>>(右移)。位运算直接对整数的二进制位进行操作，效率高于算术运算。常见应用：用&(与)判断奇偶(n&1)、用^交换两个变量(不借助第三变量)、用<<和>>实现快速乘除2的幂。在数据结构考试中，位运算主要出现在哈希函数设计、位图(bitmap)等场景。',
              codeExample: '// 按位与&：判断奇偶\nint n = 7;\nif (n & 1) printf("奇数\\n");   // n&1=1，为真\nelse printf("偶数\\n");\n\n// 按位异或^：交换两个变量(不借助临时变量)\nint a = 3, b = 5;\na = a ^ b;  // a = 3^5 = 6\nb = a ^ b;  // b = 6^5 = 3\na = a ^ b;  // a = 6^3 = 5\n// 此时a=5, b=3，交换成功\n\n// 左移<<和右移>>：快速乘除\nint x = 1 << 3;   // x = 8, 等价于 1 * 2^3\nint y = 16 >> 2;  // y = 4, 等价于 16 / 2^2\n\n// 位运算在数据结构中的应用\n// 用位运算判断一个数是否为2的幂\nint num = 16;\nif (num > 0 && (num & (num - 1)) == 0) {\n    printf("%d是2的幂\\n", num);\n}',
              examFreq: 3
            },
            {
              title: '类型转换与强制类型转换',
              detail: 'C语言中当不同类型的数据参与运算时，会发生隐式类型转换(自动类型提升)，遵循"低精度向高精度提升"的原则：char/short -> int -> unsigned -> long -> double -> long double。也可以使用强制类型转换运算符(类型名)显式转换。常见场景：整数除法转浮点除法、指针类型转换(void*转其他类型)、malloc返回值转换。在数据结构中，malloc的返回值需要强制转换为目标指针类型，这是非常高频的写法。',
              codeExample: '// 隐式类型转换(自动提升)\nint a = 3;\ndouble b = 2.0;\ndouble c = a / b;    // a先提升为double，结果1.5\nint d = a + b;      // b转int? 不，a提升为double，d=5(截断)\n\n// 强制类型转换\nint x = 7, y = 2;\ndouble result = (double)x / y;  // 先把x转double，再做除法，结果3.5\n// 注意：如果写成 (double)(x / y)，则先整数除法得3，再转double得3.0\n\n// 数据结构中的核心应用：malloc返回值转换\nint *arr = (int *)malloc(100 * sizeof(int));\nstruct Node *p = (struct Node *)malloc(sizeof(struct Node));\n\n// 指针类型转换\nvoid *ptr = malloc(100);\nint *ip = (int *)ptr;    // void*转int*\nchar *cp = (char *)ptr;  // void*转char*',
              examFreq: 4
            },
            {
              title: '赋值运算符与复合赋值运算符',
              detail: '赋值运算符=将右边的值赋给左边的变量。复合赋值运算符将算术/位运算与赋值结合：+=、-=、*=、/=、%=、&=、|=、^=、<<=、>>=。例如a += b等价于a = a + b。复合赋值运算符使代码更简洁，且在某些情况下编译器能做更好的优化。在数据结构中，复合赋值运算符广泛用于计数器递增、指针偏移、累加求和等操作。',
              codeExample: '// 基本赋值\nint a = 10;\na = 20;           // 重新赋值\n\n// 复合赋值运算符\nint sum = 0;\nsum += 5;    // sum = sum + 5 = 5\nsum -= 2;    // sum = sum - 2 = 3\nsum *= 4;    // sum = sum * 4 = 12\nsum /= 3;    // sum = sum / 3 = 4\nsum %= 3;    // sum = sum % 3 = 1\n\n// 在数据结构中的典型用法\nint count = 0;\nfor (int i = 0; i < n; i++) {\n    count++;           // 等价于 count += 1\n}\n\nint *p = arr;\np += 2;              // 指针向后移动2个元素\np--;                  // 指针向前移动1个元素',
              examFreq: 3
            }
          ],
          keyPoints: '重点掌握整数除法截断规则、自增自减的前置后置区别、逻辑运算短路求值、强制类型转换(尤其malloc)、运算符优先级',
          refPages: 'P15-P30',
          examFreq: 5
        },
        {
          title: '1.3 输入输出基础',
          points: [
            {
              title: 'printf格式化输出',
              detail: 'printf是C标准库(stdio.h)中最常用的输出函数，通过格式控制字符串和可变参数实现格式化输出。常用格式说明符：%d(整型)、%f(浮点型,默认6位小数)、%.2f(保留2位小数)、%c(字符)、%s(字符串)、%p(指针地址)、%ld(long)、%u(无符号)、%x(十六进制)、%o(八进制)。%%用于输出百分号本身。在数据结构考试中，printf常用于调试输出和结果展示。',
              codeExample: '#include <stdio.h>\n\nint main() {\n    int a = 42;\n    double pi = 3.14159;\n    char ch = \'A\';\n    char str[] = "hello";\n    int *p = &a;\n    \n    printf("整数: %d\\n", a);          // 输出: 整数: 42\n    printf("浮点: %f\\n", pi);         // 输出: 浮点: 3.141590\n    printf("保留2位: %.2f\\n", pi);    // 输出: 保留2位: 3.14\n    printf("字符: %c\\n", ch);         // 输出: 字符: A\n    printf("字符串: %s\\n", str);      // 输出: 字符串: hello\n    printf("指针地址: %p\\n", p);      // 输出: 指针地址: 0x...\n    printf("十六进制: %x\\n", a);      // 输出: 十六进制: 2a\n    printf("八进制: %o\\n", a);        // 输出: 八进制: 52\n    printf("百分号: %%\\n");            // 输出: 百分号: %\n    return 0;\n}',
              examFreq: 3
            },
            {
              title: 'scanf格式化输入',
              detail: 'scanf用于从标准输入读取格式化数据。注意：scanf的参数中，普通变量需要加&取地址符(因为scanf需要知道将数据写入哪个内存地址)，而数组名和指针本身已经是地址，不需要再加&。scanf返回成功读取的数据项数。常见错误：忘记加&、缓冲区残留换行符导致字符输入跳过。在考试编程中，scanf用于读取测试数据，需要特别注意输入格式的匹配。',
              codeExample: '#include <stdio.h>\n\nint main() {\n    int a;\n    double b;\n    char ch;\n    char str[100];\n    \n    // 读取整数和浮点数(注意变量前的&)\n    scanf("%d", &a);       // 从键盘读取一个整数\n    scanf("%lf", &b);      // double用%lf(注意不是%f)\n    scanf(" %c", &ch);     // 注意前面的空格，跳过空白字符\n    scanf("%s", str);      // 数组名本身就是地址，不加&\n    \n    // 读取多个值\n    // scanf("%d %d", &a, &b);  // 用空格分隔\n    \n    // scanf的返回值：成功读取的项目数\n    int ret = scanf("%d %d", &a, &b);\n    if (ret == 2) {\n        printf("成功读取两个数\\n");\n    } else {\n        printf("输入格式错误，只读取了%d个\\n", ret);\n    }\n    return 0;\n}',
              examFreq: 3
            }
          ],
          keyPoints: '掌握printf格式说明符(%d %f %c %s %p %lf)、scanf的&取地址符使用规则、double用%lf读取',
          refPages: 'P30-P38',
          examFreq: 3
        },
        {
          title: '1.4 表达式与运算符优先级',
          points: [
            {
              title: '运算符优先级与结合性',
              detail: 'C语言运算符优先级从高到低大致为：括号() > 单目运算符(!, ++, --, -, (类型)) > 算术运算符(*, /, % > +, -) > 关系运算符(<, <=, >, >= > ==, !=) > 逻辑运算符(&& > ||) > 赋值运算符(=, +=等) > 逗号运算符。大多数双目运算符是左结合的(从左到右计算)，赋值运算符和单目运算符是右结合的。在实际编程中，建议多用括号来明确运算顺序，避免记忆优先级。',
              codeExample: '// 优先级示例\nint a = 2 + 3 * 4;     // 先乘后加: 2 + 12 = 14\nint b = (2 + 3) * 4;   // 先算括号内: 5 * 4 = 20\n\n// 关系运算符优先级低于算术运算符\nint c = 1 + 2 > 1 + 1; // 先算术(3 > 2)，结果为1(真)\n\n// 逻辑运算符优先级: ! > && > ||\nint d = !0 && 1 || 0;  // !0=1, 1&&1=1, 1||0=1\n\n// 赋值运算符是右结合的\nint x, y, z;\nx = y = z = 10;  // 等价于 x = (y = (z = 10))\n\n// 建议：多用括号，提高可读性\nint result = (a + b) * (c - d) / (e + f);\nif ((i >= 0) && (i < n) && (arr[i] > key)) {\n    // 清晰的多条件判断\n}',
              examFreq: 4
            },
            {
              title: '逗号运算符与三目运算符',
              detail: '逗号运算符(,)是C语言中优先级最低的运算符，从左到右依次计算每个表达式，整个逗号表达式的值是最后一个表达式的值。三目条件运算符(?:)是C语言中唯一需要三个操作数的运算符，语法为"条件 ? 表达式1 : 表达式2"，条件为真时返回表达式1的值，否则返回表达式2的值。逗号运算符在for循环中常用于同时初始化或更新多个变量，三目运算符常用于简单的条件赋值。',
              codeExample: '// 逗号运算符(在for循环中常用)\nfor (int i = 0, j = n - 1; i < j; i++, j--) {\n    // i从前往后，j从后往前，同时移动\n}\n\nint a, b, c;\na = (b = 3, c = 5, b + c); // 先b=3, 再c=5, 最后a = b+c = 8\n\n// 三目运算符\nint max = (a > b) ? a : b;  // 求a和b中的较大值\nint abs_x = (x >= 0) ? x : -x; // 求绝对值\n\n// 三目运算符在数据结构中的应用\n// 简单的空链表判断\nstruct Node *head = NULL;\nint isEmpty = (head == NULL) ? 1 : 0;\n\n// 交换两个值\nint temp;\n(a > b) ? (temp = a, a = b, b = temp) : (temp = b, b = a, a = temp);\n\n// 注意：三目运算符可以嵌套，但嵌套过深影响可读性\nint max3 = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);',
              examFreq: 3
            }
          ],
          keyPoints: '掌握运算符优先级排序、赋值运算符的右结合性、逗号运算符在for循环中的使用、三目运算符的简洁条件赋值',
          refPages: 'P38-P45',
          examFreq: 3
        },
        {
          title: '1.5 数据的存储与表示',
          points: [
            {
              title: '整数的存储：原码、反码、补码',
              detail: '计算机中整数以补码形式存储。正数的原码、反码、补码相同。负数的原码是符号位为1的绝对值二进制；反码是原码除符号位外按位取反；补码是反码加1。补码的优势：减法可以用加法实现、零的表示唯一(000...0)。C语言中int是4字节(32位)时，范围是-2^31到2^31-1。理解补码对于理解整数溢出、位运算、以及哈希函数中的取模运算都非常重要。',
              codeExample: '// 整数溢出示例\n#include <stdio.h>\n#include <limits.h>\n\nint main() {\n    int maxInt = INT_MAX;  // 2147483647, 即2^31-1\n    printf("INT_MAX = %d\\n", maxInt);\n    \n    int overflow = maxInt + 1;  // 溢出，变为INT_MIN\n    printf("溢出后 = %d\\n", overflow); // -2147483648\n    \n    // 补码的理解\n    int a = -1;\n    // -1的补码：32位全1 = 0xFFFFFFFF\n    unsigned int b = (unsigned int)a;\n    printf("-1的无符号表示: %u\\n", b); // 4294967295\n    \n    // 右移运算对有符号数和无符号数的区别\n    int x = -8;        // 补码：111...1000\n    int y = x >> 1;    // 算术右移，高位补符号位1，结果-4\n    unsigned int ux = (unsigned int)x;\n    unsigned int uy = ux >> 1; // 逻辑右移，高位补0\n    return 0;\n}',
              examFreq: 3
            },
            {
              title: '浮点数的存储与精度问题',
              detail: '浮点数在计算机中按IEEE 754标准存储，分为符号位、指数位和尾数位三部分。float(32位)：1位符号+8位指数+23位尾数；double(64位)：1位符号+11位指数+52位尾数。由于浮点数的二进制表示无法精确表示某些十进制小数(如0.1)，因此浮点运算存在精度误差。绝不能直接用==比较两个浮点数是否相等，而应判断两者之差的绝对值是否小于一个很小的阈值(epsilon)。在数据结构中，浮点数主要用于元素权值的存储。',
              codeExample: '#include <stdio.h>\n#include <math.h>\n\nint main() {\n    // 浮点数精度问题\n    float a = 0.1f + 0.2f;\n    printf("0.1 + 0.2 = %.10f\\n", a); // 输出0.3000000119...\n    \n    // 错误的浮点比较\n    if (a == 0.3f) {  // 可能为假！\n        printf("相等\\n");\n    }\n    \n    // 正确的浮点比较：使用epsilon\n    double epsilon = 1e-9;\n    double x = 0.1 + 0.2;\n    if (fabs(x - 0.3) < epsilon) {\n        printf("近似相等\\n"); // 正确做法\n    }\n    \n    // 浮点数在数据结构中的应用示例\n    // 图的边的权值\n    double weight = 3.14;\n    if (weight > 0.0) {  // 权值通常需要判断是否为正\n        // 处理边\n    }\n    return 0;\n}',
              examFreq: 2
            }
          ],
          keyPoints: '理解补码的概念和整数溢出、浮点数精度问题和正确的浮点比较方法',
          refPages: 'P45-P55',
          examFreq: 2
        }
      ]
    },
    {
      id: 'cl-ch2',
      num: 2,
      title: '控制结构',
      examRange: true,
      sections: [
        {
          title: '2.1 选择结构',
          points: [
            {
              title: 'if-else条件语句',
              detail: 'if-else是C语言中最基本的选择结构，用于根据条件执行不同的代码分支。有三种形式：单分支(if)、双分支(if-else)、多分支(if-else if-else)。if后面的条件表达式可以是任何返回整数值的表达式，非零为真，零为假。注意else总是与最近的未配对的if配对(就近匹配原则)。在数据结构中，if-else用于判空、判满、比较大小、查找条件判断等几乎所有需要条件分支的场景。常见编程错误：if后面多写分号、悬空else问题、条件表达式误用=代替==。',
              codeExample: '// 单分支if\nif (n > 0) {\n    printf("n是正数\\n");\n}\n\n// 双分支if-else\nif (n % 2 == 0) {\n    printf("偶数\\n");\n} else {\n    printf("奇数\\n");\n}\n\n// 多分支if-else if-else(注意条件顺序)\nint score = 85;\nif (score >= 90) {\n    printf("优秀\\n");\n} else if (score >= 80) {\n    printf("良好\\n");  // score=85命中此分支\n} else if (score >= 60) {\n    printf("及格\\n");\n} else {\n    printf("不及格\\n");\n}\n\n// 数据结构中的应用：顺序查找\nint Search(int arr[], int n, int key) {\n    for (int i = 0; i < n; i++) {\n        if (arr[i] == key) {\n            return i;  // 找到，返回下标\n        }\n    }\n    return -1;  // 未找到，返回-1\n}',
              examFreq: 5
            },
            {
              title: 'switch-case多分支语句',
              detail: 'switch语句是多分支选择的另一种形式，适用于对一个表达式进行多个固定值的判断。case后面的值必须是整型常量表达式(不能是变量)。每个case分支末尾通常需要break语句来跳出switch，否则会发生"穿透"(fall-through)——继续执行下一个case的代码。default分支是可选的，处理所有未匹配的情况。switch常用于菜单选择、状态机、枚举类型判断等场景。在数据结构中，switch可用于实现简易菜单驱动的程序界面。',
              codeExample: '// 基本switch-case结构\nint choice;\nscanf("%d", &choice);\nswitch (choice) {\n    case 1:\n        printf("插入操作\\n");\n        break;  // 必须break，否则会穿透\n    case 2:\n        printf("删除操作\\n");\n        break;\n    case 3:\n        printf("查找操作\\n");\n        break;\n    case 4:\n        printf("显示操作\\n");\n        break;\n    case 0:\n        printf("退出\\n");\n        break;\n    default:\n        printf("无效选择\\n");\n        break;\n}\n\n// 利用穿透特性(多个case执行相同代码)\nchar grade = \'B\';\nswitch (grade) {\n    case \'A\':\n    case \'B\':\n        printf("优秀\\n");  // A和B都执行这里\n        break;\n    case \'C\':\n        printf("及格\\n");\n        break;\n    default:\n        printf("不及格\\n");\n}',
              examFreq: 3
            }
          ],
          keyPoints: '掌握if-else的就近匹配原则、switch-case的break穿透问题、条件表达式中=与==的区别',
          refPages: 'P56-P68',
          examFreq: 5
        },
        {
          title: '2.2 循环结构',
          points: [
            {
              title: 'for循环',
              detail: 'for循环是C语言中最常用、最灵活的循环结构，语法为"for(初始化; 条件; 更新)"。三个表达式都可以省略，但两个分号不能省。执行顺序：初始化 -> 判断条件(为真则执行循环体) -> 执行循环体 -> 更新 -> 判断条件...。for循环特别适合已知循环次数的场景。在数据结构中，for循环是最常用的遍历工具：遍历数组、遍历链表(配合指针)、多重循环实现算法(排序、查找、矩阵操作等)。for循环的嵌套是考试重点。',
              codeExample: '// 基本for循环\nfor (int i = 0; i < 10; i++) {\n    printf("%d ", i);  // 输出0 1 2 ... 9\n}\n\n// 数据结构：遍历数组\nvoid PrintArray(int arr[], int n) {\n    for (int i = 0; i < n; i++) {\n        printf("%d ", arr[i]);\n    }\n    printf("\\n");\n}\n\n// 数据结构：冒泡排序(嵌套for循环)\nvoid BubbleSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {        // 外层：比较轮数\n        for (int j = 0; j < n - 1 - i; j++) { // 内层：每轮比较次数\n            if (arr[j] > arr[j + 1]) {\n                // 交换相邻元素\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n        }\n    }\n}\n\n// 逆序遍历\nfor (int i = n - 1; i >= 0; i--) {\n    printf("%d ", arr[i]);\n}',
              examFreq: 5
            },
            {
              title: 'while与do-while循环',
              detail: 'while循环是"先判断后执行"的循环结构：先检查条件，为真则执行循环体，为假则跳出。do-while循环是"先执行后判断"：先执行一次循环体，再检查条件，为真则继续，为假则跳出。因此do-while至少执行一次循环体，而while可能一次都不执行。while适合不确定循环次数的场景(如遍历链表直到NULL)。do-while适合至少需要执行一次的场景(如输入验证菜单)。在数据结构中，while广泛用于链表遍历、树的非递归遍历等。',
              codeExample: '// while循环：遍历单链表(数据结构核心应用)\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\nvoid TraverseList(struct Node *head) {\n    struct Node *p = head;      // p指向头结点\n    while (p != NULL) {         // 当p不为空时继续\n        printf("%d ", p->data);  // 访问当前结点数据\n        p = p->next;            // p移动到下一个结点\n    }\n    printf("\\n");\n}\n\n// while循环：求链表长度\nint ListLength(struct Node *head) {\n    int count = 0;\n    struct Node *p = head;\n    while (p != NULL) {\n        count++;\n        p = p->next;\n    }\n    return count;\n}\n\n// do-while循环：菜单驱动(至少显示一次)\nint choice;\ndo {\n    printf("1.插入 2.删除 3.查找 0.退出\\n");\n    scanf("%d", &choice);\n    // 根据choice处理\n} while (choice != 0);  // 选0时退出',
              examFreq: 5
            },
            {
              title: 'break与continue',
              detail: 'break语句用于立即跳出当前所在的switch或循环(for/while/do-while)。continue语句用于跳过当前循环体的剩余部分，直接进入下一次循环的判断。break是完全终止循环，continue只是跳过本次迭代。在嵌套循环中，break和continue只对最内层的循环有效。在数据结构中，break常用于查找成功后提前退出循环、找到目标后终止遍历；continue常用于跳过不需要处理的元素。',
              codeExample: '// break：找到目标后立即退出\nint LinearSearch(int arr[], int n, int key) {\n    for (int i = 0; i < n; i++) {\n        if (arr[i] == key) {\n            return i;  // 也可以用break\n        }\n    }\n    return -1;  // 未找到\n}\n\n// break：提前终止循环\nfor (int i = 0; i < n; i++) {\n    if (arr[i] < 0) {\n        printf("发现负数，终止处理\\n");\n        break;  // 遇到负数立即退出\n    }\n    printf("%d ", arr[i]);\n}\n\n// continue：跳过特定元素\nfor (int i = 0; i < n; i++) {\n    if (arr[i] == 0) {\n        continue;  // 跳过0，不处理\n    }\n    sum += arr[i]; // 只累加非零元素\n}\n\n// 注意：在嵌套循环中break只跳出内层\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) break;  // 只跳出内层j循环\n        printf("(%d,%d) ", i, j);\n    }\n}\n// 输出: (0,0) (1,0) (2,0)',
              examFreq: 4
            }
          ],
          keyPoints: '重点掌握for循环的嵌套(排序算法)、while遍历链表的标准写法、break和continue的作用范围',
          refPages: 'P68-P85',
          examFreq: 5
        },
        {
          title: '2.3 循环应用与算法模式',
          points: [
            {
              title: '穷举法与打表法',
              detail: '穷举法(暴力枚举)是通过循环遍历所有可能的解来寻找答案的方法。虽然效率不高，但在某些小规模问题或没有更好算法时是最直接的方法。打表法是预先计算并存储所有可能的答案，需要时直接查表。在数据结构考试中，穷举法常作为对比基准，理解更高效算法(如二分查找O(logn)对比顺序查找O(n))的必要性。',
              codeExample: '// 穷举法：求水仙花数(三位数各位立方和等于自身)\nfor (int i = 100; i <= 999; i++) {\n    int a = i / 100;       // 百位\n    int b = (i / 10) % 10; // 十位\n    int c = i % 10;        // 个位\n    if (a*a*a + b*b*b + c*c*c == i) {\n        printf("%d是水仙花数\\n", i);\n    }\n}\n\n// 穷举法：求最大公约数(暴力法，对比辗转相除法)\nint gcd_brute(int a, int b) {\n    int min = a < b ? a : b;\n    for (int i = min; i >= 1; i--) {\n        if (a % i == 0 && b % i == 0) {\n            return i;  // 从大到小找，第一个就是最大公约数\n        }\n    }\n    return 1;\n}\n\n// 更高效的辗转相除法\nint gcd(int a, int b) {\n    while (b != 0) {\n        int t = a % b;\n        a = b;\n        b = t;\n    }\n    return a;\n}',
              examFreq: 2
            },
            {
              title: '双重循环与矩阵操作',
              detail: '双重循环是数据结构中非常常见的模式，用于处理二维数据、矩阵运算、嵌套遍历等。外层循环控制行，内层循环控制列。时间复杂度通常为O(n*m)或O(n^2)。在数据结构中，双重循环用于：二维数组(矩阵)的遍历和转置、图的邻接矩阵表示和操作、各种O(n^2)排序算法(选择排序、插入排序、冒泡排序)。理解双重循环的执行流程对于分析算法时间复杂度至关重要。',
              codeExample: '// 矩阵遍历\nint matrix[3][4] = {\n    {1, 2, 3, 4},\n    {5, 6, 7, 8},\n    {9, 10, 11, 12}\n};\n\n// 按行遍历\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        printf("%3d ", matrix[i][j]);\n    }\n    printf("\\n");\n}\n\n// 矩阵转置(方阵)\nvoid Transpose(int a[][3], int n) {\n    for (int i = 0; i < n; i++) {\n        for (int j = i + 1; j < n; j++) {\n            // 只遍历上三角，交换a[i][j]和a[j][i]\n            int temp = a[i][j];\n            a[i][j] = a[j][i];\n            a[j][i] = temp;\n        }\n    }\n}\n\n// 选择排序(双重循环典型应用)\nvoid SelectionSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int minIdx = i;\n        for (int j = i + 1; j < n; j++) {\n            if (arr[j] < arr[minIdx]) {\n                minIdx = j;\n            }\n        }\n        if (minIdx != i) {\n            int temp = arr[i];\n            arr[i] = arr[minIdx];\n            arr[minIdx] = temp;\n        }\n    }\n}',
              examFreq: 4
            },
            {
              title: '循环不变量与边界条件',
              detail: '循环不变量(Loop Invariant)是每次循环迭代前后都保持为真的性质，用于证明循环的正确性。编写循环时最容易出错的是边界条件：循环变量的起始值和终止条件。常见错误包括"差一错误"(off-by-one error)，如应该用i<n却写成i<=n。在数据结构中，边界条件错误是导致数组越界、链表操作失败的最常见原因。建议：用小规模例子手动模拟循环过程来验证边界条件。',
              codeExample: '// 边界条件经典错误示例\nint arr[10] = {0};\nint n = 10;\n\n// 错误1：循环次数多了一次\nfor (int i = 0; i <= n; i++) {  // i=10时arr[10]越界！\n    printf("%d", arr[i]);       // 应该用 i < n\n}\n\n// 错误2：数组逆序的边界\nvoid Reverse(int arr[], int n) {\n    int i = 0, j = n;       // 错误：j应该是n-1\n    while (i < j) {\n        int temp = arr[i];\n        arr[i] = arr[j];\n        arr[j] = temp;\n        i++; j--;\n    }\n}\n\n// 正确的数组逆序\nvoid Reverse(int arr[], int n) {\n    int i = 0, j = n - 1;  // j指向最后一个元素\n    while (i < j) {         // i==j时无需交换\n        int temp = arr[i];\n        arr[i] = arr[j];\n        arr[j] = temp;\n        i++; j--;\n    }\n}\n\n// 循环不变量示例：二分查找\n// 不变量：查找范围始终是[low, high]\nint BinarySearch(int arr[], int n, int key) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2; // 防止溢出\n        if (arr[mid] == key) return mid;\n        else if (arr[mid] > key) high = mid - 1;\n        else low = mid + 1;\n    }\n    return -1;\n}',
              examFreq: 4
            }
          ],
          keyPoints: '掌握双重循环的执行流程和时间复杂度分析、循环边界条件的正确设置(差一错误的避免)、循环不变量的概念',
          refPages: 'P85-P100',
          examFreq: 4
        }
      ]
    },
    {
      id: 'cl-ch3',
      num: 3,
      title: '函数',
      examRange: true,
      sections: [
        {
          title: '3.1 函数的定义与声明',
          points: [
            {
              title: '函数的定义与调用',
              detail: '函数是C语言程序的基本模块，实现特定功能的代码封装。函数定义包含四个部分：返回类型、函数名、参数列表、函数体。函数调用时，实参的值被复制给形参(值传递)。函数必须先声明(或定义)后调用。如果函数定义在调用之后，需要在调用前进行函数声明(也叫函数原型声明)。在数据结构中，每个数据结构操作(如InitList、Insert、Delete、Search)都封装为独立函数，这是808考试编程题的基本要求。',
              codeExample: '// 函数定义的四个部分\n// 返回类型  函数名(参数列表)\nint Add(int a, int b) {  // 函数头\n    return a + b;         // 函数体\n}\n\n// 无返回值的函数(void)\nvoid PrintLine(int n) {\n    for (int i = 0; i < n; i++) {\n        printf("-");\n    }\n    printf("\\n");\n    // 无return语句(void函数)\n}\n\n// 无参数的函数\nvoid PrintHello(void) {\n    printf("Hello, World!\\n");\n}\n\n// 数据结构中的典型函数定义\n#define MAXSIZE 100\ntypedef int ElemType;\n\ntypedef struct {\n    ElemType data[MAXSIZE];\n    int length;\n} SqList;\n\n// 初始化顺序表\nint InitList(SqList *L) {\n    L->length = 0;\n    return 1;  // 返回OK\n}\n\n// 调用\nSqList myList;\nInitList(&myList);  // 传地址',
              examFreq: 5
            },
            {
              title: '函数声明(函数原型)',
              detail: '函数声明(函数原型)告诉编译器函数的返回类型、函数名和参数类型，使得编译器在遇到函数调用时能进行类型检查。声明时参数名可以省略，只保留类型。如果函数定义在调用之前，则不需要额外声明。头文件(.h)中通常包含函数声明，以便在多个源文件中共享。在数据结构的多文件项目中，.h文件声明函数接口，.c文件实现函数体，这是工程化开发的基本规范。',
              codeExample: '// 函数声明(函数原型)\nint Max(int a, int b);           // 声明：返回int，两个int参数\nvoid Swap(int *a, int *b);       // 声明：无返回值，两个指针参数\nint InitList(SqList *L);         // 声明：返回int，一个指针参数\n\n// 声明时参数名可以省略\nint Search(SqList L, int, int);  // 省略了参数名\n\n// 函数调用\nint result = Max(3, 5);\n\n// 典型数据结构头文件 LinkedList.h 的写法\n#ifndef LINKEDLIST_H\n#define LINKEDLIST_H\n\n#define OK 1\n#define ERROR 0\n\ntypedef int ElemType;\n\ntypedef struct Node {\n    ElemType data;\n    struct Node *next;\n} Node, *LinkedList;\n\n// 函数声明\nint InitList(LinkedList *L);\nint ListInsert(LinkedList L, int i, ElemType e);\nint ListDelete(LinkedList L, int i, ElemType *e);\nint GetElem(LinkedList L, int i, ElemType *e);\nint ListLength(LinkedList L);\nvoid PrintList(LinkedList L);\n\n#endif',
              examFreq: 4
            }
          ],
          keyPoints: '掌握函数定义的四部分、函数声明的写法、头文件中声明与源文件中实现的分离',
          refPages: 'P101-P112',
          examFreq: 5
        },
        {
          title: '3.2 参数传递机制',
          points: [
            {
              title: '值传递与地址传递',
              detail: 'C语言中所有函数参数传递都是"值传递"——实参的值被复制一份给形参。在函数内修改形参不会影响实参。所谓"地址传递"本质上也是值传递，只不过传递的值是内存地址。通过传递变量的地址(用&取地址)，函数内部可以通过解引用(*运算符)修改外部变量。在数据结构中，当函数需要修改调用者的变量时(如初始化链表需要修改头指针)，必须传递指针；如果只是读取数据，传递值即可。判断标准：函数是否需要修改实参？',
              codeExample: '// 值传递：修改形参不影响实参\nvoid SwapWrong(int a, int b) {\n    int temp = a;\n    a = b;      // 只修改了形参a\n    b = temp;   // 只修改了形参b\n    // 函数返回后，实参不变！\n}\n\n// 地址传递：通过指针修改实参\nvoid Swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;    // 通过解引用修改外部变量\n    *b = temp;\n}\n\nint main() {\n    int x = 3, y = 5;\n    SwapWrong(x, y);  // x,y不变\n    Swap(&x, &y);     // x=5, y=3, 交换成功\n}\n\n// 数据结构中的应用：初始化单链表\n// 错误写法(头指针不会被修改)\nvoid InitListWrong(LinkedList head) {\n    head = (LinkedList)malloc(sizeof(Node));\n    head->next = NULL;\n    // 只修改了局部变量head，外部的L不受影响\n}\n\n// 正确写法(传递头指针的地址)\nint InitList(LinkedList *L) {\n    *L = (LinkedList)malloc(sizeof(Node));\n    if (*L == NULL) return ERROR;\n    (*L)->next = NULL;\n    return OK;\n}',
              examFreq: 5
            },
            {
              title: '数组作为函数参数',
              detail: '数组作为函数参数时，传递的是数组首元素的地址(即数组名退化为指针)，而不是整个数组的拷贝。因此函数内对数组元素的修改会影响原数组。由于退化为指针，函数内无法用sizeof获取数组长度，必须额外传递数组长度参数。这是C语言的特殊规则：数组名在大多数表达式中会自动转换为指向首元素的指针。在数据结构中，数组作为参数非常常见，如排序函数、查找函数、输出函数等。',
              codeExample: '// 数组作为函数参数\nvoid PrintArray(int arr[], int n) {  // arr[]等价于 *arr\n    for (int i = 0; i < n; i++) {\n        printf("%d ", arr[i]);\n    }\n    printf("\\n");\n}\n\n// 函数内修改数组会影响原数组\nvoid DoubleArray(int arr[], int n) {\n    for (int i = 0; i < n; i++) {\n        arr[i] *= 2;  // 修改的是原数组的元素\n    }\n}\n\nint main() {\n    int a[5] = {1, 2, 3, 4, 5};\n    DoubleArray(a, 5);\n    PrintArray(a, 5);  // 输出: 2 4 6 8 10\n}\n\n// 注意：sizeof在函数参数中失效\nvoid TestSizeof(int arr[]) {\n    printf("%lu\\n", sizeof(arr));  // 输出4或8(指针大小)，不是数组大小！\n}\n\n// 因此必须额外传递数组长度\nvoid BubbleSort(int arr[], int n) {\n    // 无法通过sizeof(arr)获取n，必须由调用者传入\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j+1]) {\n                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;\n            }\n        }\n    }\n}',
              examFreq: 5
            },
            {
              title: '返回值与多返回值模拟',
              detail: '函数通过return语句返回一个值，返回值的类型必须与函数声明一致。return语句同时结束函数执行。C语言函数不能直接返回多个值，但可以通过以下方式模拟：(1)传递指针参数，函数内部通过指针写入多个结果；(2)使用结构体将多个值打包返回；(3)使用全局变量(不推荐)。在数据结构中，方法(1)最常用，例如ListDelete函数需要通过指针参数返回被删除的元素值。',
              codeExample: '// 返回单个值\nint Max(int a, int b) {\n    return (a > b) ? a : b;\n}\n\n// 通过指针参数模拟多返回值\n// 同时返回最大值和最小值\nvoid FindMinMax(int arr[], int n, int *min, int *max) {\n    *min = arr[0];\n    *max = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] < *min) *min = arr[i];\n        if (arr[i] > *max) *max = arr[i];\n    }\n}\n\n// 调用\nint arr[] = {3, 1, 4, 1, 5, 9, 2, 6};\nint minVal, maxVal;\nFindMinMax(arr, 8, &minVal, &maxVal);\nprintf("最小值=%d, 最大值=%d\\n", minVal, maxVal);\n\n// 数据结构经典示例：删除元素并返回被删元素\nint ListDelete(SqList *L, int i, ElemType *e) {\n    if (i < 1 || i > L->length) return ERROR;\n    *e = L->data[i - 1];              // 通过指针返回被删元素\n    for (int j = i; j < L->length; j++) {\n        L->data[j - 1] = L->data[j];  // 元素前移\n    }\n    L->length--;\n    return OK;                          // 返回操作状态\n}',
              examFreq: 5
            }
          ],
          keyPoints: '重点掌握值传递与地址传递的本质区别、数组名退化为指针、通过指针参数实现"多返回值"、数据结构函数的参数设计',
          refPages: 'P112-P125',
          examFreq: 5
        },
        {
          title: '3.3 递归',
          points: [
            {
              title: '递归的基本原理',
              detail: '递归是函数直接或间接调用自身的编程技术。递归必须包含两个部分：(1)基础情况(base case/递归出口)：不再递归的条件，防止无限递归导致栈溢出；(2)递归步骤(recursive case)：将问题分解为更小的子问题，调用自身解决。每次递归调用都会在系统栈上创建新的栈帧(保存局部变量、参数、返回地址)，递归过深会导致栈溢出(stack overflow)。在数据结构中，递归广泛用于：树的遍历(前/中/后序)、图的搜索(DFS)、分治算法(归并排序、快速排序)等。理解递归是学习数据结构的必备基础。',
              codeExample: '// 递归示例1：阶乘\nint Factorial(int n) {\n    if (n <= 1) return 1;     // 递归出口\n    return n * Factorial(n - 1); // 递归调用\n}\n// Factorial(5) = 5 * Factorial(4)\n//              = 5 * 4 * Factorial(3)\n//              = ... = 5 * 4 * 3 * 2 * 1 = 120\n\n// 递归示例2：斐波那契数列(低效写法)\nint Fib(int n) {\n    if (n <= 1) return n;     // F(0)=0, F(1)=1\n    return Fib(n-1) + Fib(n-2); // 递归调用(有大量重复计算)\n}\n\n// 递归示例3：累加求和\nint Sum(int n) {\n    if (n == 1) return 1;\n    return n + Sum(n - 1);\n}\n\n// 递归的执行过程(以Factorial(3)为例)\n// 调用Factorial(3) -> 调用Factorial(2) -> 调用Factorial(1)\n// Factorial(1)返回1 -> Factorial(2)返回2 -> Factorial(3)返回6\n// 栈帧变化：压栈3次，然后逐层弹栈返回',
              examFreq: 5
            },
            {
              title: '递归与栈的关系',
              detail: '递归调用的本质是利用系统栈实现的后进先出(LIFO)过程。每次递归调用都会将当前函数的执行状态(局部变量、参数值、返回地址)压入栈中，称为一个栈帧(stack frame)。当递归到达基础情况后开始逐层返回，每层弹出对应的栈帧并恢复执行状态。递归的时间复杂度由递归树的节点数决定，空间复杂度等于递归深度(即最大栈帧数)。任何递归算法都可以改写为使用显式栈的迭代版本(尾递归可以直接转为循环)。',
              codeExample: '// 递归：逆序打印整数(利用系统栈的LIFO特性)\nvoid PrintReverse(int n) {\n    if (n > 9) {\n        PrintReverse(n / 10);  // 递归：先处理高位\n    }\n    printf("%d ", n % 10);     // 输出当前最低位\n}\n// PrintReverse(1234) 输出: 1 2 3 4\n// 原理：系统栈保存了每一层的n%10，最后先输出高位\n\n// 递归：汉诺塔问题(经典递归)\nvoid Hanoi(int n, char from, char aux, char to) {\n    if (n == 1) {\n        printf("%c -> %c\\n", from, to);\n        return;\n    }\n    Hanoi(n - 1, from, to, aux);  // 将n-1个盘从from移到aux\n    printf("%c -> %c\\n", from, to); // 将最大盘从from移到to\n    Hanoi(n - 1, aux, from, to);  // 将n-1个盘从aux移到to\n}\n\n// 递归转化为迭代的示例：阶乘(尾递归)\n// 递归版本\nint Fact(int n) {\n    if (n <= 1) return 1;\n    return n * Fact(n - 1);\n}\n// 迭代版本(用循环代替递归)\nint FactIter(int n) {\n    int result = 1;\n    for (int i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}',
              examFreq: 5
            },
            {
              title: '递归在数据结构中的应用',
              detail: '递归在数据结构中有极为重要的应用，是808考试的高频考点。典型应用包括：(1)单链表的递归操作：递归遍历、递归反转、递归查找；(2)二叉树的递归遍历：前序、中序、后序遍历是递归的经典应用，也是考试必考内容；(3)分治算法：归并排序和快速排序都是递归实现的；(4)图的深度优先搜索(DFS)：递归实现最简洁。掌握递归思维是理解树和图等复杂数据结构的基础。',
              codeExample: '// 递归应用1：递归求单链表长度\nint ListLengthRecursive(struct Node *p) {\n    if (p == NULL) return 0;                    // 递归出口\n    return 1 + ListLengthRecursive(p->next);     // 递归\n}\n\n// 递归应用2：递归反转单链表\nstruct Node* ReverseRecursive(struct Node *head) {\n    if (head == NULL || head->next == NULL) {\n        return head;  // 递归出口：空链表或只有一个结点\n    }\n    struct Node *newHead = ReverseRecursive(head->next);\n    head->next->next = head;  // 后续结点的next指回当前结点\n    head->next = NULL;        // 断开原来的next\n    return newHead;\n}\n\n// 递归应用3：二叉树的中序遍历(考试核心考点)\ntypedef struct BiTNode {\n    int data;\n    struct BiTNode *lchild, *rchild;\n} BiTNode, *BiTree;\n\nvoid InOrder(BiTree T) {\n    if (T != NULL) {\n        InOrder(T->lchild);    // 递归遍历左子树\n        printf("%d ", T->data); // 访问根结点\n        InOrder(T->rchild);    // 递归遍历右子树\n    }\n}',
              examFreq: 5
            }
          ],
          keyPoints: '递归是数据结构考试的核心能力！必须掌握递归的两要素(递归出口+递归步骤)、递归与栈的关系、递归在链表和二叉树中的应用',
          refPages: 'P125-P140',
          examFreq: 5
        },
        {
          title: '3.4 作用域与存储类别',
          points: [
            {
              title: '局部变量与全局变量',
              detail: '变量的作用域指变量在程序中可以被访问的范围。局部变量(内部变量)在函数或代码块{}内定义，只在该作用域内有效，函数返回后局部变量被销毁。全局变量(外部变量)在所有函数之外定义，从定义位置到文件末尾的所有函数都可以访问，程序运行期间始终存在。全局变量在不同函数间共享数据很方便，但过多使用会导致程序难以理解和维护，在数据结构编程中应谨慎使用。同名时，局部变量会屏蔽全局变量。',
              codeExample: 'int count = 0;  // 全局变量，整个文件可访问\n\nvoid FuncA() {\n    int x = 10;  // 局部变量，只在FuncA内有效\n    count++;      // 访问全局变量\n    printf("FuncA: x=%d, count=%d\\n", x, count);\n}\n\nvoid FuncB() {\n    int x = 20;  // 与FuncA的x无关\n    count++;\n    printf("FuncB: x=%d, count=%d\\n", x, count);\n}\n\n// 局部变量屏蔽全局变量\nint g = 100;\nvoid Test() {\n    int g = 50;   // 局部变量g屏蔽了全局变量g\n    printf("%d\\n", g);  // 输出50(局部变量)\n    printf("%d\\n", ::g); // C++中用::访问全局变量，C中需用不同命名\n}\n\n// 数据结构中的典型用法\n// 全局变量：用于需要在多个函数间共享的状态\nint visited[100];  // 图的DFS访问标记数组(全局)\nvoid DFS(int v) {\n    visited[v] = 1;\n    // ... 递归访问邻接点\n}',
              examFreq: 3
            },
            {
              title: 'static静态变量',
              detail: 'static关键字修饰局部变量时，改变变量的存储位置和生命周期：静态局部变量存储在静态存储区(而非栈上)，函数返回后不会销毁，下次调用时保持上次的值。静态局部变量只在第一次调用时初始化，且只初始化一次。static修饰全局变量或函数时，将其作用域限制在当前文件内(内部链接性)。在数据结构中，static局部变量可用于计数(如统计函数被调用次数)，static全局变量和函数用于模块封装。',
              codeExample: '// static局部变量：保持函数调用间的值\nvoid Counter() {\n    static int count = 0;  // 只初始化一次\n    count++;               // 每次调用都保留上次值\n    printf("第%d次调用\\n", count);\n}\n\nint main() {\n    Counter();  // 第1次调用\n    Counter();  // 第2次调用\n    Counter();  // 第3次调用\n}\n\n// static局部变量 vs 普通局部变量\nvoid TestStatic() {\n    static int s = 0;  // 静态：只初始化一次，值保留\n    int n = 0;         // 普通：每次调用都重新初始化为0\n    s++; n++;\n    printf("s=%d, n=%d\\n", s, n);\n}\n// 连续调用三次输出：s=1,n=1  s=2,n=1  s=3,n=1\n\n// static全局变量：限制作用域在当前文件\n// file1.c\nstatic int moduleVar = 10;  // 其他文件无法访问\nstatic void Helper() {       // 其他文件无法调用\n    // 内部辅助函数\n}',
              examFreq: 3
            },
            {
              title: '变量的生命周期与存储位置',
              detail: 'C语言变量的生命周期(存在时间)和存储位置分为四类：(1)自动变量(auto)：存储在栈上，函数调用时创建，返回时销毁，是局部变量的默认存储类别；(2)静态变量(static)：存储在静态存储区，程序运行期间始终存在；(3)寄存器变量(register)：建议编译器将变量放在CPU寄存器中(提高访问速度)，但编译器可忽略此建议；(4)外部变量(extern)：声明在其他文件中定义的全局变量。理解这些概念有助于理解指针操作的安全性。',
              codeExample: '// 四种存储类别\n\n// 1. 自动变量(默认)\nvoid Func() {\n    auto int a = 10;  // auto通常省略\n    int b = 20;       // 等价于 auto int b = 20;\n    // a和b存储在栈上，Func返回后销毁\n}\n\n// 2. 静态变量\nstatic int globalCount = 0;  // 静态全局变量\n\n// 3. 寄存器变量(仅提示编译器)\nvoid FastLoop() {\n    register int i;  // 建议将i放在寄存器中\n    for (i = 0; i < 1000000; i++) {\n        // 密集循环中可能提高速度\n    }\n}\n\n// 4. extern外部变量引用\n// file1.c 中定义\nint sharedData = 42;\n\n// file2.c 中引用\nextern int sharedData;  // 声明(不分配内存)\nvoid UseShared() {\n    printf("%d\\n", sharedData);  // 访问file1.c中的变量\n}\n\n// 存储位置总结\n// 栈(stack)：局部变量、函数参数、返回地址\n// 堆(heap)：malloc/calloc分配的动态内存\n// 静态区：全局变量、static变量\n// 代码区：函数的机器指令\n// 常量区：字符串常量等',
              examFreq: 2
            }
          ],
          keyPoints: '理解局部变量与全局变量的作用域规则、static变量的持久化特性、变量的存储位置(栈/堆/静态区)',
          refPages: 'P140-P155',
          examFreq: 3
        }
      ]
    },
    {
      id: 'cl-ch4',
      num: 4,
      title: '数组与指针',
      examRange: true,
      sections: [
        {
          title: '4.1 一维数组',
          points: [
            {
              title: '一维数组的定义与初始化',
              detail: '一维数组是相同类型元素的连续集合。定义语法：类型名 数组名[常量表达式]。数组大小必须是编译期常量(传统C)或常量表达式。数组下标从0开始，最大下标为大小减1。初始化方式：完全初始化(int a[5]={1,2,3,4,5})、部分初始化(int a[5]={1,2}，其余自动为0)、省略大小(int a[]={1,2,3}，大小由初始化值决定)。注意：数组一旦定义，大小就固定了(静态数组)。在数据结构中，数组是最基本的顺序存储结构，顺序表、栈、队列、堆等都基于数组实现。',
              codeExample: '// 一维数组的定义与初始化\nint a[5];                    // 定义，元素值未初始化(垃圾值)\nint b[5] = {1, 2, 3, 4, 5}; // 完全初始化\nint c[5] = {1, 2};           // 部分初始化：c[0]=1, c[1]=2, 其余为0\nint d[] = {1, 2, 3, 4, 5};   // 省略大小，编译器推算为5\nint e[5] = {0};              // 全部初始化为0\n\n// 数据结构中的应用：顺序表\n#define MAXSIZE 100\ntypedef int ElemType;\n\ntypedef struct {\n    ElemType data[MAXSIZE];  // 用数组存储数据元素\n    int length;              // 当前长度\n} SqList;\n\n// 初始化顺序表\nvoid InitList(SqList *L) {\n    L->length = 0;  // 长度为0，数组空间已分配但未使用\n}\n\n// 数组元素的访问(下标从0开始)\nfor (int i = 0; i < b[0]; i++) {  // b[0]=1，循环1次\n    printf("%d ", b[i]);\n}\n\n// 计算数组长度\nint len = sizeof(b) / sizeof(b[0]); // 5',
              examFreq: 5
            },
            {
              title: '数组的内存布局与越界访问',
              detail: '一维数组在内存中占据一段连续的存储空间，元素按从低地址到高地址依次排列。相邻元素的地址差等于一个元素占用的字节数。数组名代表数组首元素的地址，是一个常量(不可修改)。数组越界访问(下标<0或下标>=大小)是C语言中常见且危险的错误，不会在编译时报错，但会导致未定义行为(可能读到垃圾值或修改其他变量的数据)。在数据结构编程中，必须始终检查数组下标是否在合法范围内。',
              codeExample: '// 数组的内存布局\nint arr[5] = {10, 20, 30, 40, 50};\n// 内存中连续存储(假设从地址0x1000开始)\n// 0x1000: 10  (arr[0])\n// 0x1004: 20  (arr[1])\n// 0x1008: 30  (arr[2])\n// 0x100C: 40  (arr[3])\n// 0x1010: 50  (arr[4])\n\nprintf("%p\\n", arr);       // 数组首地址\nprintf("%p\\n", &arr[0]);   // 等价于arr\nprintf("%p\\n", &arr[2]);   // 第3个元素的地址\nprintf("%p\\n", arr + 2);   // 同上，地址偏移2个int\n\n// 数组越界的危险\nint a[5] = {1, 2, 3, 4, 5};\nprintf("%d\\n", a[5]);   // 越界！读取了未知内存\nprintf("%d\\n", a[-1]);  // 越界！读取了数组之前的内存\na[100] = 42;           // 严重越界，可能破坏其他数据\n\n// 安全的数组访问(加边界检查)\nint GetElement(int arr[], int n, int index) {\n    if (index < 0 || index >= n) {\n        printf("下标越界！\\n");\n        return -1;  // 返回错误标志\n    }\n    return arr[index];\n}',
              examFreq: 5
            },
            {
              title: '字符数组与字符串',
              detail: 'C语言中没有专门的字符串类型，字符串用字符数组存储，以\'\\0\'(空字符，ASCII码0)作为结束标志。字符串常量(如"hello")自动在末尾添加\'\\0\'。字符数组有两种初始化方式：逐个字符初始化和用字符串常量初始化。注意："hello"占6个字节(5个字符+1个\'\\0\')。常用字符串处理函数在<string.h>中：strlen(求长度，不含\'\\0\')、strcpy(复制)、strcat(连接)、strcmp(比较)。在数据结构中，字符串处理常用于关键字比较、输出信息等。',
              codeExample: '#include <stdio.h>\n#include <string.h>\n\n// 字符数组的两种初始化方式\nchar s1[6] = {\'h\', \'e\', \'l\', \'l\', \'o\', \'\\0\'};  // 逐个字符\nchar s2[] = "hello";    // 字符串初始化，自动添加\'\\0\'\nchar s3[10] = "hello";  // 大小10，前6个有效，后4个为0\n\n// 字符串处理函数\nchar src[] = "Hello";\nchar dst[20];\n\nstrlen(src);              // 返回5(不含\'\\0\')\nstrcpy(dst, src);         // dst = "Hello"\nstrcat(dst, " World");   // dst = "Hello World"\nstrcmp("abc", "abd");     // 返回负数("abc" < "abd")\nstrcmp("abc", "abc");     // 返回0(相等)\nstrcmp("abd", "abc");     // 返回正数("abd" > "abc")\n\n// 注意：char数组大小要留够\'\\0\'的空间\nchar buf[5] = "hello";  // 错误！"hello"需要6个字节\nchar buf2[6] = "hello"; // 正确\n\n// 字符串在数据结构中的应用：KMP模式匹配\n// 考试中可能要求实现strcmp等基本函数\nint MyStrlen(char *s) {\n    int len = 0;\n    while (s[len] != \'\\0\') len++;\n    return len;\n}',
              examFreq: 4
            }
          ],
          keyPoints: '重点掌握数组的连续内存布局、数组越界检查、字符数组与字符串的区别(\\0结束标志)、常用字符串函数',
          refPages: 'P156-P170',
          examFreq: 5
        },
        {
          title: '4.2 二维数组',
          points: [
            {
              title: '二维数组的定义与存储',
              detail: '二维数组可以看作"数组的数组"，即每个元素本身也是一个一维数组。定义：int a[3][4]表示3行4列的二维数组。二维数组在内存中按行优先存储(先存第0行所有元素，再存第1行...)，总共占用3*4*sizeof(int)字节。初始化可以按行分组，也可以不分组(按元素顺序)。在数据结构中，二维数组常用于：矩阵运算、图的邻接矩阵表示、迷宫问题的网格表示等。',
              codeExample: '// 二维数组的定义与初始化\nint a[2][3] = {{1, 2, 3}, {4, 5, 6}};  // 按行分组初始化\nint b[2][3] = {1, 2, 3, 4, 5, 6};       // 按顺序初始化(等价)\nint c[][3] = {{1, 2, 3}, {4, 5, 6}};    // 省略行数(列数不能省)\nint d[2][3] = {{1}, {4}};               // 部分初始化，其余为0\n// d[0]={1,0,0}, d[1]={4,0,0}\n\n// 二维数组的内存布局(行优先)\n// a[0][0] a[0][1] a[0][2] a[1][0] a[1][1] a[1][2]\n//  低地址                                              高地址\n\n// 遍历二维数组\nfor (int i = 0; i < 2; i++) {\n    for (int j = 0; j < 3; j++) {\n        printf("%d ", a[i][j]);\n    }\n    printf("\\n");\n}\n\n// 数据结构应用：图的邻接矩阵\n#define MAXV 100  // 最大顶点数\ntypedef struct {\n    int edges[MAXV][MAXV];  // 邻接矩阵\n    int n, e;               // 顶点数和边数\n} MGraph;\n\n// 初始化无向图邻接矩阵\nvoid InitGraph(MGraph *G, int n) {\n    G->n = n;\n    G->e = 0;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++)\n            G->edges[i][j] = 0;  // 0表示无边\n}',
              examFreq: 4
            },
            {
              title: '二维数组与指针的关系',
              detail: '二维数组名a是一个指向"包含4个int的数组"的指针，类型为int(*)[4]。a[i]是第i行的首地址，等价于*(a+i)。a[i][j]的多种等价写法：*(a[i]+j)、*(*(a+i)+j)、(*(a+i))[j]。理解这些等价关系对于用指针操作二维数组非常重要。当二维数组作为函数参数时，必须指定列数(或使用指针数组)。在数据结构考试中，理解二维数组的指针表示法是必要的基础知识。',
              codeExample: 'int a[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};\n\n// 二维数组的地址关系\nprintf("%p\\n", a);        // 整个数组的首地址，类型int(*)[4]\nprintf("%p\\n", a[0]);     // 第0行首地址，类型int*\nprintf("%p\\n", &a[0][0]); // 第0行第0个元素地址，类型int*\n// a, a[0], &a[0][0] 数值相同，但类型不同\n\nprintf("%p\\n", a[1]);     // 第1行首地址\nprintf("%p\\n", a + 1);    // 偏移一行(4个int=16字节)\n\n// a[i][j]的多种等价写法\na[1][2] == *(a[1] + 2) == *(*(a + 1) + 2) == (*(a + 1))[2]  // 都等于7\n\n// 二维数组作为函数参数\nvoid PrintMatrix(int a[][4], int rows) {  // 列数必须指定\n    for (int i = 0; i < rows; i++) {\n        for (int j = 0; j < 4; j++) {\n            printf("%3d ", a[i][j]);\n        }\n        printf("\\n");\n    }\n}\n\n// 用指针遍历二维数组\nvoid Traverse2D(int *p, int rows, int cols) {\n    for (int i = 0; i < rows * cols; i++) {\n        printf("%d ", p[i]);  // 把二维当一维遍历\n    }\n}',
              examFreq: 4
            }
          ],
          keyPoints: '掌握二维数组的行优先存储、二维数组名的类型(int(*)[列数])、a[i][j]的多种指针等价写法、二维数组作函数参数时列数必须指定',
          refPages: 'P170-P182',
          examFreq: 4
        },
        {
          title: '4.3 指针基础',
          points: [
            {
              title: '指针的概念与基本操作',
              detail: '指针是C语言最核心、最强大的特性，也是数据结构学习的基础。指针变量存储的是另一个变量的内存地址。两个基本运算符：&(取地址运算符，获取变量的地址)、*(解引用/间接访问运算符，访问指针指向的值)。指针的定义语法：类型名 *指针变量名。指针的类型决定了它指向的数据类型，也决定了解引用时读取的字节数和指针算术的步长。未初始化的指针(野指针)和空指针(NULL)是两个重要概念。在数据结构中，指针是链式存储结构(链表、树、图)的基础。',
              codeExample: '// 指针的基本操作\nint a = 10;\nint *p = &a;    // p指向a，p存储a的地址\n\nprintf("%d\\n", a);     // 直接访问：10\nprintf("%p\\n", &a);    // a的地址\nprintf("%p\\n", p);     // p的值(即a的地址)\nprintf("%d\\n", *p);    // 解引用：10(通过p访问a的值)\nprintf("%p\\n", &p);    // 指针变量p自身的地址\n\n// 通过指针修改变量的值\n*p = 20;     // 等价于 a = 20\nprintf("%d\\n", a);     // 20\n\n// 空指针\nint *q = NULL;  // 空指针，不指向任何有效地址\nif (q == NULL) {\n    printf("指针为空\\n");\n}\n\n// 数据结构中最核心的指针用法：链表结点\ntypedef struct Node {\n    int data;           // 数据域\n    struct Node *next;  // 指针域，指向下一个结点\n} Node;\n\nNode n1 = {10, NULL};\nNode n2 = {20, NULL};\nn1.next = &n2;   // n1的next指向n2\nprintf("%d\\n", n1.next->data);  // 通过指针访问：20',
              examFreq: 5
            },
            {
              title: '指针的类型与步长',
              detail: '指针的类型不仅决定了解引用时读取多少字节，还决定了指针算术运算的步长(每次+1偏移多少字节)。int*指针+1偏移sizeof(int)字节(通常4字节)，char*指针+1偏移1字节，double*指针+1偏移8字节。不同类型的指针之间不能直接赋值(但void*可以指向任何类型)。指针的类型转换在数据结构中常用于：malloc返回的void*转换为具体类型指针、通用指针的使用等。',
              codeExample: '// 指针类型与步长\nint a[5] = {10, 20, 30, 40, 50};\nint *p = a;\n\nprintf("%p\\n", p);       // 地址A\nprintf("%p\\n", p + 1);   // 地址A+4(偏移sizeof(int)=4字节)\nprintf("%p\\n", p + 2);   // 地址A+8\n\n// 不同类型指针的步长不同\nchar c[5] = "ABCDE";\nchar *pc = c;\nprintf("%p\\n", pc);       // 地址B\nprintf("%p\\n", pc + 1);   // 地址B+1(偏移sizeof(char)=1字节)\n\ndouble d[3] = {1.1, 2.2, 3.3};\ndouble *pd = d;\nprintf("%p\\n", pd + 1);   // 偏移sizeof(double)=8字节\n\n// void*通用指针\nvoid *vp = &a;       // void*可以指向任何类型\n// printf("%d\\n", *vp); // 错误！void*不能直接解引用\nint *ip = (int *)vp; // 需要类型转换后才能解引用\nprintf("%d\\n", *ip); // 10\n\n// 指针类型不匹配的常见错误\n// int *p = &f;  // 错误：不能把double*赋给int*\n// int *p = &ch; // 错误：不能把char*赋给int*',
              examFreq: 5
            },
            {
              title: '指针与const限定符',
              detail: 'const与指针结合有三种形式，含义不同：(1)const int *p(或int const *p)：指向常量的指针，不能通过p修改所指向的值，但p本身可以改变指向；(2)int *const p：指针常量，p的指向不能改变，但可以通过p修改所指向的值；(3)const int *const p：都不可改变。理解const指针对于阅读数据结构教材中的函数参数非常重要，const参数表示函数不会修改传入的数据。',
              codeExample: '// 形式1：指向常量的指针(不能修改指向的值)\nint a = 10, b = 20;\nconst int *p = &a;\n// *p = 30;  // 错误！不能通过p修改a的值\np = &b;      // 正确！p可以改变指向\nprintf("%d\\n", *p); // 20\n\n// 形式2：指针常量(不能改变指向)\nint *const q = &a;\n*q = 30;     // 正确！可以通过q修改a的值\n// q = &b;   // 错误！q的指向不能改变\n\n// 形式3：都不可改变\nconst int *const r = &a;\n// *r = 40;  // 错误\n// r = &b;   // 错误\n\n// 数据结构中的应用：const参数表示"只读"\n// 函数不会修改传入的链表，用const修饰参数\nvoid PrintList(const struct Node *head) {\n    const struct Node *p = head;\n    while (p != NULL) {\n        printf("%d ", p->data);\n        p = p->next;\n    }\n    // 如果不小心写了 p->data = 0; 编译器会报错\n}\n\n// const保护数组参数\nint FindMax(const int arr[], int n) {\n    int max = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] > max) max = arr[i];\n    }\n    return max;\n}',
              examFreq: 3
            }
          ],
          keyPoints: '指针是数据结构的核心工具！必须掌握&和*运算符、指针类型与步长的关系、void*通用指针、const指针的三种形式',
          refPages: 'P182-P200',
          examFreq: 5
        },
        {
          title: '4.4 指针与数组的关系',
          points: [
            {
              title: '数组名的本质与指针访问数组',
              detail: '数组名在大多数表达式中会自动转换为指向首元素的指针(即&a[0])，但数组名不是指针变量，它是常量(不能执行a++等操作)。数组名有两种例外不退化的情况：sizeof(数组名)返回整个数组的大小、&(数组名)返回指向整个数组的指针。通过指针访问数组元素有两种等价方式：下标法(arr[i])和指针法(*(arr+i)或*(p+i))。在数据结构中，指针法访问数组更底层、更灵活，是理解链表操作的基础。',
              codeExample: 'int a[5] = {10, 20, 30, 40, 50};\nint *p = a;  // 等价于 int *p = &a[0];\n\n// 下标法与指针法等价\nprintf("%d\\n", a[2]);     // 下标法：30\nprintf("%d\\n", *(a + 2)); // 指针法：30\nprintf("%d\\n", p[2]);     // 指针下标法：30\nprintf("%d\\n", *(p + 2)); // 指针法：30\n\n// 用指针遍历数组\nfor (int *q = a; q < a + 5; q++) {\n    printf("%d ", *q);  // 10 20 30 40 50\n}\n\n// 数组名的例外情况\nprintf("%lu\\n", sizeof(a));    // 20(整个数组大小)\nprintf("%lu\\n", sizeof(p));    // 4或8(指针大小)\nprintf("%p\\n", &a);            // 指向整个数组的指针(类型int(*)[5])\nprintf("%p\\n", a);             // 指向首元素的指针(类型int*)\n// 数值相同，但类型不同\n\n// a不能被修改(它是常量)\n// a++;   // 错误！数组名不能自增\np++;     // 正确！指针变量可以自增',
              examFreq: 5
            },
            {
              title: '指针数组与数组指针',
              detail: '指针数组是"存放指针的数组"，即数组的每个元素都是指针。定义：int *arr[10]表示有10个int*元素的数组，[]优先级高于*。数组指针是"指向数组的指针"，定义：int (*p)[10]表示p指向一个包含10个int的数组，()改变了优先级。在数据结构中，指针数组的典型应用包括：(1)字符串数组(存储多个字符串)；(2)二叉树的链式存储(孩子表示法等)。',
              codeExample: '// 指针数组：数组的每个元素都是指针\nint a = 10, b = 20, c = 30;\nint *arr[3] = {&a, &b, &c};  // 指针数组\n\nfor (int i = 0; i < 3; i++) {\n    printf("%d ", *arr[i]);  // 10 20 30\n}\n\n// 指针数组存储多个字符串(经典应用)\nchar *names[] = {"Zhang", "Wang", "Li", "Zhao"};\nfor (int i = 0; i < 4; i++) {\n    printf("%s ", names[i]);  // Zhang Wang Li Zhao\n}\n\n// 数组指针：指向整个数组的指针\nint matrix[3][4] = {{1,2,3,4}, {5,6,7,8}, {9,10,11,12}};\nint (*p)[4] = matrix;  // p指向第0行(一个含4个int的数组)\n\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        printf("%3d ", p[i][j]);  // 用数组指针访问二维数组\n    }\n    printf("\\n");\n}\n\n// 区分技巧：看标识符先和谁结合\n// int *arr[10]  -> arr先和[]结合 -> 是数组 -> 指针数组\n// int (*p)[10] -> p先和*结合 -> 是指针 -> 数组指针',
              examFreq: 4
            },
            {
              title: '指针的指针(二级指针)',
              detail: '指向指针的指针称为二级指针，定义：int **pp。二级指针存储的是一级指针的地址。二级指针在数据结构中有重要应用：(1)在函数中修改一级指针(如修改链表的头指针)，需要传递一级指针的地址(即二级指针)；(2)指针数组的遍历(数组名退化为二级指针)；(3)动态二维数组的实现。理解二级指针的关键：每一层*解引用一级。',
              codeExample: '// 二级指针的基本概念\nint a = 10;\nint *p = &a;     // 一级指针，指向a\nint **pp = &p;   // 二级指针，指向p\n\nprintf("%d\\n", **pp);  // 10: **pp -> *p -> a\nprintf("%d\\n", *pp == &a);  // 1(真)\n\n// 应用1：函数中修改头指针(二级指针的经典用途)\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node;\n\n// 方法一：传递二级指针\nvoid InsertAtHead(Node **head, int val) {\n    Node *newNode = (Node *)malloc(sizeof(Node));\n    newNode->data = val;\n    newNode->next = *head;  // 新结点指向原头结点\n    *head = newNode;        // 修改头指针(通过二级指针)\n}\n\n// 调用\nNode *head = NULL;\nInsertAtHead(&head, 10);  // 传递head的地址\nInsertAtHead(&head, 20);\n\n// 方法二：返回新头指针(另一种常见方式)\nNode* InsertAtHead2(Node *head, int val) {\n    Node *newNode = (Node *)malloc(sizeof(Node));\n    newNode->data = val;\n    newNode->next = head;\n    return newNode;  // 返回新头指针\n}\n// 调用：head = InsertAtHead2(head, 10);',
              examFreq: 5
            }
          ],
          keyPoints: '重点掌握数组名退化为指针的规则、指针数组和数组指针的区别、二级指针在修改链表头指针中的应用、下标法与指针法的等价关系',
          refPages: 'P200-P220',
          examFreq: 5
        },
        {
          title: '4.5 指针运算',
          points: [
            {
              title: '指针算术运算',
              detail: '指针支持有限的算术运算：加减整数、指针相减、比较。指针加减整数时，偏移量=整数值*sizeof(所指向类型)。两个指向同一数组元素的指针可以相减，结果是它们之间的元素个数(不是字节数)。指针可以与0比较(p==NULL, p!=NULL)，指向同一数组的两个指针可以比较大小(<, >, <=, >=)。指针不能进行加法、乘法、除法运算。在数据结构中，指针算术广泛用于数组遍历、链表操作、内存管理。',
              codeExample: 'int a[5] = {10, 20, 30, 40, 50};\nint *p = a;      // p指向a[0]\nint *q = a + 4;  // q指向a[4]\n\n// 指针加减整数(偏移以元素大小为单位)\np = p + 2;      // p指向a[2](30)\np++;            // p指向a[3](40)\np--;            // p指向a[2](30)\np = p - 1;     // p指向a[1](20)\n\n// 指针相减(结果是元素个数差)\nq = a + 4;  // q指向a[4]\np = a + 1;  // p指向a[1]\nprintf("%ld\\n", q - p);  // 3(相隔3个元素)\n\n// 指针比较\nif (p < q) printf("p在q前面\\n");\nif (p != NULL) printf("p不是空指针\\n");\n\n// 指针算术在数据结构中的应用\n// 用两个指针反转数组\nvoid Reverse(int *left, int *right) {\n    while (left < right) {\n        int temp = *left;\n        *left = *right;\n        *right = temp;\n        left++;    // 指针右移\n        right--;   // 指针左移\n    }\n}\n// 调用\nint arr[5] = {1,2,3,4,5};\nReverse(arr, arr + 4);  // 传递首尾指针',
              examFreq: 5
            },
            {
              title: '函数指针',
              detail: '函数指针是指向函数的指针变量，可以用来调用函数。定义语法：返回类型 (*指针变量名)(参数类型列表)。函数名本身代表函数的入口地址。函数指针的典型应用包括：回调函数(如qsort的排序比较函数)、函数指针数组(实现简易状态机或分派表)。在数据结构中，函数指针常用于：(1)qsort快速排序的第四个参数；(2)实现通用算法，将具体操作通过函数指针传入。',
              codeExample: '// 函数指针的定义与使用\nint Add(int a, int b) { return a + b; }\nint Sub(int a, int b) { return a - b; }\nint Mul(int a, int b) { return a * b; }\n\n// 定义函数指针类型\ntypedef int (*OpFunc)(int, int);\n\n// 使用函数指针\nOpFunc op = Add;\nprintf("%d\\n", op(3, 5));    // 8\nop = Sub;\nprintf("%d\\n", op(3, 5));    // -2\n\n// 函数指针数组\nOpFunc ops[3] = {Add, Sub, Mul};\nfor (int i = 0; i < 3; i++) {\n    printf("%d ", ops[i](10, 3));  // 13 7 30\n}\n\n// 数据结构中的核心应用：qsort排序\n#include <stdlib.h>\n\n// 比较函数(函数指针作参数)\nint CompareInt(const void *a, const void *b) {\n    return (*(int *)a - *(int *)b);  // 升序\n}\n\nint arr[] = {5, 2, 8, 1, 9, 3};\nint n = sizeof(arr) / sizeof(arr[0]);\nqsort(arr, n, sizeof(int), CompareInt);  // 传入函数名(即函数指针)\n// 排序后: 1 2 3 5 8 9',
              examFreq: 3
            }
          ],
          keyPoints: '掌握指针加减整数的步长计算、指针相减的含义、函数指针的定义与使用(特别是qsort的回调函数)',
          refPages: 'P220-P235',
          examFreq: 4
        }
      ]
    },
    {
      id: 'cl-ch5',
      num: 5,
      title: '结构体与联合体',
      examRange: true,
      sections: [
        {
          title: '5.1 结构体的定义与使用',
          points: [
            {
              title: '结构体的定义与初始化',
              detail: '结构体(struct)是C语言中用于将不同类型的数据组合成一个整体的用户自定义数据类型。这是数据结构中最核心的概念——数据结构本质上就是用结构体定义结点的数据组织方式。定义语法：struct 结构体名 { 成员列表 };。结构体定义只是创建了一个模板，不分配内存。定义结构体变量时才分配内存。初始化可以在定义时用{}进行，也可以逐个赋值。成员通过点运算符(.)访问。在数据结构中，每个数据结构(链表结点、栈、队列、树结点等)都用struct定义。',
              codeExample: '// 定义结构体类型\nstruct Student {\n    int id;            // 学号\n    char name[20];     // 姓名\n    double score;      // 成绩\n};  // 注意分号\n\n// 定义并初始化结构体变量\nstruct Student s1 = {1001, "Zhang", 95.5};\nstruct Student s2;\ns2.id = 1002;                      // 通过.运算符赋值\nstrcpy(s2.name, "Wang");           // 字符数组用strcpy\ns2.score = 88.0;\n\n// 访问结构体成员\nprintf("ID: %d, Name: %s, Score: %.1f\\n", s1.id, s1.name, s1.score);\n\n// 数据结构中的核心应用：链表结点\nstruct Node {\n    int data;              // 数据域\n    struct Node *next;     // 指针域(指向同类型结构体)\n};\n\n// 二叉树结点\nstruct BiTNode {\n    int data;\n    struct BiTNode *lchild;  // 左孩子指针\n    struct BiTNode *rchild;  // 右孩子指针\n};\n\n// 顺序表\n#define MAXSIZE 100\ntypedef struct {\n    int data[MAXSIZE];\n    int length;\n} SqList;',
              examFreq: 5
            },
            {
              title: '结构体指针与箭头运算符',
              detail: '可以定义指向结构体的指针，通过指针访问成员有两种方式：(*指针).成员 或 指针->成员。箭头运算符(->)更简洁，是数据结构编程中最常用的操作符之一。当通过函数操作结构体时，通常传递结构体指针(地址传递)而非结构体本身(值传递，会有拷贝开销)。在数据结构中，链表的所有操作(插入、删除、遍历)都是通过结构体指针和->运算符完成的。',
              codeExample: 'struct Student s = {1001, "Zhang", 95.5};\nstruct Student *p = &s;  // 结构体指针\n\n// 两种等价的成员访问方式\nprintf("%d\\n", (*p).id);   // 先解引用再点运算\nprintf("%d\\n", p->id);     // 箭头运算符(更常用)\nprintf("%s\\n", p->name);\nprintf("%.1f\\n", p->score);\n\n// 修改成员\np->score = 98.0;  // 通过指针修改\n\n// 数据结构核心应用：链表操作\nstruct Node *head = NULL;\n\n// 创建新结点(动态内存分配)\nstruct Node *newNode = (struct Node *)malloc(sizeof(struct Node));\nnewNode->data = 10;        // 用->访问成员\nnewNode->next = NULL;\nhead = newNode;\n\n// 遍历链表\nstruct Node *p = head;\nwhile (p != NULL) {\n    printf("%d -> ", p->data);  // 用->访问\n    p = p->next;\n}\nprintf("NULL\\n");\n\n// 链表插入(在p结点后插入newNode)\nnewNode->next = p->next;  // 新结点指向p的后继\np->next = newNode;        // p指向新结点',
              examFreq: 5
            },
            {
              title: '结构体作为函数参数',
              detail: '结构体可以作为函数参数传递，有三种方式：(1)值传递：传递结构体的副本，函数内修改不影响原结构体，有拷贝开销；(2)地址传递：传递结构体指针，函数内通过指针修改会影响原结构体，高效；(3)const指针传递：传递结构体指针但承诺不修改，适合只读操作。在数据结构中，几乎所有操作函数都使用指针传递(方式2或3)，因为：(1)避免结构体拷贝的开销；(2)函数需要修改结构体(如插入、删除操作)。',
              codeExample: '// 值传递(有拷贝开销)\nvoid PrintStudent(struct Student s) {  // 整个结构体被复制\n    printf("ID:%d Name:%s Score:%.1f\\n", s.id, s.name, s.score);\n    s.score = 100;  // 修改的是副本，不影响原结构体\n}\n\n// 地址传递(高效，可修改)\nvoid UpdateScore(struct Student *s, double newScore) {\n    s->score = newScore;  // 直接修改原结构体\n}\n\n// const指针传递(只读，高效)\nvoid PrintStudentPtr(const struct Student *s) {\n    printf("ID:%d Name:%s Score:%.1f\\n", s->id, s->name, s->score);\n    // s->score = 100;  // 编译错误！const保护\n}\n\n// 数据结构中的典型函数设计模式\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node, *LinkedList;\n\n// 插入操作(需要修改链表)\nint ListInsert(LinkedList L, int i, int e) {\n    // L是头指针(指针参数)\n    struct Node *p = L;\n    int j = 0;\n    while (p && j < i - 1) { p = p->next; j++; }\n    if (!p || j > i - 1) return 0;  // 位置不合法\n    struct Node *s = (Node *)malloc(sizeof(Node));\n    s->data = e;\n    s->next = p->next;\n    p->next = s;\n    return 1;\n}',
              examFreq: 5
            }
          ],
          keyPoints: '结构体是数据结构的基石！必须熟练掌握结构体定义、.和->运算符、结构体指针传参(数据结构函数的标准写法)',
          refPages: 'P236-P250',
          examFreq: 5
        },
        {
          title: '5.2 typedef与类型别名',
          points: [
            {
              title: 'typedef的基本用法',
              detail: 'typedef用于为已有类型定义新的名称(类型别名)，使代码更简洁易读。在数据结构中，typedef极其常用：(1)为复杂类型起简短名称(如typedef struct Node Node);(2)定义函数指针类型(如typedef int (*Compare)(void*, void*));(3)定义数据元素类型(如typedef int ElemType)，方便统一修改数据类型。注意typedef不创建新类型，只是起别名。typedef与#define的区别：typedef在编译时处理，有类型检查；#define在预处理时简单替换。',
              codeExample: '// typedef基本用法\ntypedef int BOOL;           // BOOL是int的别名\ntypedef unsigned long ULONG; // ULONG是unsigned long的别名\n\n// 为结构体定义别名(数据结构中最常用)\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node;  // Node是"struct Node"的别名\n\n// 定义指针类型别名\ntypedef struct Node *LinkedList;  // LinkedList是"struct Node*"的别名\n\n// 现在可以直接用别名\nNode n1;           // 等价于 struct Node n1\nLinkedList head;   // 等价于 struct Node *head\nhead = (LinkedList)malloc(sizeof(Node));\n\n// 定义数据元素类型(教材常见写法)\ntypedef int ElemType;  // 用int作为元素类型\n// 后续如果需要改为double，只需改这一行\ntypedef double ElemType;  // 所有用到ElemType的地方自动变为double\n\n// 为数组定义别名\ntypedef int ArrType[100];  // ArrType是"含100个int的数组"类型\nArrType a;  // 等价于 int a[100];\n\n// 为函数指针定义别名\ntypedef int (*CompareFunc)(const void *, const void *);\nCompareFunc cmp;  // 函数指针变量',
              examFreq: 5
            },
            {
              title: 'typedef与struct的组合模式',
              detail: '在数据结构教材和808考试中，结构体定义与typedef的组合是最标准的写法。常见模式有三种：(1)先定义struct再typedef；(2)在定义struct的同时typedef；(3)匿名struct直接typedef。其中模式(2)和(3)最常用。特别注意：在结构体内部定义指向自身类型的指针时，即使使用了typedef，也必须写完整的"struct 结构体名 *"，因为此时typedef的别名还未定义完成。',
              codeExample: '// 模式1：先定义struct再typedef\nstruct Node {\n    int data;\n    struct Node *next;\n};\ntypedef struct Node *NodePtr;\n\n// 模式2：同时定义和typedef(最常用)\ntypedef struct Node {\n    int data;\n    struct Node *next;  // 内部必须用struct Node，不能用NodePtr\n} Node, *NodePtr;\n// Node = struct Node\n// NodePtr = struct Node *\n\n// 模式3：匿名struct(不能自引用！)\ntypedef struct {\n    int x;\n    int y;\n} Point;  // 只能用于不需要自引用的结构体\n\n// 数据结构中的完整示例：顺序表类型定义\ntypedef int ElemType;\n#define MAXSIZE 100\n\ntypedef struct {\n    ElemType data[MAXSIZE];  // 数据数组\n    int length;              // 当前长度\n} SqList;\n\n// 链表类型定义(标准写法)\ntypedef struct LNode {\n    ElemType data;\n    struct LNode *next;\n} LNode, *LinkList;\n// LNode: 结点类型\n// LinkList: 指向结点的指针类型(即链表头指针类型)\n\n// 使用\nLinkList L;         // 定义链表头指针\nL = (LinkList)malloc(sizeof(LNode));  // 创建头结点\nL->data = 0;\nL->next = NULL;',
              examFreq: 5
            }
          ],
          keyPoints: '掌握typedef为结构体定义别名的三种模式、自引用结构体内部必须用完整struct名称、数据结构中的ElemType和LinkList命名约定',
          refPages: 'P250-P260',
          examFreq: 5
        },
        {
          title: '5.3 结构体数组与嵌套结构体',
          points: [
            {
              title: '结构体数组',
              detail: '结构体数组是元素为结构体的数组，用于存储一组同类型的结构体数据。定义：struct Student stu[100]。初始化可以用{}嵌套。访问第i个结构体的成员用stu[i].成员名。通过指针遍历结构体数组时，可用(p+i)->成员名或p[i].成员名。在数据结构中，结构体数组的典型应用包括：图的邻接表(每个顶点有一个边结点链表)、静态链表(用数组模拟链表)、哈希表(用数组存储桶)等。',
              codeExample: '// 结构体数组的定义与初始化\nstruct Student {\n    int id;\n    char name[20];\n    double score;\n};\n\nstruct Student class1[3] = {\n    {1001, "Zhang", 95.5},\n    {1002, "Wang", 88.0},\n    {1003, "Li", 92.5}\n};\n\n// 遍历结构体数组\nfor (int i = 0; i < 3; i++) {\n    printf("%d %s %.1f\\n", class1[i].id, class1[i].name, class1[i].score);\n}\n\n// 用指针遍历结构体数组\nstruct Student *p = class1;\nfor (int i = 0; i < 3; i++) {\n    printf("%d %s %.1f\\n", (p + i)->id, (p + i)->name, (p + i)->score);\n}\n\n// 数据结构应用：静态链表\ntypedef struct {\n    int data;\n    int next;  // 游标，模拟指针(存储下一个元素的数组下标)\n} SLinkNode;\n\nSLinkNode space[MAXSIZE];  // 用数组模拟链表的存储池\n// space[0].next 指向第一个空闲结点\n// space[1].next 指向链表第一个元素(下标)\n\n// 插入操作：类似动态链表，但用数组下标代替指针\n// space[i].next = space[j].next;  // 类似 p->next = q->next;',
              examFreq: 4
            },
            {
              title: '嵌套结构体',
              detail: '结构体的成员可以是另一个结构体类型，形成嵌套结构体。访问嵌套成员时需要连续使用点运算符(如s.birthday.year)或混合使用点和箭头(如p->birthday.year)。嵌套结构体在数据结构中用于构建复杂的数据组织方式，例如图的顶点可以包含名称、度数、邻接表头指针等信息。定义顺序要求：被嵌套的结构体必须先定义。',
              codeExample: '// 嵌套结构体示例\nstruct Date {\n    int year;\n    int month;\n    int day;\n};\n\nstruct Student {\n    int id;\n    char name[20];\n    struct Date birthday;  // 嵌套的结构体成员\n};\n\nstruct Student s = {1001, "Zhang", {2000, 5, 15}};\n\n// 访问嵌套成员(连续使用.运算符)\nprintf("%d-%d-%d\\n", s.birthday.year, s.birthday.month, s.birthday.day);\ns.birthday.year = 2001;  // 修改嵌套成员\n\n// 通过指针访问嵌套成员\nstruct Student *p = &s;\nprintf("%d\\n", p->birthday.year);  // 指针用->，内部成员用.\n\n// 数据结构应用：图的邻接表(嵌套结构体+指针)\ntypedef struct ArcNode {       // 边结点\n    int adjvex;                 // 邻接顶点下标\n    struct ArcNode *nextarc;    // 指向下一条边的指针\n} ArcNode;\n\ntypedef struct VNode {         // 顶点结点\n    int data;                   // 顶点数据\n    ArcNode *firstarc;          // 指向第一条边的指针\n} VNode;\n\ntypedef struct {\n    VNode vertices[MAXV];       // 顶点数组(嵌套结构体数组)\n    int n, e;                   // 顶点数和边数\n} ALGraph;',
              examFreq: 3
            }
          ],
          keyPoints: '掌握结构体数组的定义和遍历(下标法和指针法)、嵌套结构体的成员访问(连续.运算符或->与.混合使用)',
          refPages: 'P260-P275',
          examFreq: 4
        },
        {
          title: '5.4 联合体与枚举',
          points: [
            {
              title: '联合体(union)',
              detail: '联合体(union)与结构体类似，但所有成员共享同一段内存空间，联合体的大小等于最大成员的大小。在任何时刻，只能使用其中一个成员，写入一个成员会覆盖其他成员的值。联合体常用于节省内存(多个类型共用同一空间)和类型转换(如将int的4字节分别以char方式访问每个字节)。在数据结构中，联合体可用于实现可变数据类型(如一个结点可以存储int或float或char*)。',
              codeExample: '// 联合体的定义与使用\nunion Data {\n    int i;\n    float f;\n    char str[20];\n};\n\nunion Data d;\nprintf("%lu\\n", sizeof(d));  // 20(char str[20]最大)\n\nd.i = 42;\nprintf("%d\\n", d.i);  // 42\n\nd.f = 3.14f;          // 覆盖了d.i\nprintf("%d\\n", d.i);  // 值已被破坏(未定义行为)\nprintf("%f\\n", d.f);  // 3.14\n\n// 联合体的经典应用：类型转换(查看int的每个字节)\nunion {\n    int num;\n    unsigned char bytes[4];\n} u;\nu.num = 0x12345678;\n// 在小端系统上：bytes[0]=0x78, bytes[1]=0x56, ...\nfor (int i = 0; i < 4; i++) {\n    printf("%02x ", u.bytes[i]);\n}\n\n// 数据结构中的应用：可变类型结点\ntypedef enum { INT_TYPE, FLOAT_TYPE, STR_TYPE } DataType;\n\ntypedef struct {\n    DataType type;           // 标记当前存储的类型\n    union {\n        int ival;\n        float fval;\n        char *sval;\n    } value;                 // 联合体存储实际值\n} Variant;',
              examFreq: 3
            },
            {
              title: '枚举类型(enum)',
              detail: '枚举(enumeration)类型用于定义一组命名的整数常量，提高代码可读性。默认情况下，第一个枚举常量值为0，后续依次递增1。可以显式指定枚举值。枚举本质上是int类型，可以进行整型运算和比较，但不建议这样做。在数据结构中，枚举常用于：定义状态标志(如TRUE/FALSE/OK/ERROR)、定义结点类型标记、定义操作类型等。C语言中枚举变量的sizeof通常是4字节(与int相同)。',
              codeExample: '// 枚举类型的定义与使用\nenum Weekday { MON, TUE, WED, THU, FRI, SAT, SUN };\n// MON=0, TUE=1, ..., SUN=6\n\nenum Weekday today = WED;\nif (today == WED) printf("今天是周三\\n");\n\n// 显式指定枚举值\nenum Color { RED = 1, GREEN = 2, BLUE = 4 };\nenum Status { OK = 1, ERROR = 0, OVERFLOW = -1 };\n\n// 数据结构中的应用：状态标记\ntypedef enum { FALSE, TRUE } Bool;\ntypedef enum { OK = 1, ERROR = 0, INFEASIBLE = -1, OVERFLOW = -2 } Status;\n\n// 用枚举作为函数返回值(标准数据结构函数设计)\nStatus InitList(SqList *L) {\n    L->length = 0;\n    return OK;  // 返回枚举值\n}\n\n// 用枚举表示操作类型(如AVL树的平衡因子)\ntypedef enum { LH, EH, RH } BalanceFactor;\n// LH: 左子树高, EH: 等高, RH: 右子树高\n\ntypedef struct AVLNode {\n    int data;\n    int bf;                   // 平衡因子(枚举类型)\n    struct AVLNode *lchild, *rchild;\n} AVLNode;',
              examFreq: 3
            },
            {
              title: 'sizeof与结构体内存对齐',
              detail: '结构体的大小不一定等于所有成员大小之和，因为编译器会进行内存对齐(内存对齐是为了提高CPU访问效率)。对齐规则：(1)结构体成员的偏移量必须是该成员大小的整数倍(如int成员偏移量必须是4的倍数)；(2)结构体总大小必须是最大成员大小的整数倍。可以使用#pragma pack(n)修改对齐规则。在数据结构考试中，sizeof(struct)是常考的细节题。sizeof(空结构体)在某些编译器中为1(保证每个对象有唯一地址)。',
              codeExample: '// 内存对齐示例\nstruct A {\n    char c;   // 1字节，偏移0\n    int i;    // 4字节，偏移4(对齐到4的倍数)，0-3是填充\n    char d;   // 1字节，偏移8\n};\n// 总大小需要对齐到最大成员(int=4)的倍数: 12\nprintf("%lu\\n", sizeof(struct A));  // 12(不是6!)\n\n// 调整成员顺序可以节省内存\nstruct B {\n    char c;   // 偏移0\n    char d;   // 偏移1\n    int i;    // 偏移4(已对齐)\n};\nprintf("%lu\\n", sizeof(struct B));  // 8(节省了4字节)\n\n// 含指针的结构体\nstruct Node {\n    int data;           // 4字节\n    struct Node *next;  // 4字节(32位)或8字节(64位)\n};\n// 32位系统：sizeof=8, 64位系统：sizeof=16(对齐)\n\n// 数据结构中的sizeof应用\n// 计算动态内存分配大小\nstruct Node *p = (struct Node *)malloc(sizeof(struct Node));\n// 注意：应该用sizeof(类型)而非sizeof(变量)，更安全\n\n// 使用#pragma pack取消对齐\n#pragma pack(1)\nstruct C {\n    char c;\n    int i;\n};\nprintf("%lu\\n", sizeof(struct C));  // 5(取消对齐)\n#pragma pack()  // 恢复默认对齐',
              examFreq: 4
            }
          ],
          keyPoints: '掌握联合体的共享内存特性、枚举类型的定义与使用、结构体内存对齐规则和sizeof计算(常考选择题)',
          refPages: 'P275-P290',
          examFreq: 4
        }
      ]
    },
    {
      id: 'cl-ch6',
      num: 6,
      title: '动态内存管理',
      examRange: true,
      sections: [
        {
          title: '6.1 动态内存分配函数',
          points: [
            {
              title: 'malloc与free',
              detail: 'malloc(memory allocation)是C标准库<stdlib.h>中最重要的动态内存分配函数，在堆(heap)上分配指定字节数的连续内存。语法：void* malloc(size_t size)。分配成功返回指向该内存的指针(类型为void*，需要强制转换)，失败返回NULL。free用于释放malloc分配的内存，语法：void free(void* ptr)。malloc分配的内存不会自动释放，必须手动free，否则会导致内存泄漏。在数据结构中，每次创建链表结点、树结点等都需要malloc，删除结点时必须free。malloc分配的内存内容是未初始化的(垃圾值)。',
              codeExample: '#include <stdlib.h>\n\n// malloc基本用法\nint *p = (int *)malloc(100 * sizeof(int));  // 分配400字节\nif (p == NULL) {\n    printf("内存分配失败！\\n");\n    exit(1);  // 分配失败处理(非常重要！)\n}\n// 使用p指向的内存...\nfor (int i = 0; i < 100; i++) {\n    p[i] = i * 2;\n}\nfree(p);   // 释放内存\np = NULL;  // 好习惯：释放后置空\n\n// 数据结构核心应用：创建链表结点\nstruct Node {\n    int data;\n    struct Node *next;\n};\n\n// 创建一个新结点的标准写法\nstruct Node* CreateNode(int val) {\n    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));\n    if (newNode == NULL) {\n        printf("内存分配失败！\\n");\n        exit(1);\n    }\n    newNode->data = val;\n    newNode->next = NULL;\n    return newNode;\n}\n\n// 使用\nstruct Node *head = CreateNode(10);  // 创建值为10的结点',
              examFreq: 5
            },
            {
              title: 'calloc与realloc',
              detail: 'calloc(contiguous allocation)与malloc类似，但有两个区别：(1)参数是元素个数和每个元素的大小(而非总字节数)；(2)分配的内存会被初始化为全0。语法：void* calloc(size_t num, size_t size)。realloc(reallocation)用于调整已分配内存的大小，可以放大或缩小。语法：void* realloc(void* ptr, size_t new_size)。如果新大小大于原大小，新增部分内容未初始化。realloc可能返回新的地址(原数据被自动复制)，因此必须用原指针接收返回值。在数据结构中，realloc常用于动态数组的扩容(如顺序表的扩容操作)。',
              codeExample: '#include <stdlib.h>\n#include <string.h>\n\n// calloc：分配并初始化为0\nint *p1 = (int *)malloc(5 * sizeof(int));\nint *p2 = (int *)calloc(5, sizeof(int));\n// p1的内容是垃圾值，p2的内容全为0\n\n// 数据结构应用：用calloc创建并初始化邻接矩阵\nint **matrix = (int **)calloc(n, sizeof(int *));\nfor (int i = 0; i < n; i++) {\n    matrix[i] = (int *)calloc(n, sizeof(int));\n}\n// 所有matrix[i][j]自动初始化为0(表示无边)\n\n// realloc：调整内存大小\nint *arr = (int *)malloc(5 * sizeof(int));\nfor (int i = 0; i < 5; i++) arr[i] = i;\n\n// 扩大为10个元素\nint *newArr = (int *)realloc(arr, 10 * sizeof(int));\nif (newArr != NULL) {\n    arr = newArr;  // 更新指针\n    // 前5个元素的值保留不变\n    // 后5个元素的值未初始化\n    for (int i = 5; i < 10; i++) arr[i] = i;\n}\n\n// 数据结构应用：顺序表动态扩容\ntypedef struct {\n    int *data;      // 动态数组\n    int length;     // 当前长度\n    int capacity;   // 当前容量\n} DynamicList;\n\nvoid Expand(DynamicList *L) {\n    int newCap = L->capacity * 2;  // 容量翻倍\n    L->data = (int *)realloc(L->data, newCap * sizeof(int));\n    L->capacity = newCap;\n}',
              examFreq: 5
            }
          ],
          keyPoints: 'malloc/calloc/realloc/free是数据结构编程最核心的库函数！必须掌握malloc的NULL检查、free防止内存泄漏、realloc扩容机制',
          refPages: 'P291-P305',
          examFreq: 5
        },
        {
          title: '6.2 内存泄漏与悬空指针',
          points: [
            {
              title: '内存泄漏',
              detail: '内存泄漏(Memory Leak)是指动态分配的内存不再被使用，但没有被释放，导致这部分内存无法被再次分配。内存泄漏的常见原因：(1)malloc后忘记free；(2)指针被重新赋值，导致原来指向的内存无法访问也无法释放；(3)函数中分配了内存但没有通过返回值或参数传递出去。在长时间运行的程序中，内存泄漏会逐渐耗尽可用内存。在808考试编程题中，内存泄漏是扣分项。在数据结构中，每次删除链表结点、销毁数据结构时都必须free对应的内存。',
              codeExample: '// 内存泄漏示例1：忘记free\nvoid LeakExample() {\n    int *p = (int *)malloc(100 * sizeof(int));\n    // 使用p...\n    // 忘记free(p)，函数返回后p销毁，内存泄漏！\n}\n\n// 内存泄漏示例2：指针被覆盖\nint *p = (int *)malloc(sizeof(int));\n*p = 42;\np = (int *)malloc(sizeof(int));  // 原来的内存丢失，无法释放！\n// 正确做法：先free再重新分配\nfree(p);\np = (int *)malloc(sizeof(int));\n\n// 数据结构中的正确做法：销毁链表释放所有内存\nvoid DestroyList(struct Node *head) {\n    struct Node *p = head;\n    struct Node *temp;\n    while (p != NULL) {\n        temp = p->next;  // 先保存下一个结点\n        free(p);         // 释放当前结点\n        p = temp;        // 移动到下一个\n    }\n    // 如果head是调用者的变量，还需要将head置为NULL\n}\n\n// 注意：只free头结点是不够的！\nvoid WrongDestroy(struct Node *head) {\n    free(head);  // 只释放了头结点，其余结点全部泄漏！\n}',
              examFreq: 5
            },
            {
              title: '悬空指针与野指针',
              detail: '悬空指针(Dangling Pointer)是指向已经被free释放的内存的指针。对该指针进行解引用是未定义行为，可能导致程序崩溃或产生错误结果。野指针(Wild Pointer)是未初始化的指针，可能指向任意地址。防止悬空指针的方法：free后立即将指针置为NULL。防止野指针的方法：指针定义时初始化为NULL。在数据结构中，链表操作最容易产生悬空指针，特别是在删除结点后仍然引用被删结点的情况。使用前检查指针是否为NULL是良好的编程习惯。',
              codeExample: '// 悬空指针\nint *p = (int *)malloc(sizeof(int));\n*p = 42;\nfree(p);\n// printf("%d\\n", *p);  // 错误！p是悬空指针，行为未定义\np = NULL;  // 正确：free后置空\n\n// 后续使用前检查\nif (p != NULL) {\n    printf("%d\\n", *p);  // 安全\n}\n\n// 野指针\nint *q;          // 未初始化，是野指针\n// *q = 10;       // 错误！可能指向任意地址\nint *r = NULL;   // 正确：初始化为NULL\n\n// 数据结构中的悬空指针问题：删除链表结点\nvoid DeleteNode(struct Node **head, int val) {\n    struct Node *p = *head;\n    struct Node *prev = NULL;\n    while (p != NULL && p->data != val) {\n        prev = p;\n        p = p->next;\n    }\n    if (p == NULL) return;  // 未找到\n    if (prev == NULL) {\n        *head = p->next;  // 删除头结点\n    } else {\n        prev->next = p->next;  // 跳过被删结点\n    }\n    free(p);  // 释放被删结点\n    // p = NULL;  // 此处p置空是好的，但p是局部变量\n    // 注意：不要在free后还使用p->next等操作！\n}',
              examFreq: 5
            }
          ],
          keyPoints: '内存安全是数据结构编程的基本要求！必须掌握内存泄漏的原因和预防、悬空指针和野指针的避免、free后置NULL的习惯',
          refPages: 'P305-P318',
          examFreq: 5
        },
        {
          title: '6.3 动态内存综合应用',
          points: [
            {
              title: '动态数组的实现',
              detail: '动态数组是使用动态内存分配实现的、可以动态调整大小的数组。相比静态数组(大小在编译时确定)，动态数组可以根据需要扩展容量。实现要点：(1)用malloc或calloc分配初始内存；(2)用capacity记录当前容量，length记录当前元素个数；(3)当length>=capacity时，用realloc扩容(通常翻倍)；(4)销毁时用free释放。C++的vector就是动态数组的封装。在数据结构中，动态数组是理解顺序表扩容机制的基础。',
              codeExample: '// 动态数组的完整实现\ntypedef struct {\n    int *data;      // 指向动态分配的数组\n    int length;     // 当前元素个数\n    int capacity;   // 当前容量\n} DynArray;\n\n// 初始化\nint InitDynArray(DynArray *arr, int initCap) {\n    arr->data = (int *)malloc(initCap * sizeof(int));\n    if (arr->data == NULL) return 0;\n    arr->length = 0;\n    arr->capacity = initCap;\n    return 1;\n}\n\n// 添加元素(自动扩容)\nint PushBack(DynArray *arr, int val) {\n    if (arr->length >= arr->capacity) {\n        // 容量不足，扩容为原来的2倍\n        int newCap = arr->capacity * 2;\n        int *newData = (int *)realloc(arr->data, newCap * sizeof(int));\n        if (newData == NULL) return 0;\n        arr->data = newData;\n        arr->capacity = newCap;\n    }\n    arr->data[arr->length++] = val;\n    return 1;\n}\n\n// 销毁(释放内存)\nvoid DestroyDynArray(DynArray *arr) {\n    free(arr->data);\n    arr->data = NULL;\n    arr->length = 0;\n    arr->capacity = 0;\n}',
              examFreq: 4
            },
            {
              title: '动态链表的完整操作',
              detail: '动态链表是数据结构中最经典的动态内存应用。每个结点通过malloc动态分配，通过指针链接。链表操作的核心在于指针的修改顺序，尤其是插入和删除时需要注意指针操作的先后顺序，否则会丢失对后续结点的引用。链表操作的标准步骤：(1)分配新结点(malloc+初始化)；(2)修改指针链接(注意顺序)；(3)必要时释放结点(free)。头插法、尾插法建表是考试高频题。',
              codeExample: '// 完整的单链表操作\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node, *LinkedList;\n\n// 头插法建表(逆序建表)\nLinkedList CreateListHead(int arr[], int n) {\n    LinkedList head = NULL;\n    for (int i = 0; i < n; i++) {\n        Node *s = (Node *)malloc(sizeof(Node));\n        s->data = arr[i];\n        s->next = head;  // 新结点指向原头\n        head = s;        // 更新头指针\n    }\n    return head;\n}\n\n// 尾插法建表(顺序建表)\nLinkedList CreateListTail(int arr[], int n) {\n    Node *head = NULL, *tail = NULL;\n    for (int i = 0; i < n; i++) {\n        Node *s = (Node *)malloc(sizeof(Node));\n        s->data = arr[i];\n        s->next = NULL;\n        if (head == NULL) {\n            head = s;     // 第一个结点\n        } else {\n            tail->next = s; // 追加到尾部\n        }\n        tail = s;          // 更新尾指针\n    }\n    return head;\n}\n\n// 删除指定值的结点\nint DeleteNode(LinkedList *head, int val) {\n    Node *p = *head, *prev = NULL;\n    while (p && p->data != val) {\n        prev = p;\n        p = p->next;\n    }\n    if (!p) return 0;  // 未找到\n    if (!prev) {\n        *head = p->next;  // 删除头结点\n    } else {\n        prev->next = p->next;  // 跳过p结点\n    }\n    free(p);  // 释放内存\n    return 1;\n}',
              examFreq: 5
            },
            {
              title: '动态二维数组的分配与释放',
              detail: 'C语言中动态创建二维数组需要分两步：(1)先分配指针数组(行指针)，(2)为每一行分配一维数组。释放时则反过来：先释放每一行，再释放指针数组。这种"指针的指针"方式实现的是不连续的二维数组(每行可以独立分配不同大小)。如果需要连续的二维数组，可以一次性分配rows*cols*sizeof(int)字节，然后手动计算偏移。在数据结构中，动态二维数组常用于图的邻接矩阵、矩阵运算等。',
              codeExample: '// 方法1：指针数组方式(行不连续)\nint **CreateMatrix(int rows, int cols) {\n    // 分配行指针数组\n    int **mat = (int **)malloc(rows * sizeof(int *));\n    if (mat == NULL) return NULL;\n    \n    for (int i = 0; i < rows; i++) {\n        mat[i] = (int *)malloc(cols * sizeof(int));\n        if (mat[i] == NULL) {\n            // 分配失败时释放已分配的行\n            for (int j = 0; j < i; j++) free(mat[j]);\n            free(mat);\n            return NULL;\n        }\n    }\n    return mat;\n}\n\nvoid FreeMatrix(int **mat, int rows) {\n    for (int i = 0; i < rows; i++) {\n        free(mat[i]);  // 先释放每一行\n    }\n    free(mat);  // 再释放行指针数组\n}\n\n// 使用示例\nint **m = CreateMatrix(3, 4);\nm[1][2] = 42;     // 像普通二维数组一样使用\nFreeMatrix(m, 3);  // 释放(先释放行，再释放指针数组)\n\n// 方法2：连续分配方式\nint *buf = (int *)malloc(rows * cols * sizeof(int));\n// 访问第i行第j列：buf[i * cols + j]\nbuf[1 * 4 + 2] = 42;  // 等价于 m[1][2]\nfree(buf);  // 一次释放',
              examFreq: 4
            }
          ],
          keyPoints: '掌握动态数组扩容(realloc)、链表结点的malloc/free、动态二维数组的分配与释放顺序(先释放行再释放指针数组)',
          refPages: 'P318-P330',
          examFreq: 5
        }
      ]
    },
    {
      id: 'cl-ch7',
      num: 7,
      title: '文件操作',
      examRange: true,
      sections: [
        {
          title: '7.1 文件的打开与关闭',
          points: [
            {
              title: 'fopen与fclose',
              detail: 'C语言通过FILE结构体指针和标准库函数<stdio.h>进行文件操作。fopen打开文件，返回FILE*指针；fclose关闭文件，释放资源。fopen的第二个参数是打开模式："r"只读(文件必须存在)、"w"写入(若存在则清空，不存在则创建)、"a"追加(在末尾写入)、"r+"读写(文件必须存在)、"w+"读写(清空或创建)、"a+"读和追加。加上"b"表示二进制模式(如"rb"、"wb")。文件操作失败时fopen返回NULL，必须检查。在数据结构中，文件操作常用于读取测试数据、保存结果、图的输入等。',
              codeExample: '#include <stdio.h>\n\n// 打开文件\nFILE *fp = fopen("data.txt", "r");\nif (fp == NULL) {\n    printf("文件打开失败！\\n");\n    return -1;\n}\n\n// 使用文件...\n\n// 关闭文件(释放资源)\nfclose(fp);\n\n// 常用打开模式\n// "r"  : 只读，文件必须存在\n// "w"  : 只写，存在则清空，不存在则创建\n// "a"  : 追加，不存在则创建\n// "r+" : 读写，文件必须存在\n// "w+" : 读写，存在则清空\n// "a+" : 读和追加\n// 加b: "rb", "wb", "ab" - 二进制模式\n\n// 数据结构应用：从文件读取图的数据\nFILE *fp = fopen("graph.txt", "r");\nif (fp == NULL) {\n    printf("无法打开图数据文件\\n");\n    return ERROR;\n}\nint n, e;\nfscanf(fp, "%d %d", &n, &e);  // 读取顶点数和边数\n// ... 读取边的信息 ...\nfclose(fp);  // 用完必须关闭',
              examFreq: 3
            },
            {
              title: '标准文件指针',
              detail: 'C程序启动时自动打开三个标准文件流：stdin(标准输入，通常连接键盘)、stdout(标准输出，通常连接屏幕)、stderr(标准错误，通常连接屏幕)。它们都是FILE*类型。printf等价于fprintf(stdout, ...)，scanf等价于fscanf(stdin, ...)。在数据结构编程中，可以将输入输出重定向到文件，方便测试：freopen函数可以将标准流重定向到文件。',
              codeExample: '#include <stdio.h>\n\n// 三个标准文件流\n// stdin  - 标准输入(键盘)\n// stdout - 标准输出(屏幕)\n// stderr - 标准错误(屏幕)\n\n// printf和fprintf等价\nprintf("Hello\\n");\nfprintf(stdout, "Hello\\n");\n\n// scanf和fscanf等价\nint n;\nscanf("%d", &n);\nfscanf(stdin, "%d", &n);\n\n// 输出到标准错误(用于错误信息)\nfprintf(stderr, "Error: invalid input\\n");\n\n// 重定向：将标准输入输出重定向到文件\n// 调试和提交时的常用技巧\nfreopen("input.txt", "r", stdin);   // 从文件读取输入\nfreopen("output.txt", "w", stdout); // 输出写入文件\n\n// 之后所有的scanf从文件读取，printf写入文件\nint n;\nwhile (scanf("%d", &n) != EOF) {\n    printf("%d\\n", n * 2);\n}\n\n// 程序结束时不需要手动fclose标准流',
              examFreq: 2
            }
          ],
          keyPoints: '掌握fopen的打开模式(r/w/a/r+/w+/a+及二进制b)、fopen返回值的NULL检查、freopen重定向标准流',
          refPages: 'P331-P345',
          examFreq: 3
        },
        {
          title: '7.2 文件的读写操作',
          points: [
            {
              title: 'fscanf与fprintf',
              detail: 'fscanf和fprintf是文件版的格式化读写函数，用法与scanf/printf类似，只是多了第一个参数FILE*fp指定操作哪个文件。fscanf从文件读取格式化数据，fprintf将格式化数据写入文件。fscanf的返回值是成功读取的项目数，当读到文件末尾时返回EOF(通常为-1)。在数据结构中，fscanf常用于读取图、树等结构化数据；fprintf常用于输出运算结果。',
              codeExample: '#include <stdio.h>\n\n// 写入数据到文件\nFILE *fp = fopen("data.txt", "w");\nfprintf(fp, "%d %d\\n", 5, 3);    // 写入顶点数和边数\nfprintf(fp, "0 1 10\\n");         // 写入边：起点 终点 权重\nfprintf(fp, "0 2 20\\n");\nfprintf(fp, "1 3 15\\n");\nfclose(fp);\n\n// 从文件读取数据\nfp = fopen("data.txt", "r");\nint n, e;\nfscanf(fp, "%d %d", &n, &e);    // 读取顶点数和边数\nfor (int i = 0; i < e; i++) {\n    int u, v, w;\n    fscanf(fp, "%d %d %d", &u, &v, &w);\n    printf("边: %d->%d, 权重=%d\\n", u, v, w);\n}\nfclose(fp);\n\n// fscanf返回EOF判断文件结束\nfp = fopen("numbers.txt", "r");\nint num;\nwhile (fscanf(fp, "%d", &num) != EOF) {\n    printf("%d ", num);\n}\nfclose(fp);',
              examFreq: 3
            },
            {
              title: 'fread与fwrite',
              detail: 'fread和fwrite用于以二进制方式读写数据块。fread(buffer, size, count, fp)从文件读取count个大小为size的数据块到buffer。fwrite(buffer, size, count, fp)将buffer中count个大小为size的数据块写入文件。返回值是成功读/写的数据块个数。二进制读写效率高、文件小，但不利于人直接查看。在数据结构中，fread/fwrite可用于将整个数组或结构体一次性读写到文件。',
              codeExample: '#include <stdio.h>\n\n// fwrite：将数组写入二进制文件\nint arr[] = {1, 2, 3, 4, 5};\nint n = 5;\n\nFILE *fp = fopen("data.bin", "wb");  // 二进制写模式\nif (fp == NULL) return -1;\n\n// 将整个数组一次性写入\nfwrite(arr, sizeof(int), n, fp);\n// 参数：数据起始地址, 每个元素大小, 元素个数, 文件指针\nfclose(fp);\n\n// fread：从二进制文件读取数组\nint readArr[10];\nfp = fopen("data.bin", "rb");  // 二进制读模式\nif (fp == NULL) return -1;\n\n// 读取数据\nsize_t count = fread(readArr, sizeof(int), n, fp);\n// count是实际读取的元素个数\nfor (int i = 0; i < count; i++) {\n    printf("%d ", readArr[i]);  // 1 2 3 4 5\n}\nfclose(fp);\n\n// 写入/读取结构体数组\nstruct Student {\n    int id;\n    char name[20];\n    double score;\n};\n\nstruct Student stu[3] = {{1,"A",90}, {2,"B",85}, {3,"C",92}};\nfp = fopen("students.bin", "wb");\nfwrite(stu, sizeof(struct Student), 3, fp);\nfclose(fp);',
              examFreq: 3
            },
            {
              title: '字符读写与行读写',
              detail: 'C语言还提供了更底层的文件读写函数：fgetc/fputc(读写单个字符)、fgets/fputs(读写字符串/行)。fgetc(fp)从文件读取一个字符并返回，读到末尾返回EOF。fputc(ch, fp)写入一个字符。fgets(buf, size, fp)读取一行(最多size-1个字符)，自动添加\'\\0\'。fputs(str, fp)写入一个字符串。在数据结构中，fgets常用于读取文本行进行处理，是实现从文件输入图的邻接矩阵的常用方法。',
              codeExample: '#include <stdio.h>\n#include <string.h>\n\n// 逐字符读写\nFILE *fp = fopen("test.txt", "w");\nfputc(\'H\', fp); fputc(\'i\', fp); fputc(\'\\n\', fp);\nfclose(fp);\n\n// 逐字符读取\nfp = fopen("test.txt", "r");\nint ch;  // 用int而非char(因为EOF可能是-1)\nwhile ((ch = fgetc(fp)) != EOF) {\n    putchar(ch);\n}\nfclose(fp);\n\n// fgets读取一行\nchar line[256];\nfp = fopen("test.txt", "r");\nwhile (fgets(line, sizeof(line), fp) != NULL) {\n    printf("行: %s", line);  // line已包含\\n\n    // 去除末尾换行符\n    int len = strlen(line);\n    if (len > 0 && line[len-1] == \'\\n\') {\n        line[len-1] = \'\\0\';\n    }\n    printf("处理: %s\\n", line);\n}\nfclose(fp);\n\n// fputs写入字符串\nfp = fopen("output.txt", "w");\nfputs("Hello\\n", fp);  // 写入字符串(不含\\0)\nfputs("World\\n", fp);\nfclose(fp);',
              examFreq: 2
            }
          ],
          keyPoints: '掌握fscanf/fprintf的格式化文件读写、fread/fwrite的二进制块读写、fgets读取行、fopen返回值检查',
          refPages: 'P345-P365',
          examFreq: 3
        },
        {
          title: '7.3 文本文件与二进制文件',
          points: [
            {
              title: '文本文件与二进制文件的区别',
              detail: '文本文件将数据以ASCII字符形式存储，人可以直接阅读。例如整数12345存储为5个字符\'1\'\'2\'\'3\'\'4\'\'5\'，占用5字节。二进制文件将数据以内存中的二进制形式直接存储，例如整数12345存储为4字节二进制(0x00003039)。区别：(1)文本文件可读性好，二进制文件效率高且体积小；(2)文本文件用"r"/"w"打开，二进制用"rb"/"wb"打开；(3)文本文件读写有格式转换(如\'\\n\'在不同系统表示不同)，二进制读写无转换；(4)二进制文件不可移植(不同系统可能有字节序差异)。在数据结构中，简单数据通常用文本文件，大量结构化数据可用二进制文件。',
              codeExample: '#include <stdio.h>\n\n// 同一组数据，两种存储方式对比\nint data[] = {1, 1000, 100000};\nint n = 3;\n\n// 文本文件方式\nFILE *fp1 = fopen("text.txt", "w");\nfor (int i = 0; i < n; i++) {\n    fprintf(fp1, "%d ", data[i]);  // 转为ASCII字符\n}\nfclose(fp1);\n// 文件内容(文本): "1 1000 100000 "\n// 占用约14字节\n\n// 二进制文件方式\nFILE *fp2 = fopen("binary.bin", "wb");\nfwrite(data, sizeof(int), n, fp2);  // 直接写入内存二进制\nfclose(fp2);\n// 文件内容(二进制): 直接的4字节整数表示\n// 占用12字节(3个int)\n\n// 读取文本文件\nfp1 = fopen("text.txt", "r");\nint val;\nwhile (fscanf(fp1, "%d", &val) != EOF) {\n    printf("%d ", val);\n}\nfclose(fp1);\n\n// 读取二进制文件\nfp2 = fopen("binary.bin", "rb");\nint readData[3];\nfread(readData, sizeof(int), 3, fp2);\nfor (int i = 0; i < 3; i++) {\n    printf("%d ", readData[i]);\n}\nfclose(fp2);',
              examFreq: 2
            },
            {
              title: '文件读写在数据结构中的应用',
              detail: '在数据结构考试和实际应用中，文件操作常用于：(1)读取测试数据：从文件读取图的顶点和边信息、树的结构描述、排序的输入数据等；(2)输出运行结果：将排序结果、遍历序列、最短路径等写入文件；(3)数据的持久化存储：将数据结构的内容保存到磁盘。熟练使用freopen重定向标准流，可以在不修改算法代码的情况下实现文件输入输出，是考试编程的实用技巧。',
              codeExample: '#include <stdio.h>\n\n// 应用：从文件读取图的邻接矩阵\n#define MAXV 100\nint edges[MAXV][MAXV];\nint n;  // 顶点数\n\nvoid ReadGraph(const char *filename) {\n    FILE *fp = fopen(filename, "r");\n    if (fp == NULL) return;\n    \n    fscanf(fp, "%d", &n);  // 读取顶点数\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            fscanf(fp, "%d", &edges[i][j]);  // 读取邻接矩阵\n        }\n    }\n    fclose(fp);\n}\n\n// 应用：将排序结果写入文件\nvoid WriteResult(const char *filename, int arr[], int n) {\n    FILE *fp = fopen(filename, "w");\n    if (fp == NULL) return;\n    \n    for (int i = 0; i < n; i++) {\n        fprintf(fp, "%d ", arr[i]);\n    }\n    fprintf(fp, "\\n");\n    fclose(fp);\n}\n\n// 考试实用技巧：freopen重定向\nint main() {\n    freopen("input.txt", "r", stdin);   // 输入从文件读\n    freopen("output.txt", "w", stdout); // 输出写到文件\n    \n    int n;\n    scanf("%d", &n);  // 从input.txt读取\n    // ... 算法处理 ...\n    printf("%d\\n", result);  // 写入output.txt\n    \n    return 0;\n}',
              examFreq: 2
            }
          ],
          keyPoints: '理解文本文件与二进制文件的本质区别、掌握从文件读取结构化数据的方法、freopen重定向技巧',
          refPages: 'P365-P380',
          examFreq: 2
        }
      ]
    },
    {
      id: 'cl-ch8',
      num: 8,
      title: '预处理与多文件编译',
      examRange: true,
      sections: [
        {
          title: '8.1 宏定义',
          points: [
            {
              title: '#define符号常量与宏函数',
              detail: '#define是预处理指令，在编译之前由预处理器进行简单的文本替换。#define名称 值 定义符号常量；#define宏名(参数) 替换文本 定义宏函数。宏函数没有类型检查、没有函数调用开销(是内联展开)、但可能有副作用(参数被多次求值)。宏函数参数要加括号、整体也要加括号，防止运算符优先级问题。在数据结构教材中，#define被大量用于定义常量(如MAXSIZE、OK、ERROR)和类型别名(如#define ElemType int)。',
              codeExample: '// 符号常量定义\n#define MAXSIZE 100     // 线性表最大长度\n#define OK 1            // 操作成功\n#define ERROR 0         // 操作失败\n#define OVERFLOW -2     // 内存溢出\n#define TRUE 1\n#define FALSE 0\n#define ElemType int    // 元素类型别名\n\n// 宏函数定义(注意括号！)\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\n#define MIN(a, b) ((a) < (b) ? (a) : (b))\n#define ABS(x) ((x) > 0 ? (x) : -(x))\n#define SWAP(a, b) { int t = a; a = b; b = t; }\n\n// 宏函数的常见错误(不加括号)\n// 错误：#define SQUARE(x) x * x\n// 调用 SQUARE(3+1) 展开为 3+1*3+1 = 7，不是16！\n\n// 正确：#define SQUARE(x) ((x) * (x))\n#define SQUARE(x) ((x) * (x))\nprintf("%d\\n", SQUARE(3+1));  // ((3+1)*(3+1)) = 16\n\n// 宏函数的副作用\n#define DOUBLE(x) ((x) + (x))\nint a = 5;\nprintf("%d\\n", DOUBLE(a++));  // a++被执行两次！行为未定义\n\n// 数据结构中的宏定义标准写法(教材常见)\n#define LIST_INIT_SIZE 100\n#define LISTINCREMENT 10\n#define Status int\n#define ElemType int',
              examFreq: 5
            },
            {
              title: '预定义宏与条件编译',
              detail: 'C预处理器提供了一些预定义宏：__FILE__(当前文件名)、__LINE__(当前行号)、__DATE__(编译日期)、__TIME__(编译时间)。条件编译指令(#if, #ifdef, #ifndef, #else, #elif, #endif)允许根据条件选择性地编译代码。在数据结构中，条件编译最常用的场景是头文件保护(防止头文件被重复包含)。#ifdef DEBUG还常用于插入调试代码。',
              codeExample: '// 头文件保护(数据结构必备)\n// 文件 LinkedList.h\n#ifndef LINKEDLIST_H    // 如果没有定义LINKEDLIST_H\n#define LINKEDLIST_H    // 则定义它\n\ntypedef struct Node {\n    int data;\n    struct Node *next;\n} Node, *LinkedList;\n\nint InitList(LinkedList *L);\nint ListInsert(LinkedList L, int i, int e);\nint ListDelete(LinkedList L, int i, int *e);\n\n#endif  // LINKEDLIST_H\n// 效果：多次#include "LinkedList.h"不会重复定义\n\n// 条件编译用于调试\n#define DEBUG\n\n#ifdef DEBUG\n    #define LOG(msg) printf("[DEBUG] %s:%d %s\\n", __FILE__, __LINE__, msg)\n#else\n    #define LOG(msg) // 发布版本中LOG为空\n#endif\n\nvoid TestFunc() {\n    int x = 42;\n    LOG("开始处理");   // DEBUG模式下会输出\n    x *= 2;\n    LOG("处理完成");   // 发布模式下不会输出\n}\n\n// 使用#if进行条件编译\n#define VERSION 2\n#if VERSION >= 2\n    printf("使用新版本算法\\n");\n#else\n    printf("使用旧版本算法\\n");\n#endif',
              examFreq: 4
            }
          ],
          keyPoints: '掌握#define符号常量和宏函数(参数加括号)、头文件保护(#ifndef/#define/#endif)、条件编译调试(#ifdef DEBUG)',
          refPages: 'P381-P395',
          examFreq: 4
        },
        {
          title: '8.2 #include与头文件',
          points: [
            {
              title: '#include的两种形式',
              detail: '#include用于将指定文件的内容插入到当前指令位置。两种形式：<文件名>在系统头文件目录中搜索(用于标准库头文件如<stdio.h>)，"文件名"先在当前目录搜索，再到系统目录搜索(用于用户自定义头文件)。在数据结构项目中，通常将数据结构的类型定义和函数声明放在.h头文件中，函数实现放在.c源文件中，主程序通过#include引用头文件。常用标准库头文件：<stdio.h>输入输出、<stdlib.h>内存分配和随机数、<string.h>字符串处理、<math.h>数学函数。',
              codeExample: '// 标准库头文件(用尖括号)\n#include <stdio.h>    // printf, scanf, fopen, fclose, fscanf, fprintf\n#include <stdlib.h>   // malloc, free, realloc, calloc, exit, rand, qsort\n#include <string.h>   // strlen, strcpy, strcmp, strcat, memset\n#include <math.h>     // sqrt, pow, fabs, abs, ceil, floor\n\n// 用户自定义头文件(用双引号)\n#include "LinkedList.h"  // 自定义链表头文件\n#include "SqList.h"      // 自定义顺序表头文件\n\n// 数据结构项目中的头文件依赖关系\n// main.c:\n//   #include "SqList.h"\n//   #include "LinkedList.h"\n//   int main() { ... }\n\n// SqList.h:\n//   #include <stdio.h>\n//   #include <stdlib.h>\n//   #define MAXSIZE 100\n//   typedef int Status;\n//   typedef int ElemType;\n//   typedef struct { ... } SqList;\n//   Status InitList(SqList *L);\n//   int ListLength(SqList L);\n//   ...',
              examFreq: 4
            },
            {
              title: '数据结构头文件的完整设计',
              detail: '数据结构头文件(.h)是类型定义和接口声明的集中地，是模块化编程的基础。一个好的头文件应包含：(1)头文件保护(#ifndef/#define/#endif)；(2)必要的#include(只包含本头文件直接需要的)；(3)#define常量定义；(4)typedef类型定义；(5)函数声明(函数原型)。不应包含：函数实现(应放在.c文件中)、全局变量定义。这种"声明与定义分离"的模式是C语言工程化的基本要求，也是808考试中编写数据结构代码的标准规范。',
              codeExample: '// ========== SqList.h (顺序表头文件) ==========\n#ifndef SQLIST_H\n#define SQLIST_H\n\n#include <stdio.h>\n#include <stdlib.h>\n\n#define MAXSIZE 100\n#define OK 1\n#define ERROR 0\n\ntypedef int Status;\ntypedef int ElemType;\n\ntypedef struct {\n    ElemType data[MAXSIZE];\n    int length;\n} SqList;\n\n// 函数声明(接口)\nStatus InitList(SqList *L);\nint ListLength(SqList L);\nStatus GetElem(SqList L, int i, ElemType *e);\nint LocateElem(SqList L, ElemType e);\nStatus ListInsert(SqList *L, int i, ElemType e);\nStatus ListDelete(SqList *L, int i, ElemType *e);\nvoid PrintList(SqList L);\n\n#endif\n\n// ========== SqList.c (顺序表实现) ==========\n// #include "SqList.h"\n// Status InitList(SqList *L) { L->length = 0; return OK; }\n// int ListLength(SqList L) { return L.length; }\n// ... 各函数实现 ...',
              examFreq: 5
            }
          ],
          keyPoints: '掌握头文件的设计规范(声明与定义分离)、头文件保护的写法、常用标准库头文件的功能',
          refPages: 'P395-P410',
          examFreq: 5
        },
        {
          title: '8.3 多文件编译与工程组织',
          points: [
            {
              title: '多文件项目的基本结构',
              detail: 'C语言项目通常由多个源文件(.c)和头文件(.h)组成。编译过程分为四步：(1)预处理：处理#指令(展开#include、替换#define、处理条件编译)；(2)编译：将每个.c文件编译为目标文件(.o或.obj)；(3)链接：将所有目标文件和库文件链接为可执行文件。每个.c文件独立编译，因此可以通过#include共享类型定义。在数据结构课程中，808考试通常要求将所有代码写在一个文件中，但理解多文件结构对于理解编译错误和模块化设计很重要。',
              codeExample: '// 典型的数据结构项目结构\n// project/\n//   main.c          - 主程序(包含main函数)\n//   SqList.h        - 顺序表头文件(类型+声明)\n//   SqList.c        - 顺序表实现\n//   LinkedList.h    - 链表头文件\n//   LinkedList.c    - 链表实现\n//   makefile        - 构建脚本(可选)\n\n// main.c 内容\n#include <stdio.h>\n#include "SqList.h"\n#include "LinkedList.h"\n\nint main() {\n    SqList L;\n    InitList(&L);\n    \n    LinkedList head = NULL;\n    // ... 使用链表 ...\n    \n    return 0;\n}\n\n// 编译命令(Linux/GCC)\n// gcc -c SqList.c -o SqList.o    // 编译顺序表\n// gcc -c LinkedList.c -o LinkedList.o  // 编译链表\n// gcc -c main.c -o main.o        // 编译主程序\n// gcc SqList.o LinkedList.o main.o -o program  // 链接\n// 或者一步完成：\n// gcc main.c SqList.c LinkedList.c -o program',
              examFreq: 3
            },
            {
              title: 'extern关键字与跨文件访问',
              detail: 'extern关键字用于声明一个在其他文件中定义的全局变量或函数，告诉编译器"这个变量/函数存在，但不在当前文件定义，链接时去其他文件找"。函数声明默认就是extern的(所以函数声明可以不加extern)。全局变量在.h文件中用extern声明，在某个.c文件中定义。在数据结构中，如果需要在多个源文件中共享一个全局变量(如调试开关、全局计数器)，可以使用extern。',
              codeExample: '// 文件：global.h\n#ifndef GLOBAL_H\n#define GLOBAL_H\n\nextern int globalCount;  // 声明(不分配内存)\nvoid IncrementCount(void);\n\n#endif\n\n// 文件：global.c\n#include "global.h"\nint globalCount = 0;  // 定义(分配内存)\n\nvoid IncrementCount(void) {\n    globalCount++;\n}\n\n// 文件：main.c\n#include <stdio.h>\n#include "global.h"\n\nint main() {\n    printf("%d\\n", globalCount);  // 0\n    IncrementCount();\n    printf("%d\\n", globalCount);  // 1\n    return 0;\n}\n\n// 注意：头文件中不要定义全局变量！\n// 错误：在.h中写 int globalCount = 0;\n// 如果多个.c文件包含该.h，会导致重复定义错误\n// 正确：.h中用extern声明，.c中定义一次',
              examFreq: 2
            },
            {
              title: 'static限制作用域',
              detail: '在文件级别(函数外部)使用static修饰全局变量或函数，可以将其作用域限制在当前文件内。这意味着其他文件无法通过extern引用该变量或调用该函数。这是实现信息隐藏和模块封装的重要手段。在数据结构中，辅助函数(只在某个.c文件内部使用)和模块内部的全局状态都应该用static修饰，防止命名冲突和外部误用。',
              codeExample: '// 文件：LinkedList.c\n#include "LinkedList.h"\n#include <stdlib.h>\n\n// static函数：只在当前文件内可见\n// 其他文件无法调用此函数\nstatic Node* CreateNode(int val) {\n    Node *p = (Node *)malloc(sizeof(Node));\n    if (p == NULL) exit(1);\n    p->data = val;\n    p->next = NULL;\n    return p;\n}\n\n// static全局变量：模块内部状态\nstatic int nodeCount = 0;  // 记录创建的结点总数\n\nint ListInsert(LinkedList L, int i, int e) {\n    Node *s = CreateNode(e);  // 调用static函数(同文件内可以)\n    nodeCount++;              // 使用static变量\n    // ... 插入逻辑 ...\n    return 1;\n}\n\nint GetNodeCount(void) {\n    return nodeCount;\n}\n\n// 在另一个文件中：\n// CreateNode(10);  // 编译错误！static函数不可见\n// nodeCount++;     // 编译错误！static变量不可见\n// GetNodeCount();  // 正确，非static函数在.h中有声明',
              examFreq: 2
            }
          ],
          keyPoints: '理解编译(预处理->编译->链接)的完整过程、extern跨文件声明、static限制作用域实现模块封装',
          refPages: 'P410-P425',
          examFreq: 3
        },
        {
          title: '8.4 数据结构编程规范与常见错误',
          points: [
            {
              title: '数据结构代码的标准编写规范',
              detail: '808考试编程题对代码规范性有一定要求，遵循良好的编写规范可以避免低级错误并获得更高分数。核心规范：(1)所有头文件包含放在源文件开头；(2)用#define定义常量(OK, ERROR, MAXSIZE等)；(3)用typedef定义数据类型(ElemType, Status等)；(4)函数先声明后调用；(5)malloc分配后检查NULL；(6)free释放后将指针置NULL；(7)函数参数设计合理(需要修改外部变量时传指针)；(8)代码缩进清晰，注释关键步骤。这些规范在数据结构教材(如朱战立教材)的代码示例中都有体现。',
              codeExample: '// 数据结构编程题的标准模板\n#include <stdio.h>\n#include <stdlib.h>\n\n#define OK 1\n#define ERROR 0\n#define OVERFLOW -2\n#define MAXSIZE 100\n\ntypedef int Status;\ntypedef int ElemType;\n\n// 数据结构定义\ntypedef struct Node {\n    ElemType data;\n    struct Node *next;\n} Node, *LinkedList;\n\n// 函数声明\nStatus InitList(LinkedList *L);\nStatus ListInsert(LinkedList L, int i, ElemType e);\nvoid PrintList(LinkedList L);\nvoid DestroyList(LinkedList L);\n\n// 函数实现(注意规范)\nStatus ListInsert(LinkedList L, int i, ElemType e) {\n    Node *p = L;\n    int j = 0;\n    while (p && j < i - 1) { p = p->next; j++; }\n    if (!p || j > i - 1) return ERROR;  // 位置不合法\n    Node *s = (Node *)malloc(sizeof(Node));\n    if (!s) exit(OVERFLOW);  // 分配失败处理\n    s->data = e;\n    s->next = p->next;\n    p->next = s;\n    return OK;\n}\n\n// 销毁链表(释放所有内存)\nvoid DestroyList(LinkedList L) {\n    Node *p, *q;\n    p = L;\n    while (p) {\n        q = p->next;\n        free(p);\n        p = q;\n    }\n}',
              examFreq: 5
            },
            {
              title: '常见编译与运行时错误',
              detail: 'C语言编程中常见错误分类：(1)编译错误：语法错误(缺少分号、括号不匹配)、类型不匹配、未声明标识符、函数参数不匹配。(2)链接错误：函数声明了但没实现、重复定义。(3)运行时错误：段错误(访问空指针、数组越界)、内存泄漏、野指针解引用、栈溢出(无限递归)。(4)逻辑错误：算法思路错误、边界条件错误。在数据结构考试中，指针相关错误(空指针、内存泄漏、指针操作顺序错误)是最常见的扣分原因。建议：写完代码后在脑中手动模拟执行，特别关注边界情况(空链表、只有一个结点、在头部/尾部操作)。',
              codeExample: '// 常见错误1：忘记检查malloc返回值\nNode *p = (Node *)malloc(sizeof(Node));\np->data = 1;  // 如果malloc失败(p=NULL)，这里会崩溃！\n// 正确：\nNode *p = (Node *)malloc(sizeof(Node));\nif (p == NULL) { printf("分配失败\\n"); return ERROR; }\n\n// 常见错误2：链表插入时指针操作顺序错误\n// 错误：先修改p->next，丢失后续链表\nNode *s = (Node *)malloc(sizeof(Node));\np->next = s;    // p->next已经改变！\ns->next = p->next; // s->next指向自己！\n// 正确顺序：\ns->next = p->next;  // 先连后\np->next = s;        // 再断前\n\n// 常见错误3：函数参数传值而非传指针\nvoid WrongInsert(LinkedList L, int i, int e) {\n    // L是指针的副本，修改L不影响外部头指针\n    L = (LinkedList)malloc(sizeof(Node));\n}\n// 调用后外部head仍为NULL\n\n// 常见错误4：数组越界\nint a[10];\na[10] = 5;  // 越界！合法下标0~9\n\n// 常见错误5：strcmp返回值判断错误\nif (strcmp(s1, s2) = 0) { ... }  // = 是赋值！\nif (strcmp(s1, s2) == 0) { ... } // == 才是比较',
              examFreq: 5
            },
            {
              title: '调试技巧与代码测试',
              detail: 'C语言没有内置的调试器，常用调试方法：(1)printf调试：在关键位置输出变量值和执行流程，是最简单有效的方法；(2)条件编译调试：用#ifdef DEBUG包裹调试代码，发布时自动去除；(3)断言assert：在<assert.h>中定义，用于检查程序中的不变式，条件不满足时终止程序并输出错误信息。在数据结构考试中，调试能力决定了能否在有限时间内写出正确的算法。建议：先写伪代码理清思路，再翻译为C代码，然后在小例子上手动验证。',
              codeExample: '// 方法1：printf调试\nvoid BubbleSort(int arr[], int n) {\n    printf("排序前: ");\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    \n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j+1]) {\n                int t = arr[j]; arr[j] = arr[j+1]; arr[j+1] = t;\n            }\n        }\n        printf("第%d轮: ", i+1);\n        for (int k = 0; k < n; k++) printf("%d ", arr[k]);\n        printf("\\n");\n    }\n}\n\n// 方法2：assert断言\n#include <assert.h>\n\nint GetElem(SqList L, int i, ElemType *e) {\n    assert(i >= 1 && i <= L.length);  // 断言下标合法\n    *e = L.data[i - 1];\n    return OK;\n}\n// 如果断言失败，程序终止并输出文件名和行号\n\n// 方法3：条件编译调试\n#define DEBUG\n\n#ifdef DEBUG\n    #define TRACE(fmt, ...) printf("[TRACE] " fmt "\\n", ##__VA_ARGS__)\n#else\n    #define TRACE(fmt, ...)\n#endif\n\nvoid ListInsert(...) {\n    TRACE("插入位置 i=%d, 值 e=%d", i, e);\n    // ... 插入逻辑 ...\n    TRACE("插入成功，当前长度=%d", L->length);\n}',
              examFreq: 3
            }
          ],
          keyPoints: '掌握数据结构编程的标准模板和规范、指针操作的正确顺序、常见编译/运行时错误的识别与避免、printf调试和assert断言的使用',
          refPages: 'P425-P440',
          examFreq: 5
        }
      ]
    }
  ]
};