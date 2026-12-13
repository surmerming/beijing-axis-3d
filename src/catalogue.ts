import { sites, groups, original } from './sights'
import type { Site } from './sights'

export type Vec3 = [number, number, number]
export type View = [name: string, camera: Vec3, target: Vec3]

const baseViews: View[] = [
  ['全域总览', [530, 2420, 2790], [0, 0, -15]],
  ['天安门', [-61, 12, 96], [0, 14, 6]],
  ['故宫', [301, 733, 21], [0, 0, -1035]],
  ['天安门广场', [259, 606, 1119], [0, 0, 393]],
  ['人民大会堂', [15, 95, 548], [-336, 13, 421]],
  ['中国国家博物馆', [1, 94, 567], [328, 12, 418]],
  ['毛主席纪念堂', [-74, 49, 551], [0, 14, 694]],
  ['人民英雄纪念碑', [50, 31, 366], [0, 16, 462]],
  ['正阳门', [99, 62, 778], [0, 16, 907]],
  ['太和殿', [-62, 33, -851], [0, 19, -950]],
  ['午门', [29, 54, -353], [0, 15, -550]],
  ['神武门', [-70, 59, -1681], [0, 12, -1508]],
  ['端门', [58, 31, -54], [0, 15, -183]],
  ['正北俯视', [0, 3650, -225], [0, 0, -480]],
]

const featuredNames = new Set([
  '太庙 · 劳动人民文化宫',
  '中山公园 · 社稷坛',
  '北海公园',
  '前门大街',
  '东交民巷',
  '王府井大街',
  '西什库教堂 · 北堂',
  '中国美术馆',
  '琼华岛 · 白塔',
  '大栅栏',
])

function siteCamera(site: Site, index: number): View {
  let [name, x, z, d, h, , a = 0.35] = site
  if (name === '故宫九龙壁') a = 3.04
  if (name === '珍妃井') d = 7
  if (name === '国旗杆' || name === '广场国旗杆') d = 49
  if (name === '前门大街') d = 232
  if (name === '大栅栏' || name === '鲜鱼口') d = 135
  if (name === '瑞蚨祥' || name === '同仁堂' || name === '三庆园') d = 20
  if (name === '前门五牌楼') d = 50
  if (name === '琼华岛 · 白塔') d = 158
  if (name === '大栅栏' || name === '鲜鱼口') {
    a = name === '大栅栏' ? 1.59 : -1.51
    d = 92
  }
  const lift =
    name === '珍妃井'
      ? 1.55
      : name === '大栅栏' || name === '鲜鱼口'
        ? 0.046
        : name === '故宫九龙壁' || name === '前门五牌楼' || name === '前门大街'
          ? 0.22
          : d < 65
            ? 0.47
            : 0.63
  if (featuredNames.has(name)) featured.add(index)
  return [
    name,
    [x + Math.sin(a) * d, h + d * lift, z + Math.cos(a) * d],
    [x, h, z],
  ]
}

export const views: View[] = [...baseViews]
views.splice(
  14,
  0,
  ['国家大剧院', [-479, 121, 669], [-674, 15, 419]],
  ['景山公园', [119, 159, -1485], [0, 20, -1825]],
)

const more = sites.flat()
const featured = new Set<number>()

export interface CatalogueGroup {
  g: string
  ids: number[]
}

export const catalogue: CatalogueGroup[] = groups.map((g, j) => ({
  g,
  ids: original.flatMap((v, i) => (v === j && i && i !== 13 ? [i] : [])),
}))

let k = 16
for (const [j, area] of sites.entries()) {
  for (const site of area) {
    views.push(siteCamera(site, k))
    catalogue[j].ids.push(k++)
  }
}

export const flat = catalogue.flatMap((v) => v.ids)
export { more, featured }

/** 地标标签：views 索引 + 世界坐标 */
export const pins: { i: number; position: Vec3 }[] = [
  [1, 0, 36, 0],
  [2, 0, 40, -1030],
  [4, -350, 45, 419],
  [5, 350, 35, 419],
  [6, 0, 35, 694],
  [7, 0, 38, 462],
  [3, 0, 1, 252],
  [8, 0, 40, 907],
  [10, 0, 36, -563],
  [11, 0, 37, -1508],
  [9, 0, 40, -950],
  [14, -674, 49, 419],
  [15, 0, 60, -1825],
  [12, 0, 36, -183],
  ...more.map(([, x, z, , h], index) => [index + 16, x, h + 4, z] as [number, number, number, number]),
].map(([i, x, y, z]) => ({ i, position: [x, y, z] }))
