# 上线前检查结论

- 日期：2026-03-27
- 执行者：Codex

## 最终结论

**当前版本不建议立即上线。**

## 结论依据

1. `npm run typecheck`：通过
2. `npm run build`：通过
3. `npx wrangler deploy --dry-run --outdir /tmp/wrangler-out`：通过
4. 浏览器本地冒烟：通过
5. `bun audit`：通过
6. `npm test`：失败

## 阻塞项

1. `src/App.test.tsx:46` 仍断言旧归档文本，和 `src/data/siteContent.ts:42-49` 当前数据不一致，导致测试失败。

## 非阻塞问题

1. `favicon.ico` 缺失，浏览器请求 404。
2. Hero 远程图片请求在本地浏览器环境被 ORB 阻断。
3. Lighthouse 快照存在 `heading-order` 问题。
4. 归档区当前仅 1 条数据，但仍展示“Load Complete Archive”切换按钮。
5. Git 仓库当前没有任何 commit，缺少上线版本追溯基线。

## 建议的复检顺序

1. 修复测试与页面内容不一致问题
2. 补齐 favicon 或显式声明不需要
3. 处理远程图片稳定性
4. 调整标题层级语义
5. 重新执行：

```bash
npm run typecheck
npm test
npm run build
WRANGLER_LOG_PATH=/tmp WRANGLER_REGISTRY_PATH=/tmp/wrangler-registry XDG_CONFIG_HOME=/tmp npx wrangler deploy --dry-run --outdir /tmp/wrangler-out
```
