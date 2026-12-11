# dsh — DSH 插件市场索引

这个仓库就是 DSH「Discover（插件市场）」的数据源。DSH 通过下面这个地址读取：

```
https://raw.githubusercontent.com/Jake123-arch/dsh/main/index.json
```

- `index.json` —— 插件索引本体，格式 **format 1**，由 `@deepseek-ai/dsh-plugin-market-index` 校验。
- 索引是**公开、匿名可读**的：DSH 拉取时不带任何凭据，所以仓库必须是 public（现在是）。

## 加一个插件

往 `index.json` 的 `plugins` 数组里加一条，然后 push 到 `main` 即可（DSH 端有 10 分钟缓存，或点 Discover 的刷新）。

```json
{
  "name": "@your-scope/your-bundle",
  "title": { "en": "Your Bundle", "zh": "你的插件" },
  "description": { "en": "What it does.", "zh": "它做什么。" },
  "author": "your-name",
  "homepage": "https://github.com/you/your-bundle",
  "repository": { "url": "https://github.com/you/your-bundle" },
  "metadata": {
    "category": "tools",
    "keywords": ["demo"],
    "labels": ["official"],
    "sortKeys": { "added": 20261211 }
  },
  "versions": [
    {
      "version": "1.0.0",
      "publishTimestamp": 1795007120,
      "source": { "type": "npm" },
      "engines": {}
    }
  ]
}
```

字段要点：

| 字段 | 说明 |
|---|---|
| `name` | npm 包名，索引内唯一；必须是**已发布、可安装**的 DSH bundle |
| `versions[].version` | 精确 SemVer；同一插件内按降序排列 |
| `versions[].publishTimestamp` | Unix **秒**（不是毫秒） |
| `versions[].source` | `{"type":"npm"}`，或 `{"type":"git","url":"https://github.com/...","commit":"<40位小写 sha>","path":"packages/x"}` |
| `versions[].engines.dsh` | 可选，SemVer 范围；省略表示兼容任意 DSH 版本 |
| `metadata.category` / `labels[]` | 必须是 `metadata.categories` / `metadata.labels` 里声明过的 id |
| `icon` | 绝对 URL 或相对本索引的路径；也可用 `data:` 内联（≤32 KiB 解码后） |

## 校验（改完必跑）

```powershell
node validate.mjs index.json
```

`validate.mjs` 直接调用 DSH 自带的官方校验器 `<DSH>/node_modules/@deepseek-ai/dsh-plugin-market-index`，输出每个插件的安装目标 `name@version`，并指出第一个不合规字段的 JSON 路径。

## 当前收录

| 插件 | 版本 | 说明 |
|---|---|---|
| `@deepseek-ai/dsh-experimental-session-search` | 0.2.2-rc.5 | 让 agent 搜索/读取历史会话 |
| `@deepseek-ai/dsh-experimental-badge-skill-bundle` | 0.2.2-rc.5 | 在产出上加 “powered by dsh” 徽章 |

这两条是**示例**，用来验证整条链路（拉取 → 校验 → 安装参数）是通的；不需要就删掉。
