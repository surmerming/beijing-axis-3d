import { Fragment, useRef, useState } from 'react'
import { catalogue, views } from '../catalogue'
import { groups } from '../sights'
import { outdoor } from '../engine/detail'

const headphones =
  'M3 15v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z'

interface DirectoryProps {
  open: boolean
  current: number
  onClose: () => void
  onJump: (index: number) => void
  onModel: (index: number) => void
}

export function Directory({ open, current, onClose, onJump, onModel }: DirectoryProps) {
  const [category, setCategory] = useState(-1)
  const [query, setQuery] = useState('')
  const resultsRef = useRef<HTMLDivElement>(null)
  const q = query.trim().toLowerCase()

  const sections = catalogue
    .map(({ g, ids }, j) => {
      if (category !== -1 && category !== j) return { g, matches: [] as number[] }
      const matches = ids.filter((i) => {
        const alias = ({ 2: '紫禁城', 4: '大会堂', 5: '国博', 8: '前门', 14: '大剧院' } as Record<number, string>)[i] ?? ''
        return (views[i][0] + g + alias + (views[i][0].includes('北京大学') ? '北大红楼' : ''))
          .toLowerCase()
          .includes(q)
      })
      return { g, matches }
    })
    .filter((s) => s.matches.length)

  const count = sections.reduce((n, s) => n + s.matches.length, 0)

  return (
    <section id="directory" hidden={!open}>
      <div className="dline">
        <h3>周边景点</h3>
        <span id="count">{count} 处</span>
        <button id="hideDir" aria-label="收起目录" onClick={onClose}>
          ×
        </button>
      </div>
      <input
        id="searchPlace"
        type="search"
        placeholder="搜索景点，例如 白塔、太庙"
        aria-label="搜索景点"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setCategory(-1)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') resultsRef.current?.querySelector('button')?.click()
        }}
      />
      <div id="regions">
        {['全部', ...groups].map((g, j) => (
          <button
            key={g}
            className={category === j - 1 ? 'on' : undefined}
            onClick={() => {
              setQuery('')
              setCategory(j - 1)
            }}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="key">点名称听讲解　·　点右侧查看模型</div>
      <div id="results" ref={resultsRef}>
        {count === 0 && '没有匹配的景点，试试其他名称。'}
        {sections.map(({ g, matches }) => (
          <Fragment key={g}>
            <h4>
              {g} · {matches.length}
            </h4>
            {matches.map((i) => (
              <div className="placeRow" key={i}>
                <button
                  data-place={i}
                  className={i === current ? 'on' : undefined}
                  title={'听讲解 · ' + views[i][0]}
                  onClick={() => onJump(i)}
                >
                  <svg viewBox="0 0 24 24">
                    <path d={headphones} />
                  </svg>
                  <span>{views[i][0]}</span>
                </button>
                <button
                  data-model={i}
                  title={'查看模型 · ' + views[i][0]}
                  aria-label={'查看模型 · ' + views[i][0]}
                  onClick={() => onModel(i)}
                >
                  {outdoor(i) ? '结构' : '室内'}
                </button>
              </div>
            ))}
          </Fragment>
        ))}
      </div>
    </section>
  )
}
