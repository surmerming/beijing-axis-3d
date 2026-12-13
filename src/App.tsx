import { useEffect, useRef, useState } from 'react'
import { MapEngine } from './engine/mapEngine'
import { createTour, type TourApi } from './controllers/tour'
import { flat, pins, views } from './catalogue'
import { Directory } from './ui/Directory'
import { TourPanel } from './ui/TourPanel'
import { RoomHud } from './ui/RoomHud'

const pathes = {
  top: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
  tour: 'M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z',
  pin: 'M12 22S4 14 4 9a8 8 0 0 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  note: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.3',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
  north: 'M12 1L4 22l8-5 8 5zM12 1v16',
  home: 'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
}

function Icon({ path, viewBox = '0 0 24 24' }: { path: string; viewBox?: string }) {
  return (
    <svg viewBox={viewBox}>
      <path d={path} />
    </svg>
  )
}

export default function App() {
  const engineRef = useRef<MapEngine | null>(null)
  const tourRef = useRef<TourApi | null>(null)
  const [current, setCurrent] = useState(0)
  const [labelsOn, setLabelsOn] = useState(true)
  const [noteOn, setNoteOn] = useState(false)
  const [dirOpen, setDirOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)

  useEffect(() => {
    const engine = new MapEngine({
      onCurrent: setCurrent,
      closeDirectory: () => setDirOpen(false),
    })
    engineRef.current = engine
    engine.setTags(document.querySelector<HTMLElement>('#tags'))
    engine.setNorthArrow(document.querySelector<SVGSVGElement>('#north svg'))
    const tour = createTour(engine, {
      onOpenChange: setTourOpen,
      closeDirectory: () => setDirOpen(false),
      hideNote: () => setNoteOn(false),
    })
    tourRef.current = tour
    engine.attachInterior((id, continuous, autoplay) => tour.visit(id, continuous, autoplay))
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDirOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      engine.dispose()
    }
  }, [])

  const jump = (i: number) => tourRef.current?.visit(i, false)
  const openModel = (i: number) => {
    setDirOpen(false)
    engineRef.current?.openInterior(i)
  }
  const toggleLabels = () => {
    const next = !labelsOn
    setLabelsOn(next)
    engineRef.current?.setLabelsVisible(next)
  }
  const toggleNote = () => {
    if (tourOpen) tourRef.current?.close()
    setNoteOn((v) => !v)
  }
  const toggleDirectory = () => {
    if (!dirOpen) {
      setNoteOn(false)
      setDirOpen(true)
    } else setDirOpen(false)
  }
  const enterInterior = () => engineRef.current?.openInterior(current)

  return (
    <>
      <header>
        <svg viewBox="0 0 40 40">
          <path d="M20 4v3M12 7h16M14 7q-1 5-8 6h28q-7-1-8-6M11 13v4h18v-4M12 17q-3 4-9 4h34q-6 0-9-4M7 21v7h26v-7M11 21v7m5-7v7m8-7v7m5-7v7M5 28h30l1 6H4zM17 34v-2a3 3 0 0 1 6 0v2" />
        </svg>
        <div>
          <b>北京中轴线</b>
          <small>天安门广场 · 故宫</small>
        </div>
      </header>

      <aside>
        <button
          title="正北俯视"
          aria-label="正北俯视"
          className={current === 13 ? 'on' : undefined}
          onClick={() => engineRef.current?.go(13)}
        >
          <Icon path={pathes.top} />
          <span>正北俯视</span>
        </button>
        <button title="地标" aria-label="地标" className={labelsOn ? 'on' : undefined} onClick={toggleLabels}>
          <Icon path={pathes.pin} />
          <span>地标</span>
        </button>
        <button title="说明" aria-label="说明" onClick={toggleNote}>
          <Icon path={pathes.note} />
        </button>
        <button
          title="全屏"
          aria-label="全屏"
          onClick={() =>
            document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
          }
        >
          <Icon path={pathes.full} />
        </button>
        <button id="tour" title="语音导览" aria-label="语音导览" onClick={() => tourRef.current?.toggle()}>
          <Icon path={pathes.tour} />
          <span>{tourOpen ? '结束导览' : '语音导览'}</span>
        </button>
      </aside>

      <nav hidden>
        {views.slice(0, 9).map(([name], i) => (
          <button
            key={name}
            title={name}
            aria-label={name}
            className={current === i ? 'on' : undefined}
            onClick={() => tourRef.current?.visit(i)}
          >
            {i === 0 && <Icon path={pathes.home} />}
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div id="tools">
        <button
          id="north"
          title="朝北"
          aria-label="朝北"
          onClick={() => engineRef.current?.resetNorth()}
        >
          北
          <Icon path={pathes.north} />
        </button>
        <button title="+" aria-label="+" onClick={() => engineRef.current?.zoomBy(0.65)}>
          +
        </button>
        <button title="−" aria-label="−" onClick={() => engineRef.current?.zoomBy(1.5)}>
          −
        </button>
      </div>

      <div id="tags" hidden={!labelsOn}>
        {pins.map(({ i }) => (
          <button
            key={i}
            title={views[i][0]}
            aria-label={views[i][0]}
            className={current === i ? 'on' : undefined}
            onClick={() => jump(i)}
          >
            <span>{views[i][0]}</span>
          </button>
        ))}
      </div>

      <div id="note" hidden={!noteOn}>
        <button onClick={() => setNoteOn(false)}>×</button>
        <b>浏览与数据说明</b>
        <br />
        按住鼠标左键拖动平移地图，右键拖动旋转，滚轮缩放。触屏使用单指旋转、双指缩放和平移。点击地标可飞往对应建筑，点击北针恢复朝北。
        <br />
        <br />
        采用 OpenStreetMap 公开轮廓与道路数据，按局部米制坐标搭建。重点建筑为示意重建，屋顶、附属建筑、高度及绿化经过简化，未作测绘校验。
        <br />
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors · ODbL
        </a>{' '}
        ·{' '}
        <a href="https://download.geofabrik.de/asia/china/beijing.html" target="_blank" rel="noreferrer">
          Geofabrik
        </a>
      </div>

      <footer>
        <span className="mouseHelp">左键拖动平移　·　右键旋转　·　滚轮缩放</span>
        <span className="touchHelp">单指旋转　·　双指平移缩放</span>　｜　
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors
        </a>
      </footer>

      <button id="browse" onClick={toggleDirectory}>
        景点目录 · {flat.length}
      </button>
      <Directory
        open={dirOpen}
        current={current}
        onClose={() => setDirOpen(false)}
        onJump={jump}
        onModel={openModel}
      />

      <section id="spot" hidden>
        <button id="hideSpot" aria-label="关闭景点介绍" onClick={() => undefined}>
          ×
        </button>
        <span id="spotArea"></span>
        <h3 id="spotTitle"></h3>
        <p id="spotBody"></p>
        <div className="dline">
          <button id="lastSpot" onClick={() => jump(flat[(flat.indexOf(current) + flat.length - 1) % flat.length])}>
            ‹ 上一处
          </button>
          <button id="nextSpot" onClick={() => jump(flat[(flat.indexOf(current) + 1) % flat.length])}>
            下一处 ›
          </button>
        </div>
      </section>

      <TourPanel open={tourOpen} onClose={() => tourRef.current?.close()} />
      <RoomHud onEnter={enterInterior} />
    </>
  )
}
