import React from 'react';
import { Component } from 'react';
import { Button } from './Button.jsx';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Application error boundary caught an error.', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-shell">
          <div className="empty-state">
            <h1>Something went wrong</h1>
            <p>The page could not finish rendering. Try refreshing, or return to the homepage.</p>
            <Button type="button" onClick={() => window.location.assign('/')}>Go Home</Button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
