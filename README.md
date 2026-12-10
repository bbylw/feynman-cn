<p align="center">
  <a href="https://feynman.is">
    <img src="https://github.com/Companion-Inc/feynman/blob/main/assets/hero.png" alt="Feynman CLI" width="800" />
  </a>
</p>
<p align="center">开源 AI 研究智能体</p>
<p align="center">
  <a href="https://feynman.is/docs"><img alt="文档" src="https://img.shields.io/badge/docs-feynman.is-0d9668?style=flat-square" /></a>
  <a href="https://github.com/Companion-Inc/feynman/blob/main/LICENSE"><img alt="许可证" src="https://img.shields.io/github/license/Companion-Inc/feynman?style=flat-square" /></a>
</p>

---

### 安装

**macOS / Linux：**

```bash
curl -fsSL https://feynman.is/install | bash
```

**Windows (PowerShell)：**

```powershell
irm https://feynman.is/install.ps1 | iex
```

或使用 npm（Node.js 22.22 或更新版本）：`npm install -g @companion-ai/feynman`。

安装完成后，登录模型提供商：

```bash
feynman setup
```

安装指南涵盖固定版本、卸载和仅安装技能包（Codex / OpenCode）。设置指南涵盖本地模型与编辑器（如 Zed）。

### 仅安装技能

如果您只想安装研究技能，而不需要完整的终端应用：

**macOS / Linux：**

```bash
curl -fsSL https://feynman.is/install-skills | bash
```

**Windows (PowerShell)：**

```powershell
irm https://feynman.is/install-skills.ps1 | iex
```

这会将技能库安装到 `~/.codex/skills/feynman`。

如需在仓库本地安装：

**macOS / Linux：**

```bash
curl -fsSL https://feynman.is/install-skills | bash -s -- --repo
```

**Windows (PowerShell)：**

```powershell
& ([scriptblock]::Create((irm https://feynman.is/install-skills.ps1))) -Scope Repo
```

这会安装到当前仓库下的 `.agents/skills/feynman`。

这些安装程序会下载捆绑的 `skills/` 和 `prompts/` 目录树，以及这些技能引用的仓库指导文件。它们不会安装 Feynman 终端、捆绑的 Node 运行时、认证存储或 Pi 包。

### 使用

```bash
feynman "what do we know about scaling laws"
feynman lit "RLHF alternatives"
feynman deepresearch "mechanistic interpretability"
```

| 工作流                  | 功能                                     |
| ----------------------- | ---------------------------------------- |
| `/deepresearch <topic>` | 计划式调研，含并行研究者与引用检查       |
| `/lit <topic>`          | 文献综述：共识、分歧、开放问题           |
| `/review <artifact>`    | 模拟同行评审，含严重程度和修订计划       |
| `/audit <item>`         | 论文与代码库不匹配审计                   |
| `/replicate <paper>`    | 复现实验计划；仅在您选择环境后执行       |
| `/recipe <task>`        | 基于论文、数据集与代码的 ML 训练方案排序 |
| `/compare <topic>`      | 来源对比矩阵                             |
| `/draft <topic>`        | 基于研究发现撰写论文式草稿               |
| `/autoresearch <idea>`  | 针对基准的有界实验循环                   |
| `/summarize <source>`   | 总结论文、仓库或 PDF                     |

结果保存到 `outputs/`（草稿保存到 `papers/`）。`/lit`、`/deepresearch` 和 `/recipe` 还会写入来源溯源文件，列出所用来源及验证情况。

### 来源

Feynman 搜索 alphaXiv、Semantic Scholar、OpenAlex、arXiv、PubMed、Europe PMC、bioRxiv、medRxiv、Crossref、网络及 Hugging Face，并读取本地 PDF 与文档。免费的 `OPENALEX_API_KEY` 与 `SEMANTIC_SCHOLAR_API_KEY` 可避免共享速率限制。PubMed 与 Europe PMC 的全文片段保留内联科学术语与段落边界。运行于原装 [Pi](https://github.com/earendil-works/pi) 之上，包含四个研究智能体：researcher、verifier、reviewer、writer。可通过 `feynman mcp add` 添加自定义工具（如 Zotero 库）。

### 遥测

Feynman 向 PostHog 发送匿名使用数据：命令、工作流、工具、模型、Token 数量，以及错误及其消息和堆栈跟踪（主目录显示为 `~`）。从不发送提示词、模型输出、论文内容或工具参数。可通过 `FEYNMAN_TELEMETRY=off` 关闭。[发送内容](https://feynman.is/docs/getting-started/configuration#telemetry)

### 工作原理

基于 [Pi](https://github.com/earendil-works/pi) 构建智能体运行时，使用 [alphaXiv](https://www.alphaxiv.org/) 进行论文搜索和分析，并通过 CLI 工具实现计算和执行。功能以 [Pi 技能](https://github.com/badlogic/pi-skills) 形式交付 —— Markdown 指令文件在启动时同步到 `~/.feynman/agent/skills/`。每个输出都有来源支撑 —— 声明链接到论文、文档或仓库的直接 URL。

---

### 参与贡献

```bash
git clone https://github.com/Companion-Inc/feynman.git
cd feynman
npm install
npm test
```

查看 [CONTRIBUTING.md](https://github.com/Companion-Inc/feynman/blob/main/CONTRIBUTING.md) 获取完整的贡献者指南。

[文档](https://feynman.is/docs) · [MIT 许可证](https://github.com/Companion-Inc/feynman/blob/main/LICENSE)

---

> 本项目汉化自 [https://github.com/Companion-Inc/feynman](https://github.com/Companion-Inc/feynman)
