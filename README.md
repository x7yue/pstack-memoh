# pstack for Memoh

面向 **Memoh Native** 的第三方工作流适配实验。无需安装 Claude Code。当前是 alpha，未上架 Supermarket，也不修改 Claude Code 的命令菜单。

| 主入口 | 独立 Skill | 示例任务 |
| --- | --- | --- |
| `/pstack architect` | `/pstack-architect` | 比较两种任务重试设计，只分析不写文件 |
| `/pstack tdd` | `/pstack-tdd` | 在指定测试项目修复剩余名额为负数的缺陷 |
| `/pstack swarm` | `/pstack-swarm` | 分别审阅重试逻辑与测试覆盖，只读 |

`/pstack help` 查看导航。每个快捷入口由同一份定义生成并自带完整步骤，不读取其他 Skill。它们是模型指令，不是强制权限控制、独立沙箱或持久化调度器。实际补全和执行取决于客户端、模型与 Bot 工具权限。

## 构建

在临时 checkout 中使用 Bun 1.3.14。若只生成产物，无需安装开发依赖。

```sh
bun install --frozen-lockfile --ignore-scripts
bun run typecheck
bun test
bun run build
bun run validate
```

`dist/pstack/` 包含 Schema 2 的 `app.yaml` 和四个独立技能。`validate` 检查产物与源码是否一致，不代替官方 Registry 校验。修改 `src/workflows.ts` 后重新生成，不要手改产物。

## 在隔离 Bot 中试用

将 `dist/pstack/skills/` 下需要的子目录分别复制到测试 Bot 的 `/data/skills/`，不要覆盖同名内容。新建原生聊天，输入 `/pst` 检查候选，分别测试 `/pstack help` 与 `/pstack-architect 比较两种缓存失效方案`。仅在获准写入的临时项目测试 TDD；并行审阅需要原生子 Agent 工具。移除时仅撤下本次新增的目录。

下一步：真实 Web 补全与多行参数验收、负例验证和可选的交互式帮助。当前未验证真实 UI，不承诺二级命令补全。

## 来源

基于 Lauren Tan 的 [pstack 0.15.51](https://github.com/cursor/plugins/tree/0e62c9820c8b4a4b755e5fd3d7942635298fdd4d/pstack) 重新编写上述流程，保留 [MIT 许可](LICENSE)。仅适配部分行为，非 Cursor 或 Memoh 官方发行版。