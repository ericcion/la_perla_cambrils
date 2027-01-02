import { mapZoom } from './atlas-scale.mjs';

// The page itself is the timeline. No wheel / touch interception or forced page snapping.
export function initAtlas(){
  const root = document.querySelector<HTMLElement>('#ubicacion')!;
  const stage = root.querySelector<HTMLElement>('.atlas-stage')!;
  const layers = [...root.querySelectorAll<HTMLImageElement>('.atlas-layer')];
  const labels = [...root.querySelectorAll<SVGGElement>('.atlas-place')];
  const cards = [...root.querySelectorAll<HTMLElement>('.atlas-story')];
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('.atlas-stops button')];
  const clouds = [...root.querySelectorAll<SVGGElement>('.atlas-cloud')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x:number) => Math.min(1,Math.max(0,x));
  const ease = (v:number) => {const t=clamp(v);return t*t*(3-2*t)};
  const last = layers.length - 1;
  let active = 0, prev = -1, frame = 0;
  // This overlay uses the same local coordinates as the building and street.
  const walk = root.querySelector<SVGGElement>('.beach-walk')!;
  const path = walk.querySelector<SVGPathElement>('.walk-progress')!;
  const point = walk.querySelector<SVGCircleElement>('.walk-point')!;
  const parasol = walk.querySelector<SVGGElement>('.beach-parasol')!;
  const length = path.getTotalLength();
  path.setAttribute('stroke-dasharray', String(length));
  let walking = false, walkFrame = 0;
  function paintWalk(elapsed:number) {
    const progress = ease((elapsed - 100) / 1600);
    const pos = path.getPointAtLength(length * progress);
    path.setAttribute('stroke-dashoffset', String(length * (1-progress)));
    point.setAttribute('cx',String(pos.x));
    point.setAttribute('cy',String(pos.y));
    const f = clamp((elapsed - 1700) / 600);
    const opening = ease(f) + .13 * Math.sin(Math.PI * ease(f)) * Math.sin(Math.PI * f);
    point.setAttribute('opacity', String(1-ease(f*2)));
    parasol.setAttribute('transform', 'rotate('+(-32*(1-ease(f)))+') scale('+opening+')');
  }
  function showWalk(visible:boolean, replay=false) {
    if (walking === visible && !replay) return;
    walking = visible;
    cancelAnimationFrame(walkFrame);
    walk.setAttribute('visibility',visible?'visible':'hidden');
    if (!visible) return;
    if (reduced.matches) {paintWalk(2300);return}
    const start = performance.now();
    function tick(now:number) {
      paintWalk(now-start);
      if (now-start < 2300) walkFrame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  function translate(){
    cards.forEach((card,i)=>{
      const copy=JSON.parse(card.dataset.atlasCopy!);
      const [name,body]=copy[document.documentElement.lang]||copy.es;
      card.querySelector('h3')!.textContent=name;
      card.querySelector('p')!.textContent=body;
      buttons[i].title=name;
      buttons[i].setAttribute('aria-label',name);
    });
    schedule();
  }
  function draw(position:number){
    if (position === prev) return;
    prev = position;
    const step = Math.min(last-1,Math.floor(position));
    // Keep a reading plateau on both sides of each zoom.
    const z = ease((position-step-.20)/.60);
    const current = step + Number(z>=.5);
    if(active!==current){
      active=current;
      cards.forEach((card,i)=>{
        card.setAttribute('aria-hidden',String(i!==active));
        buttons[i].setAttribute('aria-pressed',String(i===active));
      });
    }
    const blend = ease((z-.37)/.26);
    layers.forEach((layer,i)=>{
      const outgoing = i===step && blend<1;
      const incoming = i===step+1 && blend>0;
      layer.style.visibility = outgoing||incoming ? 'visible':'hidden';
      if(outgoing||incoming){
        // Zoom about the same point in every view. The extra margins fill the frame
        // while the second map takes over. The marker sits outside these transforms.
        const scale = mapZoom ** (outgoing ? z : z-1);
        layer.style.transform = scale===1 ? 'none' : 'scale('+scale+')';
        layer.style.opacity = String(outgoing ? 1 : blend);
      }
      labels[i].style.opacity=String(i===step ? 1-ease(z*4) : i===step+1 ? ease(z*4-3) : 0);
    });
    showWalk(current===last && z>=(walking ? .94 : .999));
    const textFade=1-ease(Math.abs(z-.5)*4);
    cards[active].style.opacity=String(1-textFade*.8);
    cards[active].style.transform='translateY('+((z<.5?-1:1)*9*textFade)+'px)';
    const drift=ease(position/.75);
    clouds.forEach((cloud,i)=>{
      cloud.style.opacity=String(1-drift);
      cloud.style.transform='translate('+(drift*(i===1?238:-271))+'px,'+(drift*(i===2?95:-52))+'px)';
    });
  }
  // If scrolling stops between maps, finish the zoom without moving the page.
  // Resume from that exact rendered scale when scrolling starts again.
  let settling=0, idle=0, target=0;
  function glide(){
    const remaining = target-prev;
    if(Math.abs(remaining)<.002){
      draw(target);
      settling=0;
      return;
    }
    draw(prev+remaining*.19);
    settling=requestAnimationFrame(glide);
  }
  function update(){
    frame=0;
    if(reduced.matches) return;
    const length=root.offsetHeight-stage.offsetHeight;
    if(length<=0) return;
    const pos=last*clamp(-root.getBoundingClientRect().top/length);
    if(pos===target && !settling) return;
    window.clearTimeout(idle);
    target=pos;
    if(!settling) {
      if(pos===last || pos===0 || Math.abs(target-prev)<.11) draw(pos);
      else glide();
    }
    if(Math.abs(pos-Math.round(pos))>.2) {
      idle=window.setTimeout(()=>{
        target=Math.round(pos);
        if(!settling)glide();
      },240);
    }
  }
  function schedule(){ if(!frame) frame=requestAnimationFrame(update) }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    if(i===last && walking) showWalk(true,true);
    if(reduced.matches){draw(i);return}
    const top=window.scrollY+root.getBoundingClientRect().top+(root.offsetHeight-stage.offsetHeight)*i/last;
    window.scrollTo({top,behavior:'smooth'});
  }));
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new ResizeObserver(schedule).observe(document.body);
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  reduced.addEventListener('change',()=>{
    window.clearTimeout(idle);
    cancelAnimationFrame(settling);
    settling=0;
    target=active;
    if(walking) showWalk(true,true);
    if(reduced.matches)draw(active);
    else schedule();
  });
  translate();
  draw(0);
  update();
}
