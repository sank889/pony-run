# 小马快跑 - Pony Run

一个基于 HTML5 Canvas 的跑酷小游戏。玩家控制小马奔跑、跳跃、躲避障碍、收集金币，并在指定距离触发“马到成功”“一马当先”等成语彩蛋。

## 在线试玩

部署完成后，把 Vercel 给你的链接填在这里，例如：

`https://pony-run-xxxx.vercel.app`

## 功能特性

- 完整游戏流程：开始页、操作说明、设置页、暂停页、死亡结算页
- 跑酷核心：奔跑、普通跳跃、二段跳、长按蓄力跳跃、碰撞死亡、距离计分
- 障碍系统：低栏、高栏、双栏、飞鸟、浮动栏，难度随分数提升
- 金币系统：金币路线组合、收集加分、双倍金币、磁铁吸附
- 道具系统：加速、变大、护盾、磁铁、双倍金币、短暂无敌
- 成语彩蛋：指定距离触发成语动画和对应玩法效果
- 视听包装：视差背景、粒子、残影、屏幕震动、合成音效和背景音
- 本地持久化：最高分、设置、已解锁成语通过 `localStorage` 保存

## 操作说明

- `空格键` / 点击画面 / 手机端“跳跃”按钮：开始游戏、跳跃、死亡后重新开始
- 腾空时再按一次：二段跳
- 长按 `空格键` 或长按跳跃按钮：跳得更高
- `P` 或 `Esc`：暂停 / 继续

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址（通常是 `http://localhost:5173/`）。

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物输出到 `dist/` 目录。

---

## 发布到 Vercel（免费）

适合个人项目，手机和电脑都能通过链接直接玩。

### 第一步：上传到 GitHub

1. 在 [GitHub](https://github.com/new) 新建仓库，例如 `pony-run`
2. **不要**勾选 “Add a README file”
3. 在本项目目录执行（把用户名换成你的）：

```bash
git init
git add .
git commit -m "Initial commit: Pony Run game"
git branch -M main
git remote add origin https://github.com/你的用户名/pony-run.git
git push -u origin main
```

### 第二步：在 Vercel 部署

1. 打开 [https://vercel.com](https://vercel.com)，用 GitHub 登录
2. 点击 **Add New → Project**
3. 选择 `pony-run` 仓库，点击 **Import**
4. 确认以下配置（项目已包含 `vercel.json`，一般会自动识别）：

| 配置项 | 值 |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. 点击 **Deploy**，等待 1–2 分钟

### 第三步：分享链接

部署成功后，你会得到一个公开地址，例如：

```text
https://pony-run-xxxx.vercel.app
```

把这个链接发给朋友，或在 README 的「在线试玩」处替换为真实地址。

### 以后更新游戏

改完代码后执行：

```bash
git add .
git commit -m "描述你的改动"
git push
```

Vercel 会自动重新部署，链接不变。

---

## 项目结构

```text
Game/
  index.html
  package.json
  vite.config.js
  vercel.json
  public/
    favicon.svg
  src/
    main.js
    config/
    core/
    entities/
    systems/
    render/
    ui/
    styles/
```

## 技术栈

- HTML5 Canvas
- 原生 JavaScript（ES Modules）
- Vite
- localStorage

## License

MIT
