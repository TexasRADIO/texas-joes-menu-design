const wineGroups=[
 ['White', [['Inzolia Organic Na.Ti.Vo.','Terre Siciliane · 2023 · 12.5%','9','36'],['Featherdrop Sauvignon Blanc','Marlborough, New Zealand · 2023 · 12%','—','40']]],
 ['Red', [['Grenache Merlot Roc d’Opale','2023 · 13%','8','28'],['Primitivo Sforza','IGT Puglia · 2022 · 13%','10','42'],['Malbec Finca La Colonia','Argentina · 2024 · 13%','11','45']]]
];
const sodas=[['Coca-Cola','4','Classic, Zero or Diet'],['A&W root beer','4.50'],['Fresh lemonade','5','Ye Olde Recipe'],['Ting grapefruit soda','4'],['Old Jamaican ginger beer','4'],['Virgin Mai Tai','5','Contains almonds and coconut.'],['Zero Gimlet','8','0% Tanqueray, lime, gomme.']];
const drinks=[
['El Rayo Cadillac Margarita','12 / 45','Classic'],['Spicy pink grapefruit Margarita','13 / 45'],['Spicy Classic Margarita','12'],['Coconut Margarita','13'],['Mezcal Margarita','15 / 50','Ojo de Dios, lime, Cointreau, <span class="accented-word">Taj<span class="accent acute">í</span>n</span> rim.'],['Remember the Alamule','12 / 40','Tito’s vodka, lime, Angostura, ginger, pineapple.'],['Lynchburg Lemonade','12 / 35','Hard lemonade with Jack Daniel’s.'],['Mexpresso Martini','12','Cazcabel Coffee Tequila, cold brew.'],['Mai Tai','15','Havana 3 Year & Gold, almond, lime, Cointreau, <span class="accented-word">pi<span class="accent tilde">ñ</span>a</span>.'],['Oaxacan Negroni','14','Ojo de Dios mezcal, Campari, Antica Formula.'],['Classic Negroni','12'],['Peach Bourbon Sour','15','Four Roses, peach, lemon, foam.'],['Michelada','8.50','<span class="accented-word">Pac<span class="accent acute">í</span>fico</span> or 0% Corona, spices, tomato, lime, Maggi.'],['Pickle Backs','7','House pickle juice, Four Roses Bourbon.']];
const row=(n,p,d='')=>`<div class="entry"><div class="entryline"><span>${n}</span><i></i><b>${p}</b></div>${d?`<div class="detail">${d}</div>`:''}</div>`;
const group=(title,rows)=>title==='TACOS'
  ? `<section class="tacos-section"><h2 class="tacos-title">${title}</h2><div class="taco-grid">${rows.join('')}</div></section>`
  : `<section><h2>${title}</h2>${rows.join('')}</section>`;
const footer='<footer>Tell us about allergies or intolerances before ordering. Discretionary service charge 12.5%.<br>Prices include VAT. TEXAS-JOES.COM · 8–9 SNOWSFIELDS · LONDON SE1</footer>';
const header=()=>`<header class="panorama"><img src="skyline-fine.png" alt="London skyline with cowboy on horseback"><h1>Big Smoke<br>Signal</h1></header>`;
document.body.innerHTML='' +
`<main class="page food"><div class="smoke-front"><img src="skyline-fine.png" alt="London skyline with cowboy on horseback"><svg class="pasture-lane" viewBox="0 0 1450 110" aria-hidden="true" fill="none" stroke="#635847" stroke-linecap="round">
  <g stroke-width="1.1">
    <path d="M1092 28 Q1048 27 999 35 T913 44 M895 46 Q855 48 823 57 T738 75"/>
    <path d="M1051 21 Q1023 22 992 27 M973 30 Q930 36 887 36 T800 46 Q761 56 724 59"/>
    <path d="M1320 50 Q1340 49 1360 51 T1419 53"/>
  </g>
  <g stroke-width=".85"><path d="M938 24l13-2m8-1 8-1m-163 44 18-4m4 0 9-2m-86 4 12-3"/></g>
</svg><svg class="bbq-bookplate" viewBox="0 0 440 242" role="img" aria-labelledby="plate-title plate-description">
<title id="plate-title">Big Smoke Signal · Barbeque from the smoker</title>
<desc id="plate-description">Slow Smoked over English Oak. Served with slaw, pickles and sauce on the side. White bread available on request.</desc>
<defs>
  <path id="plate-arch" d="M25 66 Q220 10 415 66"/>
  <g id="oak-leaf" fill="#f4eedf" stroke="#704d38" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 0 Q4 -4 9 -4 Q7 -10 12 -9 Q15 -9 16 -6 Q15 -15 20 -13 Q23 -12 23 -9 Q24 -17 29 -14 Q31 -12 29 -9 Q37 -13 38 -9 Q38 -5 33 -3 Q40 -2 37 1 Q34 4 28 2 Q31 7 26 7 Q22 7 19 4 Q20 9 15 8 Q10 7 9 4 Q4 4 0 0Z"/>
    <path d="M-4 2 Q14 -2 32 -8 M12 -2L12 -5 M20 -4L24 1"/>
  </g>
</defs>
<path fill="#f4eedf" d="M-9 34 Q46 43 88 24 Q155 -6 220 2 Q286 -6 353 23 Q386 37 427 36 C413 50 410 66 417 84 Q435 117 418 148 Q408 170 418 200 Q382 199 354 214 Q308 238 250 229 Q231 226 220 239 Q207 226 190 229 Q133 238 86 214 Q54 199 14 200 Q25 161 12 140 Q0 119 13 91 Q26 64 -9 34Z"/>
<g fill="none" stroke="#765a45" stroke-linecap="round">
  <path d="M29 43 Q57 42 93 26 Q145 3 190 8 M250 8 Q301 4 348 26 Q383 43 406 42 M113 213 Q149 225 189 220 Q207 217 220 229 Q233 217 251 220 Q291 225 327 213"/>
</g>
<g text-anchor="middle" fill="#29231e">
  <text font-family="Rodeo" font-size="20" letter-spacing="1"><textPath href="#plate-arch" startOffset="50%" textLength="302" lengthAdjust="spacingAndGlyphs">Big Smoke Signal</textPath></text>
  <text x="220" y="113" font-family="PeyoteSerif" font-size="75" fill="#62382c" textLength="355" lengthAdjust="spacingAndGlyphs">BARBEQUE</text>
  <text x="220" y="138" font-family="Picnic" font-size="15" letter-spacing="2.4">FROM THE SMOKER</text>
  <text x="220" y="166" font-family="Plumber" font-size="22" fill="#62382c">Slow Smoked over English Oak</text>
  <text x="220" y="193" font-family="Plumber" font-size="15">Served with slaw, pickles and sauce on the side.</text>
  <text x="220" y="210" font-family="Plumber" font-size="15">White bread available on request.</text>
</g>
<use href="#oak-leaf" transform="translate(20 159) scale(.83)"/><use href="#oak-leaf" transform="translate(420 159) scale(-.83 .83)"/>
</svg></div><div class="smokehouse" role="group" aria-label="Barbeque cuts">
<div class="cut-lineup"><svg class="pasture" viewBox="0 0 1100 18" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#655746" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1.25" d="M1 5 Q38 2 75 4 T151 5 Q190 8 242 8 T327 5 Q380 1 428 4 T502 7 Q551 10 600 6 T665 4 Q706 2 746 5 T819 8 Q860 10 909 6 T992 5 Q1044 9 1098 5"/><path stroke-width=".8" d="M20 9q12-2 24-1m94 1 16 1m153 1q13-3 27-3m185 4 17 0m181-5 12 1m119 6 16-1m174-2 17 0M164 6l-3-3m4 3 2-4m353 6-3-3m3 3 3-5m347 5-3-4m4 4 2-3"/></g></svg>${[
 ['Beef','10 566 914 669','M10 566H220V619H365V608H930V1236H10Z',[['Brisket','25'],['Tri-tip','20'],['Short rib','30']]],
 ['Pork','64 177 710 435','M64 177H774V607H239V562H64Z',[['Shoulder','16'],['Rib','19']]],
 ['Mutton','782 42 401 426','M782 42H1183V468H782Z',[['Shoulder','22']]],
 ['Chicken','1275 121 266 427','M1275 121H1541V548H1275Z',[['Thighs','14'],['Jumbo wings','14']]]
].map(([kind,box,mask,items])=>`<div class="board-family board-${kind.toLowerCase()}"><h3>${kind}</h3><div class="board-body"><svg viewBox="${box}" preserveAspectRatio="xMidYMax" aria-hidden="true"><defs><clipPath id="cut-${kind}"><path d="${mask}"/></clipPath></defs><image href="animals.jpg" width="1754" height="1240" clip-path="url(#cut-${kind})"/></svg><div class="board-offerings">${items.map(item=>row(...item)).join('')}</div></div></div>`).join('')}</div>
</div><div class="taco-feature">
  <div class="tejas-pair" role="group" aria-labelledby="tejas-title">
    <h2 id="tejas-title" aria-label="Tacos of Tejas"><svg viewBox="0 0 690 69" aria-hidden="true"><g font-family="PeyoteSerif" font-size="76" fill="currentColor"><text x="5" y="57" textLength="300" lengthAdjust="spacingAndGlyphs">TACOS</text><text x="376" y="57" textLength="308" lengthAdjust="spacingAndGlyphs">TEJAS</text></g><g transform="rotate(-7 341 38)"><path d="M318 24 Q341 21 364 23 M319 51 Q341 50 363 48" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="341" y="44" text-anchor="middle" font-family="Georgia" font-size="29" font-style="italic">of</text></g></svg></h2>
    <div class="tejas-dishes"><em class="versus">vs.</em>
      <div><h3>Suadero <b>16</b></h3><p>Brisket confit in our signature blend of Mexican chillies. Finished with onion, coriander and guajillo salsa.</p></div>
      <div><h3>Birria <b>14</b></h3><p>Smoked chicken with guajillo and chipotle, folded into a flour tortilla with two cheeses. Lime and dipping jus on the side.</p></div>
    </div>
  </div>
  <div class="veg-taco" role="group" aria-labelledby="veg-title">
    
    <h3 id="veg-title">Smoked Celeriac <b>12</b></h3><p>Crisp panko crumb with gochujang mayonnaise and pickled shimeji mushrooms.</p>
  </div>
</div>
<div class="lower"><strong class="sides-heading">Sides</strong><div class="chili-ad"><svg class="red-bill" style="mix-blend-mode:multiply" viewBox="0 0 252 159" role="img" aria-label="Texas Red. The national dish of Texas. 100% brisket chili, £10.">
<defs>
<path id="red-arch" d="M70 33 Q158 3 247 32"/>
<clipPath id="single-ristra"><path d="M210 33 L232 32 225 64 225 117 238 141 251 145 Q272 132 284 159 L297 184 336 183 343 193 321 205 308 208 332 248 336 259 323 263 352 271 354 281 323 282 360 331 363 342 342 344 328 339 365 379 365 388 353 390 341 388 367 433 369 445 354 445 340 440 375 472 372 485 349 480 335 474 364 526 366 541 349 540 333 531 364 573 365 588 347 589 339 585 364 626 365 633 347 636 333 631 362 663 364 677 345 678 335 676 350 715 351 731 330 725 307 711 337 766 340 781 326 782 302 766 317 807 319 824 298 818 284 806 303 849 309 874 298 874 274 855 286 906 281 920 259 912 235 882 227 915 163 934 104 895 48 860 48 231 70 228 92 204 119 182 146 157 166 133 180 128 196 138 211 116 211 65Z"/></clipPath></defs>
<svg x="0" y="0" width="67" height="158" viewBox="47 28 330 905"><image href="ristra-engraving.jpg" width="1024" height="1024" clip-path="url(#single-ristra)"/></svg><g text-anchor="middle"><text fill="#332820" font-family="Plumber" font-size="15" font-variant-ligatures="none"><textPath href="#red-arch" startOffset="50%" textLength="158" lengthAdjust="spacingAndGlyphs">The national dish of Texas</textPath></text>
<text x="158" y="67" fill="#61392d" font-family="PeyoteSerif" font-size="46" textLength="164" lengthAdjust="spacingAndGlyphs">TEXAS</text>
<text x="158" y="111" fill="#61392d" font-family="Cosmic" font-size="53" textLength="130" lengthAdjust="spacingAndGlyphs">RED</text>
<text x="158" y="133" font-size="17" font-family="Plumber"><tspan font-family="Magic">100%</tspan> brisket chili</text>
<text x="158" y="154" font-family="Magic" font-size="19">10</text></g>
<path d="M101 150q20-1 36-1m41 0q18 0 38 1" fill="none" stroke="#75523e" stroke-width="1.25"/></svg></div><div class="side-list"><div>${[['Chili mac','10'],['House-made hot beef sausage','10'],['Mac & cheese','8'],['Frito pie','8'],['Pit beans / veg beans','8 / 4'],['<span class="accented-word">Jalape<span class="accent tilde">ñ</span>o</span> cornbread','6'],['Bone marrow','8','Confit garlic.'],['Potato salad','5'],['Wedge lettuce','6','Bacon, ranch.'],['Fries','5','Add brisket chili 4 / cheese 2.']].map(x=>row(...x)).join('')}</div></div><div class="pecan-bill"><svg viewBox="0 0 258 178" role="img" aria-label="Dessert: pecan pie with Texas pecans, £9"><image href="texas-pecans.jpg" x="0" y="7" width="140" height="168"/><g transform="rotate(-6 184 89)" fill="currentColor"><text x="140" y="40" font-family="Picnic" font-size="18" letter-spacing="1">Dessert</text><text x="133" y="75" font-family="Cosmic" font-size="33">PECAN</text><text x="123" y="123" font-family="Cosmic" font-size="59">PIE</text><path d="M132 134 Q151 132 167 133 M201 133 Q218 132 237 130" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="183" y="142" text-anchor="middle" font-family="Magic" font-size="24">9</text></g></svg></div></div>${footer}<div class="corner-brand"><img src="heritage-logo.png" alt="Texas Joe’s heritage logo"></div></main>`+
`<main class="page bar"><div class="bar-top"><section>
<h2>Beers</h2><aside class="original-ad" aria-label="Lone Star Long Necks, The National Beer of Texas, £7">
<svg viewBox="0 0 350 124" role="img" aria-label="Goin’ Places! Clear across London!">
<defs><clipPath id="clear-space"><path d="M580 423H925V1248H50V752H305L360 711L410 690L498 624L540 535Z"/></clipPath><clipPath id="tagline"><path d="M35 482H270V535H657V628H35Z"/></clipPath></defs>
<svg x="0" y="12" width="99" height="105" viewBox="48 422 877 826"><image href="armadillo-detail.jpg" width="979" height="1280" clip-path="url(#clear-space)"/></svg>
<g transform="translate(102 2) scale(.96)"><svg x="0" y="0" width="238" height="54.46" viewBox="43 40 625 143"><image href="going-places.jpg" width="700" height="665"/></svg>
<svg x="0" y="68" width="257" height="54.64" viewBox="60 493 588 125"><image href="going-places.jpg" width="700" height="665" clip-path="url(#tagline)"/></svg>
<text x="25" y="69" font-family="Plumber" font-size="22" textLength="90" lengthAdjust="spacingAndGlyphs">Lone Star</text><text x="120" y="69" font-family="Plumber" font-size="22" textLength="97" lengthAdjust="spacingAndGlyphs">Longnecks</text>
<text x="45" y="86" font-family="Picnic" font-size="16" textLength="172" lengthAdjust="spacingAndGlyphs">The National Beer of Texas</text>
</g><text x="350" y="68" text-anchor="end" font-family="Magic" font-size="19">7</text>
</svg></aside><div class="box split beers-grid"><div><h3>ON DRAUGHT · PINT <small>HALF PINTS AVAILABLE</small></h3>${row('Helles lager · 4.4%','8','Lost and Grounded')}${row('Wanna Go to the Sun · 4.6%','8','Lost and Grounded · Pale ale')}${row('Texas Whistle · 4.4%','8','Mondo')}<p class="detail">Ask about our guest tap.</p></div><div><h3>LONG NECKS</h3>${[['<span class="accented-word">Pac<span class="accent acute">í</span>fico</span> · 4.5%','6'],['Miller Genuine Draft · 4.7%','6'],['Kernel Seasonal IPA · Ask for ABV','8'],['Aspall Suffolk Cyder · 5.5%','7'],['Lucky Saint · 0.5%','6'],['Corona · 0%','5']].map(x=>row(...x)).join('')}</div></div>
</section><section class="cocktail-room"><div class="cocktail-head"><h2>Cocktails</h2><p>Single / pitcher<br>where shown</p></div><div class="rita"><div class="margarita-mark"><svg viewBox="0 0 112 62" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
<g transform="rotate(-7 54 34)"><path d="M16 15 Q44 10 84 16 Q76 32 54 38 L54 52 Q56 55 68 57 Q55 61 37 57 Q49 54 50 52 L50 38 Q25 32 16 15Z"/><path d="M17 16 Q49 22 83 16 M22 21 Q49 25 78 21 M29 25 Q34 29 41 31 M38 27l5 3 M52 40l0 10"/>
<path fill="#f4eedf" d="M69 14 A13 13 0 1 1 87 21 L79 11Z"/><path d="M73 12a9 9 0 0 1 14 5 M79 11l3-7m-3 7 7-3"/></g></svg><h3>Margaritas</h3></div><div>${drinks.slice(0,5).map(([name,price,desc])=>row(name.replace(/ Margarita$/i,''),price,desc)).join('')}</div></div><div class="mixed">${[drinks.slice(5,9),drinks.slice(9)].map(col=>`<div>${col.map(x=>row(...x)).join('')}</div>`).join('')}</div></section></div><div class="bar-bottom"><section class="wine-card"><h2 class="bottle-heading"><svg viewBox="0 0 80 220" role="img" aria-label="Wine"><path fill="currentColor" d="M31 3 Q40 1 49 3 L49 10 48 12 49 49 Q49 58 59 66 Q70 73 70 85 L71 204 Q71 214 64 215 Q41 218 16 215 Q10 214 10 207 L11 84 Q11 74 21 66 Q31 57 31 49 L32 12 30 10Z"/><g fill="none" stroke="#f4eedf"><path d="M33 8h13 M33 13h13 M36 19l-1 29q0 13-9 19 M16 84q0-6 5-10 M16 203q-1 7 6 7h35"/><path stroke-width="2" d="M17 87q22-3 47 0 M17 196q22 3 47 0"/></g><text transform="translate(55 189) rotate(-90)" fill="#f4eedf" font-family="Cosmic" font-size="41" textLength="96" lengthAdjust="spacingAndGlyphs">WINE</text></svg></h2><table class="wine-table"><thead><tr><th colspan="2"><small>125 ml available</small></th><th scope="col">175 ml</th><th scope="col">Bottle</th></tr></thead>${wineGroups.map(([type,lines])=>`<tbody>${lines.map(([name,detail,glass,bottle],i)=>`<tr>${i===0?`<th class="wine-kind" scope="rowgroup" rowspan="${lines.length}">${type}</th>`:''}<th class="wine-name" scope="row">${name}<small>${detail}</small></th><td>${glass}</td><td>${bottle}</td></tr>`).join('')}</tbody>`).join('')}</table></section><section class="fountain"><div class="fizz"><h2>Soda Pop</h2><div>${sodas.slice(0,5).map(x=>row(...x)).join('')}</div></div><div class="zero"><h2>Alcohol-free</h2>${sodas.slice(5).map(x=>row(...x)).join('')}<aside class="allergy-access"><img src="allergy-finder-qr.png" alt="QR code for Texas Joe’s Allergy Finder"><div><strong>ALLERGY FINDER</strong><span>SCAN BEFORE ORDERING</span></div></aside></div></section></div>${footer}<div class="corner-brand"><img src="heritage-logo.png" alt="Texas Joe’s heritage logo"></div></main>`;

// Give every in-copy figure the house numeral face, including ranges and ABVs.
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const copyNodes = [];
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (/\d/.test(node.data) && !node.parentElement.closest('svg')) copyNodes.push(node);
}
for (const node of copyNodes) {
  const parts = node.data.split(/(±?\d+(?:[.–]\d+)*%?)/g);
  const fragment = document.createDocumentFragment();
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 0) fragment.append(part);
    else {
      const figure = document.createElement('span');
      figure.className = 'house-figure';
      figure.textContent = part;
      fragment.append(figure);
    }
  }
  node.replaceWith(fragment);
}

// Page-specific proofing without changing the two-page print master.
const previewPage=new URLSearchParams(location.search).get('page');
if(previewPage==='food') document.querySelector('.bar')?.remove();
if(previewPage==='drinks') document.querySelector('.food')?.remove();
