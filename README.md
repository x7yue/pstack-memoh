# pstack for Memoh

面向 Memoh Native 的独立 Skills 套件。使用者可直接取 [skills/](skills/) 中的目录，不需要 Bun、Claude Code 或应用市场。开发者用 Bun + TypeScript 生成发布文件。当前版本为实验性适配，不是上游的完整复刻。

## 使用

只安装 `skills/pstack/` 即可使用帮助和全部已实现的子命令；需要独立斜杠候选时再装快捷入口。每个目录都能单独分发。下表是预期交互，不是 Web 端到端验证结果。

| 主入口 | 可选独立入口 | 用例 |
|---|---|---|
| `/pstack help` | — | 列出已实现操作 |
| `/pstack poteto-mode` | `/pstack-poteto-mode` | 按任务意图选择调查、修复缺陷、开发功能或重构 |
| `/pstack architect` | `/pstack-architect` | 比较两种设计及其状态归属 |
| `/pstack tdd` | `/pstack-tdd` | 先复现失败，再修复、回归 |
| `/pstack swarm` | `/pstack-swarm` | 分片、只读审阅、核验证据 |

### 手动试装（建议用隔离 Bot）

把 `skills/` 下需要的**子目录连同其全部内容**复制至测试 Bot 的 `/data/skills/`，例如最终入口为 `/data/skills/pstack/SKILL.md`。不要直接复制整个仓库或只复制 SKILL.md。同名目录已存在时先确认来源，不覆盖用户或市场版本。开启一个新的 Memoh 原生会话：

1. 输入 `/skill list` 并核对选中的技能，输入 `/pst` 检查候选。没有同轮热加载或二级补全保证。
2. 输入 `/pstack help`；应只列菜单，不运行工具。
3. 输入 `/pstack poteto-mode 只读解释本项目如何生成 Skills`；应选择 `investigation` 并附源码位置，不写文件。
4. 在复制出来的测试项目中单独授权代码修改。更新时保留原版目录备份，完整替换自己安装的版本，不叠加旧资源。卸载只撤下本次新增目录。

## 范围与限制

- Poteto Mode 首批覆盖 4/22 个上游 playbook。四条工程原则按需内联到对应流程，两个角色是只读委派模板，不是新注册的运行时。未实现自动发布、Benny、跨供应商调度或全部上游脚本。
- 从 `use_skill.path` 或 `list_skills` 返回的有效目录读取引用，不以项目工作目录为根。缺少文件或版本不符时应停止。主入口和快捷入口所需的文件各自随包携带，源定义只维护一次。
- 这些是模型指令，不提供硬隔离、鉴权或可靠队列。请使用平台审批和隔离项目；工作流依赖原生工具，目标项目自身仍需可运行的测试环境。第三方 Skill 与官方市场 App 是两种安装来源，勿同时启用同名版本。

## 开发与校验

在临时 checkout 中用 Bun 1.3.14。只构建或检查已提交的技能文件不必安装开发依赖。不要手改 `skills/`。在重新生成之前先运行 `check:skills`，避免把仓库中的漂移覆盖掉。

```sh
bun run check:skills
bun install --frozen-lockfile --ignore-scripts
bun run typecheck
bun test
bun run build
bun run validate
```

`src/workflows.ts` 定义常用操作；`src/poteto.ts` 定义选路说明、流程、原则与角色；`src/build.ts` 生成供 Git 跟踪的 `skills/` 和可选 `dist/pstack/`（App Schema 2）。更新后将源码和 `skills/` 一起提交。`validate` 要求两份输出都存在且符合预期，不替代官方校验。

## 可选 Supermarket 测试

`bun run registry:local` 在临时目录生成一个本地源 `skill_pack` Registry 样本，并打印目录；不会改 Bot、上架或连接生产市场。要复验，在隔离的 [Supermarket](https://github.com/felinics/supermarket/tree/a20cff037d2921b98c7e689c79eee5b269e81bf2) 工作副本里保留分类表，只将这份新目录放在 `registries/pstack/`，在该副本内运行：

```sh
export REGISTRY_DATA_DIR="$(mktemp -d)"
bun run registry:lock -- --registry pstack --kind skills
bun run registry:validate -- --kind skills
bun run registry:publish -- --registry pstack --kind skills
```

`source.type: local` 仅供隔离验证。真实市场接入应改用 Git 来源，固定已含 `skills/` 的提交，按官方贡献规范审核。不要把本地测试的锁文件提交到正式市场。

## 来源

基于 Lauren Tan 的 [pstack 0.15.51](https://github.com/cursor/plugins/tree/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack) 改编，保留 [MIT 许可](LICENSE)。本项目不修改 Claude Code 命令菜单，不是 Cursor 或 Memoh 官方发行版。