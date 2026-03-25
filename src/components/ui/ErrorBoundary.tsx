import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="min-h-screen flex items-center justify-center px-6"
          style={{ background: 'var(--color-cream)' }}
        >
          <div className="max-w-md text-center">
            <div
              className="w-16 h-16 rounded-full border-2 flex items-center justify-center mx-auto mb-6 text-2xl"
              style={{ borderColor: 'var(--color-sepia-300, #D4B878)', color: 'var(--color-sepia-400)' }}
            >
              ⚠
            </div>
            <h2
              className="text-xl font-semibold text-sepia-900 mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Bir hata oluştu
            </h2>
            <p className="text-sm text-sepia-500 mb-6" style={{ fontFamily: 'var(--font-body)' }}>
              {this.state.error?.message ?? 'Beklenmeyen bir hata ile karşılaşıldı.'}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: undefined })}
              className="px-6 py-2 text-sm font-mono transition-all"
              style={{
                background: 'var(--color-dark)',
                color: 'var(--color-gold)',
                border: '1px solid rgba(212,175,55,0.3)',
              }}
            >
              Yeniden Dene
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
