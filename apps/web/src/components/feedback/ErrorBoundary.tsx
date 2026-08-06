import { Component, type ErrorInfo, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    void error
    void errorInfo
  }

  private handleReload = () => {
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-background px-6">
          <section className="max-w-md rounded-lg border bg-card p-8 text-center shadow-sm">
            <img src="/brand/logo-horizontal.png" alt="KIFRA" className="mx-auto mb-6 h-12 w-auto" />
            <h1 className="text-2xl font-semibold">Algo não saiu como esperado</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              A fundação da aplicação encontrou um erro inesperado. Recarregue para tentar novamente.
            </p>
            <Button className="mt-6" onClick={this.handleReload}>
              Voltar ao início
            </Button>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}
