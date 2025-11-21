import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // log to console for now — can be replaced with remote logging
    console.error("ErrorBoundary caught an error:", error, info);
    this.setState({ info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 border border-red-200 dark:border-red-700 rounded p-6">
            <h3 className="text-xl font-semibold text-red-700 dark:text-red-300 mb-2">Something went wrong</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">The dashboard encountered an error while rendering. Please try refreshing the page.</p>
            <div className="flex space-x-2">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
              >
                Reload
              </button>
              <button
                onClick={() => this.setState({ hasError: false, error: null, info: null })}
                className="px-4 py-2 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                Dismiss
              </button>
            </div>
            <details className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              <summary>Show error details</summary>
              <pre className="whitespace-pre-wrap mt-2">{String(this.state.error) + (this.state.info ? '\n' + JSON.stringify(this.state.info) : '')}</pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
