# 奶蛙Wiki

一个 Vue 3 + Vite 的单页站点：**首页**做入口，内容分三条主线——**奶蛙典藏**、**表情包专区**、**奶蛙发展史**。

## 页面

| 路径 | 页面 | 内容 |
| --- | --- | --- |
| `/` | 首页 | 站点入口：数据概览、三个板块入口、典藏精选、发展史导流 |
| `/collection` | 奶蛙典藏 | 20 幅名画改编，分组筛选 + 搜索，点卡片弹出展签与策展笔记 |
| `/stickers` | 表情包专区 | 132 张表情，按 17 个情绪分类筛选 + 关键词搜索 + 直接保存 |
| `/history` | 奶蛙发展史 | 档案、5 段时间线、11 阶奶家人谱系、6 条黑话词典 |
| `/about` | 关于本站 | 页脚右下角入口，正文暂时留空占位 |

未知路径落到 404 页。

## 技术栈

Vue 3（`<script setup>` + TypeScript）、Vue Router（history 模式 + 路由级代码分割）、Vite、Element Plus（按需引入）、原生 CSS 变量主题。

Element Plus 通过 `unplugin-vue-components` + `unplugin-auto-import` 按需注册，模板里直接写 `<el-dialog>`、`<el-timeline>` 即可，不需要在`main.ts` 里全量 `app.use(ElementPlus)`；主题色在 `main.css` 的 `:root` 里用 `--el-color-primary` 系列变量改成奶黄。

## 目录结构

```
src/
├── components/
│   ├── common/PageIntro.vue      页面头部（eyebrow / 标题 / 描述 / 插槽）
│   │          FloatingFrog.vue   全站右下角浮动奶蛙（点击后乱跑 + 大笑音效）
│   └── layout/AppHeader.vue      顶部导航 + 移动端折叠菜单
│              AppFooter.vue      页脚导航
│              HeaderCrawler.vue  页头右侧来回爬的奶蛙（点击捧腹大笑）
├── data/
│   ├── collection.ts             20 幅典藏作品数据
│   ├── memes.ts                  132 张表情数据（分类计数与文件一一对应）
│   └── history.ts                发展史：档案 / 时间轴 / 谱系 / 词典
├── router/index.ts               路由表
├── views/                        首页 + 三个业务页面 + 404
└── assets/styles/main.css        全站样式（CSS 变量 + Element Plus 主题覆盖 + 响应式）
public/
├── frog.png                      站徽 / 图片兜底
├── collection/                   20 幅典藏作品图（本地托管）
├── stickers/naiwa-meme-pack/     132 张表情原图
└── history/
    ├── chars/                    11 阶奶家人立绘
    ├── hero_belly_laugh.gif      首页奶蛙「捂肚狂笑」动图
    ├── m03_twitch_laugh.gif      首页奶蛙「抽动狂笑」动图（每第 3 次点击切换）
    └── naiwa-laugh.mp3           「喝哈哈哈」大笑原声
```

首页右侧的圆形奶蛙是个彩蛋：点击后从托腮静态图切到狂笑动图、播放原声，并累计「狂笑次数」；再点一次会重新开始，第三次换抽动版动图。

右下角还有一个全站浮动奶蛙（`src/components/common/FloatingFrog.vue`）：默认是表情包里的「桌宠-待机」动图，点一下换到「桌宠-倾听 / 桌宠-捧腹大笑」两张动图随机轮换（约 0.9 秒换一次）、播放同一段大笑原声，然后像 DVD 待机屏保一样随机方向匀速满屏跑、撞到视口四边反弹；跑动中每点一次速度 +120 px/s（上限 1000），方向不变；笑声结束后原地减速，最后停在哪儿就待在那儿（不回右下角，停下后速度回落基础值，下次点击再从落点起跑）。按住还能直接拖到任意位置，拖动过程中会安静下来、松手就停在落点。

页头导航右边的空白处还有一只来回爬的奶蛙（`src/components/layout/HeaderCrawler.vue`）：用表情包里的「向右爬行 / 向左爬行」两张 GIF 在轨道里左右折返，贴到两端自动换向换图；点一下它会停住、换成「捧腹大笑像素」动图并播放大笑原声，声音结束后继续爬。窄屏（≤900px）下导航收起，它会自动隐藏。

## 开发

```sh
npm install
npm run dev        # 本地开发
npm run build      # 类型检查 + 生产构建
npm run preview    # 预览构建产物
```

Node 版本要求：`^22.18.0 || >=24.12.0`。

## 素材与版权

- 「奶蛙发展史」的编年史、11 阶谱系与黑话词典，整理自开源归档仓库 [BloodYi/nailong.noshower.com](https://github.com/BloodYi/nailong.noshower.com)，并重新组织为本站叙述；立绘版权归原作者所有。
- 典藏页 20 幅作品图已下载到 `public/collection/`（统一压到 1400px 宽 JPEG，共约 6.5 MB），不再依赖外部图床；加载失败时仍会回退到 `/frog.png`。
- 本项目仅用于课程作业与网络文化记录，不作商业用途。"# naiwa" 
"# naiwa" 
"# naiwa" 
