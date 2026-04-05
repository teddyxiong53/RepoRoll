# 一、产品基本信息

| 项目   | 内容                             |
| ---- | ------------------------------ |
| 产品名  | **RepoRoll**                   |
| 一句话  | 像刷短视频一样发现 GitHub 项目            |
| 核心价值 | 打破信息茧房 + 提升探索效率                |
| 目标用户 | 开发者 / 独立开发者 / 技术爱好者            |
| 部署   | GitHub Pages（前端） + Vercel（API） |

---

# 二、核心功能（MVP）

| 功能        | 描述                 | 优先级 |
| --------- | ------------------ | --- |
| 滑卡浏览      | 左右滑切换 repo         | P0  |
| 随机推荐      | GitHub API 拉取      | P0  |
| 本地喜欢      | like（localStorage） | P0  |
| GitHub 登录 | OAuth              | P0  |
| Star同步    | ⭐写入用户 GitHub       | P0  |
| 收藏列表      | 本地收藏池              | P1  |
| 模式切换      | 热门 / 随机            | P1  |

---

# 三、用户流程（核心路径）

```
打开页面
  ↓
加载 repo（10个）
  ↓
滑动卡片
  ↓
右滑 👍（本地like）
上滑 ⭐（GitHub star）
  ↓
未登录 → 引导登录
  ↓
登录成功 → 可直接 star
```

---

# 四、系统架构

| 层    | 技术                |
| ---- | ----------------- |
| 前端   | HTML + Vanilla JS |
| API层 | Vercel Serverless |
| 数据源  | GitHub REST API   |
| 存储   | localStorage      |
| 登录   | GitHub OAuth      |

---

# 五、关键技术方案

**1️⃣ OAuth（必须走服务端）**

| 步骤     | 说明             |
| ------ | -------------- |
| 前端     | 跳转 GitHub 登录   |
| GitHub | 返回 code        |
| Vercel | 用 code 换 token |
| 前端     | 保存 token       |

👉 API：

```
POST /api/github/oauth
```

---

**2️⃣ Star接口封装**

Vercel 代理：

```
POST /api/star
```

内部调用：

```
PUT https://api.github.com/user/starred/{owner}/{repo}
```

---

**3️⃣ Repo获取（前端直调）**

```
GET https://api.github.com/search/repositories
```

参数：

| 参数    | 示例      |
| ----- | ------- |
| stars | >50     |
| sort  | updated |
| page  | 随机      |

---

# 六、前端模块设计

| 模块        | 说明     |
| --------- | ------ |
| Card组件    | repo展示 |
| Swipe引擎   | 手势处理   |
| API模块     | 请求封装   |
| Auth模块    | 登录管理   |
| Storage模块 | 本地数据   |

---

# 七、数据结构

**1️⃣ 本地存储**

```js
{
  liked: [],
  starred: [],
  skipped: []
}
```

---

**2️⃣ Repo对象**

```js
{
  id,
  name,
  full_name,
  description,
  stargazers_count,
  language,
  html_url,
  updated_at
}
```

---

# 八、交互设计（核心体验）

| 操作 | 行为        |
| -- | --------- |
| 左滑 | skip      |
| 右滑 | like      |
| 上滑 | ⭐ star    |
| 点击 | 打开 GitHub |

---

# 九、UI设计原则

| 原则    | 说明         |
| ----- | ---------- |
| 极简    | 单屏单卡       |
| 沉浸    | 类似短视频      |
| 即时反馈  | 动画 + toast |
| 无学习成本 | 手势直觉       |

---

# 十、风控 & 限制

| 风险                | 解决            |
| ----------------- | ------------- |
| GitHub rate limit | Vercel代理      |
| token泄露           | 不在前端暴露 secret |
| API失败             | fallback数据    |
| 滥用                | 限制调用频率        |

---

# 十一、版本规划

| 版本 | 内容              |
| -- | --------------- |
| v1 | 滑卡 + 本地like     |
| v2 | GitHub登录 + star |
| v3 | 收藏列表            |
| v4 | 推荐优化            |
| v5 | 分享 / 社交         |

---

# 十二、差异化（产品亮点）

| 点       | 描述      |
| ------- | ------- |
| 🎲 随机探索 | 打破信息茧房  |
| 🧠 轻量交互 | 滑卡      |
| ⭐ 无缝收藏  | 直接 star |
| ⚡ 极简技术栈 | 无框架     |

---

# 十三、成功指标（简单可量化）

| 指标        | 目标   |
| --------- | ---- |
| 平均使用时长    | >3分钟 |
| 每次浏览repo数 | >20  |
| star转化率   | >10% |
| 回访率       | >30% |

---

# 十四、一句产品定位（给README用）

👉 推荐直接用这个：

> **RepoRoll — Discover GitHub repos like you scroll TikTok.**

---

