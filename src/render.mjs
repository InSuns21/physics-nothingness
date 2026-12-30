import {massiveAnimation} from './physics/massive-spring.mjs';
import {slackAnimation} from './physics/slack-cords.mjs';
import {freeWedgeAnimation} from './physics/free-wedge.mjs';
import {wedgeAnimation as wedgeSupportAnimation} from './physics/wedge-support.mjs';
import {stringsAnimation} from './physics/two-string-circle.mjs';
import {loadingAnimation} from './physics/mass-loading.mjs';
import {cellAnimation} from './physics/cell-array.mjs';
import {hemisphereAnimation} from './physics/hemisphere-release.mjs';
import {fluxMeasurementAnimation} from './physics/concentric-flux.mjs';
import {accelPendAnimation} from './physics/accelerating-pendulum.mjs';
import {inclineAnimation} from './physics/incline-spring.mjs';
import {rotatingAnimation} from './physics/rotating-spring.mjs';
import {plateAnimation} from './physics/plate-release.mjs';
import {treeAnimation} from './physics/resistor-tree.mjs';
import {radialAnimation} from './physics/radial-pull.mjs';
import {extraMathBody} from './extra-math.mjs';
import {mutualAnimation} from './physics/mutual-induction.mjs';
import {photoChargeAnimation} from './physics/photo-charge.mjs';
import {gasSpringAnimation} from './physics/gas-spring.mjs';
import {meanFreeAnimation} from './physics/mean-free-path.mjs';
import {dualAnimation} from './physics/dual-source-pressure.mjs';
import {coincidenceAnimation} from './physics/shm-coincidence.mjs';
import {inclineAnimation as projectileInclineAnimation} from './physics/inclined-projectile.mjs';
import {fieldAnimation} from './physics/field-cycle-impulse.mjs';
import {binaryAnimation} from './physics/binary-star-orbit.mjs';
import {kundtAnimation} from './physics/kundt-tube.mjs';
import {connectedAnimation} from './physics/connected-vessels.mjs';
import {hotAirAnimation} from './physics/hot-air-support.mjs';
import {calorimetryAnimation} from './physics/circuit-calorimetry.mjs';
import {lossAnimation} from './physics/heat-loss-calorimetry.mjs';
import {slabAnimation} from './physics/charged-slab.mjs';
import {comparisonAnimation} from './physics/heat-capacity-comparison.mjs';
import {bankedAnimation} from './physics/banked-support.mjs';
import {membraneAnimation} from './physics/selective-membrane.mjs';
import {mixtureAnimation} from './physics/gas-mixture.mjs';
import {layerAnimation} from './physics/atmosphere-layers.mjs';
import {cycleAnimation} from './physics/rectangular-cycle.mjs';
import {vtAnimation} from './physics/vt-triangle-cycle.mjs';
import {powerAnimation} from './physics/load-power.mjs';
import {rodAnimation as rodWallAnimation} from './physics/rod-wall-limit.mjs';
import {bentAnimation} from './physics/bent-rod.mjs';
import {springDampingAnimation} from './physics/spring-magnetic-damping.mjs';
import {thermoOpticAnimation} from './physics/thermo-optic-fringes.mjs';
import {resonanceAnimation} from './physics/thermal-resonance.mjs';
import {bounceAnimation} from './physics/bounce-timing.mjs';
import {tunnelAnimation} from './physics/gravity-tunnel.mjs';
import {staircaseAnimation} from './physics/staircase-projectile.mjs';
import {twoBallAnimation} from './physics/two-ball-rebound.mjs';
import {iceAnimation} from './physics/ice-calorimetry.mjs';
import {lcAnimation} from './physics/lc-partition.mjs';
import {packetAnimation} from './physics/string-packets.mjs';
import {circularAnimation} from './physics/circular-flux.mjs';
import {slitAnimation} from './physics/single-slit.mjs';
import {concaveAnimation} from './physics/concave-mirror.mjs';
import {depthAnimation} from './physics/apparent-depth.mjs';
import {vesselAnimation} from './physics/inverted-vessel.mjs';
import {coilTransitAnimation} from './physics/coil-transit.mjs';
import {steppedAnimation} from './physics/stepped-float.mjs';
import {twoLensAnimation} from './physics/two-lens.mjs';
import {defocusAnimation} from './physics/defocus-circle.mjs';
import {orbitAnimation} from './physics/orbit-shift.mjs';
import {springDropAnimation} from './physics/spring-drop.mjs';
import {maskAnimation} from './physics/slit-masks.mjs';
import {balanceAnimation} from './physics/balance-calibration.mjs';
import {releaseAnimation} from './physics/pendulum-release.mjs';
import {ringAnimation} from './physics/newton-rings.mjs';
import {mirrorAnimation} from './physics/mirror-fringes.mjs';
import {pressureAnimation} from './physics/radiation-pressure.mjs';
import {gratingAnimation} from './physics/grating-screen.mjs';
import {dielectricAnimation} from './physics/dielectric-configurations.mjs';
import {overlapAnimation} from './physics/capacitor-overlap.mjs';
import {wedgeAnimation} from './physics/wedge-fringes.mjs';
import {xrayAnimation} from './physics/xray-spectrum.mjs';
import {rainbowAnimation} from './physics/rainbow-ray.mjs';
import {floatAnimation} from './physics/accelerating-float.mjs';
import {latitudeAnimation} from './physics/latitude-plumb.mjs';
import {hallAnimation} from './physics/hall-plate.mjs';
import {rectifierAnimation} from './physics/rectifier-wave.mjs';
import {pistonAnimation} from './physics/two-gas-piston.mjs';
import {prismAnimation} from './physics/prism-deviation.mjs';
import {photoAnimation} from './physics/photoelectron-filter.mjs';
import {chargeAnimation} from './physics/em-002.mjs';
import {sectorAnimation} from './physics/sector-flux.mjs';
import {loopAnimation} from './physics/flux-loop.mjs';
import {reversalAnimation} from './physics/electric-reversal.mjs';
import {contactGraphic,contactAnimation} from './physics/resistor-contacts.mjs';
import {imagingAnimation} from './physics/fringe-imaging.mjs';
import {passAnimation} from './physics/doppler-pass.mjs';
import {pulleyAnimation} from './physics/movable-pulley.mjs';
import {pulseAnimation} from './physics/accelerating-pulse-source.mjs';
import {windAnimation} from './physics/wind-pulse-transit.mjs';
import {receiverAnimation} from './physics/oscillating-receiver.mjs';
import {equilibriumAnimation} from './physics/point-charge-equilibrium.mjs';
import {cyclotronAnimation} from './physics/cyclotron-count.mjs';
import {wireAnimation} from './physics/parallel-wire-field.mjs';
import {loadAnimation} from './physics/dc-load-line.mjs';
import {phaseAnimation} from './physics/phase-sensor-wave.mjs';
import {bridgeAnimation} from './physics/dual-null-bridge.mjs';
import {transmissionAnimation} from './physics/transformer-transmission.mjs';
import {weighAnimation} from './physics/weigh-immersion.mjs';
import {inclineScaleAnimation} from './physics/incline-scale.mjs';
import {eddyTubeAnimation} from './physics/eddy-tube.mjs';
import {ropeAnimation} from './physics/rope-over-edge.mjs';
import {helixAnimation as frictionHelixAnimation} from './physics/helical-friction.mjs';
import {wallAnimation} from './physics/orthogonal-wall.mjs';
import {floatingAnimation} from './physics/floating-plate.mjs';
import {rlcAnimation} from './physics/rlc-half-power.mjs';
import {katankotonAnimation} from './physics/katankoton.mjs';
import {diskAnimation} from './physics/disk-balance.mjs';
import {diffractionAnimation} from './physics/electron-diffraction.mjs';
import {layeredAnimation} from './physics/layered-refraction.mjs';
import {waterAnimation} from './physics/water-wave-fronts.mjs';
import {circularWaveAnimation} from './physics/circular-wave-interference.mjs';
import {crossedAnimation} from './physics/crossed-plane-waves.mjs';
import {cartGraphic,cartAnimation} from './physics/immersed-cart.mjs';
import {polarizerAnimation} from './physics/polarizer-angle.mjs';
import {waterCartAnimation} from './physics/water-cart.mjs';
import {coneAnimation} from './physics/cone-motion.mjs';
import {gradientAnimation} from './physics/mec-013.mjs';
import {betaThresholdAnimation} from './physics/beta-threshold.mjs';
import {recoilAnimation} from './physics/elastic-recoil.mjs';
import {photonRecoilAnimation} from './physics/photon-recoil.mjs';
import {twoBodyDecayAnimation} from './physics/two-body-decay.mjs';
import {comptonAnimation} from './physics/compton-scattering.mjs';
import {oilAnimation} from './physics/oil-drop.mjs';
import {photonArrivalAnimation} from './physics/photon-arrival.mjs';
import {decayAnimation} from './physics/mixed-decay.mjs';
import {braggAnimation} from './physics/bragg-reflection.mjs';
import {pipeAnimation as closedPipeAnimation} from './physics/closed-pipe-modes.mjs';
import {modeAnimation} from './physics/string-modes.mjs';
import {ratioAnimation} from './physics/electron-em-ratio.mjs';
import {helixAnimation} from './physics/helical-particle.mjs';
import {cascadeAnimation} from './physics/hydrogen-cascade.mjs';
import {rodAnimation} from './physics/em-008.mjs';
import {turntableAnimation} from './physics/mec-012.mjs';
import {slidingAnimation} from './physics/sliding-load.mjs';
import {thermalSvg,thermalOutput} from './physics/thermal-compression.mjs';
import {beatAnimation} from './physics/reflection-beat.mjs';
import {seriesAnimation} from './physics/series-impulse.mjs';
import {pipeAnimation} from './physics/doppler-pipe.mjs';
import {vaporAnimation} from './physics/vapor-transfer.mjs';
import {settlingAnimation} from './physics/settling-drag.mjs';
import {categories,formulaCategories,levels,cardTypes,difficultyLabels} from './schema.mjs';
import {fromMeasurements,stateAt} from './physics/shm.mjs';
import {G,cartGeometry,cartSpring,graphPoint,curve,markers} from './physics/shm-geometry.mjs';
function esc(v){return String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}

// Content HTML contains TeX text nodes. Prevent raw comparison signs from
// being consumed as HTML tags before MathJax can see the formula.
// Existing entities and markup outside complete math spans remain unchanged.
function protectMathHtml(html){return html.replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g,tex=>tex.replaceAll('<','&lt;').replaceAll('>','&gt;'))}

function json(v){return JSON.stringify(v).replaceAll('<','\\u003c')}

const brandNameHtml = '<span class="kyomu-brand-prefix">きょむ</span>物理演習';

function layout({title,body,base='',toc='',className=''}){return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)} | きょむ物理演習</title><link rel="stylesheet" href="${base}assets/styles.css"><script defer src="${base}assets/mathjax-config.js"></script><script defer src="${base}assets/mathjax/tex-chtml.js"></script><script type="module" src="${base}assets/site.mjs"></script></head>
<body class="${className}"><a class="skip" href="#main">本文へ</a><header class="site-header"><div class="header-inner"><a class="brand" href="${base}index.html">${brandNameHtml}</a><nav aria-label="共通ナビ"><a href="${base}problems.html">問題一覧</a><a href="${base}formulas.html">公式集</a><a href="${base}extra.html">番外編</a><a href="${base}about.html">はじめに</a></nav></div></header><div class="${toc?'page with-toc':'page'}">${toc}<main id="main">${body}</main></div></body></html>`}

function tocHtml(items,{label='ページ目次'}={}){return `<aside class="toc-wrap"><details class="toc" open><summary>目次</summary><nav aria-label="${esc(label)}"><ol>${items.map(i=>i.group?`<li class="toc-group">${esc(i.label)}</li>`:`<li class="${i.sub?'sub':''}"><a href="${esc(i.href??('#'+i.id))}">${esc(i.label)}</a></li>`).join('')}</ol></nav></details></aside>`}

function cartMarkup(center,animated=false){const c=cartGeometry(0);return `<g data-shm-cart${animated?' data-cart':''} transform="translate(${center} 0)"><rect data-shm-body x="${c.left}" y="${c.bodyTop}" width="${c.right-c.left}" height="${c.bodyBottom-c.bodyTop}" rx="3" class="cart"/>${c.wheelXs.map(x=>`<circle data-shm-wheel cx="${x}" cy="${c.wheelY}" r="${c.wheelR}" class="wheel"/>`).join('')}<circle cy="${c.springY}" r="3" fill="#222"/></g>`}
function problemDiagram(p){if(p.diagram.svg)return p.diagram.svg;if(p.diagram.kind==='resistor-contacts')return contactGraphic(p.animation.params);if(p.diagram.kind==='immersed-cart')return cartGraphic(p.animation.params);const center=430,gateX=350,axis=159,c=cartGeometry(center);return `<svg viewBox="0 0 560 205" role="img" aria-label="左壁に固定されたばね、水平レールに接する車輪、原点と検出位置、台車中心の初期位置"><path d="M${G.wall} 35V${G.rail}" class="line"/><line data-shm-rail x1="${G.wall}" y1="${G.rail}" x2="520" y2="${G.rail}" class="line"/><path d="M${G.origin} 35V${axis}M${gateX} 35V${axis}" class="gate"/><path data-shm-spring d="${cartSpring(center)}" class="line"/><g class="label" text-anchor="middle"><text x="${G.origin}" y="25">検出器1</text><text x="${gateX}" y="25">検出器2</text></g>${cartMarkup(center)}<path d="M${center} ${c.bodyBottom}V${axis}" class="gate"/><path d="M${G.origin} 153V165M${gateX} 153V165M${center} 153V165M${G.origin} ${axis}H520l-8-5m8 5-8 5" class="line thin"/><g class="label" text-anchor="middle"><text x="${G.origin}" y="185">0</text><text x="${gateX}" y="185">d</text><text x="${center}" y="185">A</text><text x="529" y="163">x</text><text x="${center}" y="52">m</text><text x="145" y="65">k</text></g></svg>`}

function thermalAnimation(a){return `<section class="animation" data-animation="${esc(json(a.params))}" data-animation-kind="thermal-compression" aria-label="等温圧縮の解説アニメーション"><h4>ピストン位置と圧縮仕事</h4><p>${esc(a.learningGoal)}</p><figure>${thermalSvg(a.params)}<figcaption>${esc(a.caption)}</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">圧縮の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">${esc(thermalOutput(a.params,0))}</output></section>`}
function animation(p){if(p.animation.kind==='massive-spring')return massiveAnimation(p.animation);if(p.animation.kind==='hall-plate')return hallAnimation(p.animation);if(p.animation.kind==='slack-cords')return slackAnimation(p.animation);if(p.animation.kind==='latitude-plumb')return latitudeAnimation(p.animation);if(p.animation.kind==='free-wedge')return freeWedgeAnimation(p.animation);if(p.animation.kind==='wedge-support')return wedgeSupportAnimation(p.animation);if(p.animation.kind==='two-string-circle')return stringsAnimation(p.animation);if(p.animation.kind==='mass-loading')return loadingAnimation(p.animation);if(p.animation.kind==='cell-array')return cellAnimation(p.animation);if(p.animation.kind==='hemisphere-release')return hemisphereAnimation(p.animation);if(p.animation.kind==='concentric-flux')return fluxMeasurementAnimation(p.animation);if(p.animation.kind==='accelerating-pendulum')return accelPendAnimation(p.animation);if(p.animation.kind==='orthogonal-wall')return wallAnimation(p.animation);if(p.animation.kind==='incline-spring')return inclineAnimation(p.animation);if(p.animation.kind==='weigh-immersion')return weighAnimation(p.animation);if(p.animation.kind==='incline-scale')return inclineScaleAnimation(p.animation);if(p.animation.kind==='eddy-tube')return eddyTubeAnimation(p.animation);if(p.animation.kind==='rope-over-edge')return ropeAnimation(p.animation);if(p.animation.kind==='helical-friction')return frictionHelixAnimation(p.animation);if(p.animation.kind==='radial-pull')return radialAnimation(p.animation);if(p.animation.kind==='movable-pulley')return pulleyAnimation(p.animation);if(p.animation.kind==='circular-wave-interference')return circularWaveAnimation(p.animation);if(p.animation.kind==='cyclotron-count')return cyclotronAnimation(p.animation);if(p.animation.kind==='oscillating-receiver')return receiverAnimation(p.animation);if(p.animation.kind==='point-charge-equilibrium')return equilibriumAnimation(p.animation);if(p.animation.kind==='parallel-wire-field')return wireAnimation(p.animation);if(p.animation.kind==='inclined-projectile')return projectileInclineAnimation(p.animation);if(p.animation.kind==='field-cycle-impulse')return fieldAnimation(p.animation);if(p.animation.kind==='mutual-induction')return mutualAnimation(p.animation);if(p.animation.kind==='wind-pulse-transit')return windAnimation(p.animation);if(p.animation.kind==='accelerating-pulse-source')return pulseAnimation(p.animation);if(p.animation.kind==='doppler-pass')return passAnimation(p.animation);if(p.animation.kind==='dc-load-line')return loadAnimation(p.animation);if(p.animation.kind==='phase-sensor-wave')return phaseAnimation(p.animation);if(p.animation.kind==='dual-null-bridge')return bridgeAnimation(p.animation);if(p.animation.kind==='resistor-tree')return treeAnimation(p.animation);if(p.animation.kind==='transformer-transmission')return transmissionAnimation(p.animation);if(p.animation.kind==='floating-plate')return floatingAnimation(p.animation);if(p.animation.kind==='selective-membrane')return membraneAnimation(p.animation);if(p.animation.kind==='photo-charge')return photoChargeAnimation(p.animation);if(p.animation.kind==='gas-spring')return gasSpringAnimation(p.animation);if(p.animation.kind==='gas-mixture')return mixtureAnimation(p.animation);if(p.animation.kind==='mean-free-path')return meanFreeAnimation(p.animation);if(p.animation.kind==='atmosphere-layers')return layerAnimation(p.animation);if(p.animation.kind==='dual-source-pressure')return dualAnimation(p.animation);if(p.animation.kind==='shm-coincidence')return coincidenceAnimation(p.animation);if(p.animation.kind==='binary-star-orbit')return binaryAnimation(p.animation);if(p.animation.kind==='rectangular-cycle')return cycleAnimation(p.animation);if(p.animation.kind==='vt-triangle-cycle')return vtAnimation(p.animation);if(p.animation.kind==='load-power')return powerAnimation(p.animation);if(p.animation.kind==='rod-wall-limit')return rodWallAnimation(p.animation);
  if(p.animation.kind==='bent-rod')return bentAnimation(p.animation);
  if(p.animation.kind==='rotating-spring')return rotatingAnimation(p.animation);
  if(p.animation.kind==='plate-release')return plateAnimation(p.animation);
  if(p.animation.kind==='spring-magnetic-damping')return springDampingAnimation(p.animation);
  if(p.animation.kind==='thermo-optic-fringes')return thermoOpticAnimation(p.animation);
  if(p.animation.kind==='thermal-resonance')return resonanceAnimation(p.animation);
  if(p.animation.kind==='two-ball-rebound')return twoBallAnimation(p.animation);if(p.animation.kind==='gravity-tunnel')return tunnelAnimation(p.animation);if(p.animation.kind==='staircase-projectile')return staircaseAnimation(p.animation);if(p.animation.kind==='bounce-timing')return bounceAnimation(p.animation);if(p.animation.kind==='kundt-tube')return kundtAnimation(p.animation);if(p.animation.kind==='connected-vessels')return connectedAnimation(p.animation);if(p.animation.kind==='charged-slab')return slabAnimation(p.animation);if(p.animation.kind==='heat-loss-calorimetry')return lossAnimation(p.animation);if(p.animation.kind==='circuit-calorimetry')return calorimetryAnimation(p.animation);if(p.animation.kind==='hot-air-support')return hotAirAnimation(p.animation);if(p.animation.kind==='heat-capacity-comparison')return comparisonAnimation(p.animation);if(p.animation.kind==='ice-calorimetry')return iceAnimation(p.animation);if(p.animation.kind==='banked-support')return bankedAnimation(p.animation);if(p.animation.kind==='lc-partition')return lcAnimation(p.animation);if(p.animation.kind==='string-packets')return packetAnimation(p.animation);if(p.animation.kind==='series-impulse')return seriesAnimation(p.animation);if(p.animation.kind==='circular-flux')return circularAnimation(p.animation);if(p.animation.kind==='single-slit')return slitAnimation(p.animation);if(p.animation.kind==='concave-mirror')return concaveAnimation(p.animation);if(p.animation.kind==='apparent-depth')return depthAnimation(p.animation);if(p.animation.kind==='doppler-pipe')return pipeAnimation(p.animation);if(p.animation.kind==='inverted-vessel')return vesselAnimation(p.animation);if(p.animation.kind==='coil-transit')return coilTransitAnimation(p.animation);if(p.animation.kind==='water-cart')return waterCartAnimation(p.animation);if(p.animation.kind==='stepped-float')return steppedAnimation(p.animation);if(p.animation.kind==='cone-motion')return coneAnimation(p.animation);if(p.animation.kind==='two-lens')return twoLensAnimation(p.animation);if(p.animation.kind==='defocus-circle')return defocusAnimation(p.animation);if(p.animation.kind==='orbit-shift')return orbitAnimation(p.animation);if(p.animation.kind==='spring-drop')return springDropAnimation(p.animation);if(p.animation.kind==='beta-threshold')return betaThresholdAnimation(p.animation);if(p.animation.kind==='elastic-recoil')return recoilAnimation(p.animation);if(p.animation.kind==='photon-recoil')return photonRecoilAnimation(p.animation);if(p.animation.kind==='two-body-decay')return twoBodyDecayAnimation(p.animation);if(p.animation.kind==='compton-scattering')return comptonAnimation(p.animation);if(p.animation.kind==='oil-drop')return oilAnimation(p.animation);if(p.animation.kind==='photon-arrival')return photonArrivalAnimation(p.animation);if(p.animation.kind==='mixed-decay')return decayAnimation(p.animation);if(p.animation.kind==='bragg-reflection')return braggAnimation(p.animation);if(p.animation.kind==='closed-pipe-modes')return closedPipeAnimation(p.animation);if(p.animation.kind==='string-modes')return modeAnimation(p.animation);if(p.animation.kind==='electron-em-ratio')return ratioAnimation(p.animation);if(p.animation.kind==='helical-particle')return helixAnimation(p.animation);if(p.animation.kind==='hydrogen-cascade')return cascadeAnimation(p.animation);if(p.animation.kind==='two-rod-induction')return rodAnimation(p.animation);if(p.animation.kind==='gravity-gradient')return gradientAnimation(p.animation);if(p.animation.kind==='slit-masks')return maskAnimation(p.animation);if(p.animation.kind==='balance-calibration')return balanceAnimation(p.animation);if(p.animation.kind==='pendulum-release')return releaseAnimation(p.animation);if(p.animation.kind==='turntable-friction')return turntableAnimation(p.animation);if(p.animation.kind==='newton-rings')return ringAnimation(p.animation);if(p.animation.kind==='rlc-half-power')return rlcAnimation(p.animation);if(p.animation.kind==='mirror-fringes')return mirrorAnimation(p.animation);if(p.animation.kind==='radiation-pressure')return pressureAnimation(p.animation);if(p.animation.kind==='grating-screen')return gratingAnimation(p.animation);if(p.animation.kind==='dielectric-configurations')return dielectricAnimation(p.animation);if(p.animation.kind==='capacitor-overlap')return overlapAnimation(p.animation);if(p.animation.kind==='wedge-fringes')return wedgeAnimation(p.animation);if(p.animation.kind==='xray-spectrum')return xrayAnimation(p.animation);if(p.animation.kind==='rainbow-ray')return rainbowAnimation(p.animation);if(p.animation.kind==='accelerating-float')return floatAnimation(p.animation);if(p.animation.kind==='rectifier-wave')return rectifierAnimation(p.animation);if(p.animation.kind==='two-gas-piston')return pistonAnimation(p.animation);if(p.animation.kind==='prism-deviation')return prismAnimation(p.animation);if(p.animation.kind==='photoelectron-filter')return photoAnimation(p.animation);if(p.animation.kind==='em-002-charge')return chargeAnimation(p.animation);if(p.animation.kind==='sector-flux')return sectorAnimation(p.animation);if(p.animation.kind==='flux-loop')return loopAnimation(p.animation);if(p.animation.kind==='electric-reversal')return reversalAnimation(p.animation);if(p.animation.kind==='resistor-contacts')return contactAnimation(p.animation);if(p.animation.kind==='fringe-imaging')return imagingAnimation(p.animation);if(p.animation.kind==='katankoton')return katankotonAnimation(p.animation);if(p.animation.kind==='disk-balance')return diskAnimation(p.animation);if(p.animation.kind==='electron-diffraction')return diffractionAnimation(p.animation);if(p.animation.kind==='sliding-load')return slidingAnimation(p.animation);if(p.animation.kind==='crossed-plane-waves')return crossedAnimation(p.animation);if(p.animation.kind==='water-wave-fronts')return waterAnimation(p.animation);if(p.animation.kind==='layered-refraction')return layeredAnimation(p.animation);if(p.animation.kind==='immersed-cart')return cartAnimation(p.animation);if(p.animation.kind==='settling-drag')return settlingAnimation(p.animation);if(p.animation.kind==='polarizer-angle')return polarizerAnimation(p.animation);if(p.animation.kind==='thermal-compression')return thermalAnimation(p.animation);if(p.animation.kind==='reflection-beat')return beatAnimation(p.animation);if(p.animation.kind==='vapor-transfer')return vaporAnimation(p.animation);if(p.animation.kind!=='shm-gates')return `<p>${esc(p.animation.staticAlternative)}</p>`;const a=p.animation,par=fromMeasurements(a.params),s=stateAt(par,0),X=G.origin+G.scale*s.x,gateX=G.origin+G.scale*par.gate,[cx,cy]=graphPoint(par,0,s.x);const marks=markers(par).map(([x,y])=>`<circle data-cross cx="${x}" cy="${y}" r="4" class="cross"/>`).join('');return `<section class="animation" data-animation="${esc(json(a.params))}" aria-label="単振動の解説アニメーション"><h4>台車の動きと変位グラフ</h4><p>${esc(a.learningGoal)}</p><figure><svg viewBox="0 0 560 360" role="img" aria-label="水平ばね台車の位置と変位対時刻のグラフ。検出位置でグラフと台車の位置が対応する。"><path d="M${G.wall} 30V${G.rail}" class="line"/><line data-shm-rail x1="${G.wall}" y1="${G.rail}" x2="525" y2="${G.rail}" class="line"/><path d="M${G.origin} 36V136M${gateX} 36V136" class="gate"/><path data-shm-spring data-spring d="${cartSpring(X)}" class="line"/><g class="label" text-anchor="middle"><text x="${G.origin}" y="24">原点</text><text x="${gateX}" y="24">検出位置</text></g>${cartMarkup(X,true)}<g class="label" text-anchor="middle"><text x="${G.origin}" y="149">0</text><text x="${gateX}" y="149">d</text></g><path d="M${G.left} ${G.top-6}V${G.bottom}H${G.right+8}" class="line thin"/><path d="M${G.left} ${G.mid}H${G.right}M${G.left} ${graphPoint(par,0,par.gate)[1]}H${G.right}" class="gate"/><g class="label" text-anchor="end"><text x="${G.left-9}" y="${G.top+5}">${par.A.toFixed(2)}</text><text x="${G.left-9}" y="${graphPoint(par,0,par.gate)[1]+5}">${par.gate.toFixed(2)}</text><text x="${G.left-9}" y="${G.mid+5}">0</text><text x="${G.left-9}" y="${G.bottom+5}">−${par.A.toFixed(2)}</text></g><text x="12" y="169" class="label">x (m)</text><text x="550" y="353" class="label" text-anchor="end">t (s)</text><g class="label" text-anchor="middle">${[0,1,2,3,4].map(i=>`<text data-tick="${i}" x="${G.left+(G.right-G.left)*i/4}" y="335">${(par.T*i/4).toFixed(2)}</text>`).join('')}</g><path data-curve d="${curve(par)}" class="curve"/>${marks}<path data-cursor d="M${cx} ${G.top}V${G.bottom}" class="cursor"/><circle data-point cx="${cx}" cy="${cy}" r="5" class="point"/></svg><figcaption>${esc(a.caption)} ○ は検出時刻を示す。</figcaption></figure><div class="controls"><label>測定 <select data-trial><option value="first">最初</option><option value="second">おもり追加後</option></select></label><button data-play type="button">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="${par.T}" step="0.001" value="0"></label></div><output data-state aria-live="off">t = 0.000 s、x = ${s.x.toFixed(3)} m、v = 0.000 m/s、K = 0.000 J、U = ${s.U.toFixed(3)} J</output></section>`}

function item(p,base){return `<li class="problem-row" data-id="${esc(p.id)}" data-category="${esc(p.category)}" data-difficulty="${esc(p.difficulty)}" data-tags="${esc(json(p.tags))}" data-search="${esc([p.id,p.title,...p.tags].join(' '))}"><a href="${base}problems/${esc(p.id)}.html"><span class="problem-id">${esc(p.id)}</span> ${esc(p.title)}</a><div class="meta">${esc(categories[p.category])}・${esc(difficultyLabels[p.difficulty])}・${p.estimatedMinutes}分</div><div class="tags">${p.tags.map(esc).join(' / ')}</div></li>`}

function linkedTitle(byId,id){const title=byId.get(id);if(typeof title!=='string'||!title.trim())throw new Error('Missing linked title: '+id);return esc(title)}
function renderProblem(p,all,formulas,{base='../'}={}){const formulaTitles=new Map(formulas.map(f=>[f.id,f.title]));const similar=all.filter(x=>x.status==='formal'&&x.track===p.track);const ix=similar.findIndex(x=>x.id===p.id),previous=similar[ix-1],next=similar[ix+1];const items=[{id:'setup',label:'装置と条件'},{id:'questions',label:'問題'},...p.questions.map(q=>({id:'q-'+q.id,label:'('+q.id+')',sub:true})),{id:'solutions',label:'解答・解説'},...p.solution.map(q=>({id:'answer-'+q.id,label:'解答 ('+q.id+')',sub:true})),...(p.lecture?[{id:'lecture',label:'発展・大学入門'}]:[]),{id:'column',label:'科学技術との接続'},{id:'sources',label:'出典'}];const body=`<nav class="crumb" aria-label="パンくず"><a href="${base}index.html">トップ</a> / <a href="${base}${p.track==='extra'?'extra.html':'categories/'+p.category.toLowerCase()+'.html'}">${p.track==='extra'?'番外編':esc(categories[p.category])}</a> / ${esc(p.id)}</nav><h1>${esc(p.title)}</h1><p class="meta">${esc(p.id)} / ${esc(categories[p.category])} / ${esc(difficultyLabels[p.difficulty])} / ${p.estimatedMinutes}分（目安）</p><p class="tags">${p.tags.map(esc).join(' / ')}</p><p class="meta">前提：${p.prerequisites.map(esc).join(' / ')}</p><section id="setup"><h2>装置と条件</h2>${protectMathHtml(p.problem)}<figure>${problemDiagram(p)}<figcaption>${esc(p.diagram.caption)}</figcaption></figure><ul class="conditions">${p.assumptions.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section><section id="questions"><h2>問題</h2><ol class="question-list">${p.questions.map(q=>`<li id="q-${q.id}"><span class="q-number">(${q.id})</span><div>${protectMathHtml(q.html)}</div></li>`).join('')}</ol></section><div class="answer-actions"><button type="button" data-open-answers>解説を全開</button><button type="button" data-close-answers>解説を全閉</button></div><details id="solutions" class="answer"><summary>解答・解説</summary><div class="solution-body">${p.solution.map(q=>`<section id="answer-${q.id}"><h3>(${q.id})</h3>${protectMathHtml(q.html)}${p.animation.afterQuestion===q.id?animation(p):''}</section>`).join('')}${p.animation.afterQuestion? '':animation(p)}<h3>関連公式</h3><ul class="related-formulas">${p.formulaIds.map(id=>`<li><a href="${base}formulas.html#${esc(id)}">${linkedTitle(formulaTitles,id)}</a></li>`).join('')}</ul></div></details>${p.lecture?`<details id="lecture" class="answer"><summary>発展・大学入門</summary><section><h3>${esc(p.lecture.title)}</h3>${protectMathHtml(p.lecture.html)}</section></details>`:''}<details id="column" class="answer"><summary>この${esc(p.column.person)}は、本当は何がしたかったのか</summary><section>${protectMathHtml(p.column.html)}</section></details><section id="sources"><h2>出典</h2><ul class="sources">${p.sources.map(s=>`<li><a href="${esc(s.url)}">${esc(s.title)}</a><span>${esc(s.scope)}</span></li>`).join('')}</ul><p class="meta">${esc(p.rightsReview)}</p></section><nav class="prev-next" aria-label="前後の問題">${previous?`<a href="${esc(previous.id)}.html">前：${esc(previous.id)}</a>`:''}<a href="${base}${p.track==='extra'?'extra.html':'problems.html'}">一覧へ</a>${next?`<a href="${esc(next.id)}.html">次：${esc(next.id)}</a>`:''}</nav>`;return layout({title:p.title,body,base,toc:tocHtml(items),className:'problem-page'})}

// Group the public listings by the same keys used for their stable anchors.
const extraCourses={CLASSICAL:'古典力学',ENG:'機械工学',FLUID:'流体力学',CTRL:'制御工学',THERMO:'工業熱力学',MAT:'材料工学',OTHER:'その他'};
function extraCourse(p){
  if(/^EX-\d+$/.test(p.id))return 'CLASSICAL';
  const key=p.id.split('-')[1];
  return Object.hasOwn(extraCourses,key)?key:'OTHER';
}
function listingGroups(list,extra){
  const labels=extra?extraCourses:categories;
  return Object.entries(labels).map(([key,label])=>({id:'listing-'+key.toLowerCase(),label,rows:list.filter(p=>(extra?extraCourse(p):p.category)===key)})).filter(g=>g.rows.length);
}
function renderListing(problems,{base='',category=null,extra=false}={}){const list=problems.filter(p=>p.status==='formal'&&p.track===(extra?'extra':'normal')&&(!category||p.category===category));const title=extra?'番外編':category?categories[category]:'全問題一覧';const groups=category?[]:listingGroups(list,extra);const usedTags=[...new Set(list.flatMap(p=>p.tags))].sort();const controls=(list.length||category)?`<form id="listing-filters" class="filters" data-problem-filter><label>検索 <input type="search" data-query placeholder="問題ID・題名・タグ"></label><label>分野 <select data-category-filter${category?' data-category-navigation':''} disabled><option value=""${category?` data-href="${base}problems.html"`:''}>すべて</option>${Object.entries(categories).map(([id,n])=>`<option value="${id}"${category?` data-href="${base}categories/${id.toLowerCase()}.html"`:''}${category===id?' selected':''}>${esc(n)}</option>`).join('')}</select></label><label>難度 <select data-difficulty-filter><option value="">すべて</option>${Object.entries(difficultyLabels).map(([id,label])=>`<option value="${id}">${esc(label)}</option>`).join('')}</select></label><fieldset><legend>タグ（すべて含む）</legend><div class="tag-filter">${usedTags.map(t=>`<label><input type="checkbox" value="${esc(t)}" data-tag> ${esc(t)}</label>`).join('')}</div></fieldset><button type="reset">絞り込み解除</button></form><p class="meta" data-count aria-live="polite">${list.length}題</p>`:'';const body=`<h1>${esc(title)}</h1>${extra?'<p>通常の高校物理演習とは別の任意学習コースです。</p><p><a href="extra-math.html">番外編・共通数学</a></p>':''}${controls}${category?`<ul class="problem-list" data-problem-list>${list.map(p=>item(p,base)).join('')}</ul>`:`<div id="listing-results" data-problem-list>${groups.map(g=>`<section id="${g.id}" data-listing-group><h2>${esc(g.label)}</h2><ul class="problem-list">${g.rows.map(p=>item(p,base)).join('')}</ul></section>`).join('')}${list.length?'':'<h2>公開問題</h2>'}</div>`}<p data-empty${list.length?' hidden':''}>該当する問題はありません。</p>`;if(category)return layout({title,body,base});const items=[...(controls?[{id:"listing-filters",label:"検索・絞り込み"}]:[]),...(groups.length?groups.map(g=>({id:g.id,label:g.label})):[{id:"listing-results",label:"公開問題"}])];return layout({title,body,base,toc:tocHtml(items,{label:extra?"番外編目次":"問題一覧目次"}),className:"listing-page"})}

function formulaText(value){return value.split('\n').map(line=>'<div class="formula-line">'+esc(line)+'</div>').join('')}
function formulaSymbols(rows){return `<table class="formula-symbols" aria-label="記号の意味と単位"><thead><tr><th scope="col">記号</th><th scope="col">意味</th><th scope="col">単位</th></tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${esc(row.symbol)}</th><td>${esc(row.meaning)}</td><td>${esc(row.unit)}</td></tr>`).join('')}</tbody></table>`}
function formulaFigures(f,place){return (f.figures||[]).filter(d=>d.place===place).map(d=>`<figure class="teaching-figure" data-teaching-figure>${d.svg}<figcaption>${esc(d.caption)}</figcaption></figure>`).join('')}
function formulaDetails(f,problemTitles){return `<article id="${esc(f.id)}" class="formula"><h2>${esc(f.title)}</h2><p class="meta">${esc(f.id)} / ${esc(formulaCategories[f.category])} / ${esc(levels[f.level])}</p><div class="formula-equation">\\[${esc(f.equation)}\\]</div><dl><dt>記号の意味と単位</dt><dd>${formulaSymbols(f.units)}</dd><dt>意味</dt><dd>${formulaText(f.meaning)}${formulaFigures(f,'meaning')}</dd><dt>成立条件</dt><dd>${formulaText(f.conditions)}</dd><dt>導出・根拠</dt><dd>${formulaText(f.derivation)}${formulaFigures(f,'derivation')}</dd><dt>計算例</dt><dd>${formulaText(f.example)}${formulaFigures(f,'example')}</dd><dt>典型的な誤用</dt><dd>${formulaText(f.misuse)}</dd></dl>${f.relatedProblemIds.length?`<p class="related-problems">関連問題：${f.relatedProblemIds.map(id=>`<a href="problems/${esc(id)}.html">${linkedTitle(problemTitles,id)}</a>`).join('、')}</p>`:''}</article>`}

const formulaLabel=id=>id==='MATH'?'付録：'+formulaCategories[id]:formulaCategories[id];
const subjectTitle=id=>id==='EM'?'電磁気':formulaCategories[id];
const subjectUrl=id=>'formulas-'+id.toLowerCase()+'.html';
function formulaGroups(formulas){return Object.keys(formulaCategories).filter(id=>formulas.some(f=>f.category===id)).map(id=>({id,label:formulaLabel(id),formulas:formulas.filter(f=>f.category===id)}));}
function formulaToc(groups,{openSingle=false}={}){return `<aside class="toc-wrap"><details class="toc" open><summary>目次</summary><nav aria-label="公式集目次"><ol>${groups.map(g=>`<li class="toc-group"><details data-formula-unit="${esc(g.id)}"${openSingle&&groups.length===1?' open':''}><summary>${esc(g.label)}</summary><ol>${g.formulas.map(f=>`<li class="sub"><a href="#${esc(f.id)}">${esc(f.title)}</a></li>`).join('')}</ol></details></li>`).join('')}</ol></nav></details></aside>`;}
function formulaIndex(groups){return `<p class="formula-print-link"><a href="formulas-all.html">全公式を表示・印刷</a></p>${groups.map(g=>`<section class="formula-index-unit" data-formula-index-unit="${esc(g.id)}"><h2>${esc(g.label)}</h2><p><a href="${subjectUrl(g.id)}">${esc(subjectTitle(g.id))}の公式集（独立ページ）</a>（${g.formulas.length}項目）</p><ul class="formula-index-list">${g.formulas.map(f=>`<li id="${esc(f.id)}" data-formula-source="formula-details/${esc(f.id)}.json"><a href="${subjectUrl(g.id)}#${esc(f.id)}">${esc(f.title)}</a></li>`).join('')}</ul></section>`).join('')}`;}
function renderFormulaFragment(f,problems){return formulaDetails(f,new Map(problems.filter(p=>p.status==='formal').map(p=>[p.id,p.title])));}
function formulaCardData(formulas){return formulaGroups(formulas).flatMap(g=>g.formulas).map(({id,category,level,equation,meaning,conditions,units,cards})=>({id,category,level,equation,meaning,conditions,units,cards}));}
function renderFormulaPage(formulas,problems,{title='公式集',mathPage=false,subjectPage=false,indexPage=false}={}){const problemTitles=new Map(problems.filter(p=>p.status==='formal').map(p=>[p.id,p.title]));const groups=formulaGroups(formulas);const ordered=groups.flatMap(g=>g.formulas);const body=`<h1>${esc(title)}</h1>${mathPage||subjectPage?'<p><a href="formulas.html">全分野の公式集</a></p>':indexPage?'':'<p><a href="formulas.html">公式集目次へ戻る</a></p>'}<section id="formula-reference"><button data-mode="cards" type="button">フラッシュカードで学ぶ</button>${indexPage?formulaIndex(groups):ordered.map(f=>formulaDetails(f,problemTitles)).join('')}</section><section id="flashcards" hidden><button data-mode="reference" type="button">公式一覧へ戻る</button><h2>フラッシュカード</h2><div class="filters"><label>分野 <select data-f-category><option value="">すべて</option>${Object.entries(formulaCategories).map(([id,n])=>`<option value="${id}">${esc(n)}</option>`).join('')}</select></label><label>範囲 <select data-f-level><option value="standard">高校標準・入試誘導</option><option value="all">すべて（発展を含む）</option>${Object.entries(levels).map(([id,n])=>`<option value="${id}">${esc(n)}</option>`).join('')}</select></label><label>カード種別 <select data-f-type><option value="">すべて</option>${Object.entries(cardTypes).map(([id,n])=>`<option value="${id}">${esc(n)}</option>`).join('')}</select></label><label>順序 <select data-f-order><option value="ordered">順番</option><option value="shuffle">シャッフル</option></select></label><label><input type="checkbox" data-f-unlearned> 未習得のみ</label></div><p data-f-progress aria-live="polite" class="meta"></p><article class="flashcard" data-f-card><p class="meta" data-f-meta></p><div data-f-question></div><div data-f-front-equation hidden></div><button type="button" data-f-reveal aria-expanded="false" aria-controls="flashcard-answer">答えを表示</button><div id="flashcard-answer" data-f-answer hidden></div><div class="controls"><button type="button" data-f-prev>前へ</button><button type="button" data-f-next>次へ</button><button type="button" data-f-learned disabled>覚えた</button><button type="button" data-f-review disabled>要復習</button></div><p><a data-f-link href="#formula-reference">公式の詳細</a></p></article><p data-f-empty hidden>該当するカードはありません。</p><button data-f-reset type="button">学習記録をリセット</button></section><script type="application/json" id="formula-data"${indexPage?' data-src="formula-cards.json"':''}>${indexPage?'':json(ordered)}</script>`;return layout({title,body,toc:formulaToc(groups,{openSingle:mathPage||subjectPage}),className:'formula-page'})}

function renderHome(problems,formulas){
  const normal=problems.filter(p=>p.status==='formal'&&p.track==='normal');
  const items=[{group:true,label:'分野別演習'},...Object.entries(categories).map(([id,name])=>({href:'categories/'+id.toLowerCase()+'.html',label:name+'（'+normal.filter(p=>p.category===id).length+'題）',sub:true})),{group:true,label:'教材案内'},{href:'problems.html',label:'全問題一覧（'+normal.length+'題）'},{href:'formulas.html',label:'公式集（'+formulas.length+'項目）'},{href:'extra.html',label:'番外編'},{href:'about.html',label:'はじめに'}];
  const body=`<h1>${brandNameHtml}</h1><p>難関大学受験向けの高校物理演習です。</p><h2>問題一覧</h2><ul class="problem-list">${normal.map(p=>item(p,'')).join('')}</ul>${normal.length?'':'<p>公開中の問題はありません。</p>'}`;
  return layout({title:'トップ',body,toc:tocHtml(items,{label:'分野別・教材目次'}),className:'home-page'});
}
function renderExtraMath(lessons,formulas){const body=extraMathBody(lessons,formulas,{esc,protectMathHtml});return layout({title:'番外編・共通数学',body,toc:tocHtml(lessons.map(l=>({id:l.id,label:l.title}))),className:'extra-math-page'});}
function renderAbout(){const body=`<h1>はじめに</h1><p>本サイトは、難関大学受験を目指す高校生のための物理演習集です。</p><h2>この教材の狙い</h2><p>問題としては虚無。物理としては本気。</p><p>何のために作ったのか分からない装置を題材に、運動や状態の変化を物理法則から考えます。装置の用途を知らなくても、与えられた条件からモデルを立て、数値を求め、グラフを読み描きし、現象を定性的に説明できることを目指します。</p><h2>学習の進め方</h2><p>通常編は高校物理の範囲で解ける問題です。まず問題を解き、解答・解説で立式と計算を確認してください。必要に応じて図やアニメーションで装置の動きと物理量の変化を確かめられます。装置の科学技術上の用途は解答後のコラムで紹介します。</p><p>公式や必要な数学は公式集で確認できます。番外編は任意の学習コースで、大学入門の数学・物理を含む発展的な内容も扱います。</p>`;return layout({title:'はじめに',body})}
export {renderExtraMath,renderProblem,renderListing,renderFormulaPage,renderHome,renderAbout,renderFormulaFragment,formulaCardData};
