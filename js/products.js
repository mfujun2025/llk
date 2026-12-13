// 卡卡速联流量卡 —— 号卡套餐数据（来自云号卡微店接口，2026-12-14 抓取，5轮多数决）
// 字段：name 套餐名 / op 运营商 / cur 现月租 / orig 原月租 / g 流量(GB,已含定向) / g_d 定向流量(GB)
//       call 通话分钟 / age 年龄限制 / area 发货区域(全国=可办全国) / charge 充值说明 / hot 是否爆款 / url 办理链接
window.CARDS = [
  { name: "广电G2奔赴卡", op: "广电", cur: 29, orig: 39, g: 230, g_d: 0, call: 0, age: "18-65", area: "全国", charge: "快递员处专属渠道充值2个100元", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74967979&share_id=263475" },
  { name: "广电奔马卡", op: "广电", cur: 29, orig: 39, g: 200, g_d: 0, call: 0, age: "18-60", area: "收货地", charge: "激活当月专属渠道首充100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74636936&share_id=263475" },
  { name: "广电G1奔赴卡", op: "广电", cur: 29, orig: 39, g: 230, g_d: 0, call: 0, age: "18-65", area: "全国", charge: "快递员处专属渠道充值2个100元", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74955269&share_id=263475" },
  { name: "广电N3奔马卡", op: "广电", cur: 39, orig: 39, g: 60, g_d: 0, call: 0, age: "18-64", area: "全国", charge: "激活当月专属渠道充值100元", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74615176&share_id=263475" },
  { name: "广电奔赴卡", op: "广电", cur: 29, orig: 39, g: 230, g_d: 0, call: 0, age: "18-65", area: "全国", charge: "快递员处专属渠道充值2个100元", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74804485&share_id=263475" },
  { name: "N电信金帆卡", op: "电信", cur: 19, orig: 59, g: 240, g_d: 0, call: 400, age: "18-30", area: "随机", charge: "激活过程中充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74922368&share_id=263475" },
  { name: "广电N奔马卡", op: "广电", cur: 39, orig: 39, g: 230, g_d: 0, call: 0, age: "18-60", area: "全国", charge: "激活当月快递处/专属链接充值100元享优惠", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74933199&share_id=263475" },
  { name: "广电N福地卡", op: "广电", cur: 29, orig: 29, g: 130, g_d: 0, call: 200, age: "18-65", area: "随机", charge: "快递员处激活后一次性首充100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74869728&share_id=263475" },
  { name: "N电信金福卡", op: "电信", cur: 29, orig: 59, g: 240, g_d: 0, call: 400, age: "18-30", area: "随机", charge: "激活过程中充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74922369&share_id=263475" },
  { name: "广电鄂奔卡", op: "广电", cur: 29, orig: 39, g: 200, g_d: 0, call: 0, age: "18-64", area: "随机", charge: "激活当月专属渠道首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74809180&share_id=263475" },
  { name: "电信秋水卡", op: "电信", cur: 59, orig: 79, g: 110, g_d: 0, call: 1700, age: "18-59", area: "随机", charge: "激活当月快递处一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74915788&share_id=263475" },
  { name: "移动新博卡", op: "移动", cur: 29.9, orig: 29.9, g: 170, g_d: 0, call: 100, age: "18-60", area: "随机", charge: "激活当月快递处一次性首充200/300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74959028&share_id=263475" },
  { name: "G1移动金铜卡", op: "移动", cur: 39.9, orig: 39.9, g: 255, g_d: 0, call: 200, age: "18-60", area: "随机", charge: "激活过程中充值200/300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74920979&share_id=263475" },
  { name: "电信飞鸟卡", op: "电信", cur: 59, orig: 79, g: 220, g_d: 30, call: 200, age: "18-60", area: "随机", charge: "激活当月配送员处一次性首充100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74926129&share_id=263475" },
  { name: "联通天龙卡", op: "联通", cur: 39, orig: 39, g: 640, g_d: 0, call: 200, age: "18-30", area: "收货地", charge: "激活后快递员处一次性首充100/300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74503913&share_id=263475" },
  { name: "广电N福狮卡", op: "广电", cur: 29, orig: 29, g: 130, g_d: 0, call: 200, age: "18-65", area: "随机", charge: "快递员处激活后一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74730559&share_id=263475" },
  { name: "联通双龙卡", op: "联通", cur: 39, orig: 39, g: 240, g_d: 0, call: 50, age: "18-60", area: "随机", charge: "激活当月任意渠道一次性首充200", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74750943&share_id=263475" },
  { name: "广电N2奔马卡", op: "广电", cur: 39, orig: 39, g: 60, g_d: 0, call: 0, age: "18-59", area: "全国", charge: "激活当月专属渠道充值100元", hot: true, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74513494&share_id=263475" },
  { name: "移动金铜卡", op: "移动", cur: 39.9, orig: 39.9, g: 255, g_d: 0, call: 200, age: "18-60", area: "随机", charge: "激活过程中充值200/300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74885259&share_id=263475" },
  { name: "广电G1福年卡", op: "广电", cur: 39, orig: 39, g: 180, g_d: 0, call: 250, age: "18-65", area: "随机", charge: "快递员处激活后一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74238036&share_id=263475" },
  { name: "广电N小鹿卡", op: "广电", cur: 28, orig: 28, g: 150, g_d: 30, call: 200, age: "18-34", area: "随机", charge: "激活当月快递处充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74659880&share_id=263475" },
  { name: "联通新天卡", op: "联通", cur: 19, orig: 39, g: 55, g_d: 30, call: 100, age: "18-60", area: "随机", charge: "激活当月任意渠道充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74959029&share_id=263475" },
  { name: "广电N2小鹿卡", op: "广电", cur: 28, orig: 28, g: 150, g_d: 30, call: 200, age: "18-34", area: "随机", charge: "激活当月快递处充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74886199&share_id=263475" },
  { name: "广电N小象卡", op: "广电", cur: 38, orig: 38, g: 190, g_d: 30, call: 300, age: "18-34", area: "随机", charge: "快递员处激活后充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74659881&share_id=263475" },
  { name: "广电奔渝卡", op: "广电", cur: 39, orig: 39, g: 60, g_d: 0, call: 0, age: "18-59", area: "随机", charge: "激活过程中充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74473169&share_id=263475" },
  { name: "广电奔秦卡", op: "广电", cur: 39, orig: 39, g: 60, g_d: 0, call: 0, age: "18-59", area: "收货地", charge: "激活过程充值200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74473170&share_id=263475" },
  { name: "联通天使卡", op: "联通", cur: 39, orig: 39, g: 60, g_d: 0, call: 50, age: "18-59", area: "随机", charge: "激活当月任意渠道一次性充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74478560&share_id=263475" },
  { name: "联通天鹅卡", op: "联通", cur: 39, orig: 59, g: 60, g_d: 0, call: 200, age: "18-59", area: "随机", charge: "激活当月任意渠道一次性充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74478561&share_id=263475" },
  { name: "广电洋芋卡", op: "广电", cur: 29, orig: 29, g: 100, g_d: 0, call: 100, age: "18-65", area: "随机", charge: "激活过程中充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74659883&share_id=263475" },
  { name: "广电N雾淞卡", op: "广电", cur: 29, orig: 29, g: 192, g_d: 0, call: 0, age: "18-60", area: "随机", charge: "激活过程充值100元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74786625&share_id=263475" },
  { name: "成都联通融合单宽带", op: "联通", cur: 97.3, orig: 97.3, g: 200, g_d: 0, call: 700, age: "18-60", area: "收货地", charge: "激活当月快递员处一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74909085&share_id=263475" },
  { name: "成都联通融合单宽带", op: "联通", cur: 118.3, orig: 118.3, g: 230, g_d: 0, call: 900, age: "18-60", area: "收货地", charge: "激活当月快递员处一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74909086&share_id=263475" },
  { name: "成都联通融合单宽带", op: "联通", cur: 139.3, orig: 139.3, g: 290, g_d: 0, call: 1200, age: "18-60", area: "收货地", charge: "激活当月快递员处一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74909087&share_id=263475" },
  { name: "成都联通融合单宽带", op: "联通", cur: 149.3, orig: 149.3, g: 440, g_d: 0, call: 1200, age: "18-60", area: "收货地", charge: "激活当月快递员处一次性首充300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74909088&share_id=263475" },
  { name: "成都联通融合单宽带", op: "联通", cur: 199.5, orig: 199.5, g: 530, g_d: 0, call: 2200, age: "18-60", area: "收货地", charge: "激活当月快递员处一次性首充300元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74909089&share_id=263475" },
  { name: "N联通双龙卡", op: "联通", cur: 39, orig: 39, g: 240, g_d: 0, call: 50, age: "18-60", area: "随机", charge: "激活当月任意渠道一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74961849&share_id=263475" },
  { name: "联通白龙卡", op: "联通", cur: 39, orig: 39, g: 200, g_d: 0, call: 300, age: "18-60", area: "随机", charge: "激活当月任意渠道一次性首充200元", hot: false, url: "https://hk.yunhaoka.cn/#/pages/goods/details?goods_id=74971739&share_id=263475" }
];

window.LINKS = {
  store: "https://hk.yunhaoka.cn/#/pages/micro_store/index?agent_id=fdef2c8d91da4c9fb967e505d8255dd7",
  agent: "https://hk.yunhaoka.cn/#/pages/public/register?code=7755188"
};
