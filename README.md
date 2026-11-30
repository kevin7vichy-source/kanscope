# KanScope 看視界 官网

香港公司服务与办公空间网站的 Next.js App Router 实现，含第一期管理后台。默认繁体中文，另有简体与英文。本仓库可本地运行。公众页面另有一份静态导出，发布在 GitHub Pages：<https://kevin7vichy-source.github.io/kanscope/>。管理后台、PostgreSQL 与表单提交只在本机服务器上运行，不会出现在该静态站点。

## 本地启动

需要 Node.js 20 或以上、pnpm，以及 PostgreSQL 17 服务器（Debian/Ubuntu：`sudo apt-get install -y postgresql-17`）。在本仓库根目录执行：

```bash
pnpm install
pnpm db:up
pnpm dev
```

`pnpm db:up` 会在 `data/postgres` 启动本机测试库（默认端口 54329）、执行迁移并写入测试资料。`data/` 与 `.env.local` 已被 gitignore。

浏览器打开 [http://localhost:3000](http://localhost:3000)。默认即为繁体首页。管理后台在 [http://localhost:3000/admin](http://localhost:3000/admin)，不出现在公众导航或站点地图。

```bash
pnpm build
pnpm start
```

用于本地生产构建预览。停止数据库：`pnpm db:down`。

## GitHub Pages

推送到 `main` 后，GitHub Actions（`.github/workflows/pages.yml`）执行 `pnpm build:pages`，把公众站静态导出部署到 GitHub Pages。站点根路径是 `/kanscope/`，没有自定义域名。

- 繁体：`/kanscope/`
- 简体：`/kanscope/sc/`
- 英文：`/kanscope/en/`

`/admin`、数据库和 server actions 不在这次导出里。公开预览上的表单会明确说明没有送出、没有记录，也不会发信。本地带数据库的站点仍用 `pnpm dev` 或 `pnpm build && pnpm start`。

## 语系路径

| 语系 | 前缀 | 首页 |
| --- | --- | --- |
| 繁体中文（默认，`zh-HK`） | 无 | `/` |
| 简体中文 | `/sc` | `/sc` |
| English | `/en` | `/en` |

切换语言会留在同一篇幅，例如 `/services`、`/sc/services`、`/en/services`。

## 页面清单

- `/` 首页（对齐全站已批主页预览）
- `/services` 公司服务总览
- `/company-formation` 公司注册
- `/company-secretary` 公司秘书
- `/pricing` 套餐对照（只列范围，不列价目）
- `/workspaces` 办公空间总览
- `/virtual-office` 虚拟办公室
- `/coworking` 共享工位
- `/serviced-office` 实体／服务式办公室
- `/about` 关于我们
- `/contact` 联络／留资
- `/visit` 预约参观
- `/privacy` 私隐政策（版式占位）
- `/terms` 使用条款（版式占位）

不存在的路径会真实返回 HTTP 404。

## 联系信息与内容

电话、电邮、WhatsApp、地址、办公时间、价目、各页主标题与导语、中心 / FAQ / 指南，都在管理后台维护，并分「测试套」与「正式套」。种子数据来自原测试资料，正式套字段初始为空。字段为空时，页面不会渲染 `tel:`、`mailto:` 或 `wa.me` 链接。

请勿把牌照业务地址写入正式套或任何页面，除非另行批准。正式必填项未备齐时，无法关闭公众站的测试标记。

## 管理后台登录

后台路径为 `/admin`，界面为简体中文。未登录不能查看留资、改配置或上传图片。

不要在聊天、代码仓或 README 中写入密码。请将管理员密码存入保险库，然后在本机生成哈希：

```bash
pnpm admin:hash
# 从标准输入读取密码（终端不回显），只向标准输出写出 scrypt 哈希
# 也可重定向到 gitignore 文件：pnpm admin:hash > .secrets/admin-password-hash
```

在 gitignore 的 `.env.local` 中设置其一：

- `ADMIN_PASSWORD_HASH`：上面生成的哈希
- `ADMIN_PASSWORD_HASH_FILE`：指向该哈希文件的路径
- `ADMIN_PASSWORD_FILE`：指向仅含密码的 gitignore 文件（例如由保险库注入）

可选 `ADMIN_USERNAME`（默认 `admin`）。密码只以哈希方式校验，不明文入库。配置完成后重新启动应用，再打开 `/admin` 登录。

## 占位说明

- 留资与预约参观表单会写入本机 PostgreSQL 收件箱，可在后台查看、标记状态并导出 CSV（提交时间为香港时间 UTC+8）。本期不自动发信，也不自动删除个人资料。
- 测试套价目标明为示例价目（测试）。正式价目未提供前不要关闭测试标记；也可在后台改为全站询价。
- 办公空间的测试中心与示意图仍为测试资料，不是实景，也无可预订日历。
- 私隐政策与使用条款仍为版式占位，不是完整法律文本。
- 第一期不含会员系统、上线、DNS、多角色或二次验证。

## 标识与字体

已交付的组合标识与眼睛图标原样放在 `public/brand/`，用于顶栏、页脚与 favicon，不改形、不改色、不另写字标。

界面正文使用子集化的 Noto Sans CJK（繁体页用 HK、简体页用 SC；字重仅 400 与 700，无斜体）。字标本身使用已交付 SVG；Alata Regular 原文件保存在 `brand-fonts/`，不用于排正文。

## 截图

桌面 1440@2x 与移动 390@2x 的预览图在 [`previews/`](previews/)。

## 技术

- Next.js 15 App Router、React 19、TypeScript
- 设计 token 见 `src/styles/preview.css`（沿用已批主页预览）
- 公众站静态导出由 GitHub Actions 部署到 `https://kevin7vichy-source.github.io/kanscope/`，不配置自定义域名
