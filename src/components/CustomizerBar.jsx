import { useState } from 'react';

const COLOR_THEMES = [
  { id: 'violet', name: 'Violet Glow', hex: '#8b5cf6', secondaryHex: '#06b6d4' },
  { id: 'cyan', name: 'Cyan Cyber', hex: '#06b6d4', secondaryHex: '#3b82f6' },
  { id: 'emerald', name: 'Emerald Matrix', hex: '#10b981', secondaryHex: '#06b6d4' },
  { id: 'amber', name: 'Amber Sunset', hex: '#f59e0b', secondaryHex: '#ef4444' },
  { id: 'rose', name: 'Rose Gold', hex: '#ec4899', secondaryHex: '#8b5cf6' },
  { id: 'gold', name: 'Solar Gold', hex: '#eab308', secondaryHex: '#f97316' },
];

const CustomizerBar = ({ 
  activeColorTheme, 
  setActiveColorTheme, 
  isWireframe, 
  setIsWireframe, 
  isInteractiveMode, 
  setIsInteractiveMode 
}) => {
  return (
    <div className="webgi-customizer-bar">
      <div className="customizer-container">
        {/* Color Palette List (Inspired by WebGi Gem/Material selector) */}
        <div className="customizer-group">
          <span className="customizer-label">3D Theme</span>
          <div className="color-pills-list">
            {COLOR_THEMES.map((theme) => (
              <button
                key={theme.id}
                className={`color-pill-btn ${activeColorTheme.id === theme.id ? 'active' : ''}`}
                style={{ '--pill-color': theme.hex }}
                onClick={() => setActiveColorTheme(theme)}
                title={theme.name}
              >
                <span className="color-dot" style={{ background: theme.hex }} />
                <span className="color-name">{theme.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="customizer-divider" />

        {/* Feature Toggles */}
        <div className="customizer-group customizer-actions">
          {/* Wireframe CAD toggle */}
          <button 
            className={`action-toggle-btn ${isWireframe ? 'active' : ''}`}
            onClick={() => setIsWireframe(!isWireframe)}
            title="Toggle Wireframe CAD Mode"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="3" y1="15" x2="21" y2="15"/>
              <line x1="9" y1="3" x2="9" y2="21"/>
              <line x1="15" y1="3" x2="15" y2="21"/>
            </svg>
            <span>{isWireframe ? 'Wireframe On' : 'Wireframe'}</span>
          </button>

          {/* Interactive 3D Orbit Toggle */}
          <button 
            className={`action-toggle-btn ${isInteractiveMode ? 'active' : ''}`}
            onClick={() => setIsInteractiveMode(!isInteractiveMode)}
            title="Toggle Free 3D Drag Mode"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
              <path d="M2 12h20"/>
            </svg>
            <span>{isInteractiveMode ? 'Orbit Drag Mode' : 'Scroll Camera'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomizerBar;
