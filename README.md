# 商机推荐 · 可交互 Demo 集合

三套围绕「商机推荐 / 专题小球 / 卖家出价」的商家侧可交互原型。

## 在线 Demo

- 汇总页：https://cappadociacat.github.io/shangji-demos/
- 个卖 APP · 机会商品改造（最新）：https://cappadociacat.github.io/shangji-demos/seller/
- 企卖后台 · 热门专题：https://cappadociacat.github.io/shangji-demos/qimai/
- 企卖后台 · 机会场景：https://cappadociacat.github.io/shangji-demos/opportunity/

## 目录结构

```
docs/                 静态站点（GitHub Pages 从 main 分支 /docs 发布）
  index.html          汇总导航页
  seller/             个卖 APP Demo 构建产物
  qimai/              企卖专题 Demo 构建产物
  opportunity/        机会场景 Demo 构建产物
  assets/             汇总页预览图
seller-app/           个卖 APP Demo 源码（React + Vite）
qimai-topic/          企卖专题 Demo 源码（React + Vite）
opportunity-scenes/   机会场景 Demo 源码（React + Vite）
```

每个源码目录都配置了 `base: './'`，商品图片使用相对路径，可部署在任意子目录。

## 本地运行源码

```bash
cd seller-app && npm install && npm run dev
cd qimai-topic && npm install && npm run dev
cd opportunity-scenes && npm install && npm run dev
```

## 重新构建并更新 docs

以 `seller-app` 为例（其余两个同理）：

```bash
cd seller-app
npm install
npm run build
rm -rf ../docs/seller && cp -R dist ../docs/seller
```

对应关系：`seller-app → docs/seller`、`qimai-topic → docs/qimai`、`opportunity-scenes → docs/opportunity`。

## 说明

- 所有商家画像、专题、商品与指标均为演示样例，不代表线上真实数据。
- 商品图片来自 Unsplash / DummyJSON 公开示例图片，仅用于原型演示。
- 前端原型不依赖后端，收藏、出价、搜索、排序均为本地状态。
