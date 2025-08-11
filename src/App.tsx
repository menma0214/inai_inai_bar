import { useState } from 'react'
import ghostImg from './assets/ghost.png'

export default function App() {
  const [visible, setVisible] = useState(true)
  const [pressed, setPressed] = useState(false) //押下中フラグ

  const toggleGhost = () => setVisible(v => !v)

  return (
    <div className='wrap'>
      <div className='stage'>
        <img className={`ghost ${visible ? `show` : `hide`} ghost-img`}
          src={ghostImg}
          alt="おばけ"
        />
      </div>

      <button
        className={`bottom-btn ${pressed ? `is-pressed` : ''}`}
        onClick={toggleGhost}
        /*ポインタイベント : マウス/タッチ/ペンを一括で扱える*/
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        /* キーボード操作にも反応（アクセシビリティ） */
        onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setPressed(true)}
        onKeyUp={(e) => (e.key === ' ' || e.key === 'Enter') && setPressed(false)}
        area-label={visible ? 'いないいな〜い' : 'ばあっ！'}
      >
        {visible ? 'いないいな〜い' : 'ばあっ！'}
      </button>
    </div>
  )
}
