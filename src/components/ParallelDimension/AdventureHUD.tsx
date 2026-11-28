import { adventureConfig } from '../../config/adventure';
import type { AdventureProgress } from '../../utils/adventureState';

interface AdventureHUDProps {
  adventureProgress: AdventureProgress;
  drivingMode: 'manual' | 'auto';
  nearbyStall: number | null;
  onToggleDriveMode: () => void;
  onEnterStall: (index: number) => void;
}

const HUD_STYLE: React.CSSProperties = {
  position: 'fixed',
  top: 16,
  left: 16,
  zIndex: 100,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  pointerEvents: 'none',
};

const PANEL_STYLE: React.CSSProperties = {
  background: 'rgba(255,245,245,0.88)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1.5px solid rgba(233,170,185,0.5)',
  borderRadius: 14,
  padding: '10px 14px',
  boxShadow: '0 4px 20px rgba(169,79,105,0.14)',
  pointerEvents: 'auto',
};

const BTN_STYLE = (active: boolean): React.CSSProperties => ({
  fontFamily: 'DM Sans, sans-serif',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: 1,
  padding: '7px 16px',
  borderRadius: 20,
  border: 'none',
  cursor: 'pointer',
  background: active ? '#A94F69' : 'rgba(233,170,185,0.4)',
  color: active ? '#FFFCF8' : '#39232F',
  transition: 'all 0.2s',
});

export function AdventureHUD({ adventureProgress, drivingMode, nearbyStall, onToggleDriveMode, onEnterStall }: AdventureHUDProps) {
  const completedCount = adventureProgress.completedStalls.filter(Boolean).length;
  const total = adventureConfig.stalls.length;

  return (
    <div style={HUD_STYLE}>
      {/* Progress panel */}
      <div style={PANEL_STYLE}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: 13, color: '#39232F', letterSpacing: 1.5, marginBottom: 6 }}>
          THE PARALLEL DIMENSION
        </div>
        <div style={{ display: 'flex', gap: 5, marginBottom: 8 }}>
          {adventureConfig.stalls.map((stall, i) => (
            <div
              key={i}
              title={stall.name}
              style={{
                width: 26,
                height: 26,
                borderRadius: 8,
                background: adventureProgress.completedStalls[i] ? '#D8B58A' : 'rgba(233,170,185,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                border: `1.5px solid ${adventureProgress.completedStalls[i] ? '#D8B58A' : 'rgba(233,170,185,0.4)'}`,
                transition: 'all 0.3s',
              }}
            >
              {adventureProgress.completedStalls[i] ? stall.emoji : '·'}
            </div>
          ))}
        </div>
        <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#A94F69' }}>
          {completedCount}/{total} stalls explored
          {adventureProgress.finalDestinationUnlocked && (
            <span style={{ marginLeft: 8, color: '#D8B58A', fontWeight: 700 }}>🗝 Finale unlocked!</span>
          )}
        </div>
      </div>

      {/* Drive mode toggle */}
      <div style={{ ...PANEL_STYLE, display: 'flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#39232F', marginRight: 4 }}>Drive:</span>
        <button style={BTN_STYLE(drivingMode === 'manual')} onClick={onToggleDriveMode}>
          Manual
        </button>
        <button style={BTN_STYLE(drivingMode === 'auto')} onClick={onToggleDriveMode}>
          Auto
        </button>
      </div>

      {/* Nearby stall prompt */}
      {nearbyStall !== null && !adventureProgress.completedStalls[nearbyStall] && (
        <div style={{ ...PANEL_STYLE, background: 'rgba(216,181,138,0.92)' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 14, fontWeight: 700, color: '#39232F', marginBottom: 6 }}>
            {adventureConfig.stalls[nearbyStall].emoji} {adventureConfig.stalls[nearbyStall].name}
          </div>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#39232F', marginBottom: 8, opacity: 0.8 }}>
            {adventureConfig.stalls[nearbyStall].subtitle}
          </div>
          <button
            onClick={() => onEnterStall(nearbyStall)}
            style={{
              ...BTN_STYLE(true),
              background: '#A94F69',
              color: '#FFFCF8',
              fontSize: 11,
              letterSpacing: 1.5,
              padding: '8px 20px',
            }}
          >
            ENTER
          </button>
        </div>
      )}

      {/* Already completed stall */}
      {nearbyStall !== null && adventureProgress.completedStalls[nearbyStall] && (
        <div style={PANEL_STYLE}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#A94F69' }}>
            ✓ {adventureConfig.stalls[nearbyStall].name} complete
          </div>
        </div>
      )}

      {/* Controls hint */}
      {drivingMode === 'manual' && (
        <div style={{ ...PANEL_STYLE, opacity: 0.75 }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#39232F', lineHeight: 1.6 }}>
            ↑ W — Forward&nbsp;&nbsp;↓ S — Reverse<br />
            ← A / → D — Steer
          </div>
        </div>
      )}

      {/* Rewards inventory */}
      {adventureProgress.collectedRewards.length > 0 && (
        <div style={PANEL_STYLE}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 11, fontWeight: 700, color: '#A94F69', letterSpacing: 1.5, marginBottom: 6 }}>
            COLLECTED REWARDS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {adventureProgress.collectedRewards.map((rid) => {
              const stall = adventureConfig.stalls.find((s) => s.rewardId === rid);
              if (!stall) return null;
              return (
                <div key={rid} style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#39232F', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span>{stall.emoji}</span>
                  <span>{stall.rewardLabel}</span>
                </div>
              );
            })}
          </div>
          {adventureProgress.totalScore > 0 && (
            <div style={{ marginTop: 6, fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#A94F69', fontWeight: 700 }}>
              Score: {adventureProgress.totalScore}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
