import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { scene, light, sky, renderState, paint, grid, beam, tex } from './world'
import { views, pins, featured } from '../catalogue'
import { interiors } from './interiors'

const V = T.Vector3
const pi = Math.PI

interface MoveState {
  a: T.Spherical
  b: T.Spherical
  q: T.Vector3
  start: number
  at: T.Vector3
  instant: boolean
}

interface InteriorController {
  offer(index: number): void
  open(index: number): void
  draw(): boolean
}

export interface MapEngineOptions {
  onCurrent?: (index: number) => void
  closeDirectory?: () => void
}

export class MapEngine {
  readonly renderer: T.WebGLRenderer
  readonly camera: T.PerspectiveCamera
  readonly controls: OrbitControls
  readonly views = views
  index = 0
  showLabels = true

  private move: MoveState | null = null
  private tags: HTMLElement | null = null
  private northArrow: SVGElement | null = null
  private interior: InteriorController | null = null
  private readonly pinPositions = pins.map((p) => ({ i: p.i, p: new V(...p.position) }))
  private readonly options: MapEngineOptions
  private raf = 0
  private disposed = false

  constructor(options: MapEngineOptions = {}) {
    this.options = options
    this.renderer = new T.WebGLRenderer({ antialias: true })
    this.camera = new T.PerspectiveCamera(43, 1, 1, 8500)

    document.body.append(this.renderer.domElement)

    const ctl = new OrbitControls(this.camera, this.renderer.domElement)
    ctl.mouseButtons.LEFT = T.MOUSE.PAN
    ctl.mouseButtons.RIGHT = T.MOUSE.ROTATE
    ctl.maxPolarAngle = pi * 0.495
    ctl.minDistance = 16
    ctl.maxDistance = 3600
    ctl.screenSpacePanning = false
    this.controls = ctl

    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = T.PCFShadowMap
    this.renderer.shadowMap.autoUpdate = false

    ctl.addEventListener('start', () => (this.move = null))
    ctl.addEventListener('change', () => (renderState.dirty = true))
    ctl.addEventListener('end', () => {
      this.shadow(ctl.target, this.camera.position.distanceTo(ctl.target))
      renderState.dirty = true
    })

    this.bindGestures()
    window.addEventListener('resize', this.resize)
    this.resize()
    this.raf = requestAnimationFrame(this.loop)
  }

  /** 地标标签容器（React 渲染，引擎只负责定位） */
  setTags(el: HTMLElement | null) {
    this.tags = el
    el?.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault()
        this.renderer.domElement.dispatchEvent(new WheelEvent('wheel', e))
      },
      { passive: false },
    )
  }

  setNorthArrow(el: SVGElement | null) {
    this.northArrow = el
  }

  setLabelsVisible(show: boolean) {
    this.showLabels = show
    renderState.dirty = true
  }

  attachInterior(listen: (id: number, continuous?: boolean, autoplay?: boolean) => void) {
    this.interior = interiors({
      r: this.renderer,
      ctl: this.controls,
      paint,
      grid,
      beam,
      tex,
      $: (selector: string) => document.querySelector(selector),
      refresh: () => {
        renderState.dirty = true
        this.renderer.shadowMap.needsUpdate = true
      },
      getIndex: () => this.index,
      listen,
      closeDirectory: this.options.closeDirectory,
    })
    this.interior.offer(this.index)
  }

  openInterior(index: number) {
    this.interior?.open(index)
  }

  go(index: number, instant = false) {
    const view = views[index]
    if (!view) return
    this.index = index
    this.interior?.offer(index)
    this.options.onCurrent?.(index)

    const q = new V(...view[2])
    const p = new V(...view[1])
    if (index === 13) p.set(0.00038, 5220, -479.99)
    if (this.camera.aspect < 1.15) {
      const factor = Math.min(2.4, 1.12 / this.camera.aspect)
      if (index === 9) {
        p.set(0, 22 + 24 * factor, q.z + 91 * factor)
      } else if (index === 0 || index === 2 || index === 3) {
        p.x *= 0.065
        p.y *= index === 0 ? Math.max(1.32, 0.72 / this.camera.aspect) : 1.46
      } else if (
        index >= 16 &&
        ['同仁堂', '三庆园', '瑞蚨祥', '故宫九龙壁', '珍妃井', '大栅栏', '鲜鱼口'].includes(views[index][0])
      ) {
        p.y += 2
      } else if (index !== 13) {
        p.sub(q).multiplyScalar(factor).add(q)
      }
    }
    this.fly(p, q, instant)
  }

  resetNorth() {
    const spherical = new T.Spherical().setFromVector3(
      this.camera.position.clone().sub(this.controls.target),
    )
    spherical.theta = 0.038
    this.fly(new V().setFromSpherical(spherical).add(this.controls.target), this.controls.target.clone())
  }

  zoomBy(factor: number) {
    this.fly(
      this.camera.position.clone().sub(this.controls.target).multiplyScalar(factor).add(this.controls.target),
      this.controls.target.clone(),
    )
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.resize)
    document.removeEventListener('wheel', this.preventBrowserZoom, { capture: true })
    document.removeEventListener('gesturestart', this.gestureStart)
    document.removeEventListener('gesturechange', this.gestureChange)
    this.controls.dispose()
    this.renderer.domElement.remove()
    this.renderer.dispose()
  }

  private shadow(target: T.Vector3, dist: number) {
    const a = Math.min(1830, Math.max(90, dist * 0.83))
    light.target.position.copy(target)
    light.position.copy(target).add(new V(-1850, 1680, 1350))
    Object.assign(light.shadow.camera, { left: -a, right: a, top: a, bottom: -a, near: 2, far: 5400 })
    light.shadow.camera.updateProjectionMatrix()
    light.shadow.normalBias = Math.max(0.025, a / 3900)
    this.renderer.shadowMap.needsUpdate = true
  }

  private fly(p: T.Vector3, q: T.Vector3, instant = false) {
    const v = p.clone().sub(q)
    const a = this.camera.position.clone().sub(this.controls.target)
    this.move = {
      a: new T.Spherical().setFromVector3(a),
      b: new T.Spherical().setFromVector3(v),
      q,
      start: performance.now(),
      at: this.controls.target.clone(),
      instant,
    }
    this.shadow(q, v.length())
    renderState.dirty = true
  }

  private labels() {
    const tags = this.tags
    if (!tags) return
    const rects: [number, number, number][] = []
    const w = innerWidth
    const h = innerHeight
    const dist = this.camera.position.distanceTo(this.controls.target)
    for (let k = 0; k < this.pinPositions.length; k++) {
      const { i, p } = this.pinPositions[k]
      const el = tags.children[k] as HTMLElement | undefined
      if (!el) continue
      el.style.display = 'none'
      if (
        i >= 16 &&
        (this.index === i ||
          (dist > 1300 && !featured.has(i)) ||
          dist < 225 ||
          Math.abs(p.z - this.controls.target.z) > dist * 1.3)
      )
        continue
      if (
        ((i === 14 || i === 15) && dist > 3200) ||
        dist < 200 ||
        (i === 2 && dist < 1600) ||
        (i === 9 && dist > 1600) ||
        (i === 12 && dist > 1700)
      )
        continue
      const v = p.clone().project(this.camera)
      const x = w * (1 + v.x) * 0.5
      const y = h * (1 - v.y) * 0.5 - 23
      const l = views[i][0].length * (w < 820 ? 5.6 : 6.6) + 11
      if (
        Math.abs(v.z) > 1 ||
        x < l ||
        x > w - l ||
        y < (x < 260 || x > w - 340 ? 127 : 44) ||
        y > h - 99 ||
        rects.some(([u, t, k2]) => Math.abs(u - x) < k2 + l + 6 && Math.abs(t - y) < 42)
      )
        continue
      rects.push([x, y, l])
      el.style.display = 'flex'
      el.style.left = x + 'px'
      el.style.top = y + 'px'
      el.classList.toggle('on', this.index === i)
    }
  }

  private resize = () => {
    this.camera.aspect = innerWidth / innerHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
    this.renderer.setSize(innerWidth, innerHeight)
    this.go(this.index, true)
  }

  private loop = (now: number) => {
    if (this.disposed) return
    this.raf = requestAnimationFrame(this.loop)
    if (this.interior?.draw()) return
    if (this.move) {
      const { a, b, q, start, at, instant } = this.move
      const t = instant ? 1 : T.MathUtils.smoothstep(now - start, 0, 1100)
      const theta = a.theta + Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta)) * t
      this.controls.target.lerpVectors(at, q, t)
      this.camera.position
        .setFromSphericalCoords(a.radius * (1 - t) + b.radius * t, a.phi * (1 - t) + b.phi * t, theta)
        .add(this.controls.target)
      renderState.dirty = true
      if (t === 1) this.move = null
    }
    this.controls.target.y = Math.max(0, this.controls.target.y)
    this.controls.update()
    if (!renderState.dirty) return
    const dist = this.camera.position.distanceTo(this.controls.target)
    this.camera.near = Math.max(0.32, Math.min(dist * 0.08, this.camera.position.y * 0.22))
    this.camera.updateProjectionMatrix()
    ;(scene.fog as T.FogExp2).density = 0.64 / (dist + 640)
    sky.position.copy(this.camera.position)
    this.renderer.render(scene, this.camera)
    renderState.dirty = false
    if (this.northArrow)
      this.northArrow.style.transform = 'rotate(' + (this.controls.getAzimuthalAngle() - 0.038) + 'rad)'
    if (this.showLabels) this.labels()
  }

  private preventBrowserZoom = (e: WheelEvent) => {
    if (e.ctrlKey || e.metaKey) e.preventDefault()
  }

  private pinchScale: number | null = null

  private gestureStart = (e: any) => {
    e.preventDefault()
    this.pinchScale =
      e.target === this.renderer.domElement || this.tags?.contains(e.target) ? e.scale : null
  }

  private gestureChange = (e: any) => {
    e.preventDefault()
    if (this.pinchScale === null || navigator.maxTouchPoints > 0 || e.scale <= 0) return
    const deltaY = 100 * Math.log(this.pinchScale / e.scale)
    this.pinchScale = e.scale
    this.renderer.domElement.dispatchEvent(
      new WheelEvent('wheel', { deltaY, clientX: e.clientX, clientY: e.clientY }),
    )
  }

  private bindGestures() {
    document.addEventListener('wheel', this.preventBrowserZoom, { capture: true, passive: false })
    document.addEventListener('gesturestart', this.gestureStart, { passive: false })
    document.addEventListener('gesturechange', this.gestureChange, { passive: false })
  }
}
