import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled via friendly fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex flex-col items-center justify-center p-6 text-center bg-background">
          <div className="text-7xl mb-4" aria-hidden="true">
            🧸
          </div>
          <h1 className="font-display text-3xl font-bold text-primary mb-2">
            Oops! Something tripped
          </h1>
          <p className="text-muted-foreground mb-6 max-w-xs">
            Let&apos;s jump back into KiddieSpark and keep playing.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.assign('/');
            }}
            className="min-h-14 py-3 px-6 rounded-3xl bg-primary text-white font-bold text-lg kid-shadow active:scale-95 transition-transform cursor-pointer"
          >
            <span aria-hidden="true">🔄 </span>Restart KiddieSpark
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
