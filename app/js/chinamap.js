// GDP 前十省方格示意地图：每省一格，按大致方位排布，颜色按 GDP 深浅着色。
// 只画表里有的十个省（数字全部出自各省 2024 年经济数据，与本站地区表一致），
// 不画精确省界、不编其他省的数字，避免画错边界、编错数据。
// 颜色从浅到深对应 5.32–14.16 万亿元；点一格可筛选右侧表格。
var PROV_TILE_POS = {
  "山东": [4, 1], "江苏": [5, 1], "上海": [6, 1],
  "河南": [3, 2], "浙江": [5, 2],
  "四川": [1, 3], "湖北": [3, 3], "福建": [5, 3],
  "湖南": [3, 4],
  "广东": [3, 5]
};

function provTileColor(v) {
  var lo = 5.32, hi = 14.16;
  var t = (v - lo) / (hi - lo);
  if (t < 0) t = 0;
  if (t > 1) t = 1;
  var r = Math.round(243 + (158 - 243) * t);
  var g = Math.round(216 + (43 - 216) * t);
  var b = Math.round(208 + (22 - 208) * t);
  return { fill: "rgb(" + r + "," + g + "," + b + ")", dark: t >= 0.7 };
}

function provinceTileMap() {
  var tw = 78, th = 38, gap = 6;
  var cols = 6, rows = 5;
  var w = cols * tw + (cols - 1) * gap;
  var h = rows * th + (rows - 1) * gap;
  var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="GDP 前十省方格示意地图">';
  STATS.regions.provinces.forEach(function (p) {
    var pos = PROV_TILE_POS[p.name];
    if (!pos) return;
    var x = (pos[0] - 1) * (tw + gap);
    var y = (pos[1] - 1) * (th + gap);
    var c = provTileColor(p.value);
    var ink = c.dark ? "#ffffff" : "#1f2a3a";
    var sub = c.dark ? "#f3ddd6" : "#6b7280";
    s += '<g class="prov-tile" data-prov="' + escText(p.name) + '" tabindex="0" role="button" aria-label="' + escText(p.name) + '，GDP ' + p.value.toFixed(2) + ' 万亿元，点击筛选表格">' +
      '<title>' + escText(p.name) + '：' + p.value.toFixed(2) + ' 万亿元，增长 +' + p.growth.toFixed(1) + '%，点击筛选表格</title>' +
      '<rect x="' + x + '" y="' + y + '" width="' + tw + '" height="' + th + '" rx="4" fill="' + c.fill + '" stroke="#fffdf8" stroke-width="2"/>' +
      '<text x="' + (x + tw / 2) + '" y="' + (y + 16) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ink + '">' + escText(p.name) + '</text>' +
      '<text x="' + (x + tw / 2) + '" y="' + (y + 31) + '" text-anchor="middle" font-size="11" fill="' + sub + '">' + p.value.toFixed(2) + '</text></g>';
  });
  return s + "</svg>";
}

function provMapLegend() {
  var stops = [5.32, 7.5, 9.7, 11.9, 14.16];
  var sw = stops.map(function (v) {
    return '<span class="sw" style="background:' + provTileColor(v).fill + '"></span>';
  }).join("");
  return '<div class="map-legend"><span>5.32 万亿</span>' + sw + '<span>14.16 万亿</span><span class="map-legend-note">颜色越深 GDP 越高</span></div>';
}

function provTop10Summary() {
  var total = STATS.regions.provinces.reduce(function (a, p) { return a + p.value; }, 0);
  var share = (total / STATS.gdp.total * 100).toFixed(1);
  return '<ul class="fact-list">' +
    '<li><b>广东</b><span>14.16 万亿元，首破 14 万亿，连续 36 年全国第一</span></li>' +
    '<li><b>江苏</b><span>13.70 万亿元，增长 5.8%，增量居全国首位</span></li>' +
    '<li><b>前十省合计</b><span>' + total.toFixed(2) + ' 万亿元，占全国 GDP 的 ' + share + '%</span></li></ul>';
}
