import { useCustomCursor } from '@/hooks/useCustomCursor';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function CustomCursor() {
  const isDesktop = useMediaQuery('(min-width: 1024px) and (hover: hover)');
const { dotRef, ringRef, hovering, visible } = useCustomCursor(isDesktop);

  if (!isDesktop) return null;

  return (
    <>
      {/* Center dot */}
      <div
  ref={dotRef}
  aria-hidden="true"
  className="pointer-events-none fixed left-0 top-0 z-[9998] h-0 w-0 opacity-0"
/>

      {/* HUD Crosshair */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{
          width: hovering ? 38 : 30,
          height: hovering ? 38 : 30,
          marginLeft: hovering ? -19 : -15,
          marginTop: hovering ? -19 : -15,
          opacity: visible ? 1 : 0,
          transition:
            'width 180ms ease, height 180ms ease, margin 180ms ease, opacity 150ms ease',
        }}
      >
        {/* Top */}
        <span
          className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2"
          style={{
            background: hovering
              ? 'rgba(168,85,247,1)'
              : 'rgba(34,211,238,0.9)',
            boxShadow: hovering
              ? '0 0 8px rgba(168,85,247,0.9)'
              : '0 0 7px rgba(34,211,238,0.8)',
          }}
        />

        {/* Bottom */}
        <span
          className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2"
          style={{
            background: hovering
              ? 'rgba(168,85,247,1)'
              : 'rgba(34,211,238,0.9)',
            boxShadow: hovering
              ? '0 0 8px rgba(168,85,247,0.9)'
              : '0 0 7px rgba(34,211,238,0.8)',
          }}
        />

        {/* Left */}
        <span
          className="absolute left-0 top-1/2 h-px w-2 -translate-y-1/2"
          style={{
            background: hovering
              ? 'rgba(168,85,247,1)'
              : 'rgba(34,211,238,0.9)',
            boxShadow: hovering
              ? '0 0 8px rgba(168,85,247,0.9)'
              : '0 0 7px rgba(34,211,238,0.8)',
          }}
        />

        {/* Right */}
        <span
          className="absolute right-0 top-1/2 h-px w-2 -translate-y-1/2"
          style={{
            background: hovering
              ? 'rgba(168,85,247,1)'
              : 'rgba(34,211,238,0.9)',
            boxShadow: hovering
              ? '0 0 8px rgba(168,85,247,0.9)'
              : '0 0 7px rgba(34,211,238,0.8)',
          }}
        />

        {/* Inner HUD circle */}
        <span
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{
            borderColor: hovering
              ? 'rgba(168,85,247,0.8)'
              : 'rgba(34,211,238,0.65)',
            boxShadow: hovering
              ? '0 0 10px rgba(168,85,247,0.5)'
              : '0 0 8px rgba(34,211,238,0.4)',
          }}
        />
      </div>
    </>
  );
}