import {wedgeState} from '../src/physics/wedge-support.mjs';
import {stringsParams} from '../src/physics/two-string-circle.mjs';
import {massiveParams} from '../src/physics/massive-spring.mjs';
import {slackParams} from '../src/physics/slack-cords.mjs';
import {loadingParams} from '../src/physics/mass-loading.mjs';
import {hemisphereParams} from '../src/physics/hemisphere-release.mjs';
import {accelPendParams} from '../src/physics/accelerating-pendulum.mjs';
import {wallParams} from '../src/physics/orthogonal-wall.mjs';
import {inclineParams} from '../src/physics/incline-spring.mjs';
import {treeParams} from '../src/physics/resistor-tree.mjs';
import {fluxMeasurementState} from '../src/physics/concentric-flux.mjs';
import {weighParams} from '../src/physics/weigh-immersion.mjs';
import {inclineScaleParams} from '../src/physics/incline-scale.mjs';
import {radialParams} from '../src/physics/radial-pull.mjs';
import {phaseParams} from '../src/physics/phase-sensor-wave.mjs';
import {binaryParams} from '../src/physics/binary-star-orbit.mjs';
import {bridgeParams} from '../src/physics/dual-null-bridge.mjs';
import {coincidenceParams} from '../src/physics/shm-coincidence.mjs';
import {pulleyParams} from '../src/physics/movable-pulley.mjs';
import {circularParams as circularWaveParams} from '../src/physics/circular-wave-interference.mjs';
import {windParams} from '../src/physics/wind-pulse-transit.mjs';
import {pulseParams} from '../src/physics/accelerating-pulse-source.mjs';
import {transmissionParams} from '../src/physics/transformer-transmission.mjs';
import {floatingParams} from '../src/physics/floating-plate.mjs';
import {mutualParams} from '../src/physics/mutual-induction.mjs';
import {comptonState} from '../src/physics/compton-scattering.mjs';
import {oilParams} from '../src/physics/oil-drop.mjs';
import {iceParams} from '../src/physics/ice-calorimetry.mjs';
import {bankedParams} from '../src/physics/banked-support.mjs';
import {lcParams} from '../src/physics/lc-partition.mjs';
import {circularParams} from '../src/physics/circular-flux.mjs';
import {depthParams} from '../src/physics/apparent-depth.mjs';
import {defocusParams} from '../src/physics/defocus-circle.mjs';
import {maskParams} from '../src/physics/slit-masks.mjs';
import {ringParams} from '../src/physics/newton-rings.mjs';
import {mirrorParams} from '../src/physics/mirror-fringes.mjs';
import {pressureParams} from '../src/physics/radiation-pressure.mjs';
import {gratingParams} from '../src/physics/grating-screen.mjs';
import {hotAirParams} from '../src/physics/hot-air-support.mjs';
import {calorimetryParams} from '../src/physics/circuit-calorimetry.mjs';
import {lossParams} from '../src/physics/heat-loss-calorimetry.mjs';
import {slabParams} from '../src/physics/charged-slab.mjs';
import {dielectricParams} from '../src/physics/dielectric-configurations.mjs';
import {overlapParams} from '../src/physics/capacitor-overlap.mjs';
import {wedgeParams} from '../src/physics/wedge-fringes.mjs';
import {xrayParams} from '../src/physics/xray-spectrum.mjs';
import {rainbowParams} from '../src/physics/rainbow-ray.mjs';
import {floatParams} from '../src/physics/accelerating-float.mjs';
import {latitudeParams} from '../src/physics/latitude-plumb.mjs';
import {hallParams} from '../src/physics/hall-plate.mjs';
import {rectifierParams} from '../src/physics/rectifier-wave.mjs';
import {pistonParams} from '../src/physics/two-gas-piston.mjs';
import {prismParams} from '../src/physics/prism-deviation.mjs';
import {photoParams} from '../src/physics/photoelectron-filter.mjs';
import {chargeParams} from '../src/physics/em-002.mjs';
import {loopParams} from '../src/physics/flux-loop.mjs';
import {reversalParams} from '../src/physics/electric-reversal.mjs';
import {contactParams} from '../src/physics/resistor-contacts.mjs';
import {diskParams} from '../src/physics/disk-balance.mjs';
import {diffractionParams} from '../src/physics/electron-diffraction.mjs';
import {gradientParams} from '../src/physics/mec-013.mjs';
import {braggParams} from '../src/physics/bragg-reflection.mjs';
import {modeParams} from '../src/physics/string-modes.mjs';
import {ratioParams} from '../src/physics/electron-em-ratio.mjs';
import {cascadeParams} from '../src/physics/hydrogen-cascade.mjs';
import {rodParams} from '../src/physics/em-008.mjs';
import {turntableParams} from '../src/physics/mec-012.mjs';
import {slidingParams} from '../src/physics/sliding-load.mjs';
import {cartParams} from '../src/physics/immersed-cart.mjs';
import {thermalParams} from '../src/physics/thermal-compression.mjs';
import {reflectionBeat} from '../src/physics/reflection-beat.mjs';
import {vaporParams} from '../src/physics/vapor-transfer.mjs';
import {settlingParams} from '../src/physics/settling-drag.mjs';
import {loadContent} from '../src/content.mjs';
import {validate,formatStats} from '../src/schema.mjs';
import {fromMeasurements} from '../src/physics/shm.mjs';
const {problems,formulas}=loadContent();
validate(problems,formulas);
for(const p of problems)if(p.animation.kind==='two-string-circle')stringsParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='massive-spring'){for(const M of p.animation.params.masses)massiveParams(p.animation.params,M);}
for(const p of problems)if(p.animation.kind==='slack-cords'){for(const A of p.animation.params.amplitudes)slackParams(p.animation.params,A);}
for(const p of problems)if(p.animation.kind==='mass-loading')loadingParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='hemisphere-release')hemisphereParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='incline-scale')inclineScaleParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='wind-pulse-transit')windParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='accelerating-pulse-source')pulseParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='mutual-induction')mutualParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='ice-calorimetry')iceParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='lc-partition')lcParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='banked-support')bankedParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='apparent-depth')depthParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='circular-flux')circularParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='shm-gates')fromMeasurements(p.animation.params);
for(const p of problems)if(p.animation.kind==='vapor-transfer')vaporParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='reflection-beat'){const {f,c,u}=p.animation.params;if(!(c>0&&u>0&&u/c<=0.1))throw Error('beat params');reflectionBeat(f,u/c);}
for(const p of problems)if(p.animation.kind==='thermal-compression')thermalParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='settling-drag')settlingParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='bragg-reflection')braggParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='string-modes')modeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='electron-em-ratio')ratioParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='hydrogen-cascade')cascadeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='two-rod-induction')rodParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='gravity-gradient')gradientParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='turntable-friction')turntableParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='sliding-load')slidingParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='immersed-cart')cartParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='disk-balance')diskParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='resistor-contacts')contactParams(p.animation.params);
console.log('PASS: problem/formula schema and reciprocal links');
console.log(JSON.stringify(formatStats(problems),null,2));

for(const p of problems)if(p.animation.kind==='electron-diffraction')diffractionParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='electric-reversal')reversalParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='two-gas-piston')pistonParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='accelerating-float')floatParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='latitude-plumb')latitudeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='hall-plate')hallParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='em-002-charge')chargeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='flux-loop')loopParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='photoelectron-filter')photoParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='prism-deviation')prismParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='rectifier-wave')rectifierParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='rainbow-ray')rainbowParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='xray-spectrum')xrayParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='radiation-pressure')pressureParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='wedge-fringes')wedgeParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='charged-slab')slabParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='circuit-calorimetry')calorimetryParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='heat-loss-calorimetry')lossParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='hot-air-support')hotAirParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='dielectric-configurations')dielectricParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='capacitor-overlap')overlapParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='grating-screen')gratingParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='mirror-fringes')mirrorParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='newton-rings')ringParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='slit-masks')maskParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='defocus-circle')defocusParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='compton-scattering')comptonState(p.animation.params,90,0);
for(const p of problems)if(p.animation.kind==='oil-drop')oilParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='transformer-transmission')transmissionParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='floating-plate')floatingParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='circular-wave-interference')circularWaveParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='movable-pulley')pulleyParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='shm-coincidence')coincidenceParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='dual-null-bridge')bridgeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='resistor-tree')treeParams(p.animation.params);
for(const p of problems)if(p.animation.kind==='concentric-flux')fluxMeasurementState(p.animation.params,0);
for(const p of problems)if(p.animation.kind==='wedge-support')wedgeState(p.animation.params,0);

for(const p of problems)if(p.animation.kind==='binary-star-orbit')binaryParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='phase-sensor-wave')phaseParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='radial-pull')radialParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='weigh-immersion')weighParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='incline-spring')inclineParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='orthogonal-wall')wallParams(p.animation.params);

for(const p of problems)if(p.animation.kind==='accelerating-pendulum')accelPendParams(p.animation.params);
