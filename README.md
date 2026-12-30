# 多空战场

**https://mit22514.github.io/battlefield/**

![大赢和爆仓的战报](pictures/战报.jpg)

把你的仓位放上战场：选赵云、关羽、张飞、诸葛亮、吕布或孙尚香，填多空、倍数和进场价，看他还能扛多久。场上每个小兵都是一批真账户，站在自己的爆仓价上，价格打到哪里，他们就倒到哪里。

- 价格和每一笔成交实时跳，直接从 [Hyperliquid](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api) 的公开接口到你的浏览器，不经过任何服务器。有人买卖一大笔，战场上就飘出数字。
- 出阵之后关掉网页也算数，下次打开告诉你这段时间发生了什么。
- 快爆仓时敲鼓叫你；谁快倒了，有一张大户的榜。
- 赢了或者倒了，存一张战报，或者把这一仗发成链接给朋友。
- 能重播 2026 年 12 月 20 日那一天，当天真有 2,430 个多头被强平。
- 比特币和纳斯达克 100，中文和日文。小兵每小时换一批，由 `.github/workflows/renew.yml` 自己跑。

这不是预测，也不是买卖建议。我们测过，价格并不会专门往快爆仓的人多的那边走。

## 想换成自己的盘

`site/` 就是整个网页，没有打包步骤，放到任何能放网页的地方都行。小兵全部来自 `site/data.json`，照下面的格式换掉就是你的盘：

| 字段 | 意思 |
|---|---|
| `price`, `at` | 现价，和这份数据的时间（秒） |
| `bars` | 小时 K 线：时间、开、高、低、收 |
| `walls` | 离现价 1%、2%、3%、5% 以内的挂单，百万美元 |
| `long`, `short` 里的 `units` | 小兵：兵种 0 到 4，离爆仓多远（0.05 就是 5%），赚着 1 还是亏着 0；大户再加金额、倍数、进场价、爆仓价 |
| `long`, `short` 里的 `dead`, `usd` | 价格每走 0.1%，累计倒下多少户、多少百万美元 |
| `long`, `short` 里的 `roi` | 收益率要多高才超过这一边 50%、51%…99%、99.1%…99.9% 的账户 |
| `odds` | 离现价 0% 到 50%，一天内和一周内碰到过的比例 |

文字全在 `site/words.js`，加一种语言就是多抄一块。武将在 `site/heroes.js`。

## 本机打开

```
python3 -m http.server -d site
```

## 用到的东西

- [three.js](https://threejs.org)（MIT）、[uqr](https://github.com/unjs/uqr)（MIT）
- 12 月 20 日的仓位：[Hydromancer Reservoir](https://huggingface.co/datasets/Hydromancer/hyperliquid-reservoir)（CC BY 4.0）
- 仓库和网页里都没有钱包地址
