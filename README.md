# End-Poem

<!-- PROJECT SHIELDS -->

[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />

<p align="center">
  <img src="assets/icon.png" alt="End-Poem Logo" width="96" height="96">
</p>

<h2 align="center">终末之诗</h2>

<p align="center">
  Minecraft 终末之诗静态页面
  <br />
  <a href="https://alex-mcavoy.github.io/end_poem/"><strong>查看演示 »</strong></a>
  ·
  <a href="https://github.com/Alex-McAvoy/End-Poem/issues">报告 Bug</a>
  ·
  <a href="https://github.com/Alex-McAvoy/End-Poem/issues">提出建议</a>
</p>

## 说明

本项目用于展示 Minecraft 终末之诗，提供双语、英文、中文三个静态页面版本。

- 双语页面：[https://alex-mcavoy.github.io/end_poem/](https://alex-mcavoy.github.io/end_poem/)
- 英文页面：[https://alex-mcavoy.github.io/end_poem/en/](https://alex-mcavoy.github.io/end_poem/en/)
- 中文页面：[https://alex-mcavoy.github.io/end_poem/zh/](https://alex-mcavoy.github.io/end_poem/zh/)

页面包含 Minecraft 风格字体、背景纹理、背景音乐与访问二维码，适合直接托管到 GitHub Pages 或 Hexo 静态目录中。

## 扫码浏览

<p align="center">
  <img src="assets/qrcode_bilingual.png" alt="双语页面二维码" width="180">
  <img src="assets/qrcode_en.png" alt="英文页面二维码" width="180">
  <img src="assets/qrcode_zh.png" alt="中文页面二维码" width="180">
</p>

## 开发指南

### 项目运行

1. 克隆项目

```sh
git clone https://github.com/Alex-McAvoy/End-Poem.git
```

2. 进入项目目录并安装依赖

```sh
cd End-Poem
npm i
```

3. 使用本地静态服务器打开项目，例如 VS Code Live Server。

### 目录结构

```text
.
├── assets/                 # 静态资源
├── en/                     # 英文页面
├── zh/                     # 中文页面
├── scripts/                # 构建脚本
├── index.html              # 双语页面
├── package.json
└── README.md
```

### 使用工具

- [html-minifier-terser](https://github.com/terser/html-minifier-terser)
- [terser](https://terser.org/)
- [javascript-obfuscator](https://github.com/javascript-obfuscator/javascript-obfuscator)

## 开源协议

本项目基于 [GPLv3](https://choosealicense.com/licenses/gpl-3.0/) 开源。你可以使用、复制、修改和分发本项目；分发时需要提供源码，且分发后的程序同样需要遵循 GPL 协议。

## 参与项目

欢迎提交 Issue 或 Pull Request。

基本流程：

1. Fork 本仓库
2. Clone 到本地
3. 新建分支并修改
4. Commit 并 Push 到你的分支
5. 提交 Pull Request

Commit 摘要建议使用如下格式：

```bash
[subject] message
```

常见 subject：

- `Feat`: 新功能
- `Fix`: 修复 bug
- `Docs`: 文档修改
- `Style`: 不影响运行逻辑的代码风格调整
- `Refactor`: 重构
- `Perf`: 性能优化
- `Test`: 测试相关
- `Chore`: 构建、依赖或辅助工具相关
- `Build`: 构建系统或外部依赖变更
- `CI`: CI 配置
- `Revert`: 回滚
- `Disuse`: 移除废弃代码

## 鸣谢

- [Minecraft Wiki - 终末之诗](https://minecraft.fandom.com/zh/wiki/%E7%BB%88%E6%9C%AB%E4%B9%8B%E8%AF%97)
- [Julian Gough](https://theeggandtherock.com/p/the-end-poem-the-annotated-version)

<!-- links -->

[contributors-shield]: https://img.shields.io/github/contributors/Alex-McAvoy/End-Poem.svg?style=flat-square
[contributors-url]: https://github.com/Alex-McAvoy/End-Poem/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Alex-McAvoy/End-Poem.svg?style=flat-square
[forks-url]: https://github.com/Alex-McAvoy/End-Poem/network/members
[stars-shield]: https://img.shields.io/github/stars/Alex-McAvoy/End-Poem.svg?style=flat-square
[stars-url]: https://github.com/Alex-McAvoy/End-Poem/stargazers
[issues-shield]: https://img.shields.io/github/issues/Alex-McAvoy/End-Poem.svg?style=flat-square
[issues-url]: https://github.com/Alex-McAvoy/End-Poem/issues
