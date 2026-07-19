# 考研复习助手

一站式考研知识点复习与进度跟踪工具，覆盖 **808数据结构**、**C语言基础**、**数学二**、**英语二**、**政治** 五大科目。

## 功能特性

- **5大科目**：C语言、数据结构808、数学二、英语二、政治
- **800+ 知识点**：每个知识点含详细讲解、代码/公式示例、教材页码
- **进度跟踪**：勾选已掌握的知识点，自动保存到本地
- **搜索功能**：全局搜索任意知识点
- **考试频率标注**：1-5星标注各知识点的重要程度
- **教材页码对照**：每个知识点标注对应教材页码/题号

## 科目详情

| 科目 | 知识点数 | 参考教材 |
|------|---------|---------|
| C语言基础 | 81 | C Primer Plus / 谭浩强 |
| 数据结构808 | 250+ | 朱战立《数据结构》第5版 |
| 数学二 | 122 | 武忠祥基础篇 + 李永乐线代讲义 |
| 英语二 | 7大题型 | 张剑黄皮书2027 |
| 政治 | 80+ | 肖秀荣1000题 + 精讲精练 |

## 技术栈

纯静态项目，无需构建工具：

- HTML5 + CSS3 + Vanilla JavaScript
- 单页面应用（SPA），本地运行或部署到任意静态托管
- 数据存储使用 localStorage

## 本地运行

```bash
# 克隆仓库
git clone https://github.com/SZJ-816/kaoyan-study-tool.git
cd kaoyan-study-tool

# 任意静态服务器均可
python -m http.server 8888
# 或
npx serve .
```

浏览器打开 `http://localhost:8888` 即可使用。

## 在线预览

部署于 IGA Pages（ByteDance）：

- [点击访问](https://kaoyan-study-too-qjhn5n46ag.preview.iga-pages.com)

## 项目结构

```
kaoyan-study-tool/
├── index.html       # 主页面（HTML + CSS + JS）
├── c-language.js    # C语言基础数据
├── ds808.js         # 808数据结构数据
├── math2.js         # 数学二数据
├── english2.js      # 英语二数据
├── politics.js      # 政治数据
└── .gitignore
```

## License

MIT
