import { mapZoom } from './atlas-scale.mjs';

// Four original illustrated maps. Coordinates share a common registration point at (300,400).
// The extra bleed lets the next drawing appear while the camera is still approaching.
const ink='#103953', sea='#16789a', blue='#0a5676', pine='#205850', olive='#91a85c',
  leaf='#608753', pale='#ccd294', sand='#f8cb78', paper='#fff6dc', brick='#cf5839', red='#ef7047';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,s,a,d)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${d}</g>`;
const use=(id,x,y,s=1,a=0)=>group(x,y,s,a,`<use href="#${id}"/>`);
const path=(d,c,w=0,extra='')=>`<path d="${d}" ${w?`fill="none" stroke="${c}" stroke-width="${w}"`:`fill="${c}"`} ${extra}/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const cluster=(points,id)=>points.map(p=>use(id,...p)).join('');
const row=(x,y,n,gap,id,s=1)=>repeat(n,i=>use(id,x+gap*i,y,s*(.8+.28*(i%3))));
const road=(d,w=6)=>path(d,'#d7ba84',w+2)+path(d,paper,w);
const route=(d,w=5)=>path(d,paper,w+3)+path(d,brick,w,'stroke-dasharray="3 11"');
const arch=`<path d="M0 0v-7a4 4 0 0 1 8 0v7" fill="#704b34"/>`;
const defs=`
<linearGradient id="depth" x1="30%" y1="30%" x2="53%" y2="68%">
 <stop stop-color="#65c8bd"/><stop offset=".44" stop-color="#34b0b4"/><stop offset="1" stop-color="#14789b"/>
</linearGradient>
<pattern id="crops" width="12" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
 ${rect(0,0,12,13,'#c7c97c')}${rect(0,0,4,13,'#a8b26a')}
</pattern>
<pattern id="grove" width="25" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)">
 ${rect(0,0,25,22,'#d5d78f')}${dot(12,11,6,olive)}${dot(10,9,4,'#abb963')}
</pattern>
<pattern id="ripples" width="124" height="78" patternUnits="userSpaceOnUse" patternTransform="rotate(-10)">
 ${path('M9 10h15m5 0h3m12 30h32m8-3h10m-63 25h10M91 7h6M2 32h6m65 35h8','#daf5e6',2,'opacity=".36"')}
</pattern>
<g id="tree">
 ${path('M0 0V-24','#5c5032',3)}
 ${path('M-3 -8Q-21 -10 -16 -20Q-15 -28 -6 -27Q2 -36 9 -28Q23 -27 17 -16Q12 -9 -3 -8',pine)}
 ${path('M-16 -16Q-23 -26 -9 -30Q-3 -36 6 -31Q17 -32 17 -23L6 -23Q3 -18 -3 -20Z',leaf)}
 ${path('M-17 -21Q-17 -30 -8 -30Q-3 -36 6 -31L1 -27L-8 -25Z',olive)}
 ${path('M0 -3V-17M0 -9L-8 -17M0 -8L9 -16','#766038',1.8)}
</g>
<g id="cy">${rect(-1.5,-11,3,11,'#815336')}${path('M0 -4Q-13 -2 0 -49Q12 -5 0 -4',pine)}${path('M0 -46Q-11 -7 -1 -7',leaf)}</g>
<g id="house">
 ${rect(-17,-23,34,23,paper)}${rect(8,-23,9,23,'#e5ad68')}
 ${path('M-20 -21L-10 -33H13L21 -21Z',red)}${path('M5 -21L13 -33L21 -21Z',brick)}
 ${rect(-13,-17,5,7,blue)}${rect(-2,-17,5,7,blue)}${rect(-8,-8,6,8,'#a95732',1)}
</g>
<g id="village">
 ${use('cy',-34,-4,.83)}${use('house',-21,-1,.87)}${use('house',15,-9,1.08)}
 ${use('house',2,3,.74)}${use('tree',35,1,.92)}
</g>
<g id="boat">
 ${path('M-28 3H29L17 12H-17Z',ink)}${path('M-28 3H29L26 6H-24Z',red)}
 ${path('M0 4V-49',ink,2)}${path('M-3 -44V-2H-26Q-11 -20 -3 -44',paper)}
 ${path('M4 -38L23 -4H4Z','#ffd16b')}${path('M-1 -48L-13 -45L-1 -42Z',brick)}
 ${path('M-36 13H29M-26 19H5M12 19H19','#c4f1dc',2)}
</g>
<g id="gulls">${path('M-16 0q11 -4 16 6q5 -10 15 -8M13 -14q7 -3 11 3q4 -6 11 -5',ink,2.6)}</g>
<g id="palm">
 ${path('M0 0Q-5 -14 2 -44','#865936',5)}
 ${path('M1 -40Q-20 -54 -29 -30Q-11 -40 0 -36Q-16 -37 -15 -19Q-8 -30 2 -37Q15 -32 20 -21Q18 -36 6 -39Q19 -44 30 -35Q23 -54 6 -45Q10 -57 19 -59Q5 -61 1 -47Q-9 -61 -20 -55Q-7 -50 1 -40',pine)}
 ${path('M-29 -30Q-23 -54 0 -42Q-19 -46 -29 -30M5 -43Q27 -55 30 -35Q22 -45 5 -43M1 -42Q-9 -61 -20 -55Q-7 -50 1 -42',olive)}
</g>
<g id="sunshade">${dot(3,5,17,'#b27147')}${repeat(10,i=>group(0,0,1,i*36,path('M0 0L-5.3 -16Q0 -20 5.3 -16Z',i%2?paper:red)))}${dot(0,0,2,sand)}</g>
<g id="towel">${rect(-7,-16,14,32,blue)}${path('M-7 -12h14M-7 12h14',paper,2)}</g>
<g id="bush">
 ${dot(4,6,19,'#68845a')}${dot(0,0,19,pine)}${dot(-4,-5,15,leaf)}${dot(6,-6,9,olive)}${dot(-8,-11,7,olive)}
</g>
<g id="fan">
 ${repeat(12,i=>group(0,0,1,i*30,path(`M0 0Q-11 -18 3 -${i%2?30:37}Q9 -16 0 0`,i%3===0?pine:leaf)+path('M0 0Q-3 -19 3 -30',olive,2)))}
 ${dot(0,0,4,'#aeb64c')}
</g>
<g id="villa">
 ${rect(-27,-22,61,51,'#829552',2)}${rect(-30,-25,59,48,paper,2)}
 ${rect(-27,-22,53,42,'#e19361')}${path('M-27 -22L-9 -1H10L26 -22Z','#ffba7d')}
 ${path('M26 20L10 -1H-9L-27 20Z',brick)}${path('M26 20V-22L10 -1Z','#bb5536')}
 ${path('M-27 -22L-9 -1H10L26 20M-27 20L-9 -1M10 -1L26 -22','#ffe4ac',1.7)}
 ${rect(-20,-14,6,7,paper)}
</g>
`;
function water(coast,beach=22) {
  return rect(-300,-300,1600,1400,'url(#depth)')+rect(-300,-300,1600,1400,'url(#ripples)')+
    path(coast,'#90e0c3',beach+87,'opacity=".47"')+path(coast,'#a8edca',beach+48,'opacity=".55"')+
    path(coast,paper,beach+24,'opacity=".8"')+path(coast,'#6bc6ae',beach+19)+
    path(coast,paper,beach+10)+path(coast,sand,beach)+path(coast+' V-400 H-400Z','#f4e3b4');
}
const hills=`<g id="hills">
 ${path('M-400 210L-90 160L-4 86L66 104L170 -15L244 51L316 0L357 11L469 -68L630 -15L771 -50L1300 38V-400H-400Z','#759e83')}
 ${path('M-400 250L-34 134L52 175L140 85L216 104L305 48L384 88L442 67L602 32L657 51L800 -12L1300 62V-400H-400Z','#98b283')}
 ${path('M-170 220L37 126L90 142L160 67L213 88L247 37L300 74L358 45L404 104L286 115L221 145L111 196L33 240Z','#658b6d')}
 ${path('M55 176L160 67L137 129L213 88L209 115L249 36L254 82L358 45L328 96L224 119Z','#acb475')}
 ${path('M-80 313L103 237L157 142L254 118L309 78L279 157L182 186L106 292Z','#d4ce86')}
</g>`;

function region(){
  const coast='M-420 915L-61 692Q67 578 141 531Q205 492 235 459Q258 438 298 414Q344 391 375 392Q394 389 403 397Q430 377 453 373Q509 355 540 373L565 393L572 406L612 413L623 392Q604 363 631 331L649 312L660 321L671 312L663 303L682 291L692 300L701 288L696 280Q747 273 815 231L1333 122';
  return water(coast,18)+hills+
    path('M-100 473L226 277L299 312L129 448L18 498Z','url(#grove)')+
    path('M-66 518L122 461L151 495L-34 615Z','url(#crops)')+
    path('M188 277L306 198L366 220L260 291Z','url(#crops)')+
    path('M406 191L445 174L499 249L469 279Z','url(#grove)')+
    path('M641 106L722 69L808 93L797 141L685 150Z','url(#grove)')+
    path('M-81 278Q73 224 155 193T419 102L472 141L281 185L56 306Z','#bac379')+
    road('M-58 584Q68 542 159 441T391 316Q469 308 582 228T887 153',8)+
    road('M-68 467Q102 359 195 296T417 166L517 344M417 166Q502 126 702 250M374 336L418 166L330 -12',4)+
    path('M-60 618Q88 505 133 474Q284 348 386 353Q484 347 520 331Q580 321 600 272Q694 241 834 159',paper,4)+
    cluster([[26,275],[57,258,.8],[109,223],[156,208,.72],[235,204,.68],[294,184,.85],[209,362],[191,379,.66],[117,437],[44,491,.87],[611,113],[682,137,.83],[748,160]],'tree')+
    cluster([[6,432,.79],[128,325,.94],[156,327,.7],[349,264,.7],[312,288],[553,226,.7],[749,181]],'cy')+
    use('village',204,456,.75)+use('village',112,515,.7)+use('village',351,388,.83)+
    use('village',507,340,.82)+use('village',605,378,.7)+use('village',746,240,.74)+
    group(414,139,1,0,
      use('village',-11,-4,1)+rect(-7,-64,21,59,'#cb743e')+rect(-7,-64,13,59,'#f1b265')+
      path('M-11 -64L4 -83L18 -64Z',blue)+path('M-10 -64H16M-10 -41H16',paper,4)+
      rect(-3,-59,6,13,ink,3)+dot(1,-29,6,paper)+use('house',-21,0,.68)+use('house',23,-3,.74))+
    group(700,218,1,0,
      path('M-45 0V-24Q-52 -48 1 -49Q48 -48 42 -23V0Q-1 20 -45 0','#b77040')+
      path('M-45 -25Q-46 -49 1 -49Q48 -48 42 -25Q4 6 -45 -25','#edbb75')+
      path('M-36 -30Q-10 -51 34 -33Q33 -18 4 -19Q-20 -17 -36 -30','#a55833')+
      path('M-32 -25Q-7 -37 29 -26Q-1 -12 -32 -25',sand)+repeat(7,i=>group(-41+i*12,6-(i-3)**2*.9,1,0,arch))+
      path('M-45 -24Q0 3 42 -25',paper,3))+
    group(519,267,1,0,repeat(8,i=>rect(-35+i*10,-[15,33,42,37,18,14,22,18][i],3,[15,33,42,37,18,14,22,18][i],blue))+
      path('M-44 0Q-17 -86 9 -15Q16 -4 24 -19Q41 -34 48 -1',red,5)+
      path('M-33 -34L-19 -46',ink,6)+path('M-32 0H44',blue,3))+
    path('M511 129Q474 87 543 61Q618 37 598 -8',blue,2,'stroke-dasharray="6 8"')+
    group(532,142,1,36,path('M-4 -5Q0 -32 5 -5L7 9L34 23V29L6 21L4 42L14 50L14 54L0 51L-14 54V50L-4 42L-6 21L-34 29V23L-6 9Z',ink))+
    use('boat',406,492,1.05,-5)+use('boat',689,454,.58,5)+use('boat',168,632,.67,-4)+use('gulls',721,355,.9)+use('gulls',264,556,1);
}

function port(){
  const coast='M-405 803L30 595Q97 542 154 536Q205 510 262 448Q281 427 308 413Q317 406 322 414Q337 394 351 398Q368 377 390 381Q410 353 434 359Q460 330 485 335Q501 311 526 316Q547 295 581 299Q599 291 617 294Q631 281 657 282Q687 268 724 287Q785 315 867 260L1310 111';
  return water(coast,29)+hills+
    path('M-100 376L205 171L375 126L225 272Z','url(#crops)')+
    path('M-80 413L109 346L159 403L-36 525Z','url(#grove)')+
    path('M246 315L463 194L433 175L207 264Z','url(#grove)')+
    path('M501 127L606 71L809 34L688 115Z','url(#crops)')+
    path('M-36 533L326 296L478 235L494 154L575 115L680 142L805 98V262L611 265L461 311L289 399L0 564Z','#efc590')+
    road('M-36 421Q195 265 422 137T704 68Q755 81 867 43',10)+
    road('M-49 498L420 254L629 202L848 100M349 -80L507 156L574 290M445 249L598 35',7)+
    path('M381 -50Q441 112 495 152T577 254L607 311','#72bfb0',7)+
    repeat(10,i=>group(29+53*i,560-30*i,1,-29,road('M0 0V-89M-28 -49H32',4)))+
    repeat(7,i=>group(604+36*i,275,1,-13,road('M0 0V-88M-19 -41H22',4)))+
    path('M636 294L654 319L671 311L686 282L663 283Z',blue)+
    path('M624 301L650 331L689 319L696 291M715 293L702 336L659 360',paper,7)+
    path('M614 300L643 338L671 344M694 327L669 338',sand,5)+
    cluster([[44,341,.98],[98,336,.71],[126,274,.8],[207,213,.96],[230,192,.87],[335,150,.9],[439,90],[703,128,.94],[757,112]],'tree')+
    cluster([[185,279],[279,179],[369,181,.74],[390,167],[692,88],[138,463],[354,330,.66],[438,307]],'cy')+
    cluster([[75,520,1.1],[167,464,.91],[203,450,.84],[328,342,.75],[396,324,.8],[458,286,.72],[523,259,.84],[672,179,1],[728,237,.82],[781,217,1],[627,273,.79],[571,285,.96],[524,186,1.29]],'village')+
    use('house',565,174,1.2)+use('house',592,168)+
    group(615,167,1,0,rect(-11,-49,22,48,'#d0783b')+rect(-11,-45,15,44,'#eeb56a')+
      path('M-16 -46L0 -66L16 -46Z',brick)+rect(-6,-40,6,15,ink,4)+rect(4,-40,5,15,ink,4)+use('house',19,6,.83))+
    cluster([[55,542,.76],[122,513,.6],[186,493,.6],[233,443,.72],[379,351,.57],[466,317,.56],[554,291,.56],[744,273,.9]],'palm')+
    route('M303 405Q354 370 415 346Q516 295 611 289')+
    dot(612,289,10,paper)+dot(612,289,6,brick)+
    group(697,339,.83,0,path('M-16 0L-9 -46H8L15 0Z',paper)+path('M-12 -20H11L9 -31H-10Z',brick)+
      rect(-10,-59,19,14,ink)+rect(-6,-56,11,8,sand)+path('M-14 -59L-1 -70L14 -59Z',brick)+path('M-13 -45H12',brick,4))+
    use('boat',598,391,.75)+use('boat',674,307,.33)+use('boat',484,567,1.24,-3)+use('boat',742,508,.68,5)+use('gulls',361,485,1.08)+use('gulls',566,512,.69);
}
// Both map scales use the same roof, pool, entrance and parking court.
const homeScale=.86;
function residentialPlot(){
  // One continuous, faceted block around the pool. Its two wings share
  // a ridge and all their vertices, so there are no overlapping villas.
  const footprint='M-61 -14V-119L-4 -224L103 -297L202 -321H282V-159H210L158 -145L116 -111L82 -60V-14Z';
  const residence=group(6,10,1,0,path(footprint,'#958556'))+
    path(footprint,paper,14)+path(footprint,'#e68860')+
    path('M-61 -14V-119L-4 -224L103 -297L202 -321H282L230 -244L179 -236L111 -211L51 -155L11 -85Z','#ffba7d')+
    path('M11 -85L51 -155L111 -211L179 -236L230 -244L282 -159H210L158 -145L116 -111L82 -60V-14Z',brick)+
    path('M-61 -14L11 -85L82 -14Z','#b84c34')+
    path('M282 -321L230 -244L282 -159Z','#d26741')+
    path('M-61 -14L11 -85L51 -155L111 -211L179 -236L230 -244L282 -321M11 -85L82 -14M230 -244L282 -159M-61 -119L11 -85L82 -60M-4 -224L51 -155L116 -111M103 -297L111 -211L158 -145M202 -321L179 -236L210 -159','#ffe1a9',3.3)+
    path('M-61 -14H82M282 -159H210L158 -145L116 -111L82 -60V-14',paper,5)+
    repeat(5,i=>rect(-55+i*27,-10,21,6,'#ffe9b7'))+
    rect(-38,-112,11,12,paper)+rect(125,-266,13,12,paper)+rect(245,-202,11,12,paper);
  return (
    // Rear court and the entrance on the western street.
    rect(-94,-336,209,127,'#e4ad7e',6)+rect(-105,-83,67,30,paper)+
    repeat(4,i=>group(-69+i*32,-299,1,0,
      rect(-13,-31,26,54,'#f1c48b',3)+rect(-10,-29,20,43,[blue,paper,brick,ink][i],6)+
      rect(-8,-20,16,8,'#65939a',3)+rect(-8,1,16,6,'#65939a',2)))+
    path('M93 9Q93 -146 273 -146H305V6Z','#e7a372')+
    path('M130 -19Q130 -122 267 -122Q283 -122 283 -106V-31Q283 -17 269 -17H140Q130 -17 130 -19Z',paper)+
    path('M139 -25Q139 -113 264 -113Q276 -113 276 -101V-33Q276 -25 267 -25Z','#1a9eaf')+
    path('M147 -26Q147 -104 273 -104V-26Z','#51d4cf')+
    path('M156 -44q10 -4 20 0t21 0m-5 -24q10 -4 20 0t21 0m-6 -21h28m-37 46h29','#c6f5dd',2.4)+
    residence+
    repeat(9,i=>use('bush',321,-312+i*38,.84,i*18))+
    cluster([[303,-35,.82],[-65,-228,.89],[-64,-365,1.09],[230,-363],[65,-354,.79],[-71,-165,.71]],'fan'));
}

// Schematic amenities on the neighbourhood map only, kept upright as the shore turns.
function nearbyServices(){
  const cart=path('M-16 -14H-11L-6 7H12L16 -8H-9',paper,3.3)+
    dot(-4,14,2.8,sand)+dot(10,14,2.8,sand);
  const cutlery=path('M-14 -15V-6Q-14 0 -8 0T-2 -6V-15M-8 -15V16M12 16V-15Q5 -12 5 2H12',paper,3.3);
  const glass=path('M-15 -8H15L0 6ZM0 6V16M-8 16H8',paper,3.1)+
    path('M-8 -3H8L0 4Z',sand)+path('M1 -4L10 -17',paper,2.6)+dot(5,-11,3.6,sand);
  const badge=(x,y,symbol)=>group(x,y,1,0,
    '<circle cy="3" r="29" fill="#103953" opacity=".19"/>'+
    dot(0,0,29,paper)+dot(0,0,26,ink)+symbol);
  return badge(134,248,cutlery)+badge(180,405,cart)+badge(123,491,glass)+
    badge(529,275,glass)+badge(610,91,cutlery);
}

function beach(){
  const coast='M-500 945L-106 673L-23 622L44 599L76 565L160 508L264 445L353 389L463 330L551 296L622 248L733 191L951 84L1390 -184';
  const scale=homeScale/mapZoom;
  const sert=-139*scale, masso=382*scale;
  const lot=(x,y)=>group(x,y,1,0,
    rect(-50,-28,98,57,'#c8cb81',3)+use('villa',-21,0,.7)+use('bush',1,-10,.38)+
    use('villa',24,2,.61)+use('fan',30,-15,.4)+use('bush',-2,16,.47)+use('bush',-41,19,.32));
  const town=group(300,400,1,-30,
    rect(-730,-740,1960,761,'#f3d9a8')+
    rect(-198,-269,137,284,'#aec779')+
    rect(295,-147,135,163,'#acae63')+
    rect(-600,-601,1575,290,'url(#grove)')+
    road('M-720 -308H1000M-720 -178H1000M-720 -77H'+sert+'M'+masso+' -77H1000',9)+
    [-560,-441,-322,-203,273,392,511,630].map(x=>road('M'+x+' -310V26',9)).join('')+
    road('M35 -310V-178',9)+
    road('M'+sert+' -310V26M'+masso+' -310V4',13)+
    [-501,-382,-263,-130,213,332,451,570].map((x,i)=>group(x,0,1,0,
      i===3||i===5 ? row(-36,-9,4,22,'bush',.56)+row(-33,-95,4,21,'bush',.72)+
        row(-40,-63,3,33,'bush',.5)+row(-35,-146,3,29,'bush',.66)+row(-20,-237,3,27,'bush',.84)+
        rect(-29,-208,57,20,paper)+rect(-26,-205,51,14,'#5bc2c3'):
      lot(0,-38)+lot(0,-129)+lot(0,-242))).join('')+
    group(-7,-242,.66,0,lot(0,0))+group(85,-242,.83,0,lot(0,0))+
    path('M201 -567Q110 -378 154 -310V-81Q153 -35 157 6','#71bfb0',7)+
    group(0,0,scale,0,
      rect(-96,-477,434,530,'#a4b96c',5)+rect(-85,-354,405,380,'#c4c87a')+
      use('villa',12,-415,2.1)+use('villa',225,-415,2.1)+residentialPlot()+
      use('fan',-44,26,.67)+use('bush',129,43,.93)+use('bush',315,42,1.33))+
    rect(-670,19,1680,33,sand)+
    repeat(6,i=>group(-491+i*230,0,1,0,
      path('M-27 28Q20 51 9 104L-19 120H68Q23 95 84 54Q107 44 156 44Q197 51 211 27Z',sand)+
      path('M-18 119Q19 130 74 119',paper,18)+path('M-18 119Q19 130 74 119','#b38b58',11)+
      repeat(11,j=>dot(-19+j*9,119+6*Math.sin(j/3),5+j%3,j%2?'#94704f':'#c69763'))+
      use('sunshade',36,62,.67)+use('towel',55,61,.59,12)+use('sunshade',175,63,.54)))+
    rect(-670,19,1680,16,'#fff6df')+
    repeat(38,i=>use('fan',-575+i*30,34,.32,i*32)));
  return water(coast,72)+town+use('gulls',486,444,.68)+use('boat',696,443,1.14,5)+use('boat',441,640,.76,-4)+nearbyServices();
}

function home(){
  // Carrer de Josep Lluís Sert west, Carrer Massó east. Foreground faces the water.
  const coast='M-470 1050L-90 720L176 559L355 464L631 303L960 113L1360 -180';
  const lane='M-64 -68H-104Q-122 -68 -122 -50V62Q-122 75 -109 75H-85Q-73 75 -73 87V166';
  const block=group(300,400,homeScale,-30,
    rect(-620,-809,1750,873,'#d7c79d')+
    rect(-96,-550,434,603,'#a4b96c',5)+rect(-85,-354,405,380,'#c4c87a')+
    rect(-640,-600,457,640,'#a6b765')+rect(426,-684,641,719,'#a6b765')+
    road('M-139 -700V70M382 -539V12',59)+path('M-139 -700V32M382 -530V6','#d3c09d',2,'stroke-dasharray="14 14"')+
    repeat(5,i=>group(-269,-33-i*150,1,0,use('villa',0,0,2.1)+use('bush',-54,17,1.35)+use('fan',54,-47,1)))+
    use('villa',582,-270,4.1)+use('villa',12,-464,3.55)+use('villa',238,-463,3.49)+
    rect(462,-113,157,86,paper,3)+rect(469,-106,143,72,'#46bcbe')+
    row(452,-138,7,33,'bush',.93)+row(431,6,5,64,'fan',.86)+
    residentialPlot()+use('fan',451,-216,1.14)+
    rect(-692,53,1681,64,sand)+rect(-692,53,1681,44,'#e1b080')+rect(-692,59,1681,32,paper)+
    path('M-732 211Q-239 241 11 217T878 221L1111 98L-711 98Z',sand)+
    path('M-732 216Q-239 246 11 222T878 226','#ffefc2',10)+
    path('M-732 232Q-239 262 11 238T878 242',paper,3)+
    path('M-105 271q45 8 88 -2t76 -9m65 7q90 -24 131 -11t140 -4m-302 57q49 -3 102 -16m30 7q114 -9 169 -3','#d8f6df',4,'opacity=".7"')+
    route(lane,6)+dot(-64,-68,7,paper)+dot(-64,-68,4,brick)+dot(-73,166,11,paper)+dot(-73,166,7,brick)+
    cluster([[-220,113],[-44,26,.67],[13,111,.79],[190,110,.75],[359,113,.91],[505,112,1.12]],'fan')+
    cluster([[-324,113,1.5],[-293,112],[-276,113],[-146,110,1.16],[129,43,.93],[232,106,.9],[250,108,.8],[262,105],[315,42,1.33],[582,111,1.45]],'bush')+
    cluster([[-146,168,.91],[132,180],[342,153,1.09],[401,176,.85],[523,147,1.04]],'sunshade')+
    cluster([[-118,169,.91,12],[162,181,1,-8],[371,160,1,9],[427,177,.9,12],[550,151,1,-5]],'towel'));
  return water(coast,242)+block+use('gulls',662,548,1.12);
}

export const scenes={costa:region,cambrils:port,ardiaca:beach,perla:home};
export function drawMap(name){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1400" viewBox="-300 -300 1600 1400" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${scenes[name]()}</svg>`;
}
