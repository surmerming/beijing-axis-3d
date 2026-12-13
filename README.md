# 北京中轴线 3D

React + TypeScript + Vite + pnpm 实现的北京中轴线 3D 互动地图与 89 站语音导览。

## 本地开发

推荐 Node.js 20 或更新版本、pnpm 10 或更新版本。

```sh
pnpm install
pnpm dev
```

打开 http://127.0.0.1:5173/ 。修改源码后页面自动刷新。使用 Ctrl+C 停止服务，端口被占用时可运行 `pnpm dev --port 5174`。

## 构建与预览

```sh
pnpm build
pnpm preview
```

`pnpm build` 先执行 TypeScript 类型检查，再输出到 `dist/`。产物为静态站点，`base` 设为 `./`，可直接部署到任意子路径或静态托管。开发和浏览都不需要启动 Qwen3-TTS。

## 测试

测试使用本机 Chrome（playwright-core），默认访问 `http://127.0.0.1:4173/`：

```sh
pnpm build
pnpm preview          # 另一个终端保持运行
pnpm test
```

如需指向其他地址，设置 `URL` 环境变量，例如 `URL=http://127.0.0.1:5173/ node audio-test.cjs`。`test89.cjs` 检查 89 处室内模型，`audio-test.cjs` 检查音频、自动下一站与室内切换，`drag-test.cjs` 检查拖动、缩放与标签。

## 目录结构

```
index.html            Vite 入口
src/main.tsx          React 挂载
src/App.tsx           页面骨架与全局状态
src/styles/app.css    原有界面样式
src/catalogue.ts      89 个景点、相机机位与地标标签
src/sights.ts         景点目录数据
src/engine/world.ts   城市、道路、绿化与主要建筑的几何构建
src/engine/mapEngine.ts  渲染器、相机、轨道控制、飞行动画与标签投影
src/engine/detail.ts  各室内/结构模型的构件
src/engine/interiors.ts  室内场景切换、漫游与剖开查看
src/controllers/tour.ts  语音导览播放与自动下一站
src/ui/               React 界面组件（目录、讲解、室内 HUD 等）
```

界面中的元素 id 与 class 保持原样，三维控制器与 React 界面通过它们协作。`world.ts`、`detail.ts`、`interiors.ts` 保留原有密集几何写法，仅做模块化迁移，文件顶部标注了 `@ts-nocheck`。

## 数据文件

`map.json`、`districts.json` 为 OpenStreetMap 派生数据，`guide.json` 为讲解文稿，`tracks.json` 为打包后的普通话音频（base64），`atlas.png` 为两处贴图。应用直接从项目根目录导入这些文件。

生成这些文件所需的原始素材（`bj.pbf`、`ref.png`、`Qwen3-TTS/`、`语音目录.tsv`）不在仓库中，已加入 `.gitignore`。需要重建底图或音频时，请按下方说明自行准备。

## 地图与许可

map.json 是基于 OpenStreetMap 的局部派生数据库，按 ODbL 1.0 共享。© OpenStreetMap contributors，https://www.openstreetmap.org/copyright ，https://opendatacommons.org/licenses/odbl/1-0/ 。

数据取自 Geofabrik 北京区域包 https://download.geofabrik.de/asia/china/beijing.html 。如需更新，将北京 PBF 存为 bj.pbf，运行 node extract.cjs 和 node data.cjs，检查数据变化并修改匹配规则；扩展底图使用 node extra.cjs 与 node districts.cjs。贴图由 node atlas.cjs 从 ref.png 生成。使用局部米制投影，将模型的纵轴近似对齐北京中轴线。主要地标依照公开地图中心位置和外轮廓手工建模，故宫部分配殿和外围城市采用外接矩形与推算高度。模型仅供浏览，不能作测绘、导航使用。

故宫布局参考 https://www.dpm.org.cn/explore/buildings/p/6.html
广场参考 https://s.visitbeijing.com.cn/attraction/101404
人民大会堂参考 https://english.visitbeijing.com.cn/article/47ONfykaxzF

## 中文语音导览

点击右上角“语音导览”从正阳门连续播放 89 站，点击单独的地标可直接听该站。`guide.json` 存放文稿，`tracks.json` 保存已合成的普通话音频。若修改文稿，可在启动本地 Qwen3-TTS 服务后使用 qwen.cjs 和 pack-qwen.cjs 重新生成音频，再重新构建页面。

解说资料参考
https://www.beijing.gov.cn/renwen/rwzyd/qgzdwwbhdw/zym/202210/t20221027_2845942.html
https://www.chncpa.org/cgylx/jyjg/
https://www.chnmuseum.cn/portals/0/web/zt/gudai/default.html
https://www.dpm.org.cn/Visit.html

## Qwen3-TTS 音频

页面使用本地 Qwen3-TTS 的 Serena 普通话声音。音频已打包进 tracks.json，播放时不依赖本地服务。要重新生成音频，请在 Node.js 20 或更新版本和已安装 FFmpeg 的环境运行 node qwen.cjs，随后运行 node pack-qwen.cjs。默认接口为 http://127.0.0.1:8101/gradio_api/call/run_instruct 。脚本自动跳过已存在的 MP3，如修改了某站文稿，请先移走该站原有的 MP3 文件和 WAV 文件。

## 室内探访

`detail.ts` 与 `interiors.ts` 提供 63 处室内或亭廊、26 处户外结构场景。目录左侧的耳机和名称播放解说，右侧按钮直接进入对应模型。打开室内模型时，当前站的讲解可以继续播放，自动下一站会暂停。切换建筑后按“本站讲解”即可播放当前景点音频。点击“室内探访”切换建筑，或在对应地标选择“进入”。鼠标拖动环顾，方向键或滚轮移动。剖开查看模式下旋转可动态隐藏近侧墙体。通过返回地图或 Esc 退出。室内为独立坐标系，不提供楼层实测关系、完整室内交通或碰撞模拟。比例和陈设均作简化，国博展柜为主题示例，纪念堂坐像、壁毯为示意。部分资料链接见相应空间的“空间解读”。

## 周边景点版

在「景点目录」搜索或选择区域。共 89 个观景点，均有独立音频、模型入口与观察视角。相近建筑复用同类构件和部分布局。各空间仅供了解代表性结构，局部细节为创作示意。`sights.ts` 存放目录与相机参数，`districts.json` 是扩展区域的 OpenStreetMap 派生数据，遵循上述 ODbL 许可。街区、宫苑、雕饰和店铺均为简化示意，不代表完整实测或实时街景。
参考
https://www.dpm.org.cn/explore/buildings.html?building_area=990347
https://www.beijing.gov.cn/ywdt/gzdt/202408/t20240811_3771325.html
https://www.visitbeijing.com.cn/article/4SpZqv7gnTK
https://japanese.beijing.gov.cn/specials/parktours/guidevisitors/beihaipark/
https://yllhj.beijing.gov.cn/ggfw/bjsggml/zlgy/dcq/202206/t20220615_2740843.shtml

室内参考资料
https://www.dpm.org.cn/explore/building/236467.html
https://www.dpm.org.cn/explore/building/236487.html
https://www.dpm.org.cn/explore/building/236437.html
https://www.dpm.org.cn/explore/building/236434.html
https://www.dpm.org.cn/classify_detail/180922.html
