/**
 * @Description   构建 GitHub Pages 发布目录
 * @Author        Alex_McAvoy
 * @Date          2026-06-17
 *
 * 构建命令：npm run build
 * Hexo 同步命令：npm run build:hexo
 *
 * 构建产物
 * 1. dist/index.html
 * 2. dist/en/index.html
 * 3. dist/zh/index.html
 * 4. dist/assets
 */
const fs = require("fs");
const path = require("path");
const { minify: minifyJs } = require("terser");
const JavaScriptObfuscator = require("javascript-obfuscator");
const { minify: minifyHtml } = require("html-minifier-terser");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const hexoEndPoemDir = "I:/Hexo/source/end_poem";

const htmlEntries = [
  "index.html",
  "en/index.html",
  "zh/index.html"
];

function ensureDir(dirPath) {
  /**
   * @Description 确保目录存在
   * @param {string} dirPath 目录路径
   */
  fs.mkdirSync(dirPath, { recursive: true });
}

function copyDir(sourceDir, targetDir) {
  /**
   * @Description 递归复制目录
   * @param {string} sourceDir 源目录
   * @param {string} targetDir 目标目录
   */
  fs.cpSync(sourceDir, targetDir, { recursive: true });
}

function readUtf8(filePath) {
  /**
   * @Description 读取 UTF-8 文本文件
   * @param {string} filePath 文件路径
   * @returns {string} 文件内容
   */
  return fs.readFileSync(filePath, "utf8");
}

function writeUtf8(filePath, content) {
  /**
   * @Description 写入 UTF-8 文本文件
   * @param {string} filePath 文件路径
   * @param {string} content 文件内容
   */
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
}

function cleanDist() {
  /**
   * @Description 清空并重建 dist 目录
   */
  fs.rmSync(distDir, {
    recursive: true,
    force: true,
    maxRetries: 3,
    retryDelay: 100
  });
  ensureDir(distDir);
}

function copyStaticAssets() {
  /**
   * @Description 复制发布时需要保留的静态资源
   */
  copyDir(path.join(rootDir, "assets"), path.join(distDir, "assets"));
}

async function minifyAndObfuscateScript(source) {
  /**
   * @Description 压缩并混淆内联 JavaScript
   * @param {string} source 原始 JavaScript 代码
   * @returns {Promise<string>} 压缩混淆后的 JavaScript 代码
   */
  const minified = await minifyJs(source, {
    compress: true,
    mangle: true,
    format: {
      comments: false
    }
  });

  if (minified.error) {
    throw minified.error;
  }

  const obfuscated = JavaScriptObfuscator.obfuscate(minified.code || "", {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    renameGlobals: false,
    stringArray: true,
    stringArrayThreshold: 0.35
  });

  return obfuscated.getObfuscatedCode();
}

async function transformInlineScripts(html) {
  /**
   * @Description 查找 HTML 中的内联脚本并进行压缩混淆
   * @param {string} html 原始 HTML 内容
   * @returns {Promise<string>} 处理后的 HTML 内容
   */
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  const replacements = [];
  let match;

  while ((match = scriptRegex.exec(html)) !== null) {
    const [fullMatch, attributes, source] = match;
    const typeMatch = attributes.match(/\btype\s*=\s*["']([^"']+)["']/i);
    const isExternalScript = /\bsrc\s*=/i.test(attributes);
    const isJavaScript = !typeMatch || /^(?:text|application)\/javascript$/i.test(typeMatch[1]);

    if (isExternalScript || !isJavaScript || source.trim().length === 0) {
      continue;
    }

    const code = await minifyAndObfuscateScript(source);
    replacements.push([fullMatch, `<script${attributes}>${code}</script>`]);
  }

  for (const [from, to] of replacements) {
    html = html.replace(from, to);
  }

  return html;
}

async function buildHtmlEntry(entryPath) {
  /**
   * @Description 压缩单个 HTML 入口文件
   * @param {string} entryPath HTML 入口文件相对路径
   */
  const sourcePath = path.join(rootDir, entryPath);
  const targetPath = path.join(distDir, entryPath);

  let html = readUtf8(sourcePath);
  html = await transformInlineScripts(html);

  const minified = await minifyHtml(html, {
    collapseBooleanAttributes: true,
    collapseWhitespace: true,
    decodeEntities: false,
    minifyCSS: true,
    minifyJS: false,
    removeAttributeQuotes: false,
    removeComments: true,
    removeEmptyAttributes: false,
    removeOptionalTags: false
  });

  writeUtf8(targetPath, minified);
}

async function buildHtml() {
  /**
   * @Description 批量构建所有 HTML 入口文件
   */
  for (const entryPath of htmlEntries) {
    await buildHtmlEntry(entryPath);
  }
}

function syncToHexo() {
  /**
   * @Description 将 dist 构建产物同步到 Hexo 的 source/end_poem 目录
   */
  fs.rmSync(hexoEndPoemDir, {
    recursive: true,
    force: true,
    maxRetries: 3,
    retryDelay: 100
  });
  copyDir(distDir, hexoEndPoemDir);
}

async function main() {
  /**
   * @Description 执行完整构建流程
   */
  cleanDist();
  copyStaticAssets();
  await buildHtml();

  console.log("Build complete: dist");

  if (process.argv.includes("--hexo")) {
    syncToHexo();
    console.log(`Synced to Hexo: ${hexoEndPoemDir}`);
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
