import {attachMassivePlayer} from './massive-spring-player.mjs';
import {attachSlackPlayer} from './slack-cords-player.mjs';
import {attachFreeWedgePlayer} from './free-wedge-player.mjs';
import {attachWedgePlayer as attachWedgeSupportPlayer} from './wedge-support-player.mjs';
import {attachStringsPlayer} from './two-string-circle-player.mjs';
import {attachLoadingPlayer} from './mass-loading-player.mjs';
import {attachCellPlayer} from './cell-array-player.mjs';
import {attachHemispherePlayer} from './hemisphere-release-player.mjs';
import {attachFluxMeasurementPlayer} from './concentric-flux-player.mjs';
import {attachAccelPendPlayer} from './accelerating-pendulum-player.mjs';
import {attachInclinePlayer} from './incline-spring-player.mjs';
import {attachRotatingSpringPlayer} from './rotating-spring-player.mjs';
import {attachPlatePlayer} from './plate-release-player.mjs';
import {attachTreePlayer} from './resistor-tree-player.mjs';
import {attachRadialPlayer} from './radial-pull-player.mjs';
import {attachMutualPlayer} from './mutual-induction-player.mjs';
import {attachPhotoChargePlayer} from './photo-charge-player.mjs';
import {attachGasSpringPlayer} from './gas-spring-player.mjs';
import {attachMeanFreePlayer} from './mean-free-path-player.mjs';
import {attachDualPlayer} from './dual-source-pressure-player.mjs';
import {attachCoincidencePlayer} from './shm-coincidence-player.mjs';
import {attachInclinePlayer as attachProjectileInclinePlayer} from './inclined-projectile-player.mjs';
import {attachFieldPlayer} from './field-cycle-impulse-player.mjs';
import {attachBinaryPlayer} from './binary-star-orbit-player.mjs';
import {attachKundtPlayer} from './kundt-tube-player.mjs';
import {attachConnectedPlayer} from './connected-vessels-player.mjs';
import {attachHotAirPlayer} from './hot-air-support-player.mjs';
import {attachCalorimetryPlayer} from './circuit-calorimetry-player.mjs';
import {attachLossPlayer} from './heat-loss-calorimetry-player.mjs';
import {attachSlabPlayer} from './charged-slab-player.mjs';
import {attachComparisonPlayer} from './heat-capacity-comparison-player.mjs';
import {attachBankedPlayer} from './banked-support-player.mjs';
import {attachMembranePlayer} from './selective-membrane-player.mjs';
import {attachMixturePlayer} from './gas-mixture-player.mjs';
import {attachLayerPlayer} from './atmosphere-layers-player.mjs';
import {attachCyclePlayer} from './rectangular-cycle-player.mjs';
import {attachVtPlayer} from './vt-triangle-cycle-player.mjs';
import {attachPowerPlayer} from './load-power-player.mjs';
import {attachRodPlayer as attachRodWallPlayer} from './rod-wall-limit-player.mjs';
import {attachBentPlayer} from './bent-rod-player.mjs';
import {attachSpringDampingPlayer} from './spring-magnetic-damping-player.mjs';
import {attachThermoOpticPlayer} from './thermo-optic-fringes-player.mjs';
import {attachResonancePlayer} from './thermal-resonance-player.mjs';
import {attachBouncePlayer} from './bounce-timing-player.mjs';
import {attachTunnelPlayer} from './gravity-tunnel-player.mjs';
import {attachStaircasePlayer} from './staircase-projectile-player.mjs';
import {attachTwoBallPlayer} from './two-ball-rebound-player.mjs';
import {attachIcePlayer} from './ice-calorimetry-player.mjs';
import {attachLcPlayer} from './lc-partition-player.mjs';
import {attachPacketPlayer} from './string-packets-player.mjs';
import {attachCircularPlayer} from './circular-flux-player.mjs';
import {attachSlitPlayer} from './single-slit-player.mjs';
import {attachConcavePlayer} from './concave-mirror-player.mjs';
import {attachDepthPlayer} from './apparent-depth-player.mjs';
import {attachVesselPlayer} from './inverted-vessel-player.mjs';
import {attachCoilTransitPlayer} from './coil-transit-player.mjs';
import {attachSteppedFloatPlayer} from './stepped-float-player.mjs';
import {attachTwoLensPlayer} from './two-lens-player.mjs';
import {attachDefocusPlayer} from './defocus-circle-player.mjs';
import {attachOrbitPlayer} from './orbit-player.mjs';
import {attachSpringDropPlayer} from './spring-drop-player.mjs';
import {attachMaskPlayer} from './slit-masks-player.mjs';
import {attachBalancePlayer} from './balance-player.mjs';
import {attachReleasePlayer} from './release-player.mjs';
import {attachRingPlayer} from './newton-rings-player.mjs';
import {attachMirrorPlayer} from './mirror-player.mjs';
import {attachPressurePlayer} from './pressure-player.mjs';
import {attachGratingPlayer} from './grating-player.mjs';
import {attachDielectricPlayer} from './dielectric-player.mjs';
import {attachOverlapPlayer} from './overlap-player.mjs';
import {attachWedgePlayer} from './wedge-player.mjs';
import {attachXrayPlayer} from './xray-player.mjs';
import {attachRainbowPlayer} from './rainbow-player.mjs';
import {attachFloatPlayer} from './accelerating-float-player.mjs';
import {attachLatitudePlayer} from './latitude-plumb-player.mjs';
import {attachHallPlayer} from './hall-plate-player.mjs';
import {attachRectifierPlayer} from './rectifier-player.mjs';
import {attachPistonPlayer} from './two-gas-piston-player.mjs';
import {attachPrismPlayer} from './prism-player.mjs';
import {attachPhotoPlayer} from './photoelectron-player.mjs';
import {attachChargePlayer} from './em-002-player.mjs';
import {attachSectorPlayer} from './sector-flux-player.mjs';
import {attachLoopPlayer} from './loop-player.mjs';
import {attachReversalPlayer} from './reversal-player.mjs';
import {attachContactPlayer} from './resistor-contacts-player.mjs';
import {attachImagingPlayer} from './imaging-player.mjs';
import {attachPassPlayer} from './doppler-pass-player.mjs';
import {attachPulleyPlayer} from './movable-pulley-player.mjs';
import {attachPulsePlayer} from './accelerating-pulse-source-player.mjs';
import {attachWindPulsePlayer} from './wind-pulse-transit-player.mjs';
import {attachReceiverPlayer} from './oscillating-receiver-player.mjs';
import {attachEquilibriumPlayer} from './point-charge-equilibrium-player.mjs';
import {attachCyclotronPlayer} from './cyclotron-count-player.mjs';
import {attachWirePlayer} from './parallel-wire-field-player.mjs';
import {attachLoadPlayer} from './dc-load-line-player.mjs';
import {attachPhasePlayer} from './phase-sensor-wave-player.mjs';
import {attachBridgePlayer} from './dual-null-bridge-player.mjs';
import {attachTransmissionPlayer} from './transformer-transmission-player.mjs';
import {attachWeighPlayer} from './weigh-immersion-player.mjs';
import {attachInclineScalePlayer} from './incline-scale-player.mjs';
import {attachEddyTubePlayer} from './eddy-tube-player.mjs';
import {attachRopePlayer} from './rope-over-edge-player.mjs';
import {attachHelixPlayer as attachFrictionHelixPlayer} from './helical-friction-player.mjs';
import {attachWallPlayer} from './orthogonal-wall-player.mjs';
import {attachFloatingPlayer} from './floating-plate-player.mjs';
import {attachRlcPlayer} from './rlc-player.mjs';
import {attachKatankotonPlayer} from './katankoton-player.mjs';
import {attachDiskPlayer} from './disk-player.mjs';
import {attachDiffractionPlayer} from './diffraction-player.mjs';
import {attachLayeredPlayer} from './layered-player.mjs';
import {attachWaterWavePlayer} from './water-wave-fronts-player.mjs';
import {attachCircularWavePlayer} from './circular-wave-interference-player.mjs';
import {attachCrossedPlayer} from './crossed-plane-waves-player.mjs';
import {attachCartPlayer} from './immersed-cart-player.mjs';
import {attachPolarizerPlayer} from './polarizer-player.mjs';
import {attachWaterCartPlayer} from './water-cart-player.mjs';
import {attachConePlayer} from './cone-player.mjs';
import {attachGradientPlayer} from './gravity-gradient-player.mjs';
import {attachBetaThresholdPlayer} from './beta-threshold-player.mjs';
import {attachRecoilPlayer} from './elastic-recoil-player.mjs';
import {attachPhotonRecoilPlayer} from './photon-recoil-player.mjs';
import {attachTwoBodyDecayPlayer} from './two-body-decay-player.mjs';
import {attachComptonPlayer} from './compton-scattering-player.mjs';
import {attachOilPlayer} from './oil-drop-player.mjs';
import {attachPhotonArrivalPlayer} from './photon-arrival-player.mjs';
import {attachDecayPlayer} from './mixed-decay-player.mjs';
import {attachBraggPlayer} from './bragg-reflection-player.mjs';
import {attachPipePlayer as attachClosedPipePlayer} from './closed-pipe-modes-player.mjs';
import {attachModePlayer} from './string-modes-player.mjs';
import {attachRatioPlayer} from './electron-em-ratio-player.mjs';
import {attachHelixPlayer} from './helical-particle-player.mjs';
import {attachCascadePlayer} from './hydrogen-cascade-player.mjs';
import {attachRodPlayer} from './em-008-player.mjs';
import {attachTurntablePlayer} from './turntable-player.mjs';
import {attachSlidingPlayer} from './sliding-player.mjs';
import {attachThermalPlayer} from './thermal-player.mjs';
import {attachBeatPlayer} from './beat-player.mjs';
import {attachSeriesPlayer} from './series-impulse-player.mjs';
import {attachPipePlayer} from './doppler-pipe-player.mjs';
import {attachVaporPlayer} from './vapor-player.mjs';
import {attachSettlingPlayer} from './settling-player.mjs';
import {fromMeasurements,withPeriod,stateAt} from './physics/shm.mjs';
import {G,graphPoint,cartSpring,curve,markers} from './physics/shm-geometry.mjs';

const q=(root,s)=>root.querySelector(s);
const qa=(root,s)=>Array.from(root.querySelectorAll(s));
const byId=id=>document.getElementById(id);
const players=[];
for(const root of qa(document,'[data-animation-kind="banked-support"]'))players.push(attachBankedPlayer(root));
for(const root of qa(document,'[data-animation-kind="orbit-shift"]'))players.push(attachOrbitPlayer(root));
for(const root of qa(document,'[data-animation-kind="spring-drop"]'))players.push(attachSpringDropPlayer(root));
for(const root of qa(document,'[data-animation-kind="water-cart"]'))players.push(attachWaterCartPlayer(root));
for(const root of qa(document,'[data-animation-kind="cone-motion"]'))players.push(attachConePlayer(root));
for(const root of qa(document,'[data-animation-kind="beta-threshold"]'))players.push(attachBetaThresholdPlayer(root));
for(const root of qa(document,'[data-animation-kind="elastic-recoil"]'))players.push(attachRecoilPlayer(root));
for(const root of qa(document,'[data-animation-kind="photon-recoil"]'))players.push(attachPhotonRecoilPlayer(root));
for(const root of qa(document,'[data-animation-kind="two-body-decay"]'))players.push(attachTwoBodyDecayPlayer(root));
for(const root of qa(document,'[data-animation-kind="compton-scattering"]'))players.push(attachComptonPlayer(root));
for(const root of qa(document,'[data-animation-kind="oil-drop"]'))players.push(attachOilPlayer(root));
for(const root of qa(document,'[data-animation-kind="photon-arrival"]'))players.push(attachPhotonArrivalPlayer(root));
for(const root of qa(document,'[data-animation-kind="mixed-decay"]'))players.push(attachDecayPlayer(root));
for(const root of qa(document,'[data-animation-kind="bragg-reflection"]'))players.push(attachBraggPlayer(root));
for(const root of qa(document,'[data-animation-kind="closed-pipe-modes"]'))players.push(attachClosedPipePlayer(root));
for(const root of qa(document,'[data-animation-kind="string-modes"]'))players.push(attachModePlayer(root));
for(const root of qa(document,'[data-animation-kind="electron-em-ratio"]'))players.push(attachRatioPlayer(root));
for(const root of qa(document,'[data-animation-kind="helical-particle"]'))players.push(attachHelixPlayer(root));
for(const root of qa(document,'[data-animation-kind="hydrogen-cascade"]'))players.push(attachCascadePlayer(root));
for(const root of qa(document,'[data-animation-kind="two-rod-induction"]'))players.push(attachRodPlayer(root));
for(const root of qa(document,'[data-animation-kind="gravity-gradient"]'))players.push(attachGradientPlayer(root));
for(const root of qa(document,'[data-animation-kind="balance-calibration"]'))players.push(attachBalancePlayer(root));
for(const root of qa(document,'[data-animation-kind="pendulum-release"]'))players.push(attachReleasePlayer(root));
for(const root of qa(document,'[data-animation-kind="turntable-friction"]'))players.push(attachTurntablePlayer(root));
for(const root of qa(document,'[data-animation-kind="doppler-pass"]'))players.push(attachPassPlayer(root));
for(const root of qa(document,'[data-animation-kind="movable-pulley"]'))players.push(attachPulleyPlayer(root));
for(const root of qa(document,'[data-animation-kind="accelerating-pulse-source"]'))players.push(attachPulsePlayer(root));
for(const root of qa(document,'[data-animation-kind="wind-pulse-transit"]'))players.push(attachWindPulsePlayer(root));
for(const root of qa(document,'[data-animation-kind="oscillating-receiver"]'))players.push(attachReceiverPlayer(root));
for(const root of qa(document,'[data-animation-kind="point-charge-equilibrium"]'))players.push(attachEquilibriumPlayer(root));
for(const root of qa(document,'[data-animation-kind="cyclotron-count"]'))players.push(attachCyclotronPlayer(root));
for(const root of qa(document,'[data-animation-kind="parallel-wire-field"]'))players.push(attachWirePlayer(root));
for(const root of qa(document,'[data-animation-kind="dc-load-line"]'))players.push(attachLoadPlayer(root));
for(const root of qa(document,'[data-animation-kind="phase-sensor-wave"]'))players.push(attachPhasePlayer(root));
for(const root of qa(document,'[data-animation-kind="dual-null-bridge"]'))players.push(attachBridgePlayer(root));
for(const root of qa(document,'[data-animation-kind="cell-array"]'))players.push(attachCellPlayer(root));
for(const root of qa(document,'[data-animation-kind="resistor-tree"]'))players.push(attachTreePlayer(root));
for(const root of qa(document,'[data-animation-kind="concentric-flux"]'))players.push(attachFluxMeasurementPlayer(root));
for(const root of qa(document,'[data-animation-kind="wedge-support"]'))players.push(attachWedgeSupportPlayer(root));
for(const root of qa(document,'[data-animation-kind="transformer-transmission"]'))players.push(attachTransmissionPlayer(root));
for(const root of qa(document,'[data-animation-kind="weigh-immersion"]'))players.push(attachWeighPlayer(root));
for(const root of qa(document,'[data-animation-kind="incline-scale"]'))players.push(attachInclineScalePlayer(root));
for(const root of qa(document,'[data-animation-kind="eddy-tube"]'))players.push(attachEddyTubePlayer(root));
for(const root of qa(document,'[data-animation-kind="rope-over-edge"]'))players.push(attachRopePlayer(root));
for(const root of qa(document,'[data-animation-kind="helical-friction"]'))players.push(attachFrictionHelixPlayer(root));
for(const root of qa(document,'[data-animation-kind="massive-spring"]'))players.push(attachMassivePlayer(root));
for(const root of qa(document,'[data-animation-kind="slack-cords"]'))players.push(attachSlackPlayer(root));
for(const root of qa(document,'[data-animation-kind="free-wedge"]'))players.push(attachFreeWedgePlayer(root));
for(const root of qa(document,'[data-animation-kind="orthogonal-wall"]'))players.push(attachWallPlayer(root));
for(const root of qa(document,'[data-animation-kind="floating-plate"]'))players.push(attachFloatingPlayer(root));
for(const root of qa(document,'[data-animation-kind="rlc-half-power"]'))players.push(attachRlcPlayer(root));
for(const root of qa(document,'[data-animation-kind="katankoton"]'))players.push(attachKatankotonPlayer(root));
for(const root of qa(document,'[data-animation-kind="disk-balance"]'))players.push(attachDiskPlayer(root));
for(const root of qa(document,'[data-animation-kind="sliding-load"]'))players.push(attachSlidingPlayer(root));
const toc=q(document,'.toc');
const narrowLayout=matchMedia('(width < 768px)');
if(toc){
  const syncToc=()=>{toc.open=!narrowLayout.matches;};
  syncToc();
  narrowLayout.addEventListener('change',syncToc);
}
const detailRequests=new Map();
async function loadFormula(el){
  if(!el.dataset.formulaSource)return el;
  const id=el.id;
  if(!detailRequests.has(id))detailRequests.set(id,(async()=>{
    try{
      const response=await fetch(el.dataset.formulaSource);
      if(!response.ok)throw Error('HTTP '+response.status);
      const template=document.createElement('template');
      template.innerHTML=await response.json();
      const article=template.content.firstElementChild;
      if(article?.id!==id||!article.classList.contains('formula'))throw Error('invalid formula detail');
      const wrapper=document.createElement('li');wrapper.className='formula-index-detail';
      wrapper.append(article);el.replaceWith(wrapper);
      await window.MathJax?.startup?.promise;
      await window.MathJax?.typesetPromise?.([article]);
      return article;
    }catch(error){
      console.error(error);
      // Keep the original fallback link available, even if typesetting fails.
      return byId(id)||el;
    }finally{detailRequests.delete(id);}
  })());
  return detailRequests.get(id);
}
async function revealAnchor(hash){
  let id;
  try{id=decodeURIComponent(hash.slice(1));}catch{return;}
  let el=byId(id);
  if(!el)return;
  if(el.closest('#formula-reference'))showReference();
  if(toc){
    const link=qa(toc,'[data-formula-unit] a').find(a=>a.getAttribute('href')==='#'+id);
    const group=link?.closest('details[data-formula-unit]');
    if(group)group.open=true;
  }
  if(el.tagName==='DETAILS')el.open=true;
  for(let node=el.parentElement;node;node=node.parentElement)
    if(node.tagName==='DETAILS')node.open=true;
  if(el.dataset.formulaSource){
    el=await loadFormula(el);
    if(location.hash===hash)el.scrollIntoView();
  }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a){
    revealAnchor(a.hash);
    if(toc&&a.closest('.toc')&&narrowLayout.matches)toc.open=false;
  }
});
window.addEventListener('hashchange',()=>revealAnchor(location.hash));

for(const form of qa(document,'[data-problem-filter]')){
  const list=q(document,'[data-problem-list]');
  const rows=qa(list,'.problem-row');
  const category=q(form,'[data-category-filter]');
  const categoryNavigation=category.hasAttribute('data-category-navigation');
  if(categoryNavigation)category.addEventListener('change',()=>{
    const href=category.selectedOptions[0]?.dataset.href;
    if(href)location.assign(href);
  });
  const normalize=s=>s.normalize('NFKC').toLocaleLowerCase();
  function filter(){
    const search=normalize(q(form,'[data-query]').value.trim());
    const cat=categoryNavigation?'':category.value;
    const level=q(form,'[data-difficulty-filter]').value;
    const tags=qa(form,'[data-tag]:checked').map(el=>el.value);
    let n=0;
    for(const row of rows){
      const ok=(!search||search.split(/\s+/).every(s=>normalize(row.dataset.search).includes(s)))
        &&(!cat||row.dataset.category===cat)&&(!level||row.dataset.difficulty===level)
        &&tags.every(tag=>JSON.parse(row.dataset.tags).includes(tag));
      row.hidden=!ok;if(ok)n++;
    }
    for(const group of qa(list,'[data-listing-group]')){
      group.hidden=!qa(group,'.problem-row').some(row=>!row.hidden);
      const link=toc&&q(toc,'a[href="#'+group.id+'"]');
      if(link)link.closest('li').hidden=group.hidden;
    }
    q(document,'[data-count]').textContent=n+' 件';
    q(document,'[data-empty]').hidden=n!==0;
  }
  form.addEventListener('input',filter);
  form.addEventListener('change',filter);
  form.addEventListener('submit',e=>{e.preventDefault();filter();});
  form.addEventListener('reset',()=>setTimeout(filter,0));
  filter();
  // Navigation and filtering must not accept changes before their handlers exist.
  category.disabled=false;
}

for(const root of qa(document,'[data-animation-kind="resistor-contacts"]'))players.push(attachContactPlayer(root));
for(const root of qa(document,'[data-animation-kind="immersed-cart"]'))players.push(attachCartPlayer(root));
for(const root of qa(document,'[data-animation-kind="vapor-transfer"]'))players.push(attachVaporPlayer(root));
for(const root of qa(document,'[data-animation-kind="reflection-beat"]'))players.push(attachBeatPlayer(root));
 for(const root of qa(document,'[data-animation-kind="series-impulse"]'))players.push(attachSeriesPlayer(root));
 for(const root of qa(document,'[data-animation-kind="doppler-pipe"]'))players.push(attachPipePlayer(root));
for(const root of qa(document,'[data-animation-kind="thermal-compression"]'))players.push(attachThermalPlayer(root));
for(const root of qa(document,'[data-animation-kind="polarizer-angle"]'))players.push(attachPolarizerPlayer(root));
for(const root of qa(document,'[data-animation-kind="settling-drag"]'))players.push(attachSettlingPlayer(root));
for(const root of qa(document,'[data-animation-kind="apparent-depth"]'))players.push(attachDepthPlayer(root));
for(const root of qa(document,'[data-animation-kind="circular-flux"]'))players.push(attachCircularPlayer(root));
for(const root of qa(document,'[data-animation-kind="layered-refraction"]'))players.push(attachLayeredPlayer(root));
for(const root of qa(document,'[data-animation-kind="water-wave-fronts"]'))players.push(attachWaterWavePlayer(root));
for(const root of qa(document,'[data-animation-kind="circular-wave-interference"]'))players.push(attachCircularWavePlayer(root));
for(const root of qa(document,'[data-animation-kind="crossed-plane-waves"]'))players.push(attachCrossedPlayer(root));
for(const root of qa(document,'[data-animation-kind="electron-diffraction"]'))players.push(attachDiffractionPlayer(root));
for(const root of qa(document,'[data-animation-kind="fringe-imaging"]'))players.push(attachImagingPlayer(root));
for(const root of qa(document,'[data-animation-kind="electric-reversal"]'))players.push(attachReversalPlayer(root));
for(const root of qa(document,'[data-animation-kind="sector-flux"]'))players.push(attachSectorPlayer(root));
for(const root of qa(document,'[data-animation-kind="flux-loop"]'))players.push(attachLoopPlayer(root));
for(const root of qa(document,'[data-animation-kind="em-002-charge"]'))players.push(attachChargePlayer(root));
for(const root of qa(document,'[data-animation-kind="photoelectron-filter"]'))players.push(attachPhotoPlayer(root));
for(const root of qa(document,'[data-animation-kind="xray-spectrum"]'))players.push(attachXrayPlayer(root));
for(const root of qa(document,'[data-animation-kind="dielectric-configurations"]'))players.push(attachDielectricPlayer(root));
for(const root of qa(document,'[data-animation-kind="capacitor-overlap"]'))players.push(attachOverlapPlayer(root));
for(const root of qa(document,'[data-animation-kind="mirror-fringes"]'))players.push(attachMirrorPlayer(root));
for(const root of qa(document,'[data-animation-kind="prism-deviation"]'))players.push(attachPrismPlayer(root));
for(const root of qa(document,'[data-animation-kind="two-gas-piston"]'))players.push(attachPistonPlayer(root));
for(const root of qa(document,'[data-animation-kind="rectifier-wave"]'))players.push(attachRectifierPlayer(root));
for(const root of qa(document,'[data-animation-kind="accelerating-float"]'))players.push(attachFloatPlayer(root));
for(const root of qa(document,'[data-animation-kind="latitude-plumb"]'))players.push(attachLatitudePlayer(root));
for(const root of qa(document,'[data-animation-kind="hall-plate"]'))players.push(attachHallPlayer(root));
for(const root of qa(document,'[data-animation-kind="rainbow-ray"]'))players.push(attachRainbowPlayer(root));
for(const root of qa(document,'[data-animation-kind="wedge-fringes"]'))players.push(attachWedgePlayer(root));
for(const root of qa(document,'[data-animation-kind="grating-screen"]'))players.push(attachGratingPlayer(root));
for(const root of qa(document,'[data-animation-kind="radiation-pressure"]'))players.push(attachPressurePlayer(root));
for(const root of qa(document,'[data-animation-kind="newton-rings"]'))players.push(attachRingPlayer(root));
for(const root of qa(document,'[data-animation-kind="slit-masks"]'))players.push(attachMaskPlayer(root));
for(const root of qa(document,'[data-animation-kind="concave-mirror"]'))players.push(attachConcavePlayer(root));
for(const root of qa(document,'[data-animation-kind="single-slit"]'))players.push(attachSlitPlayer(root));
for(const root of qa(document,'[data-animation-kind="dual-source-pressure"]'))players.push(attachDualPlayer(root));
for(const root of qa(document,'[data-animation-kind="shm-coincidence"]'))players.push(attachCoincidencePlayer(root));
for(const root of qa(document,'[data-animation-kind="inclined-projectile"]'))players.push(attachProjectileInclinePlayer(root));
for(const root of qa(document,'[data-animation-kind="field-cycle-impulse"]'))players.push(attachFieldPlayer(root));
for(const root of qa(document,'[data-animation-kind="binary-star-orbit"]'))players.push(attachBinaryPlayer(root));
for(const root of qa(document,'[data-animation-kind="kundt-tube"]'))players.push(attachKundtPlayer(root));
for(const root of qa(document,'[data-animation-kind="charged-slab"]'))players.push(attachSlabPlayer(root));
for(const root of qa(document,'[data-animation-kind="circuit-calorimetry"]'))players.push(attachCalorimetryPlayer(root));
for(const root of qa(document,'[data-animation-kind="heat-loss-calorimetry"]'))players.push(attachLossPlayer(root));
for(const root of qa(document,'[data-animation-kind="hot-air-support"]'))players.push(attachHotAirPlayer(root));
for(const root of qa(document,'[data-animation-kind="heat-capacity-comparison"]'))players.push(attachComparisonPlayer(root));
for(const root of qa(document,'[data-animation-kind="connected-vessels"]'))players.push(attachConnectedPlayer(root));
for(const root of qa(document,'[data-animation-kind="photo-charge"]'))players.push(attachPhotoChargePlayer(root));
for(const root of qa(document,'[data-animation-kind="gas-spring"]'))players.push(attachGasSpringPlayer(root));
for(const root of qa(document,'[data-animation-kind="mean-free-path"]'))players.push(attachMeanFreePlayer(root));
for(const root of qa(document,'[data-animation-kind="selective-membrane"]'))players.push(attachMembranePlayer(root));
for(const root of qa(document,'[data-animation-kind="gas-mixture"]'))players.push(attachMixturePlayer(root));
for(const root of qa(document,'[data-animation-kind="atmosphere-layers"]'))players.push(attachLayerPlayer(root));
for(const root of qa(document,'[data-animation-kind="rectangular-cycle"]'))players.push(attachCyclePlayer(root));
for(const root of qa(document,'[data-animation-kind="vt-triangle-cycle"]'))players.push(attachVtPlayer(root));
for(const root of qa(document,'[data-animation-kind="load-power"]'))players.push(attachPowerPlayer(root));
for(const root of qa(document,'[data-animation-kind="rod-wall-limit"]'))players.push(attachRodWallPlayer(root));
for(const root of qa(document,'[data-animation-kind="bent-rod"]'))players.push(attachBentPlayer(root));
for(const root of qa(document,'[data-animation-kind="spring-magnetic-damping"]'))players.push(attachSpringDampingPlayer(root));
for(const root of qa(document,'[data-animation-kind="thermo-optic-fringes"]'))players.push(attachThermoOpticPlayer(root));
for(const root of qa(document,'[data-animation-kind="thermal-resonance"]'))players.push(attachResonancePlayer(root));
for(const root of qa(document,'[data-animation-kind="bounce-timing"]'))players.push(attachBouncePlayer(root));
for(const root of qa(document,'[data-animation-kind="gravity-tunnel"]'))players.push(attachTunnelPlayer(root));
for(const root of qa(document,'[data-animation-kind="staircase-projectile"]'))players.push(attachStaircasePlayer(root));
for(const root of qa(document,'[data-animation-kind="two-ball-rebound"]'))players.push(attachTwoBallPlayer(root));
for(const root of qa(document,'[data-animation-kind="ice-calorimetry"]'))players.push(attachIcePlayer(root));
for(const root of qa(document,'[data-animation-kind="lc-partition"]'))players.push(attachLcPlayer(root));
for(const root of qa(document,'[data-animation-kind="string-packets"]'))players.push(attachPacketPlayer(root));
for(const root of qa(document,'[data-animation-kind="defocus-circle"]'))players.push(attachDefocusPlayer(root));
for(const root of qa(document,'[data-animation-kind="mutual-induction"]'))players.push(attachMutualPlayer(root));
for(const root of qa(document,'[data-animation-kind="coil-transit"]'))players.push(attachCoilTransitPlayer(root));
for(const root of qa(document,'[data-animation-kind="two-lens"]'))players.push(attachTwoLensPlayer(root));
for(const root of qa(document,'[data-animation-kind="stepped-float"]'))players.push(attachSteppedFloatPlayer(root));
for(const root of qa(document,'[data-animation-kind="inverted-vessel"]'))players.push(attachVesselPlayer(root));
for(const root of qa(document,'[data-animation-kind="radial-pull"]'))players.push(attachRadialPlayer(root));
for(const root of qa(document,'[data-animation-kind="incline-spring"]'))players.push(attachInclinePlayer(root));
for(const root of qa(document,'[data-animation-kind="rotating-spring"]'))players.push(attachRotatingSpringPlayer(root));
for(const root of qa(document,'[data-animation-kind="plate-release"]'))players.push(attachPlatePlayer(root));
for(const root of qa(document,'[data-animation-kind="accelerating-pendulum"]'))players.push(attachAccelPendPlayer(root));
for(const root of qa(document,'[data-animation-kind="hemisphere-release"]'))players.push(attachHemispherePlayer(root));
for(const root of qa(document,'[data-animation-kind="mass-loading"]'))players.push(attachLoadingPlayer(root));
for(const root of qa(document,'[data-animation-kind="two-string-circle"]'))players.push(attachStringsPlayer(root));
for(const root of qa(document,'[data-animation]:not([data-animation-kind="massive-spring"]):not([data-animation-kind="slack-cords"]):not([data-animation-kind="free-wedge"]):not([data-animation-kind="two-string-circle"]):not([data-animation-kind="mass-loading"]):not([data-animation-kind="hemisphere-release"]):not([data-animation-kind="accelerating-pendulum"]):not([data-animation-kind="orthogonal-wall"]):not([data-animation-kind="incline-spring"]):not([data-animation-kind="weigh-immersion"]):not([data-animation-kind="incline-scale"]):not([data-animation-kind="eddy-tube"]):not([data-animation-kind="rope-over-edge"]):not([data-animation-kind="helical-friction"]):not([data-animation-kind="radial-pull"]):not([data-animation-kind="movable-pulley"]):not([data-animation-kind="circular-wave-interference"]):not([data-animation-kind="wind-pulse-transit"]):not([data-animation-kind="accelerating-pulse-source"]):not([data-animation-kind="crossed-plane-waves"]):not([data-animation-kind="water-wave-fronts"]):not([data-animation-kind="cyclotron-count"]):not([data-animation-kind="point-charge-equilibrium"]):not([data-animation-kind="parallel-wire-field"]):not([data-animation-kind="inclined-projectile"]):not([data-animation-kind="field-cycle-impulse"]):not([data-animation-kind="mutual-induction"]):not([data-animation-kind="doppler-pass"]):not([data-animation-kind="oscillating-receiver"]):not([data-animation-kind="dc-load-line"]):not([data-animation-kind="phase-sensor-wave"]):not([data-animation-kind="dual-null-bridge"]):not([data-animation-kind="cell-array"]):not([data-animation-kind="resistor-tree"]):not([data-animation-kind="concentric-flux"]):not([data-animation-kind="wedge-support"]):not([data-animation-kind="transformer-transmission"]):not([data-animation-kind="floating-plate"]):not([data-animation-kind="selective-membrane"]):not([data-animation-kind="photo-charge"]):not([data-animation-kind="gas-spring"]):not([data-animation-kind="gas-mixture"]):not([data-animation-kind="mean-free-path"]):not([data-animation-kind="atmosphere-layers"]):not([data-animation-kind="dual-source-pressure"]):not([data-animation-kind="shm-coincidence"]):not([data-animation-kind="binary-star-orbit"]):not([data-animation-kind="rectangular-cycle"]):not([data-animation-kind="vt-triangle-cycle"]):not([data-animation-kind="load-power"]):not([data-animation-kind="rod-wall-limit"]):not([data-animation-kind="bent-rod"]):not([data-animation-kind="spring-magnetic-damping"]):not([data-animation-kind="thermo-optic-fringes"]):not([data-animation-kind="thermal-resonance"]):not([data-animation-kind="bounce-timing"]):not([data-animation-kind="gravity-tunnel"]):not([data-animation-kind="staircase-projectile"]):not([data-animation-kind="two-ball-rebound"]):not([data-animation-kind="kundt-tube"]):not([data-animation-kind="charged-slab"]):not([data-animation-kind="circuit-calorimetry"]):not([data-animation-kind="heat-loss-calorimetry"]):not([data-animation-kind="hot-air-support"]):not([data-animation-kind="heat-capacity-comparison"]):not([data-animation-kind="connected-vessels"]):not([data-animation-kind="ice-calorimetry"]):not([data-animation-kind="banked-support"]):not([data-animation-kind="lc-partition"]):not([data-animation-kind="string-packets"]):not([data-animation-kind="single-slit"]):not([data-animation-kind="concave-mirror"]):not([data-animation-kind="inverted-vessel"]):not([data-animation-kind="coil-transit"]):not([data-animation-kind="stepped-float"]):not([data-animation-kind="two-lens"]):not([data-animation-kind="defocus-circle"]):not([data-animation-kind="orbit-shift"]):not([data-animation-kind="spring-drop"]):not([data-animation-kind="beta-threshold"]):not([data-animation-kind="elastic-recoil"]):not([data-animation-kind="two-body-decay"]):not([data-animation-kind="photon-recoil"]):not([data-animation-kind="compton-scattering"]):not([data-animation-kind="oil-drop"]):not([data-animation-kind="photon-arrival"]):not([data-animation-kind="mixed-decay"]):not([data-animation-kind="closed-pipe-modes"]):not([data-animation-kind="string-modes"]):not([data-animation-kind="electron-em-ratio"]):not([data-animation-kind="helical-particle"]):not([data-animation-kind="hydrogen-cascade"]):not([data-animation-kind="bragg-reflection"]):not([data-animation-kind="two-rod-induction"]):not([data-animation-kind="gravity-gradient"]):not([data-animation-kind="cone-motion"]):not([data-animation-kind="water-cart"]):not([data-animation-kind="slit-masks"]):not([data-animation-kind="balance-calibration"]):not([data-animation-kind="pendulum-release"]):not([data-animation-kind="turntable-friction"]):not([data-animation-kind="newton-rings"]):not([data-animation-kind="rlc-half-power"]):not([data-animation-kind="mirror-fringes"]):not([data-animation-kind="radiation-pressure"]):not([data-animation-kind="grating-screen"]):not([data-animation-kind="dielectric-configurations"]):not([data-animation-kind="capacitor-overlap"]):not([data-animation-kind="wedge-fringes"]):not([data-animation-kind="xray-spectrum"]):not([data-animation-kind="rainbow-ray"]):not([data-animation-kind="accelerating-float"]):not([data-animation-kind="latitude-plumb"]):not([data-animation-kind="hall-plate"]):not([data-animation-kind="rectifier-wave"]):not([data-animation-kind="two-gas-piston"]):not([data-animation-kind="prism-deviation"]):not([data-animation-kind="photoelectron-filter"]):not([data-animation-kind="em-002-charge"]):not([data-animation-kind="sector-flux"]):not([data-animation-kind="flux-loop"]):not([data-animation-kind="fringe-imaging"]):not([data-animation-kind="apparent-depth"]):not([data-animation-kind="circular-flux"]):not([data-animation-kind="layered-refraction"]):not([data-animation-kind="vapor-transfer"]):not([data-animation-kind="reflection-beat"]):not([data-animation-kind="doppler-pipe"]):not([data-animation-kind="series-impulse"]):not([data-animation-kind="thermal-compression"]):not([data-animation-kind="polarizer-angle"]):not([data-animation-kind="sliding-load"]):not([data-animation-kind="disk-balance"]):not([data-animation-kind="katankoton"]):not([data-animation-kind="settling-drag"]):not([data-animation-kind="immersed-cart"]):not([data-animation-kind="electron-diffraction"]):not([data-animation-kind="resistor-contacts"]):not([data-animation-kind="electric-reversal"])')){
  if(root.dataset.animationKind==='rotating-spring')continue;
  if(root.dataset.animationKind==='plate-release')continue;
  const initial=fromMeasurements(JSON.parse(root.dataset.animation));
  let p=initial,t=0,playing=false,prev=null,raf=0;
  const slider=q(root,'[data-time]'),button=q(root,'[data-play]');
  const output=q(root,'[data-state]'),trial=q(root,'[data-trial]');
  const attr=(el,name,value)=>el.setAttribute(name,String(value));
  function draw(){
    const s=stateAt(p,t),x=G.origin+G.scale*s.x;
    attr(q(root,'[data-cart]'),'transform','translate('+x+' 0)');
    attr(q(root,'[data-spring]'),'d',cartSpring(x));
    const [gx,gy]=graphPoint(p,t,s.x);
    attr(q(root,'[data-cursor]'),'d','M '+gx+' '+G.top+' V '+G.bottom);
    attr(q(root,'[data-point]'),'cx',gx);
    attr(q(root,'[data-point]'),'cy',gy);
    slider.value=String(t);
    output.textContent='t = '+t.toFixed(3)+' s / x = '+s.x.toFixed(3)+' m / v = '+s.v.toFixed(3)+' m/s / K = '+s.K.toFixed(3)+' J / U = '+s.U.toFixed(3)+' J / E = '+s.E.toFixed(3)+' J';
  }
  function stop(){
    playing=false;prev=null;cancelAnimationFrame(raf);
    button.textContent='再生';button.setAttribute('aria-pressed','false');
  }
  function frame(now){
    if(!playing)return;
    if(prev!==null)t=(t+Math.min((now-prev)/1000,0.1))%p.T;
    prev=now;draw();raf=requestAnimationFrame(frame);
  }
  function updateTrial(){
    stop();p=trial.value==='second'?withPeriod(initial,initial.secondPeriod):initial;
    t=0;slider.max=String(p.T);
    attr(q(root,'[data-curve]'),'d',curve(p));
    qa(root,'[data-cross]').forEach((el,i)=>{
      const [x,y]=markers(p)[i];
      attr(el,'cx',x);attr(el,'cy',y);
    });
    qa(root,'[data-tick]').forEach(el=>{
      el.textContent=(Number(el.dataset.tick)*p.T/4).toFixed(2);
    });
    draw();
  }
  button.addEventListener('click',()=>{
    if(playing){stop();return;}
    if(t>=p.T)t=0;
    playing=true;prev=null;button.textContent='停止';button.setAttribute('aria-pressed','true');raf=requestAnimationFrame(frame);
  });
  q(root,'[data-reset]').addEventListener('click',()=>{stop();t=0;draw();});
  slider.addEventListener('input',()=>{stop();t=Math.min(p.T,Math.max(0,Number(slider.value)));draw();});
  trial.addEventListener('change',updateTrial);
  const details=root.closest('details');
  if(details)details.addEventListener('toggle',()=>{if(!details.open)stop();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    if(!entries[0].isIntersecting)stop();
  }).observe(root);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
  players.push(stop);
  updateTrial();
}

const reference=byId('formula-reference'),flash=byId('flashcards');
function showReference(){
  if(reference&&flash){reference.hidden=false;flash.hidden=true;}
}
function initCards(formulas){
  const key='kyn-formula-progress-v1';
  let learned={};
  try{const data=JSON.parse(localStorage.getItem(key)||'{}');if(data&&typeof data==='object'&&!Array.isArray(data))learned=data;}catch{}
  const all=formulas.flatMap(f=>f.cards.map(c=>({f,c,id:f.id+':'+c.type})));
  let deck=[],index=0,open=false;
  const get=s=>q(flash,s);
  const category=get('[data-f-category]'),level=get('[data-f-level]'),type=get('[data-f-type]'),order=get('[data-f-order]'),unlearned=get('[data-f-unlearned]');
  const answer=get('[data-f-answer]'),front=get('[data-f-front-equation]'),revealButton=get('[data-f-reveal]');
  const question=get('[data-f-question]');
  // Serialize dynamic MathJax jobs; ignore nodes from earlier card renders.
  let mathQueue=Promise.resolve();
  function clearMath(root){
    if(window.MathJax?.typesetClear)window.MathJax.typesetClear([root]);
    root.replaceChildren();root.hidden=true;
  }
  function typeset(node){
    mathQueue=mathQueue.catch(console.error).then(async()=>{
      await window.MathJax?.startup?.promise;
      if(node.isConnected&&window.MathJax?.typesetPromise)await window.MathJax.typesetPromise([node]);
      if(!node.isConnected)window.MathJax?.typesetClear?.([node]);
    }).catch(console.error);
  }
  function clearAnswer(){
    clearMath(answer);open=false;
    revealButton.textContent='答えを表示';
    revealButton.setAttribute('aria-expanded','false');
    get('[data-f-learned]').disabled=true;
    get('[data-f-review]').disabled=true;
  }
  function equationNode(f){
    const eq=document.createElement('div');eq.textContent='\\['+f.equation+'\\]';return eq;
  }
  function save(){try{localStorage.setItem(key,JSON.stringify(learned));}catch{}}
  function refresh(){
    deck=all.filter(({f,c,id})=>(!category.value||f.category===category.value)
      &&(level.value==='standard'?f.level!=='advanced':level.value==='all'||!level.value||f.level===level.value)
      &&(!type.value||c.type===type.value)&&(!unlearned.checked||learned[id]!=='learned'));
    if(order.value==='shuffle')for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    index=0;render();
  }
  function render(){
    clearAnswer();clearMath(front);clearMath(question);
    const card=deck[index];
    get('[data-f-card]').hidden=!card;
    get('[data-f-empty]').hidden=!!card;
    const done=all.filter(c=>learned[c.id]==='learned').length;
    get('[data-f-progress]').textContent='学習済み '+done+' / '+all.length+' 枚'+(card?'　表示 '+(index+1)+' / '+deck.length:'');
    if(!card)return;
    get('[data-f-meta]').textContent=(learned[card.id]==='learned'?'学習済み':learned[card.id]==='review'?'要復習':'未学習');
    // Give each prompt its own node so queued MathJax jobs cannot render a previous card.
    const prompt=document.createElement('span');prompt.textContent=card.c.prompt;
    question.append(prompt);question.hidden=false;typeset(prompt);
    if(['condition','meaning'].includes(card.c.type)){
      const eq=equationNode(card.f);front.append(eq);front.hidden=false;typeset(eq);
    }
    get('[data-f-link]').href='#'+card.f.id;
    revealButton.disabled=false;
    get('[data-f-prev]').disabled=index===0;
    get('[data-f-next]').disabled=index>=deck.length-1;
    get('[data-f-learned]').disabled=true;
    get('[data-f-review]').disabled=true;
  }
  function reveal(){
    if(!deck[index])return;
    if(open){clearAnswer();return;}
    const {f,c}=deck[index],body=document.createElement('div');
    answer.append(body);
    if(c.answer){
      const direct=document.createElement('p');direct.className='flashcard-direct-answer';direct.dataset.fDirectAnswer='';direct.textContent=c.answer;body.append(direct);
    }
    if(!['condition','meaning'].includes(c.type))body.append(equationNode(f));
    const table=document.createElement('table');table.className='formula-symbols';table.setAttribute('aria-label','記号の意味と単位');
    const title=document.createElement('p'),heading=document.createElement('strong');heading.textContent='記号の意味と単位';title.append(heading);body.append(title);
    const head=table.createTHead().insertRow();
    for(const label of ['記号','意味','単位']){const th=document.createElement('th');th.scope='col';th.textContent=label;head.append(th);}
    const tbody=table.createTBody();
    for(const definition of f.units){const row=tbody.insertRow(),symbol=document.createElement('th');symbol.scope='row';symbol.textContent=definition.symbol;row.append(symbol);row.insertCell().textContent=definition.meaning;row.insertCell().textContent=definition.unit;}
    body.append(table);
    for(const [label,value] of [['意味',f.meaning],['成立条件',f.conditions]]){
      if(!value)continue;
      const p=document.createElement('p'),strong=document.createElement('strong');strong.textContent=label+'：';p.append(strong);body.append(p);
      for(const line of String(value).split('\n')){const row=document.createElement('div');row.className='formula-line';row.textContent=line;body.append(row);}
    }
    answer.hidden=false;open=true;
    revealButton.textContent='答えを閉じる';revealButton.setAttribute('aria-expanded','true');
    get('[data-f-learned]').disabled=false;get('[data-f-review]').disabled=false;
    typeset(body);
  }
  function mark(status){
    if(!open||!deck[index])return;
    learned[deck[index].id]=status;save();
    if(unlearned.checked&&status==='learned'){deck.splice(index,1);index=Math.min(index,Math.max(0,deck.length-1));}
    else if(index<deck.length-1)index++;
    render();
  }
  for(const el of [category,level,type,order,unlearned])el.addEventListener('change',refresh);
  get('[data-f-reveal]').addEventListener('click',reveal);
  get('[data-f-prev]').addEventListener('click',()=>{if(index>0){index--;render();}});
  get('[data-f-next]').addEventListener('click',()=>{if(index<deck.length-1){index++;render();}});
  get('[data-f-learned]').addEventListener('click',()=>mark('learned'));
  get('[data-f-review]').addEventListener('click',()=>mark('review'));
  get('[data-f-reset]').addEventListener('click',()=>{learned={};save();refresh();});
  get('[data-f-link]').addEventListener('click',showReference);
  return refresh;
}
if(reference&&flash){
  const data=byId('formula-data');
  let refreshCards,loading;
  const openCards=q(reference,'[data-mode="cards"]');
  openCards.addEventListener('click',async()=>{
    if(!refreshCards){
      openCards.disabled=true;
      try{
        loading??=data.dataset.src?fetch(data.dataset.src).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();}):Promise.resolve(JSON.parse(data.textContent));
        refreshCards=initCards(await loading);
        openCards.textContent='フラッシュカードで学ぶ';
      }catch(error){console.error(error);loading=null;openCards.textContent='読み込みに失敗しました。再試行';return;}
      finally{openCards.disabled=false;}
    }
    reference.hidden=true;flash.hidden=false;refreshCards();
  });
  q(flash,'[data-mode="reference"]').addEventListener('click',showReference);
}
for(const button of qa(document,'[data-open-answers],[data-close-answers]'))button.addEventListener('click',()=>qa(document,'main details.answer').forEach(el=>el.open=button.hasAttribute('data-open-answers')));
revealAnchor(location.hash);
let printState=[];
window.addEventListener('beforeprint',()=>{
  players.forEach(stop=>stop());
  printState=qa(document,'main details').map(el=>[el,el.open]);
  printState.forEach(([el])=>el.open=true);
});
window.addEventListener('afterprint',()=>{printState.forEach(([el,open])=>el.open=open);printState=[];});
