import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { failed: boolean }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('David Executive Career route failed to render.', error, info)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#EAE6DC] px-5 text-ink">
        <div className="max-w-xl rounded-3xl border border-hairline bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="eyebrow">Private advisory system</p>
          <h1 className="mt-3 text-3xl font-semibold">We could not display this page.</h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
            The issue has been logged. Return to the home page or refresh to resume your session.
          </p>
          <button type="button" onClick={() => window.location.assign('/')} className="btn-primary mt-7">
            Return Home
          </button>
        </div>
      </main>
    )
  }
}
