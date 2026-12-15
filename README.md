# Year 10 & 10A 数学精讲 · Victorian Curriculum V2.0

面向澳洲维多利亚州中学 **Year 10 & 10A**（衔接未来 **VCE Mathematical Methods**）的中英双语互动数学学习 PWA。

- **在线地址（可安装到 iPhone 主屏幕）**：https://blizzardoner.github.io/year10-maths/
- **内容规模**：8 大章节 · 32 节精讲课程 · 32 幅定制 SVG 数学图解 · 96 条严选高清外部教学视频（The Organic Chemistry Tutor / Cognito / NancyPi / 3Blue1Brown / StatQuest / Khan Academy 等，每课 3 条）· 128 道带双语解析的交互习题 · 128 张澳洲数学原版术语闪卡。
- **隐私设计**：无账号、无追踪、无广告，学习进度、视频记录、错题本与术语复习仅存储在本地浏览器 `localStorage`。

## iPhone 安装为 App

1. 用 iPhone **Safari** 打开 https://blizzardoner.github.io/year10-maths/
2. 点击底部 **分享** 按钮
3. 选择 **添加到主屏幕**（Add to Home Screen）
4. 从桌面新图标启动，联网打开一次后即可离线浏览讲义、图解与刷题（外部 YouTube 视频需联网观看）。

## 本地开发与验证

```bash
npm test          # 运行核心逻辑与 32 课内容契约测试
npm run build     # 构建 dist/ PWA 资源及单文件 Year10数学精讲.html
npm run qa        # 使用 Microsoft Edge 运行移动端 390px + 桌面端 + 离线重载 E2E QA
```
