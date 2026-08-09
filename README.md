# AI 应用评测中心

> 基于 7 大维度 100 分制的专业 AI 应用评测框架，对 Web 应用进行全面、客观、结构化的质量评估。

## 评测框架（v2.0）

| 维度 | 满分 | 说明 |
|------|------|------|
| 功能完整性 | 25 | 核心功能、边界测试、异常场景 |
| 性能效率 | 15 | 加载速度、交互响应、压力表现 |
| 兼容性 | 10 | 浏览器、设备、操作系统 |
| 安全性 | 10 | 输入验证、认证授权、数据保护 |
| 用户体验 | 25 | 可用性、易用性、情感体验、任务效率 |
| 内容质量 | 10 | 准确性、创意性、对话合理性（AI 应用专属） |
| 边界处理 | 5 | 输入边界、系统边界、错误恢复 |

### 质量分级

- **A级（90-100分）**：优秀，可发布
- **B级（75-89分）**：良好，需小幅优化
- **C级（60-74分）**：及格，需要改进
- **D级（40-59分）**：较差，需要大幅改进
- **E级（<40分）**：不可接受

## 已评测应用

| 应用 | 评分 | 等级 | 日期 |
|------|------|------|------|
| 大学模拟器 | 86.5/100 | B | 2026-06-28 |
| 刀剑封魔录像素版 | 8.2/10 | B | 2026-06-14 |
| 演员请就位-美加墨世界杯 | 77.0/100 | C | 2026-06-22 |
| 漫剧平台 | 65.0/100 | D | 2026-06-13 |
| 非常短剧平台 | 60.0/100 | D | 2026-06-13 |
| 算盘·科普（看见一千年） | 89.0/100 | B | 2026-07-28 |
| 梦织 SOMNIA | 84.0/100 | B | 2026-08-02 |
| 拍诗成画 | 72.0/100 | C | 2026-08-02 |
| 虚拟化学实验室 | 76.0/100 | B | 2026-08-02 |
| 微境迷途 · Micro Realm Lost Journey | 85.0/100 | B | 2026-08-02 |
| 零点防线·红客使命 | 85.0/100 | B | 2026-08-10 |
| 西游小妖怪 | 89.0/100 | B | 2026-08-10 |

## 仓库结构

```
app-reviews/
├── index.html                          # 首页（评测报告列表）
├── README.md                           # 本文件
├── assets/
│   ├── css/
│   │   └── style.css                   # 共享样式表
│   ├── js/
│   │   └── main.js                     # 共享脚本
│   └── images/                         # 共享图片
├── reviews/
│   ├── university-simulator/           # 大学模拟器评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（17张）
│   ├── sword-seal-demon/               # 刀剑封魔录评测
│   │   ├── index.html                  # 评测报告（含视频）
│   │   └── videos/                     # 评测视频（3个）
│   ├── actor-world-cup/                # 演员请就位评测
│   │   └── index.html                  # 评测报告
│   ├── drama-platform/                 # 漫剧平台评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（17张）
│   ├── short-drama-platform/           # 非常短剧平台评测
│   │   └── index.html                  # 评测报告
│   ├── d893lz64mrcx/                   # 算盘·科普评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（9张）
│   ├── coridhb1xjwh/                   # 梦织 SOMNIA 评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（8张）
│   ├── d3dssowbknpd/                   # 拍诗成画评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（8张）
│   ├── cxswx4kagd1d/                   # 虚拟化学实验室评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（6张）
│   ├── czk0pbn0ub5t/                   # 微境迷途评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（15张）
│   ├── ctihcn19faip/                   # 零点防线·红客使命评测
│   │   ├── index.html                  # 评测报告
│   │   └── screenshots/                # 截图证据（16张）
│   └── ddyrunt92qkh/                   # 西游小妖怪评测
│       ├── index.html                  # 评测报告
│       └── screenshots/                # 截图证据（15张）
```

## 图片和视频嵌入方案

### 图片

- 截图文件直接存储在仓库的 `screenshots/` 目录中
- HTML 中使用相对路径引用：`<img src="screenshots/scene1.png">`
- 点击图片可放大查看（Lightbox 功能）
- GitHub Pages 提供正确的 MIME 类型，确保图片正常显示

### 视频

- 视频文件直接存储在仓库的 `videos/` 目录中
- 使用 HTML5 `<video>` 标签嵌入：`<video controls><source src="videos/review.mp4" type="video/mp4"></video>`
- 所有视频文件均小于 5MB，可直接提交到 Git 仓库
- GitHub Pages 提供正确的 MIME 类型，确保视频正常播放

### 大文件处理策略

如果视频文件超过 25MB：
1. 使用 FFmpeg 压缩：`ffmpeg -i input.mp4 -crf 28 -preset slow output.mp4`
2. 或使用 GitHub LFS 管理
3. 或上传到外部视频平台（YouTube/Bilibili），在 HTML 中嵌入链接

## 本地预览

```bash
# 使用 Python 内置服务器
python -m http.server 8000

# 或使用 Node.js
npx serve

# 然后访问 http://localhost:8000
```

## 技术栈

- **评测工具**：agent-browser (Playwright)
- **评测框架**：app-testing-framework v2.0
- **前端技术**：纯 HTML + CSS + JavaScript（无框架依赖）
- **部署方式**：GitHub Pages

## License

MIT
