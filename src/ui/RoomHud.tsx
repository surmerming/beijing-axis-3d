import rawStations from '../../guide.json'

const stations = rawStations as [number, string, string][]

interface RoomHudProps {
  onEnter: () => void
}

export function RoomHud({ onEnter }: RoomHudProps) {
  return (
    <>
      <button id="insideMenu" onClick={onEnter}>
        <svg viewBox="0 0 24 24">
          <path d="M3 21h18M6 20V4h12v16M6 4l8 3v14M11 13v1" />
        </svg>
        室内探访
      </button>
      <button id="enter" hidden onClick={onEnter}></button>
      <div id="roomTop">
        <button id="outside">← 返回地图</button>
        <button id="roomBack" title="上一处模型" aria-label="上一处模型">
          ‹
        </button>
        <select aria-label="切换景点模型" id="buildings">
          {stations.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <button id="roomForward" title="下一处模型" aria-label="下一处模型">
          ›
        </button>
      </div>
      <div id="roomTip">
        <details open>
          <summary id="modelType">空间解读</summary>
          <div id="roomText"></div>
          <a target="_blank" rel="noopener" id="refLink">
            公开资料 ↗
          </a>
          <span style={{ fontSize: 11, color: '#ecd8ac' }}>空间示意模型</span>
        </details>
      </div>
      <button id="roomPlay"></button>
      <progress id="roomMeter" value={0} max={1} aria-label="本站讲解进度"></progress>
      <div id="roomHint"></div>
      <div id="roomBar"></div>
    </>
  )
}
