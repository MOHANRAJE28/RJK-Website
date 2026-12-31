import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/global.css'

class StartupBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error) { console.error('RJK website startup error:', error) }
  render() {
    if (this.state.error) return <main className="startup-error"><p className="eyebrow">RJK Construction &amp; Interiors</p><h1>The page could not load.</h1><p>Share this error with your developer:</p><pre>{this.state.error.stack || this.state.error.message}</pre></main>
    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StartupBoundary><BrowserRouter><App /></BrowserRouter></StartupBoundary>,
)
