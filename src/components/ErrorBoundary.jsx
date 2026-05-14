import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('App error:', error, info); }
  render() {
    if (!this.state.hasError) return this.props.children;
    const isDev = typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';
    return (
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'100vh', background:'#f0f4f8' }}>
        <div style={{ background:'#fff', padding:'48px', borderRadius:'16px', textAlign:'center', maxWidth:'480px', boxShadow:'0 8px 32px rgba(0,0,0,.12)' }}>
          <div style={{ fontSize:'3rem', marginBottom:'16px' }}>⚠️</div>
          <h2 style={{ fontFamily:"'DM Serif Display',serif", color:'#0d1b3e', marginBottom:'12px' }}>Something went wrong</h2>
          <p style={{ color:'#5b6f8a', marginBottom:'24px', fontSize:'.9rem' }}>
            {isDev && this.state.error ? this.state.error.message : 'Please reload and try again.'}
          </p>
          <button className="arb-btn arb-btn--primary" onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      </div>
    );
  }
}
