import rawStations from '../../guide.json'

const stations = rawStations as [number, string, string][]

interface TourPanelProps {
  open: boolean
  onClose: () => void
}

export function TourPanel({ open, onClose }: TourPanelProps) {
  return (
    <section id="guide" aria-label="地标讲解" hidden={!open}>
      <div className="row">
        <select id="places" aria-label="选择游览站点">
          {stations.map(([id, name], j) => (
            <option key={id} value={id}>
              {String(j + 1).padStart(2, '0')} / {stations.length}　{name}
            </option>
          ))}
        </select>
        <button id="dismiss" aria-label="关闭讲解" onClick={onClose}>
          ×
        </button>
      </div>
      <p id="scriptText" aria-live="polite"></p>
      <input id="seek" type="range" min={0} max={100} step={0.01} defaultValue={0} aria-label="朗读进度" />
      <div className="row">
        <button id="prev">‹ 上一站</button>
        <button id="read">播放讲解</button>
        <button id="next">下一站 ›</button>
      </div>
      <div className="row meta">
        <label>
          <input id="continuous" type="checkbox" />
          自动下一站
        </label>
        <output id="clock"></output>
      </div>
      <audio id="audio" preload="auto"></audio>
    </section>
  )
}
