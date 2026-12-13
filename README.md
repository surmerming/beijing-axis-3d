# 北京中轴线 3D

## 本地开发

推荐使用 Node.js 20 或更新版本。首次安装依赖运行 `npm ci`，日常启动只需执行以下命令。

```sh
npm run dev
```

打开 http://127.0.0.1:5173/ 。修改源码后页面自动刷新。使用 Ctrl+C 停止服务，端口被占用时可运行 `PORT=5174 npm run dev`。

运行 `npm run build` 生成可直接打开的单文件「北京中轴线.html」。运行 `npm test` 使用本机 Chrome 检查音频、拖动与室内视角。开发和浏览都不需要启动 Qwen3-TTS。

直接打开「北京中轴线.html」。无需联网。使用支持 WebGL 2 的现代浏览器。

## 源文件

安装 Node.js 后运行 npm ci 和 node build.cjs 即可从 city.js、ui.html、atlas.png、map.json 生成页面。atlas.png 为用户提供的截图中的两处贴图。构建无需下载底图。

## 地图与许可

map.json 是基于 OpenStreetMap 的局部派生数据库，按 ODbL 1.0 共享。© OpenStreetMap contributors，https://www.openstreetmap.org/copyright ，https://opendatacommons.org/licenses/odbl/1-0/ 。
数据取自 Geofabrik 北京区域包 https://download.geofabrik.de/asia/china/beijing.html 。如需更新，将北京 PBF 存为 bj.pbf，运行 node extract.cjs 和 node data.cjs，检查数据变化并修改匹配规则后再构建。使用局部米制投影，将模型的纵轴近似对齐北京中轴线。主要地标依照公开地图中心位置和外轮廓手工建模，故宫部分配殿和外围城市采用外接矩形与推算高度。模型仅供浏览，不能作测绘、导航使用。

故宫布局参考 https://www.dpm.org.cn/explore/buildings/p/6.html
广场参考 https://s.visitbeijing.com.cn/attraction/101404
人民大会堂参考 https://english.visitbeijing.com.cn/article/47ONfykaxzF

## 中文语音导览

点击右上角“语音导览”从正阳门连续播放 89 站，点击单独的地标可直接听该站。tour.js 控制导览，guide.json 存放文稿，tracks.json 保存已合成的普通话音频。直接构建不需要语音工具。若修改文稿，可在启动本地 Qwen3-TTS 服务后使用 qwen.cjs 和 pack-qwen.cjs 重新生成。
解说资料参考
https://www.beijing.gov.cn/renwen/rwzyd/qgzdwwbhdw/zym/202210/t20221027_2845942.html
https://www.chncpa.org/cgylx/jyjg/
https://www.chnmuseum.cn/portals/0/web/zt/gudai/default.html
https://www.dpm.org.cn/Visit.html

## Qwen3-TTS 音频

页面使用本地 Qwen3-TTS 的 Serena 普通话声音。音频已打包进 HTML，播放时不依赖本地服务。要重新生成音频，请在 Node.js 20 或更新版本和已安装 FFmpeg 的环境运行 node qwen.cjs，随后运行 node pack-qwen.cjs。默认接口为 http://127.0.0.1:8101/gradio_api/call/run_instruct 。脚本自动跳过已存在的 MP3，如修改了某站文稿，请先移走该站原有的 MP3 文件和 WAV 文件。仅从现成音频重建页面时，npm ci 后运行 node build.cjs 即可。

## 室内探访

room.js 与 detail.js 提供 63 处室内或亭廊、26 处户外结构场景。目录左侧的耳机和名称播放解说，右侧按钮直接进入对应模型。打开室内模型时，当前站的讲解可以继续播放，自动下一站会暂停。切换建筑后按“本站讲解”即可播放当前景点音频。点击“室内探访”切换建筑，或在对应地标选择“进入”。鼠标拖动环顾，方向键或滚轮移动。剖开查看模式下旋转可动态隐藏近侧墙体。通过返回地图或 Esc 退出。室内为独立坐标系，不提供楼层实测关系、完整室内交通或碰撞模拟。比例和陈设均作简化，国博展柜为主题示例，纪念堂坐像、壁毯为示意。部分资料链接见相应空间的“空间解读”。

## 周边景点版

在「景点目录」搜索或选择区域。共 89 个观景点，均有独立音频、模型入口与观察视角。相近建筑复用同类构件和部分布局。各空间仅供了解代表性结构，局部细节为创作示意。sights.js 存放目录与相机参数，districts.json 是扩展区域的 OpenStreetMap 派生数据，遵循上述 ODbL 许可。重新生成扩展底图时使用 node extra.cjs 与 node districts.cjs。当前 city.js 已包含建模代码，直接执行 node build.cjs 即可打包。街区、宫苑、雕饰和店铺均为简化示意，不代表完整实测或实时街景。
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
