const opening = document.querySelector('.opening');
const inkStroke = opening.querySelector('.signature-stroke');
const writingHand = opening.querySelector('.signature-hand');
const replaySignature = opening.querySelector('.opening-replay');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pathLength = inkStroke.getTotalLength();
const dashLength = Number(inkStroke.getAttribute('pathLength'));
let frame;

function drawSignature(progress, lift = 0) {
  const point = inkStroke.getPointAtLength(pathLength * progress);
  const wristAngle = Math.sin(progress * Math.PI * 4) * 3 - lift * 7;
  inkStroke.style.strokeDashoffset = String(dashLength * (1 - progress));
  writingHand.setAttribute('transform', `translate(${point.x + lift * 24} ${point.y - lift * 15}) rotate(${wristAngle})`);
  writingHand.setAttribute('opacity', String(1 - lift));
}

function writeSignature() {
  cancelAnimationFrame(frame);
  const writingDuration = 4500;
  const liftDuration = 400;
  let start;

  drawSignature(0);
  function update(now) {
    start ??= now;
    const elapsed = now - start;
    const time = Math.min(1, elapsed / writingDuration);
    const progress = time - 0.065 * Math.sin(2 * Math.PI * time);
    const lift = Math.max(0, Math.min(1, (elapsed - writingDuration) / liftDuration));

    drawSignature(progress, lift);
    if (lift < 1) frame = requestAnimationFrame(update);
  }
  frame = requestAnimationFrame(update);
}

replaySignature.hidden = false;
replaySignature.addEventListener('click', writeSignature);
if (!reducedMotion.matches) {
  const inView = new IntersectionObserver(([entry], observer) => {
    if (entry.intersectionRatio < 0.35) return;
    observer.disconnect();
    writeSignature();
  }, { threshold: 0.35 });
  inView.observe(opening);
}
