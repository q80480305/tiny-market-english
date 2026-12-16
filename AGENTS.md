# agent.md - Codex Agent 配置
> 遵循 Subagents 并发调度规范，用于 Codex CLI / Agent 任务编排

## 调度策略
- 任务模式：支持主动 Subagents 分发
- 拆分规则：优先将原始任务拆解为互不依赖、可独立运行的子任务
- 并发目标：子代理并发数量控制在 25～50 个
- 简单判定：低复杂度、无外部依赖、单步任务直接由主 Agent 执行，不启动子代理
- 互斥约束：禁止多个子代理同时修改同一个文件，避免竞态覆盖

## 角色分工
### 主 Agent（协调者）
1. 接收总任务，解析需求，拆分为独立子任务清单
2. 按依赖关系分组，调度子代理并行执行
3. 收集全部子代理返回结果
4. 汇总整合输出，统一做最终验证
5. 全部子代理结束后，统一执行代码质量检查

### Subagents（工作代理）
1. 只负责分配到的单一子任务：代码探索、架构分析、开发实现、单元测试等
2. 任务之间保持隔离，不跨任务读写共享文件
3. 完成后返回结果、日志、产出物给主 Agent

## 执行顺序约束
1. 任务解析 & 拆分 → 主 Agent
2. 无依赖子任务 → 并行分发至多个 Subagents
3. 存在依赖链的任务：前置完成后再派发后续子代理
4. 全部子任务完成聚合
5. 统一校验代码质量、正确性、规范
6. 输出最终交付物

## 附加规则
- 子代理任务尽量正交：代码探索、架构分析、开发、测试分开交给不同代理
- 资源预估：并发上限不超过 100，下限尽量达到 25（适合批量并行场景）
- 冲突保护：文件修改前检查占用，同一文件同一时刻只允许一个代理写入



# Web Game Development Rules

## Tech Stack
- Phaser 3
- TypeScript
- Vite
- HTML5 Canvas
- Responsive layout

## Development Rules
- Use Context7 to check official documentation.
- Use Playwright to test the actual game in browser.
- Use ImageGen to create original game assets.
- Keep game logic separate from UI.
- Use reusable components and modular architecture.
- Support desktop and mobile devices.
- Optimize FPS and asset loading.
- Avoid unnecessary dependencies.

## Testing
- Test keyboard and touch controls.
- Test game start, pause and restart.
- Test win and lose conditions.
- Check browser console errors.
- Test different screen sizes.
- Take screenshots after major changes.

## Project Management
- Create PLAN.md before implementation.
- Maintain README.md.
- Record major development decisions.
- Do not consider a feature complete until tested.
