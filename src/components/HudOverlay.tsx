



export function HudOverlay() {
  return (
    <>
      {/* Corner HUD brackets on viewport */}
      <div className="pointer-events-none fixed inset-0 z-[7000] hidden lg:block">
        <Corner pos="top-left" />
        <Corner pos="top-right" />
        <Corner pos="bottom-left" />
        <Corner pos="bottom-right" />
      </div>
    </>
  );
}

function Corner({
  pos,
}: {
  pos: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const cls: Record<string, string> = {
    'top-left': 'left-3 top-3 border-l-2 border-t-2',
    'top-right': 'right-3 top-3 border-r-2 border-t-2',
    'bottom-left': 'left-3 bottom-3 border-l-2 border-b-2',
    'bottom-right': 'right-3 bottom-3 border-r-2 border-b-2',
  };

  return (
    <div
      className={`absolute h-6 w-6 border-neon-cyan/30 ${cls[pos]}`}
      style={{ boxShadow: '0 0 8px rgba(34,211,238,0.2)' }}
    />
  );
}