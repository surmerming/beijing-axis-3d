import rawStations from '../../guide.json'
import rawTracks from '../../tracks.json'
import type { MapEngine } from '../engine/mapEngine'

const stations = rawStations as [number, string, string][]
const tracks = rawTracks as Record<string, string>

export interface TourCallbacks {
  onOpenChange?: (open: boolean) => void
  closeDirectory?: () => void
  hideNote?: () => void
}

export interface TourApi {
  visit(id: number, continuous?: boolean, autoplay?: boolean): void
  close(): void
  toggle(): void
  isOpen(): boolean
}

export function createTour(engine: MapEngine, callbacks: TourCallbacks = {}): TourApi {
  const player = document.querySelector<HTMLAudioElement>('#audio')!
  const places = document.querySelector<HTMLSelectElement>('#places')!
  const auto = document.querySelector<HTMLInputElement>('#continuous')!
  const play = document.querySelector<HTMLButtonElement>('#read')!
  const prev = document.querySelector<HTMLButtonElement>('#prev')!
  const next = document.querySelector<HTMLButtonElement>('#next')!
  const seek = document.querySelector<HTMLInputElement>('#seek')!
  const clock = document.querySelector<HTMLOutputElement>('#clock')!
  const script = document.querySelector<HTMLElement>('#scriptText')!

  let current = -1
  let serial = 0
  let open = false

  function setOpen(value: boolean) {
    open = value
    callbacks.onOpenChange?.(value)
  }

  function close() {
    serial++
    player.pause()
    setOpen(false)
    auto.checked = false
  }

  function update() {
    const d = player.duration
    if (Number.isFinite(d) && d > 0) {
      seek.max = String(d)
      seek.value = String(player.currentTime)
      clock.textContent = format(player.currentTime) + ' / ' + format(d)
    }
    play.textContent = player.ended ? '再听一次' : player.paused ? '继续播放' : '暂停讲解'
  }

  function format(s: number) {
    return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
  }

  function start() {
    const n = serial
    player.play().catch(() => {
      if (n === serial) {
        play.textContent = '播放讲解'
        clock.textContent = '点击播放讲解'
      }
    })
  }

  function visit(id: number, continuous = open && auto.checked, autoplay = true) {
    callbacks.closeDirectory?.()
    if (id === 0 || id === 13) {
      close()
      engine.go(id)
      return
    }
    const j = stations.findIndex((s) => s[0] === id)
    if (j < 0) return
    current = j
    serial++
    player.pause()
    callbacks.hideNote?.()
    setOpen(true)
    auto.checked = continuous
    places.value = String(id)
    script.textContent = stations[j][2]
    prev.disabled = !j
    next.textContent = '下一站 ›'
    next.disabled = j === stations.length - 1
    player.src = 'data:audio/mpeg;base64,' + tracks[id]
    seek.value = '0'
    clock.textContent = '正在加载'
    engine.go(id)
    if (autoplay) start()
    else update()
  }

  function toggle() {
    if (!open) visit(stations[0][0], true)
    else close()
  }

  player.addEventListener('timeupdate', update)
  player.addEventListener('loadedmetadata', update)
  player.addEventListener('play', update)
  player.addEventListener('pause', update)
  player.addEventListener('ended', () => {
    if (!open) return
    if (auto.checked && current < stations.length - 1) visit(stations[current + 1][0], true)
    else {
      update()
      if (current === stations.length - 1) {
        clock.textContent = '导览结束'
        auto.checked = false
        next.disabled = false
        next.textContent = '回到首站'
      }
    }
  })

  seek.addEventListener('input', () => {
    if (isFinite(player.duration)) player.currentTime = Number(seek.value)
  })
  play.addEventListener('click', () => (player.paused ? start() : player.pause()))
  prev.addEventListener('click', () => visit(stations[current - 1][0], auto.checked))
  next.addEventListener('click', () => visit(stations[(current + 1) % stations.length][0], auto.checked))
  places.addEventListener('change', () => visit(Number(places.value), auto.checked))

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.body.classList.contains('inroom') && open) close()
  })

  return { visit, close, toggle, isOpen: () => open }
}
