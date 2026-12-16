const stars = [[56,76],[126,145],[173,81],[205,33],[310,58],[478,39],[510,92],[608,45],[633,100],[677,20],[389,104],[291,115],[35,180]]

export function NightScene({ paused }: { paused: boolean }) {
  return <div className="night" data-paused={paused} aria-hidden="true">
    <img src="/media/hatano.png" alt="" width="720" height="420" fetchPriority="high"/>
    <svg viewBox="0 0 720 420" fill="white" preserveAspectRatio="none" shapeRendering="crispEdges">
      {stars.map(([x,y], i) => <path key={x} className="star" style={{ animationDelay: -i * .73 + 's' }}
        d={`M${x} ${y}v-2h1v2h2v1h-2v2h-1v-2h-2v-1Z`}/>)}
      <g className="meteor">{[0,1,2,3,4,5,6,7,8,9].map(i =>
        <rect key={i} x={495+i*3} y={7-i} width="3" height="1" opacity={1-i/10}/>)}</g>
    </svg>
  </div>
}
