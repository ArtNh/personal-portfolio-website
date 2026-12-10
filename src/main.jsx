import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 深链支持：?scroll=avatar 打开即滚到某区块（分享 / 截图定位都方便）
const target = new URLSearchParams(window.location.search).get('scroll')
if (target) {
  const go = () => document.getElementById(target)?.scrollIntoView({ block: 'start' })
  setTimeout(go, 600)
  setTimeout(go, 1600)
}
