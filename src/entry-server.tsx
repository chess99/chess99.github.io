import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
export { projects } from './data/projects'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
