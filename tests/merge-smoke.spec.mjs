import {loadProblems,loadFormulas} from '../src/content.mjs';
import {checkResistorContacts} from './resistor-contacts-browser.mjs';
import {checkImmersedCart} from './immersed-cart-browser.mjs';
import {test,expect} from '@playwright/test';
import {readFileSync,existsSync} from 'node:fs';
// Only these three tests run on ordinary PR/main changes. Exhaustive tests remain daily.
const enabled=process.env.CI_SCOPE==='smoke';
const scope=enabled?JSON.parse(readFileSync('.ci-scope.json','utf8')):null;
const problems=loadProblems().filter(p=>p.status==='formal');
const formulas=loadFormulas();
const sample=rows=>rows.length<=2?rows:[rows[0],rows.at(-1)];
const selected=scope?.selection==='selected';
const problemTargets=selected?sample(problems.filter(p=>scope.problems.includes(p.id))):problems.slice(0,1);
if(scope?.shared&&!problemTargets.length&&problems.length)problemTargets.push(problems[0]);
const vaporTarget=problems.find(p=>p.id==='THM-004');
if(scope?.shared&&vaporTarget&&!problemTargets.includes(vaporTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(vaporTarget);}
const beatTarget=problems.find(p=>p.id==='WAV-002');
if((scope?.shared||scope?.problems?.includes('WAV-002'))&&beatTarget&&!problemTargets.includes(beatTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(beatTarget);}
const thermalTarget=problems.find(p=>p.id==='THM-001');
if(scope?.problems?.includes('THM-001')&&thermalTarget&&!problemTargets.includes(thermalTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(thermalTarget);}
const polarizerTarget=problems.find(p=>p.id==='OPT-001');
if(scope?.problems?.includes('OPT-001')&&polarizerTarget&&!problemTargets.includes(polarizerTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(polarizerTarget);}
const settlingTarget=problems.find(p=>p.id==='MEC-010');
if(scope?.problems?.includes('MEC-010')&&settlingTarget&&!problemTargets.includes(settlingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(settlingTarget);}
const cartTarget=problems.find(p=>p.id==='MEC-001');
if(scope?.problems?.includes('MEC-001')&&cartTarget&&!problemTargets.includes(cartTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(cartTarget);}
const layeredTarget=problems.find(p=>p.id==='OPT-003');
if(scope?.problems?.includes('OPT-003')&&layeredTarget&&!problemTargets.includes(layeredTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(layeredTarget);}
// Prefer the actually changed sliding-load problem over unrelated shared-change representatives.
const slideTarget=problems.find(p=>p.id==='MEC-009');
if(scope?.problems?.includes('MEC-009')&&slideTarget&&!problemTargets.includes(slideTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(slideTarget);}
const diffractionTarget=problems.find(p=>p.id==='ATM-003');
if(scope?.problems?.includes('ATM-003')&&diffractionTarget&&!problemTargets.includes(diffractionTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(diffractionTarget);}
const diskTarget=problems.find(p=>p.id==='MEC-006');
if(scope?.problems?.includes('MEC-006')&&diskTarget&&!problemTargets.includes(diskTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(diskTarget);}
const imagingTarget=problems.find(p=>p.id==='OPT-002');
if(scope?.problems?.includes('OPT-002')&&imagingTarget&&!problemTargets.includes(imagingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(imagingTarget);}
const contactTarget=problems.find(p=>p.id==='EM-001');
if(scope?.problems?.includes('EM-001')&&contactTarget&&!problemTargets.includes(contactTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(contactTarget);}
const reversalTarget=problems.find(p=>p.id==='EM-003');
if(scope?.problems?.includes('EM-003')&&reversalTarget&&!problemTargets.includes(reversalTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(reversalTarget);}
const photoTarget=problems.find(p=>p.id==='ATM-001');
if(scope?.problems?.includes('ATM-001')&&photoTarget&&!problemTargets.includes(photoTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(photoTarget);}
const loopTarget=problems.find(p=>p.id==='EM-004');
if(scope?.problems?.includes('EM-004')&&loopTarget&&!problemTargets.includes(loopTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(loopTarget);}
const chargeTarget=problems.find(p=>p.id==='EM-002');
if(scope?.problems?.includes('EM-002')&&chargeTarget&&!problemTargets.includes(chargeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(chargeTarget);}
const prismTarget=problems.find(p=>p.id==='OPT-004');
if(scope?.problems?.includes('OPT-004')&&prismTarget&&!problemTargets.includes(prismTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(prismTarget);}
const pistonTarget=problems.find(p=>p.id==='THM-002');
if(scope?.problems?.includes('THM-002')&&pistonTarget&&!problemTargets.includes(pistonTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(pistonTarget);}
const rectifierTarget=problems.find(p=>p.id==='EM-007');
if(scope?.problems?.includes('EM-007')&&rectifierTarget&&!problemTargets.includes(rectifierTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(rectifierTarget);}
const floatTarget=problems.find(p=>p.id==='MEC-002');
if(scope?.problems?.includes('MEC-002')&&floatTarget&&!problemTargets.includes(floatTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(floatTarget);}
const rainbowTarget=problems.find(p=>p.id==='OPT-005');
if(scope?.problems?.includes('OPT-005')&&rainbowTarget&&!problemTargets.includes(rainbowTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(rainbowTarget);}
const pressureTarget=problems.find(p=>p.id==='ATM-004');
if(scope?.problems?.includes('ATM-004')&&pressureTarget&&!problemTargets.includes(pressureTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(pressureTarget);}
const xrayTarget=problems.find(p=>p.id==='ATM-002');
if(scope?.problems?.includes('ATM-002')&&xrayTarget&&!problemTargets.includes(xrayTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(xrayTarget);}
const wedgeTarget=problems.find(p=>p.id==='OPT-007');
if(scope?.problems?.includes('OPT-007')&&wedgeTarget&&!problemTargets.includes(wedgeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(wedgeTarget);}
const overlapTarget=problems.find(p=>p.id==='EM-009');
if(scope?.problems?.includes('EM-009')&&overlapTarget&&!problemTargets.includes(overlapTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(overlapTarget);}
const gratingTarget=problems.find(p=>p.id==='OPT-010');
if(scope?.problems?.includes('OPT-010')&&gratingTarget&&!problemTargets.includes(gratingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(gratingTarget);}
const mirrorTarget=problems.find(p=>p.id==='OPT-009');
if(scope?.problems?.includes('OPT-009')&&mirrorTarget&&!problemTargets.includes(mirrorTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(mirrorTarget);}
const rlcTarget=problems.find(p=>p.id==='EM-012');
if(scope?.problems?.includes('EM-012')&&rlcTarget&&!problemTargets.includes(rlcTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(rlcTarget);}
const ringTarget=problems.find(p=>p.id==='OPT-008');
if(scope?.problems?.includes('OPT-008')&&ringTarget&&!problemTargets.includes(ringTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(ringTarget);}
const turntableTarget=problems.find(p=>p.id==='MEC-012');
if(scope?.problems?.includes('MEC-012')&&turntableTarget&&!problemTargets.includes(turntableTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(turntableTarget);}
const releaseTarget=problems.find(p=>p.id==='MEC-004');
if(scope?.problems?.includes('MEC-004')&&releaseTarget&&!problemTargets.includes(releaseTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(releaseTarget);}
const balanceTarget=problems.find(p=>p.id==='EM-013');
if(scope?.problems?.includes('EM-013')&&balanceTarget&&!problemTargets.includes(balanceTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(balanceTarget);}
const maskTarget=problems.find(p=>p.id==='OPT-011');
if(scope?.problems?.includes('OPT-011')&&maskTarget&&!problemTargets.includes(maskTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(maskTarget);}
const gradientTarget=problems.find(p=>p.id==='MEC-013');
if(scope?.problems?.includes('MEC-013')&&gradientTarget&&!problemTargets.includes(gradientTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(gradientTarget);}
const springDropTarget=problems.find(p=>p.id==='MEC-011');
if(scope?.problems?.includes('MEC-011')&&springDropTarget&&!problemTargets.includes(springDropTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(springDropTarget);}
const orbitTarget=problems.find(p=>p.id==='MEC-003');
if(scope?.problems?.includes('MEC-003')&&orbitTarget&&!problemTargets.includes(orbitTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(orbitTarget);}
const defocusTarget=problems.find(p=>p.id==='OPT-012');
if(scope?.problems?.includes('OPT-012')&&defocusTarget&&!problemTargets.includes(defocusTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(defocusTarget);}
const coneTarget=problems.find(p=>p.id==='MEC-005');
if(scope?.problems?.includes('MEC-005')&&coneTarget&&!problemTargets.includes(coneTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(coneTarget);}
const sectorTarget=problems.find(p=>p.id==='EM-006');
if(scope?.problems?.includes('EM-006')&&sectorTarget&&!problemTargets.includes(sectorTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(sectorTarget);}
const waterCartTarget=problems.find(p=>p.id==='MEC-007');
if(scope?.problems?.includes('MEC-007')&&waterCartTarget&&!problemTargets.includes(waterCartTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(waterCartTarget);}
// Use a prompt with inline TeX as the representative shared-change card.
const steppedTarget=problems.find(p=>p.id==='SHM-004');
if(scope?.problems?.includes('SHM-004')&&steppedTarget&&!problemTargets.includes(steppedTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(steppedTarget);}
const vesselTarget=problems.find(p=>p.id==='THM-003');
if(scope?.problems?.includes('THM-003')&&vesselTarget&&!problemTargets.includes(vesselTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(vesselTarget);}
const pipeTarget=problems.find(p=>p.id==='WAV-001');
if(scope?.problems?.includes('WAV-001')&&pipeTarget&&!problemTargets.includes(pipeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(pipeTarget);}
const depthTarget=problems.find(p=>p.id==='OPT-013');
if(scope?.problems?.includes('OPT-013')&&depthTarget&&!problemTargets.includes(depthTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(depthTarget);}
const concaveTarget=problems.find(p=>p.id==='OPT-014');
if(scope?.problems?.includes('OPT-014')&&concaveTarget&&!problemTargets.includes(concaveTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(concaveTarget);}
const slitTarget=problems.find(p=>p.id==='OPT-015');
if(scope?.problems?.includes('OPT-015')&&slitTarget&&!problemTargets.includes(slitTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(slitTarget);}
const circularTarget=problems.find(p=>p.id==='EM-005');
if(scope?.problems?.includes('EM-005')&&circularTarget&&!problemTargets.includes(circularTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(circularTarget);}
const seriesTarget=problems.find(p=>p.id==='SHM-002');
if(scope?.problems?.includes('SHM-002')&&seriesTarget&&!problemTargets.includes(seriesTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(seriesTarget);}
const packetTarget=problems.find(p=>p.id==='WAV-003');
if(scope?.problems?.includes('WAV-003')&&packetTarget&&!problemTargets.includes(packetTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(packetTarget);}
const lcTarget=problems.find(p=>p.id==='EM-010');
if(scope?.problems?.includes('EM-010')&&lcTarget&&!problemTargets.includes(lcTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(lcTarget);}
const rodTarget=problems.find(p=>p.id==='EM-008');
if(scope?.problems?.includes('EM-008')&&rodTarget&&!problemTargets.includes(rodTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(rodTarget);}
const cascadeTarget=problems.find(p=>p.id==='ATM-007');
if(scope?.problems?.includes('ATM-007')&&cascadeTarget&&!problemTargets.includes(cascadeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(cascadeTarget);}
const iceTarget=problems.find(p=>p.id==='THM-005');
if(scope?.problems?.includes('THM-005')&&iceTarget&&!problemTargets.includes(iceTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(iceTarget);}
const braggTarget=problems.find(p=>p.id==='ATM-008');
if(scope?.problems?.includes('ATM-008')&&braggTarget&&!problemTargets.includes(braggTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(braggTarget);}
const modeTarget=problems.find(p=>p.id==='WAV-006');
if(scope?.problems?.includes('WAV-006')&&modeTarget&&!problemTargets.includes(modeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(modeTarget);}
const photonRecoilTarget=problems.find(p=>p.id==='ATM-016');
if(scope?.problems?.includes('ATM-016')&&photonRecoilTarget&&!problemTargets.includes(photonRecoilTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(photonRecoilTarget);}
const eccentricTarget=problems.find(p=>p.id==='MEC-118');
if(scope?.problems?.includes('MEC-118')&&eccentricTarget&&!problemTargets.includes(eccentricTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(eccentricTarget);}
const representativeFormula=formulas.find(f=>f.id==='WAV-BASIC-01')||formulas[0];
const bankedTarget=problems.find(p=>p.id==='MEC-008');
if(scope?.problems?.includes('MEC-008')&&bankedTarget&&!problemTargets.includes(bankedTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(bankedTarget);}
const connectedTarget=problems.find(p=>p.id==='THM-014');
if(scope?.problems?.includes('THM-014')&&connectedTarget&&!problemTargets.includes(connectedTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(connectedTarget);}
const comparisonTarget=problems.find(p=>p.id==='THM-007');
if(scope?.problems?.includes('THM-007')&&comparisonTarget&&!problemTargets.includes(comparisonTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(comparisonTarget);}
const mixedDecayTarget=problems.find(p=>p.id==='ATM-010');
if(scope?.problems?.includes('ATM-010')&&mixedDecayTarget&&!problemTargets.includes(mixedDecayTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(mixedDecayTarget);}
const kundtTarget=problems.find(p=>p.id==='WAV-004');
if(scope?.problems?.includes('WAV-004')&&kundtTarget&&!problemTargets.includes(kundtTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(kundtTarget);}
const cycleTarget=problems.find(p=>p.id==='THM-009');
if(scope?.problems?.includes('THM-009')&&cycleTarget&&!problemTargets.includes(cycleTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(cycleTarget);}
const comptonTarget=problems.find(p=>p.id==='ATM-009');
if(scope?.problems?.includes('ATM-009')&&comptonTarget&&!problemTargets.includes(comptonTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(comptonTarget);}
const oilTarget=problems.find(p=>p.id==='ATM-006');
if(scope?.problems?.includes('ATM-006')&&oilTarget&&!problemTargets.includes(oilTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(oilTarget);}
const photonArrivalTarget=problems.find(p=>p.id==='ATM-012');
if(scope?.problems?.includes('ATM-012')&&photonArrivalTarget&&!problemTargets.includes(photonArrivalTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(photonArrivalTarget);}
const dualTarget=problems.find(p=>p.id==='WAV-005');
const receiverTarget=problems.find(p=>p.id==='MIX-002');
if(scope?.problems?.includes('WAV-005')&&dualTarget&&!problemTargets.includes(dualTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(dualTarget);}
const ratioTarget=problems.find(p=>p.id==='ATM-005');
if(scope?.problems?.includes('ATM-005')&&ratioTarget&&!problemTargets.includes(ratioTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(ratioTarget);}
const meanFreeTarget=problems.find(p=>p.id==='THM-012');
if(scope?.problems?.includes('THM-012')&&meanFreeTarget&&!problemTargets.includes(meanFreeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(meanFreeTarget);}
const layerTarget=problems.find(p=>p.id==='THM-011');
if(scope?.problems?.includes('THM-011')&&layerTarget&&!problemTargets.includes(layerTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(layerTarget);}
const recoilTarget=problems.find(p=>p.id==='ATM-015');
if(scope?.problems?.includes('ATM-015')&&recoilTarget&&!problemTargets.includes(recoilTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(recoilTarget);}
const decayTarget=problems.find(p=>p.id==='ATM-011');
if(scope?.problems?.includes('ATM-011')&&decayTarget&&!problemTargets.includes(decayTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(decayTarget);}
const mixtureTarget=problems.find(p=>p.id==='THM-006');
if(scope?.problems?.includes('THM-006')&&mixtureTarget&&!problemTargets.includes(mixtureTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(mixtureTarget);}
const gasSpringTarget=problems.find(p=>p.id==='THM-008');
if(scope?.problems?.includes('THM-008')&&gasSpringTarget&&!problemTargets.includes(gasSpringTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(gasSpringTarget);}
const betaTarget=problems.find(p=>p.id==='ATM-013');
if(scope?.problems?.includes('ATM-013')&&betaTarget&&!problemTargets.includes(betaTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(betaTarget);}
const photoChargeTarget=problems.find(p=>p.id==='ATM-014');
if(scope?.problems?.includes('ATM-014')&&photoChargeTarget&&!problemTargets.includes(photoChargeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(photoChargeTarget);}
const membraneTarget=problems.find(p=>p.id==='THM-010');
if(scope?.problems?.includes('THM-010')&&membraneTarget&&!problemTargets.includes(membraneTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(membraneTarget);}
const closedPipeTarget=problems.find(p=>p.id==='WAV-007');
if(scope?.problems?.includes('WAV-007')&&closedPipeTarget&&!problemTargets.includes(closedPipeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(closedPipeTarget);}
const loadTarget=problems.find(p=>p.id==='EM-016');
if(scope?.problems?.includes('EM-016')&&loadTarget&&!problemTargets.includes(loadTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(loadTarget);}
const passTarget=problems.find(p=>p.id==='WAV-009');
if(scope?.problems?.includes('WAV-009')&&passTarget&&!problemTargets.includes(passTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(passTarget);}
const mutualTarget=problems.find(p=>p.id==='EM-019');
if(scope?.problems?.includes('EM-019')&&mutualTarget&&!problemTargets.includes(mutualTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(mutualTarget);}
const wireTarget=problems.find(p=>p.id==='EM-017');
if(scope?.problems?.includes('EM-017')&&wireTarget&&!problemTargets.includes(wireTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(wireTarget);}
const formulaTargets=selected?formulas.filter(f=>scope.formulas.includes(f.id)):[representativeFormula].filter(Boolean);
if(scope?.shared&&!formulaTargets.length&&formulas.length)formulaTargets.push(formulas[0]);
const pageFor=f=>existsSync('dist/formulas-'+f.category.toLowerCase()+'.html')?'/formulas-'+f.category.toLowerCase()+'.html':'/formulas.html';
async function ready(page){
  await page.evaluate(async()=>{await window.MathJax.startup.promise;await document.fonts.ready;});
  await expect(page.locator('mjx-merror')).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),await page.evaluate(()=>JSON.stringify([...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,10).map(e=>[e.tagName,e.className?.baseVal??e.className,e.getBoundingClientRect().right,e.closest('mjx-container')?.getAttribute('aria-label')??e.textContent?.slice(0,150),location.pathname])))).toBe(true);
}
const dielectricTarget=problems.find(p=>p.id==='EM-015');
if(scope?.problems?.includes('EM-015')&&dielectricTarget&&!problemTargets.includes(dielectricTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(dielectricTarget);}
const hotAirTarget=problems.find(p=>p.id==='THM-013');
if(scope?.problems?.includes('THM-013')&&hotAirTarget&&!problemTargets.includes(hotAirTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(hotAirTarget);}
const transmissionTarget=problems.find(p=>p.id==='EM-020');
if(scope?.problems?.includes('EM-020')&&transmissionTarget&&!problemTargets.includes(transmissionTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(transmissionTarget);}
const waterWaveTarget=problems.find(p=>p.id==='WAV-008');
if(scope?.problems?.includes('WAV-008')&&waterWaveTarget&&!problemTargets.includes(waterWaveTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(waterWaveTarget);}
const calorimetryTarget=problems.find(p=>p.id==='MIX-001');
if(scope?.problems?.includes('MIX-001')&&calorimetryTarget&&!problemTargets.includes(calorimetryTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(calorimetryTarget);}
if(scope?.problems?.includes('MIX-002')&&receiverTarget&&!problemTargets.includes(receiverTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(receiverTarget);}
const floatingTarget=problems.find(p=>p.id==='EM-021');
if(scope?.problems?.includes('EM-021')&&floatingTarget&&!problemTargets.includes(floatingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(floatingTarget);}
const slabTarget=problems.find(p=>p.id==='EM-022');
if(scope?.problems?.includes('EM-022')&&slabTarget&&!problemTargets.includes(slabTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(slabTarget);}
const crossedTarget=problems.find(p=>p.id==='WAV-010');
if(scope?.problems?.includes('WAV-010')&&crossedTarget&&!problemTargets.includes(crossedTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(crossedTarget);}
const pulseTarget=problems.find(p=>p.id==='WAV-012');
if(scope?.problems?.includes('WAV-012')&&pulseTarget&&!problemTargets.includes(pulseTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(pulseTarget);}
const windTarget=problems.find(p=>p.id==='WAV-013');
if(scope?.problems?.includes('WAV-013')&&windTarget&&!problemTargets.includes(windTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(windTarget);}
const circularWaveTarget=problems.find(p=>p.id==='WAV-011');
if(scope?.problems?.includes('WAV-011')&&circularWaveTarget&&!problemTargets.includes(circularWaveTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(circularWaveTarget);}
const pulleyTarget=problems.find(p=>p.id==='MEC-101');
if(scope?.problems?.includes('MEC-101')&&pulleyTarget&&!problemTargets.includes(pulleyTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(pulleyTarget);}
// Prefer the newly added temperature-volume cycle when it is affected.
const vtCycleTarget=problems.find(p=>p.id==='THM-015');
if(scope?.problems?.includes('THM-015')&&vtCycleTarget&&!problemTargets.includes(vtCycleTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(vtCycleTarget);}
const coincidenceTarget=problems.find(p=>p.id==='SHM-104');
if(scope?.problems?.includes('SHM-104')&&coincidenceTarget&&!problemTargets.includes(coincidenceTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(coincidenceTarget);}
const powerTarget=problems.find(p=>p.id==='EM-024');
if(scope?.problems?.includes('EM-024')&&powerTarget&&!problemTargets.includes(powerTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(powerTarget);}
const bridgeTarget=problems.find(p=>p.id==='EM-025');
if(scope?.problems?.includes('EM-025')&&bridgeTarget&&!problemTargets.includes(bridgeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(bridgeTarget);}
const lossTarget=problems.find(p=>p.id==='MIX-104');
if(scope?.problems?.includes('MIX-104')&&lossTarget&&!problemTargets.includes(lossTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(lossTarget);}
const binaryTarget=problems.find(p=>p.id==='MEC-107');
if(scope?.problems?.includes('MEC-107')&&binaryTarget&&!problemTargets.includes(binaryTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(binaryTarget);}
const rodWall102Target=problems.find(p=>p.id==='MEC-102');
if(scope?.problems?.includes('MEC-102')&&rodWall102Target&&!problemTargets.includes(rodWall102Target)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(rodWall102Target);}
const phaseTarget=problems.find(p=>p.id==='WAV-015');
if(scope?.problems?.includes('WAV-015')&&phaseTarget&&!problemTargets.includes(phaseTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(phaseTarget);}
const bentTarget=problems.find(p=>p.id==='MEC-112');
if(scope?.problems?.includes('MEC-112')&&bentTarget&&!problemTargets.includes(bentTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(bentTarget);}
const radialPullTarget=problems.find(p=>p.id==='MEC-105');
if(scope?.problems?.includes('MEC-105')&&radialPullTarget&&!problemTargets.includes(radialPullTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(radialPullTarget);}
const weighTarget=problems.find(p=>p.id==='MEC-109');
if(scope?.problems?.includes('MEC-109')&&weighTarget&&!problemTargets.includes(weighTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(weighTarget);}
const fieldTarget=problems.find(p=>p.id==='EM-026');
if(scope?.problems?.includes('EM-026')&&fieldTarget&&!problemTargets.includes(fieldTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(fieldTarget);}
const resonanceTarget=problems.find(p=>p.id==='MIX-103');
if(scope?.problems?.includes('MIX-103')&&resonanceTarget&&!problemTargets.includes(resonanceTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(resonanceTarget);}
const cellTarget=problems.find(p=>p.id==='EM-031');
if(scope?.problems?.includes('EM-031')&&cellTarget&&!problemTargets.includes(cellTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(cellTarget);}
const treeTarget=problems.find(p=>p.id==='EM-027');
if(scope?.problems?.includes('EM-027')&&treeTarget&&!problemTargets.includes(treeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(treeTarget);}
const inclineTarget=problems.find(p=>p.id==='SHM-101');
if(scope?.problems?.includes('SHM-101')&&inclineTarget&&!problemTargets.includes(inclineTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(inclineTarget);}
const helixTarget=problems.find(p=>p.id==='EM-028');
if(scope?.problems?.includes('EM-028')&&helixTarget&&!problemTargets.includes(helixTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(helixTarget);}
const projectileInclineTarget=problems.find(p=>p.id==='MEC-104');
if(scope?.problems?.includes('MEC-104')&&projectileInclineTarget&&!problemTargets.includes(projectileInclineTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(projectileInclineTarget);}
const wallTarget=problems.find(p=>p.id==='MEC-110');
if(scope?.problems?.includes('MEC-110')&&wallTarget&&!problemTargets.includes(wallTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(wallTarget);}
const accelPendTarget=problems.find(p=>p.id==='SHM-102');
if(scope?.problems?.includes('SHM-102')&&accelPendTarget&&!problemTargets.includes(accelPendTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(accelPendTarget);}
const bounceTarget=problems.find(p=>p.id==='MEC-116');
if(scope?.problems?.includes('MEC-116')&&bounceTarget&&!problemTargets.includes(bounceTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(bounceTarget);}
const twoBallTarget=problems.find(p=>p.id==='MEC-113');
if(scope?.problems?.includes('MEC-113')&&twoBallTarget&&!problemTargets.includes(twoBallTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(twoBallTarget);}
const tunnelTarget=problems.find(p=>p.id==='MEC-114');
if(scope?.problems?.includes('MEC-114')&&tunnelTarget&&!problemTargets.includes(tunnelTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(tunnelTarget);}
const stairTarget=problems.find(p=>p.id==='MEC-111');
if(scope?.problems?.includes('MEC-111')&&stairTarget&&!problemTargets.includes(stairTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(stairTarget);}
const concentricFluxTarget=problems.find(p=>p.id==='EM-030');
if(scope?.problems?.includes('EM-030')&&concentricFluxTarget&&!problemTargets.includes(concentricFluxTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(concentricFluxTarget);}
const freeWedgeTarget=problems.find(p=>p.id==='MEC-106');
if(scope?.problems?.includes('MEC-106')&&freeWedgeTarget&&!problemTargets.includes(freeWedgeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(freeWedgeTarget);}
const wedgeSupportTarget=problems.find(p=>p.id==='MEC-119');
if(scope?.problems?.includes('MEC-119')&&wedgeSupportTarget&&!problemTargets.includes(wedgeSupportTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(wedgeSupportTarget);}
const latitudeTarget=problems.find(p=>p.id==='MEC-115');
if(scope?.problems?.includes('MEC-115')&&latitudeTarget&&!problemTargets.includes(latitudeTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(latitudeTarget);}
const hallTarget=problems.find(p=>p.id==='EM-023');
if(scope?.problems?.includes('EM-023')&&hallTarget&&!problemTargets.includes(hallTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(hallTarget);}
test('@merge-smoke shared navigation and responsive shell',async({page})=>{
  test.skip(!enabled,'daily suite uses exhaustive tests');
  await page.setViewportSize({width:1280,height:844});
  await page.goto('/');await expect(page.locator('main h1')).toBeVisible();
  await expect(page.locator('.brand')).toHaveText('きょむ物理演習');
  await expect(page.locator('main h1')).toHaveText('きょむ物理演習');
  await expect(page.locator('.kyomu-brand-prefix')).toHaveCount(2);
  expect(await page.evaluate(async()=>{
    const faces=await document.fonts.load('400 24px "Kyomu Title"','きょむ');
    return faces.length===1&&faces[0].status==='loaded'&&[...document.querySelectorAll('.kyomu-brand-prefix')].every(el=>getComputedStyle(el).fontFamily.includes('Kyomu Title')&&!getComputedStyle(el.parentElement).fontFamily.includes('Kyomu Title'));
  })).toBe(true);
  await page.emulateMedia({media:'print'});
  await expect(page.locator('main h1 .kyomu-brand-prefix')).toBeVisible();
  await page.emulateMedia({media:'screen'});
  await expect(page.locator('header').getByRole('link',{name:'公式集'})).toHaveAttribute('href','formulas.html');
  await page.setViewportSize({width:390,height:844});await ready(page);
  await page.goto('/problems/THM-001.html');
  await page.locator('.crumb').getByRole('link',{name:'熱力学'}).click();
  await expect(page).toHaveURL(/\/categories\/thm\.html$/);
  await page.waitForLoadState('load');
  await expect(page.locator('[data-category-filter]')).toHaveValue('THM');
  await page.locator('[data-category-filter]').selectOption('SHM');
  await expect(page).toHaveURL(/\/categories\/shm\.html$/);
  await page.waitForLoadState('load');
  await expect(page.locator('[data-id="SHM-003"]')).toBeVisible();
  await page.locator('[data-category-filter]').selectOption('MIX');
  await expect(page).toHaveURL(/\/categories\/mix\.html$/);
  await page.waitForLoadState('load');
  await page.locator('[data-category-filter]').selectOption('');
  await expect(page).toHaveURL(/\/problems\.html$/);
  await page.waitForLoadState('load');
  await page.locator('[data-category-filter]').selectOption('THM');
  await expect(page).toHaveURL(/\/problems\.html$/);
  await expect(page.locator('[data-id="THM-001"]')).toBeVisible();
  await expect(page.locator('[data-id="SHM-003"]')).toBeHidden();
  const toc=page.locator('.toc');
  await expect(toc).not.toHaveAttribute('open','');
  await toc.locator('summary').click();
  await expect(toc.locator('a[href="#listing-thm"]')).toBeVisible();
  await expect(toc.locator('a[href="#listing-shm"]')).toBeHidden();
  await toc.locator('a[href="#listing-thm"]').click();
  await expect(page).toHaveURL(/#listing-thm$/);
  await expect(toc).not.toHaveAttribute('open','');
  await page.locator('[data-problem-filter] button[type="reset"]').click();
  await expect(page.locator('#listing-shm')).toBeVisible();
  await page.setViewportSize({width:768,height:1024});
  await expect(toc).toHaveAttribute('open','');
  await expect(toc.locator('a[href="#listing-shm"]')).toBeVisible();
  expect(await page.locator('main').evaluate(el=>el.getBoundingClientRect().left>document.querySelector('.toc-wrap').getBoundingClientRect().right)).toBe(true);
  await page.goto('/extra.html');
  await expect(page.getByRole('navigation',{name:'番外編目次'})).toBeVisible();
  const target=await page.locator('.toc a[href^="#listing-"]').first().getAttribute('href');
  await expect(page.locator(target)).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.locator('.toc summary').click();
  await page.locator('.toc a[href="'+target+'"]').click();
  await expect(page.locator('.toc')).not.toHaveAttribute('open','');
  await page.emulateMedia({media:'print'});
  await expect(page.locator('.toc-wrap')).toBeHidden();
  await page.emulateMedia({media:'screen'});
  await page.getByRole('link',{name:'番外編・共通数学'}).click();
  await expect(page).toHaveURL(/\/extra-math\.html$/);
  for(const width of [390,768,1280]){
    await page.setViewportSize({width,height:844});await ready(page);
    await expect(page.locator('#EX-MATH-01')).toBeVisible();
    await expect(page.locator('#EX-MATH-01 svg')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  }
  await page.locator('#EX-MATH-01 details summary').click();
  await expect(page.locator('#EX-MATH-01 details')).toHaveAttribute('open','');
  await page.emulateMedia({media:'print'});await expect(page.locator('.toc-wrap')).toBeHidden();await expect(page.locator('#EX-MATH-01 svg')).toBeVisible();
  await page.emulateMedia({media:'screen'});
});
const eddyTarget=problems.find(p=>p.id==='EM-032');
if(scope?.problems?.includes('EM-032')&&eddyTarget&&!problemTargets.includes(eddyTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(eddyTarget);}
const scaleTarget=problems.find(p=>p.id==='MEC-120');
if(scope?.problems?.includes('MEC-120')&&scaleTarget&&!problemTargets.includes(scaleTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(scaleTarget);}
const hemisphereTarget=problems.find(p=>p.id==='MEC-103');
if(scope?.problems?.includes('MEC-103')&&hemisphereTarget&&!problemTargets.includes(hemisphereTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(hemisphereTarget);}
const loadingTarget=problems.find(p=>p.id==='SHM-103');
if(scope?.problems?.includes('SHM-103')&&loadingTarget&&!problemTargets.includes(loadingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(loadingTarget);}
const stringsTarget=problems.find(p=>p.id==='MEC-108');
if(scope?.problems?.includes('MEC-108')&&stringsTarget&&!problemTargets.includes(stringsTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(stringsTarget);}
const thermoOpticTarget=problems.find(p=>p.id==='MIX-102');
if(scope?.problems?.includes('MIX-102')&&thermoOpticTarget&&!problemTargets.includes(thermoOpticTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(thermoOpticTarget);}
const slackTarget=problems.find(p=>p.id==='SHM-106');
if(scope?.problems?.includes('SHM-106')&&slackTarget&&!problemTargets.includes(slackTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(slackTarget);}
const massiveTarget=problems.find(p=>p.id==='SHM-108');
if(scope?.problems?.includes('SHM-108')&&massiveTarget&&!problemTargets.includes(massiveTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(massiveTarget);}
const springDampingTarget=problems.find(p=>p.id==='MIX-101');
if(scope?.problems?.includes('MIX-101')&&springDampingTarget&&!problemTargets.includes(springDampingTarget)){if(problemTargets.length>=2)problemTargets.pop();problemTargets.push(springDampingTarget);}
test('@merge-smoke representative changed problem and answer controls',async({page},info)=>{
  test.setTimeout(90000);
  test.skip(!enabled||!problemTargets.length,'no affected problem');
  await page.setViewportSize({width:390,height:844});
  for(const p of problemTargets){
    console.log('SMOKE problem '+p.id);
    await page.goto('/problems/'+p.id+'.html');
    await expect(page.locator('main h1')).toHaveText(p.title);
    await expect(page.locator('#setup svg').first()).toBeVisible();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
    await page.locator('[data-open-answers]').click();
    await expect(page.locator('#solutions'),p.id+' answer open').toHaveAttribute('open','');
    await expect(page.locator('#answer-'+p.questions[0].id)).toBeVisible();
    await ready(page);
    if(p.id==='SHM-102'){
      const player=page.locator('[data-animation-kind="accelerating-pendulum"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('下向き 0.160 rad / 静止 0.160 rad / 上向き 0.160 rad');
        await slider.fill('0.5');
        await expect(out).toContainText('自由落下 0.160 rad');
        await expect(player.locator('[data-accel-pend-bob="0"]')).toBeVisible();
        await expect(player.getByText('周期なし')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-accel-pend-graphic] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-105'){
      const player=page.locator('[data-animation-kind="plate-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();await expect(out).toContainText('N = 3.000 N');await slider.fill('1');await expect(out).toContainText('離脱後');await expect(out).toContainText('0.250 m');await expect(player.locator('[data-plate-ball]')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-plate-motion] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-107'){
      const player=page.locator('[data-animation-kind="rotating-spring"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();
        await expect(out).toContainText('r = 0.550 m');await slider.fill('0.5');await expect(out).toContainText('t = 1.000 s');
        await expect(player.locator('[data-rotating-block="1"]')).toBeVisible();await expect(player.locator('[data-rotating-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-rotating-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-103'){
      const player=page.locator('[data-animation-kind="mass-loading"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),ratio=player.locator('[data-loading-ratio]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('0.6');await player.locator('[data-loading-event]').click();await expect(out).toContainText('v = -0.80 m/s');await expect(out).toContainText('D = 0.32 J');
        await ratio.selectOption('0');await player.locator('[data-loading-event]').click();await expect(out).toContainText('D = 0.50 J');
        await ratio.selectOption('1');await player.locator('[data-loading-event]').click();await expect(out).toContainText('D = 0.00 J');await expect(out).toContainText('B = 0.20 m');
        await player.screenshot({path:info.outputPath('shm-103-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-loading-device] svg')).toBeVisible();await expect(player.locator('[data-loading-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-101'){
      const player=page.locator('[data-animation-kind="incline-spring"]'),slider=player.locator('[data-time]'),origin=player.locator('[data-incline-origin]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await origin.selectOption('natural');
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('x1 = 0.100 m / x2 = 0.100 m');
        await slider.fill('0.5');
        await expect(out).toContainText('x1 = 0.000 m / x2 = 0.200 m');
        await origin.selectOption('equilibrium');
        await expect(out).toContainText('y1 = -0.050 m / y2 = 0.050 m');
        await slider.fill('0.25');
        await expect(out).toContainText('y1 = 0.000 m / y2 = 0.000 m');
        await expect(player.locator('[data-incline-block="1"]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-incline-graph] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-105'){
      const player=page.locator('[data-animation-kind="radial-pull"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('F = 2.00 N');
        await slider.fill('3');
        await expect(out).toContainText('引いている途中');
        await player.locator('[data-radial-end]').click();
        await expect(out).toContainText('r = 0.400 m');
        await expect(out).toContainText('F = 6.75 N');
        await expect(out).toContainText('W = 0.750 J');
        await expect(player.locator('[data-radial-ball]')).toBeVisible();
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('[data-radial-graphic] svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-113'){
      const player=page.locator('[data-animation-kind="two-ball-rebound"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-two-floor]').click();
        await expect(out).toContainText('床反発直後');
        await expect(out).toContainText('A：3.00 m/s');
        await player.locator('[data-two-impact]').click();
        await expect(out).toContainText('球間反発直後');
        await expect(out).toContainText('B：3.00 m/s');
        await player.locator('[data-two-apex]').click();
        await expect(out).toContainText('0.450 m');
        await expect(player.locator('[data-two-ball="B"]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('落下');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-114'){
      const player=page.locator('[data-animation-kind="gravity-tunnel"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-tunnel-mid]').click();
        await expect(out).toContainText('6400 m/s');
        await expect(out).toContainText('4800 m/s');
        await expect(player.locator('[data-tunnel-ball="2"]')).toBeVisible();
        await player.locator('[data-tunnel-end]').click();
        await expect(out).toContainText('t = 2513 s');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-111'){
      const player=page.locator('[data-animation-kind="staircase-projectile"]'),out=player.locator('[data-state]'),speed=player.locator('[data-stair-speed]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await speed.selectOption('3');
        await player.locator('[data-stair-hit]').click();
        await expect(out).toContainText('第2段に接触');
        await expect(out).toContainText('x = 0.849 m');
        await speed.selectOption('5');
        await player.locator('[data-stair-hit]').click();
        await expect(out).toContainText('第4段の右端に接触');
        await expect(out).toContainText('x = 2.000 m');
        await expect(player.locator('[data-stair-contact]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0.000 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-116'){
      const player=page.locator('[data-animation-kind="bounce-timing"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-bounce-first]').click();
        await expect(out).toContainText('t = 0.50 s');
        await expect(out).toContainText('A：第1反発');
        await expect(out).toContainText('最高点 0.450 m');
        await expect(out).toContainText('最高点 0.800 m');
        await player.locator('[data-bounce-limit]').click();
        await expect(out).toContainText('A：静止');
        await expect(out).toContainText('検出 4 回');
        await expect(player.locator('[data-bounce-ball="A"]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('t = 0.00 s');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MIX-101'){
      const player=page.locator('[data-animation-kind="spring-magnetic-damping"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('変位 = 0.3000 m');
        await slider.fill('0.5');
        await expect(out).toContainText('変位 = -0.1732 m');
        await slider.fill('1');
        await expect(out).toContainText('変位 = 0.1000 m');
        await expect(out).toContainText('発熱 = 0.8000 J');
        await expect(player.locator('svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MIX-102'){
      const player=page.locator('[data-animation-kind="thermo-optic-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('縞の移動量 = 0.0000');
        await slider.fill('20');
        await expect(out).toContainText('縞の移動量 = 8.0000');
        await expect(out).toContainText('二次項 = 0.720 nm');
        await expect(player.locator('svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');
      await player.locator('[data-play]').click();
      await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MIX-103'){
      const player=page.locator('[data-animation-kind="thermal-resonance"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('L₁ = 0.1615 m');
        await expect(out).toContainText('間隔 = 0.3430 m');
        await player.locator('[data-resonance-e]').selectOption('0.015');
        await expect(out).toContainText('L₁ = 0.1565 m');
        await expect(out).toContainText('間隔 = 0.3430 m');
        await player.locator('[data-resonance-forty]').click();
        await expect(out).toContainText('音速 = 354.51 m/s');
        await expect(player.locator('[data-resonance-gap]')).toBeVisible();
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-112'){
      const player=page.locator('[data-animation-kind="bent-rod"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-bent-sixty]').click();
        await expect(out).toContainText('張力 = 30.00 N');
        await expect(out).toContainText('Rᵧ = 4.02 N');
        await expect(player.locator('[data-bent-arm]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('張力 = 15.00 N');
        await expect(out).toContainText('Rᵧ = 30.00 N');
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-102'){
      const player=page.locator('[data-animation-kind="rod-wall-limit"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-rod-limit]').click();
        await expect(out).toContainText('s/L = 0.65');
        await expect(out).toContainText('静止可能');
        await player.locator('[data-rod-end]').click();
        await expect(out).toContainText('静止不可');
        await expect(player.locator('[data-rod-weight]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('必要摩擦力 = 15.00 N');
      }
    }
    if(p.id==='EM-024'){
      const player=page.locator('[data-animation-kind="load-power"]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-power-low]').click();
        await expect(out).toContainText('負荷電力 = 9.00 W');
        await expect(out).toContainText('内部消費電力 = 27.00 W');
        await expect(out).toContainText('効率 = 25.0%');
        await player.locator('[data-power-high]').click();
        await expect(out).toContainText('負荷電力 = 9.00 W');
        await expect(out).toContainText('内部消費電力 = 3.00 W');
        await expect(out).toContainText('効率 = 75.0%');
        await expect(player.locator('[data-power-point]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('負荷電力 = 12.00 W');
      }
    }
    if(p.id==='THM-015'){
      const player=page.locator('[data-animation-kind="vt-triangle-cycle"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-vt-end]').click();
        await expect(out).toContainText('累積仕事 = 60.00 J');
        await expect(out).toContainText('累積放熱 = 660.00 J');
        await expect(player.locator('[data-vt-point]')).toBeVisible();
        await expect(player.locator('[data-pv-point]')).toBeVisible();
        await player.locator('[data-reset]').click();
        await expect(slider).toHaveValue('0');
        await expect(out).toContainText('累積仕事 = 0.00 J');
      }
    }
    if(p.id==='WAV-011'){
      const player=page.locator('[data-animation-kind="circular-wave-interference"]'),out=player.locator('[data-state]'),time=player.locator('[data-time]'),phase=player.locator('[data-circular-phase]'),x=player.locator('[data-circular-x]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await phase.selectOption('0');await x.fill('0.3');await player.locator('[data-reset]').click();
        await expect(out).toContainText('逆位相点 4個');await expect(out).toContainText('d = 0.360 m');
        await phase.selectOption('90');await expect(out).toContainText('逆位相点 5個');
        await x.fill('0');await expect(out).toContainText('d = 0.000 m');
        await time.fill('0.25');await expect(out).toContainText('t = 0.25 s');
        await player.locator('[data-reset]').click();expect(Number(await time.inputValue())).toBe(0);
        await play.scrollIntoViewIfNeeded();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await expect(player.locator('[data-circular-graphic] svg')).toBeVisible();
        await player.screenshot({path:info.outputPath('circular-wave-'+width+'.png')});
        await page.emulateMedia({media:'print'});await expect(play).not.toBeVisible();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='MIX-002'){
      const player=page.locator('[data-animation-kind="oscillating-receiver"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('N = 0.000');
        await slider.fill('0.5');await expect(out).toContainText('f = 996.858 Hz');
        await slider.fill('1');await expect(out).toContainText('N = 998.000');
        await slider.fill('1.5');await expect(out).toContainText('f = 1003.142 Hz');
        await slider.fill('2');await expect(out).toContainText('N = 2000.000');
        await expect(player.locator('[data-receiver-graphic] svg')).toBeVisible();
        await expect(player.locator('[data-receiver-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('mix002-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-receiver-graphic] svg')).toBeVisible();await expect(player.locator('[data-receiver-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-005'){
      const player=page.locator('[data-animation-kind="dual-source-pressure"]'),out=player.locator('[data-state]'),x=player.locator('[data-dual-position]'),lag=player.locator('[data-dual-lag]'),phase=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-dual-ratio]').selectOption('2');await lag.fill('0.25');await x.fill('0.25');await expect(out).toContainText('M/a = 3.000');
        const first=Number(await player.locator('[data-dual-receiver]').getAttribute('x'));
        await x.fill('0.75');await expect(out).toContainText('M/a = 1.000');expect(Number(await player.locator('[data-dual-receiver]').getAttribute('x'))).toBeGreaterThan(first);
        await x.fill('0.5');await expect(out).toContainText('M/a = 2.236');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await phase.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await expect(out).toContainText('M/a = 2.236');
        await player.screenshot({path:info.outputPath('wav005-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-dual-graphic] svg')).toBeVisible();await expect(player.locator('[data-dual-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-004'){
      const player=page.locator('[data-animation-kind="kundt-tube"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),gas=player.locator('[data-kundt-gas]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await gas.selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('音速 340 m/s');
        const particle=player.locator('[data-kundt-particle="4"]'),initial=Number(await particle.getAttribute('cx'));
        await slider.fill('0.5');expect(Number(await particle.getAttribute('cx'))).toBeLessThan(initial);await expect(out).toContainText('0.500 ms');
        await gas.selectOption('1');await expect(out).toContainText('音速 260 m/s');await expect(out).toContainText('内部の山 7 個');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('wav004-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-kundt-graphic] svg')).toBeVisible();await expect(player.locator('[data-kundt-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-014'){
      const player=page.locator('[data-animation-kind="connected-vessels"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),trial=player.locator('[data-connected-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('I');await player.locator('[data-reset]').click();await expect(out).toContainText('初期状態');await expect(out).toContainText('150.0 kPa');
        await expect(slider).toBeVisible({timeout:5000});await slider.fill('1');await expect(out).toContainText('A: 360.0 K, 90.0 kPa');await expect(out).toContainText('正味熱量 = 0.0 J');
        await trial.selectOption('II');await expect(out).toContainText('A: 300.0 K, 107.1 kPa');await expect(out).toContainText('正味熱量 = 257.1 J');
        await expect(player.locator('[data-connected-graphic] svg')).toBeVisible();await player.screenshot({path:info.outputPath('thm014-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect(out).toContainText('最終状態',{timeout:5000});await expect(play).toHaveText('再生');
      await player.locator('[data-reset]').click();await play.click();await play.click();await expect(slider).toHaveValue('0');await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-007'){
      const player=page.locator('[data-animation-kind="heat-capacity-comparison"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('A 供給 = 0.00 J');
        const piston=player.locator('[data-comparison-piston="B"]'),initial=Number(await piston.getAttribute('y'));
        await player.locator('[data-comparison-ten]').click();await expect(out).toContainText('A 供給 = 39.93 J / B 供給 = 56.55 J');await expect(out).toContainText('B 仕事 = 16.62 J');expect(Number(await piston.getAttribute('y'))).toBeLessThan(initial);
        await slider.fill('30');await expect(out).toContainText('B 仕事 = 49.86 J');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.locator('[data-comparison-ten]').click();await player.screenshot({path:info.outputPath('thm007-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-019'){
      const player=page.locator('[data-animation-kind="mutual-induction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const [width,height] of [[1280,800],[768,1024],[390,844]]){await page.setViewportSize({width,height});await player.scrollIntoViewIfNeeded();await ready(page);await slider.fill('0.2');await expect(out).toContainText('U₁=1.100 V');await slider.fill('0.5');await expect(out).toContainText('U₂=0.000 V');await slider.fill('0.9');await expect(out).toContainText('S=0.140 V');await expect(player.locator('svg')).toBeVisible();await player.screenshot({path:info.outputPath('em019-'+width+'.png')});}
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await player.locator('[data-play]').click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-013'){
      const player=page.locator('[data-animation-kind="beta-threshold"]'),exc=player.locator('[data-beta-excitation]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await exc.selectOption('0');await slider.fill('1.4');await expect(out).toContainText('陽電子放出 Q = 0.378 MeV（可能）');
        await exc.selectOption('0.45');await expect(out).toContainText('陽電子放出 Q = -0.072 MeV（不可）');await expect(player.locator('[data-beta-graphic] svg')).toBeVisible();
        await exc.selectOption('0');await slider.fill('1.022');await expect(out).toContainText('しきい値（不可）');
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.8');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(.8);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-beta-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-015'){
      const player=page.locator('[data-animation-kind="elastic-recoil"]'),slider=player.locator('[data-time]'),mass=player.locator('[data-target-mass]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mass.selectOption('1');await slider.fill('1');await expect(out).toContainText('100%');
        await mass.selectOption('4');await slider.fill('1');await expect(out).toContainText('64%');
        await mass.selectOption('9');await slider.fill('0.5');await expect(out).toContainText('36%');
        const positions=await player.locator('circle').evaluateAll(es=>es.map(e=>Number(e.getAttribute('cx'))));
        expect(positions[1]-positions[0]).toBe(26);
        await slider.fill('1');await expect(out).toContainText('-2.4e+6 m/s');await expect(out).toContainText('6.0e+5 m/s');
        await player.screenshot({path:info.outputPath('recoil-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('衝突前');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-016'){
      const player=page.locator('[data-animation-kind="photon-recoil"]'),mass=player.locator('[data-recoil-rest]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mass.selectOption('2000');await slider.fill('2');await expect(out).toContainText('K = 1.000 keV');
        await mass.selectOption('4000');await expect(out).toContainText('K = 0.500 keV');await slider.fill('4');await expect(out).toContainText('K = 2.000 keV');
        await expect(player.locator('[data-recoil-graphic] svg')).toBeVisible();
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('2');await expect(out).toContainText('K = 1.000 keV');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(2);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-recoil-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-011'){
      const player=page.locator('[data-animation-kind="two-body-decay"]'),ratio=player.locator('[data-mass-ratio]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('50');await slider.fill('1');await expect(out).toContainText('放出核 K = 5.000 MeV');await expect(player.locator('[data-decay-graphic] svg')).toBeVisible();
        await ratio.selectOption('1');await expect(out).toContainText('娘核 K = 2.550 MeV');await expect(slider).toHaveValue('0');
      }
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-decay-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-009'){
      const player=page.locator('[data-animation-kind="compton-scattering"]'),angle=player.locator('[data-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('90');await slider.fill('1');await expect(out).toContainText('散乱波長 7.20 pm');
        await expect(out).toContainText('電子 K = 0.086 MeV');
        expect(Number(await player.locator('[data-compton-photon]').getAttribute('cy'))).toBeLessThan(111);
        expect(Number(await player.locator('[data-compton-electron]').getAttribute('cy'))).toBeGreaterThan(111);
        await angle.fill('180');await expect(out).toContainText('散乱波長 9.60 pm');
        expect(Number(await player.locator('[data-compton-photon]').getAttribute('cx'))).toBeLessThan(180);
        await angle.fill('0');await expect(out).toContainText('電子 K = 0.000 MeV');
        expect(Number(await player.locator('[data-compton-electron]').getAttribute('cx'))).toBe(180);
      }
      await angle.fill('90');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-006'){
      const player=page.locator('[data-animation-kind="oil-drop"]'),mode=player.locator('[data-oil-mode]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('up');await slider.fill('1');await expect(out).toContainText('速度 = 0.10 mm/s');
        const up=Number(await player.locator('[data-oil-drop]').getAttribute('cy'));expect(up).toBeLessThan(90);
        await mode.selectOption('down');await slider.fill('1');await expect(out).toContainText('速度 = -0.30 mm/s');
        expect(Number(await player.locator('[data-oil-drop]').getAttribute('cy'))).toBeGreaterThan(90);
        await mode.selectOption('zero');await slider.fill('1');await expect(out).toContainText('速度 = 0.00 mm/s');
        expect(Number(await player.locator('[data-oil-drop]').getAttribute('cy'))).toBe(90);
      }
      await mode.selectOption('up');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-012'){
      const player=page.locator('[data-animation-kind="photon-arrival"]'),pos=player.locator('[data-position]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await pos.fill('0.12');await expect(out).toContainText('時刻差 A − B = 0.80 ns');
        await slider.fill('1.1');await expect(player.locator('[data-photon-graphic] svg')).toBeVisible();await expect(out).toContainText('Bへの飛行時間 = 1.10 ns');
        await pos.fill('-0.12');await expect(out).toContainText('時刻差 A − B = -0.80 ns');await expect(slider).toHaveValue('0');
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-photon-graphic] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-010'){
      const player=page.locator('[data-animation-kind="mixed-decay"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('合計 = 420.0');
        await slider.fill('20');await expect(out).toContainText('合計 = 180.0');
        await slider.fill('60');await expect(out).toContainText('X = 2.5');await expect(out).toContainText('合計 = 52.5');
        await expect(player.locator('[data-decay-graph] svg')).toBeVisible();
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-decay-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-008'){
      const player=page.locator('[data-animation-kind="bragg-reflection"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('A：Δ/λ = 1.000');
        await slider.fill('0.6');await expect(out).toContainText('A：Δ/λ = 3.000、相対強度 1.000（強め合い）');
        await expect(out).toContainText('B：Δ/λ = 2.000、相対強度 1.000（強め合い）');
        await slider.fill('0.1');await expect(out).toContainText('A：Δ/λ = 0.500、相対強度 0.000');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.2');
        const gap=await player.evaluate(el=>el.querySelector('.controls').getBoundingClientRect().top-el.querySelector('svg').getBoundingClientRect().bottom);
        expect(gap).toBeLessThan(80);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-014'){
      const player=page.locator('[data-animation-kind="photo-charge"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});await player.scrollIntoViewIfNeeded();
        await slider.fill('4');await expect(out).toContainText('強：200 pC、1.00 V、飽和');await expect(out).toContainText('弱：160 pC、0.80 V、未飽和');
        await slider.fill('6');await expect(out).toContainText('弱：200 pC、1.00 V、飽和');
        await player.locator('[data-reset]').click();await expect(out).toContainText('照射 0 回');
        await play.click();await expect(play).toHaveText('停止');await expect(out).toContainText('照射 1 回');
        await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('photo-charge-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-008'){
      const player=page.locator('[data-animation-kind="gas-spring"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});await player.scrollIntoViewIfNeeded();
        await player.locator('[data-reset]').click();await expect(out).toContainText('厳密F=-16.6673 N');
        await slider.fill('0.034');await expect(out).toContainText('断熱：x=-0.999 mm');await expect(out).toContainText('等温：x=-0.740 mm');
        await play.click();await expect(play).toHaveText('停止');await expect(out).not.toContainText('時刻 0.0340 s');
        await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('gas-spring-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-012'){
      const player=page.locator('[data-animation-kind="mean-free-path"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});
        await player.scrollIntoViewIfNeeded();
        await slider.fill('3');await expect(out).toContainText('A：3回');await expect(out).toContainText('B：6回');await expect(out).toContainText('C：6回');
        await slider.fill('4');await expect(out).toContainText('C：8回');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await play.click();await expect(play).toHaveText('停止');await expect(out).not.toContainText('経過 0.0');
        await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('mean-free-path-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-010'){
      const player=page.locator('[data-animation-kind="selective-membrane"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),plate=player.locator('[data-membrane-plate]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('左室 2.00 L');await expect(out).toContainText('必要な左向き外力 250.0 N');
        const d=await plate.getAttribute('d');await slider.fill('0.5');await expect(out).toContainText('左室 3.00 L');expect(await plate.getAttribute('d')).not.toBe(d);
        await slider.fill('1');await expect(out).toContainText('左室 4.00 L');await expect(out).toContainText('必要な左向き外力 125.0 N');await expect(out).toContainText('右全圧 83.3 kPa');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('selective-membrane-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-006'){
      const player=page.locator('[data-animation-kind="gas-mixture"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),choice=player.locator('[data-mixture-choice]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await choice.selectOption('0.5');await player.locator('[data-reset]').click();await expect(out).toContainText('分圧 A 41.55 kPa、B 41.55 kPa');await expect(out).toContainText('全質量 1.20 g');
        const first=player.locator('[data-mixture-particle="0"]'),cx=await first.getAttribute('cx');await slider.fill('0.1');expect(await first.getAttribute('cx')).not.toBe(cx);
        await choice.selectOption('0.2');await expect(out).toContainText('全圧 83.10 kPa');await expect(out).toContainText('全質量 1.68 g');await expect(out).toContainText('分圧 A 16.62 kPa、B 66.48 kPa');
        await choice.selectOption('1');await expect(out).toContainText('全質量 0.40 g');await expect(player.locator('circle[data-mixture-particle]')).toHaveCount(10);
        await choice.selectOption('0.5');await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('gas-mixture-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-011'){
      const player=page.locator('[data-animation-kind="atmosphere-layers"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});
        await player.scrollIntoViewIfNeeded();
        await slider.fill('3');await expect(out).toContainText('72.90 kPa');
        await slider.fill('4');await expect(out).toContainText('64.75 kPa');
        await player.locator('[data-layer-choice]').selectOption('same');await expect(out).toContainText('65.61 kPa');
        await player.locator('[data-layer-choice]').selectOption('cold');
        await player.locator('[data-reset]').click();await expect(out).toContainText('高度 0 m');
        await play.click();await expect(out).toContainText('高度 900 m');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('atmosphere-layers-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-009'){
      const player=page.locator('[data-animation-kind="rectangular-cycle"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-cycle-choice]').selectOption('0');
        await player.locator('[data-reset]').click();await expect(out).toContainText('圧力 = 100.0 kPa');
        await slider.fill('1');await expect(out).toContainText('圧力 = 225.0 kPa');await expect(out).toContainText('体積 = 1.60 L');
        await slider.fill('2');await expect(out).toContainText('体積 = 2.80 L');await expect(out).toContainText('累積受熱 = 975.0 J');
        await player.locator('[data-cycle-end]').click();await expect(out).toContainText('累積仕事 = 150.0 J');await expect(out).toContainText('累積放熱 = 825.0 J');
        await player.locator('[data-cycle-choice]').selectOption('1');await expect(out).toContainText('累積受熱 = 1055.0 J');await expect(out).toContainText('累積放熱 = 905.0 J');
        await player.screenshot({path:info.outputPath('rectangular-cycle-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-013'){
      const player=page.locator('[data-animation-kind="wind-pulse-transit"]'),slider=player.locator('[data-time]'),dir=player.locator('[data-wind-dir]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await dir.selectOption('xp');await slider.fill('1');await expect(out).toContainText('345.906 m/s');await expect(out).toContainText('到着');expect(Number(await player.locator('[data-wind-ray]').getAttribute('cx'))).toBeCloseTo(365,8);
        await dir.selectOption('xm');await slider.fill('1');await expect(out).toContainText('333.906 m/s');
        await dir.selectOption('yp');await slider.fill('1');await expect(out).toContainText('347.947 m/s');
        await dir.selectOption('ym');await slider.fill('1');await expect(out).toContainText('331.947 m/s');
        await slider.fill('0.5');await expect(out).toContainText('伝播中');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.screenshot({path:info.outputPath('wind-pulse-transit-'+width+'.png')});
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-101'){
      const player=page.locator('[data-animation-kind="movable-pulley"]'),slider=player.locator('[data-time]'),ratio=player.locator('[data-pulley-ratio]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await ratio.selectOption('3');await slider.fill('0.4');await expect(out).toContainText('x = 0.112 m / y = -0.224 m');await expect(out).toContainText('T = 25.20 N');
        await ratio.selectOption('1');await expect(out).toContainText('a = -1.96');await ratio.selectOption('2');await expect(out).toContainText('a = 0.00');
        await ratio.selectOption('3');await slider.fill('0.4');await player.screenshot({path:info.outputPath('movable-pulley-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-110'){
      const player=page.locator('[data-animation-kind="orthogonal-wall"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await player.locator('[data-wall-b]').selectOption('8');await expect(out).toContainText('X → Y');
        await slider.fill('1');await expect(out).toContainText('位置 (3.00, 4.00) m');await expect(out).toContainText('速度 (-1.50, 4.00) m/s');
        await slider.fill('2');await expect(out).toContainText('位置 (1.50, 8.00) m');
        await slider.fill('3');await expect(out).toContainText('位置 (0.00, 5.00) m');await expect(out).toContainText('減少エネルギー 1.38 J');
        await player.screenshot({path:info.outputPath('orthogonal-wall-'+width+'.png')});
        await player.locator('[data-wall-b]').selectOption('2');await expect(out).toContainText('Y → X');await slider.fill('3');await expect(out).toContainText('位置 (0.00, -5.50) m');await expect(out).toContainText('速度 (-1.50, -3.00) m/s');
        await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-109'){
      const player=page.locator('[data-animation-kind="weigh-immersion"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('秤の増分 0.00 N');
        await slider.fill('0.5');await expect(out).toContainText('上の糸 3.00 N');await expect(out).toContainText('秤の増分 3.00 N');
        await player.locator('[data-weigh-float]').click();await expect(out).toContainText('C 自由浮上');await expect(out).toContainText('浸水深さ 6.00 cm');
        await slider.fill('2');await expect(out).toContainText('底の糸 4.00 N');await expect(out).toContainText('秤の増分 6.00 N');
        await player.screenshot({path:info.outputPath('weigh-immersion-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('weigh-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-015'){
      const player=page.locator('[data-animation-kind="phase-sensor-wave"]'),slider=player.locator('[data-time]'),speed=player.locator('[data-phase-speed]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await player.locator('[data-reset]').click();
        await expect(out).toContainText('Pの遅れ 1.000π / Qの遅れ 0.000π');await speed.selectOption('60');await expect(out).toContainText('Pの遅れ 1.000π / Qの遅れ 0.667π');await slider.fill('75');await expect(out).toContainText('時刻 7.5 ms');
        await slider.press('ArrowRight');await expect(out).toContainText('時刻 7.6 ms');await expect(page.locator('mjx-merror')).toHaveCount(0);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('phase-wave-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('phase-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('phase-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-012'){
      const player=page.locator('[data-animation-kind="accelerating-pulse-source"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.7');await expect(out).toContainText('左受信 1 回 / 右受信 2 回');
        await expect(player.locator('[data-pulse-wave="1"]')).toHaveAttribute('cx','222.375');
        await slider.fill('1.2');await expect(out).toContainText('左受信 2 回 / 右受信 3 回');
        await slider.fill('2.32');await expect(out).toContainText('左受信 5 回 / 右受信 5 回');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.screenshot({path:info.outputPath('accelerating-pulse-source-'+width+'.png')});
      }
      await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(slider).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-010'){
      const player=page.locator('[data-animation-kind="crossed-plane-waves"]'),angle=player.locator('[data-crossed-angle]'),phase=player.locator('[data-crossed-phase]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.selectOption('30');await phase.selectOption('0');await expect(out).toContainText('節線間隔 0.1200 m');await slider.fill('0.2');await expect(out).toContainText('0.1200 m');await phase.selectOption('90');await expect(out).toContainText('移動 0.0300 m');await angle.selectOption('45');await expect(out).toContainText('0.0849 m');await angle.selectOption('0');await expect(out).toContainText('間隔なし');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-008'){
      const player=page.locator('[data-animation-kind="water-wave-fronts"]'),mode=player.locator('[data-wave-mode]'),angle=player.locator('[data-wave-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('forward');await angle.selectOption('30');await player.locator('[data-reset]').click();await expect(out).toContainText('屈折 19.5°');
        await mode.selectOption('reverse');await angle.selectOption('41.810314895778596');await expect(out).toContainText('臨界：90°');await angle.selectOption('60');await expect(out).toContainText('進行屈折波なし');
        await mode.selectOption('reflect');await expect(angle).toBeDisabled();await slider.fill('0.39');await expect(out).toContainText('反射前');await slider.fill('0.4');await expect(out).toContainText('反射波あり');await slider.fill('1');await expect(out).toContainText('反射 1.00 s');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-007'){
      const player=page.locator('[data-animation-kind="closed-pipe-modes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-pipe-temp]').selectOption('17.5');await player.locator('[data-pipe-mode]').selectOption('2');await player.locator('[data-reset]').click();
        await expect(out).toContainText('300.0 Hz');await expect(out).toContainText('λ = 1.140 m');
        await slider.fill('0.25');await expect(out).toContainText('最大振幅 = 0.000');
        await player.locator('[data-pipe-temp]').selectOption('46');await expect(out).toContainText('315.0 Hz');await expect(out).toContainText('λ = 1.140 m');
        await player.locator('[data-pipe-mode]').selectOption('1');await expect(out).toContainText('105.0 Hz');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-006'){
      const player=page.locator('[data-animation-kind="string-modes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-string-boundary]').selectOption('free');
        await player.locator('[data-string-mode]').selectOption('2');
        await player.locator('[data-reset]').click();
        await expect(out).toContainText('15.0 Hz');await expect(player.locator('[data-mode-ring]')).toBeVisible();
        await slider.fill('0.25');await expect(out).toContainText('y/a = 0.000');
        await player.locator('[data-string-boundary]').selectOption('fixed');await expect(out).toContainText('20.0 Hz');await expect(player.locator('[data-mode-ring]')).toHaveCount(0);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-028'){
      const player=page.locator('[data-animation-kind="helical-particle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-helix-field]').selectOption('1');await player.locator('[data-helix-sign]').selectOption('1');await player.locator('[data-reset]').click();
        await slider.fill('0.5');await expect(out).toContainText('d = 10.00 cm');
        await player.locator('[data-helix-field]').selectOption('2');await expect(out).toContainText('d = 0.00 cm');
        await slider.fill('0.25');await expect(out).toContainText('d = 5.00 cm');
        const spot=player.locator('[data-helix-spot]'),y=await spot.getAttribute('cy');
        await player.locator('[data-helix-sign]').selectOption('-1');await expect(out).toContainText('d = 5.00 cm');await expect(spot).not.toHaveAttribute('cy',y);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-005'){
      const player=page.locator('[data-animation-kind="electron-em-ratio"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-ratio-trial]').selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('35.20 V');
        await slider.fill('0.5');await expect(out).toContainText('2.000 cm');
        await player.locator('[data-ratio-trial]').selectOption('1');await expect(out).toContainText('79.20 V');await expect(out).toContainText('3.000 cm');await expect(slider).toHaveValue('0');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(player.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-005'){
      const player=page.locator('[data-animation-kind="ice-calorimetry"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('平衡温度 = 21.00 ℃');
        await player.locator('[data-ice-limit]').click();await expect(slider).toHaveValue('62.5');await expect(out).toContainText('平衡温度 = 0.00 ℃');await expect(out).toContainText('残氷 = 0.0 g');
        await slider.evaluate(el=>{el.value='80';el.dispatchEvent(new Event('input',{bubbles:true}));});await expect(out).toContainText('残氷 = 17.5 g');await expect(out).toContainText('放出熱 = 21.00 kJ');
        await slider.evaluate(el=>{el.value='25';el.dispatchEvent(new Event('input',{bubbles:true}));});await expect(out).toContainText('平衡温度 = 11.40 ℃');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
    }
    if(p.id==='EM-010'){
      const player=page.locator('[data-animation-kind="lc-partition"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
        await player.locator('[data-lc-connect]').click();await expect(out).toContainText('第1回・接続');await expect(out).toContainText('I = 48.00 mA');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('第1回・切離し');await expect(out).toContainText('v = -6.00 V');
        await player.locator('[data-lc-connect]').click();await expect(out).toContainText('第2回・接続');await expect(out).toContainText('I = -24.00 mA');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('v = 3.00 V');
        await player.locator('[data-lc-detach]').click();await expect(out).toContainText('v = -1.50 V');await expect(out).toContainText('合計 = 288.00 μJ');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
    }
    if(p.id==='MEC-008'){
      const player=page.locator('[data-animation-kind="banked-support"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await slider.fill('20');await expect(out).toContainText('N_A = 100.0 N');await expect(out).toContainText('N_B = 900.0 N');
      await player.locator('[data-slope]').selectOption('0.2');await expect(out).toContainText('N_A = 333.4 N');
      await slider.fill('30');await expect(out).toContainText('両点接触不可');
      await player.locator('[data-mode]').selectOption('wheel');await expect(out).toContainText('変位上限超過');
      await slider.fill('80');await expect(out).toContainText('変位範囲内');
      await slider.fill('100');await expect(out).toContainText('48.0 mm');
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('60');
      await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await player.locator('[data-play]').click();
    }
    if(p.id==='OPT-014'){
      const player=page.locator('[data-animation-kind="concave-mirror"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('b = 60.0 cm');
      await slider.fill('20');await expect(out).toContainText('平行光');
      await slider.fill('15');await expect(out).toContainText('正立虚像');
      await expect(player.locator('[data-mirror-paper]')).toHaveCount(0);
      await slider.fill('25');await expect(out).toContainText('紙の可動範囲外');
      await player.locator('[data-reset]').click();await expect(out).toContainText('b = 60.0 cm');
      await expect(player.locator('[data-mirror-paper]')).toHaveCount(1);
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(30);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-015'){
      const player=page.locator('[data-animation-kind="single-slit"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('中央明部幅 6.00 mm');
      await slider.fill('0.15');await expect(out).toContainText('中央明部幅 12.00 mm');
      await expect(player.locator('[data-slit-dark]')).toHaveCount(2);
      await player.locator('[data-reset]').click();await expect(out).toContainText('中央明部幅 6.00 mm');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(.30);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-003'){
      const player=page.locator('[data-animation-kind="string-packets"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await expect(out).toContainText('t = -0.25 s');
      await slider.fill('0.5');await expect(out).toContainText('t = 0.50 s');
      await slider.fill('1');await expect(out).toContainText('t = 1.00 s');
      await player.locator('[data-reset]').click();await expect(out).toContainText('t = -0.25 s');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(-.25);
      await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-004'){
      const player=page.locator('[data-animation-kind="stepped-float"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('x = 0.100 m');
        const initial=await player.locator('[data-float-body]').getAttribute('d');
        await slider.fill('0.5');await expect(out).not.toContainText('t = 0.000 s');
        expect(await player.locator('[data-float-body]').getAttribute('d')).not.toBe(initial);
        const rects=await player.evaluate(el=>['[data-float-motion]','.controls','[data-float-graph]'].map(s=>{const r=el.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom};}));
        expect(rects[0].bottom).toBeLessThanOrEqual(rects[1].top+1);
        expect(rects[1].bottom).toBeLessThanOrEqual(rects[2].top+1);
        await player.screenshot({path:info.outputPath('stepped-float-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(player.locator('.controls')).toBeHidden();await expect(player.locator('[data-float-body]')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-003'){
      const player=page.locator('[data-animation-kind="inverted-vessel"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('S = 2.00 N');
        const initial=await player.locator('[data-vessel-interface]').getAttribute('d');
        await slider.fill('1');await expect(out).toContainText('S = -2.00 N');await expect(out).toContainText('開口到達');
        expect(await player.locator('[data-vessel-interface]').getAttribute('d')).not.toBe(initial);
        await player.screenshot({path:info.outputPath('vessel-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('[data-vessel-motion] svg')).toBeVisible();await expect(player.locator('[data-vessel-interface]')).toHaveAttribute('d','M124 189H216');await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-009'){
      const player=page.locator('[data-animation-kind="doppler-pass"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('-3');await expect(out).toContainText('f = 1730.0 Hz');await expect(out).toContainText('外向き速度 = -6.00 m/s');
        await slider.fill('3');await expect(out).toContainText('f = 1670.0 Hz');await expect(out).toContainText('外向き速度 = 6.00 m/s');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(out).toContainText('f = 1700.0 Hz');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('doppler-pass-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-018'){
      const player=page.locator('[data-animation-kind="cyclotron-count"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-cyclotron-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('4');await expect(out).toContainText('r = 0.124 m');await expect(out).toContainText('半径条件を満たす');
        await mode.selectOption('miss');await expect(out).toContainText('r = 0.108 m');await expect(out).toContainText('半径条件未達');await expect(out).toContainText('t = 12.57 μs');
        await slider.fill('5');await expect(out).toContainText('半径条件を満たす');await expect(out).toContainText('加速回数 = 4');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await expect(mode).toHaveValue('normal');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('cyclotron-count-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-014'){
      const player=page.locator('[data-animation-kind="point-charge-equilibrium"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-equilibrium]').click();await expect(out).toContainText('電位 = 270.00 V');await expect(out).toContainText('合力 = 0.00 μN');
        await slider.fill('0.5');await expect(out).toContainText('合力 = -2.40 μN');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.25');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('point-charge-equilibrium-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-017'){
      const player=page.locator('[data-animation-kind="parallel-wire-field"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),direction=player.locator('[data-wire-sign]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('合成磁場 = 20.00 μT');
        await slider.fill('0.75');await expect(out).toContainText('合成磁場 = 0.00 μT');
        await direction.selectOption('-1');await slider.fill('1.5');await expect(out).toContainText('合成磁場 = 0.00 μT');
        await slider.fill('0.5');await expect(out).toContainText('合成磁場 = 40.00 μT');await expect(out).toContainText('磁気力 x 成分 = -4.00 μN');
        await slider.fill('1');await expect(out).toContainText('導線上（適用外）');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0.5');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('parallel-wire-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-016'){
      const player=page.locator('[data-animation-kind="dc-load-line"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('3');await expect(out).toContainText('I = 0.600 A');await expect(out).toContainText('V = 6.00 V');
        await slider.fill('13');await expect(out).toContainText('I = 0.400 A');await expect(out).toContainText('V = 3.00 V');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('8');await expect(out).toContainText('I = 0.480 A');
        await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('dc-load-line-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-012'){
      const player=page.locator('[data-animation-kind="rlc-half-power"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-resistance]').selectOption('30');await player.locator('[data-frequency]').selectOption('100');await expect(out).toContainText('平均電力 = 0.60 W');await expect(out).toContainText('-45.0°');
        await player.locator('[data-frequency]').selectOption('400');await expect(out).toContainText('平均電力 = 0.60 W');await expect(out).toContainText('45.0°');
        await player.locator('[data-frequency]').selectOption('200');await expect(out).toContainText('平均電力 = 1.20 W');await player.locator('[data-resistance]').selectOption('15');await expect(out).toContainText('平均電力 = 2.40 W');
        await slider.fill('0.25');await expect(out).toContainText('t = 7.9 ms');await player.screenshot({path:info.outputPath('rlc-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-007'){
      const setup=page.locator('#setup > p').nth(1);
      await expect(setup.locator('mjx-container')).toHaveCount(6);
      await expect(setup).toContainText('の水を噴出した直後、残った台車と水の速度は');
      await expect(setup).toContainText('噴出した水はこの直後の台車に対して後方へ速さ');
      await expect(setup).not.toContainText(/\\[([]/);
      await expect(page.locator('#answer-3')).toContainText('なので正であり');
      await expect(page.locator('#answer-3')).not.toContainText(/\\[([]/);
      const player=page.locator('[data-animation-kind="water-cart"]'),slider=player.locator('[data-time]'),trial=player.locator('[data-water-trial]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('single');await slider.fill('2.5');await expect(out).toContainText('台車速度 = 3.00 m/s');await expect(out).toContainText('18.00 J');
        await trial.selectOption('double');await slider.fill('1');await expect(out).toContainText('台車速度 = 1.50 m/s');
        await slider.fill('2.5');await expect(out).toContainText('台車速度 = 3.50 m/s');await expect(out).toContainText('25.50 J');await expect(out).toContainText('全運動量 = 0.00');
        await expect(player.locator('[data-water-packet]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('water-cart-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-005'){
      const player=page.locator('[data-animation-kind="cone-motion"]'),slider=player.locator('[data-time]'),trial=player.locator('[data-cone-trial]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('circle');await slider.fill('1');await expect(out).toContainText('r = 0.300 m');
        await trial.selectOption('slow');await slider.fill('0.2');await expect(out).toContainText('3.500 J/kg');
        const slow=Number((await out.textContent()).match(/r = ([0-9.]+) m/)[1]);expect(slow).toBeLessThan(.3);
        await trial.selectOption('fast');await slider.fill('0.2');await expect(out).toContainText('7.000 J/kg');
        const fast=Number((await out.textContent()).match(/r = ([0-9.]+) m/)[1]);expect(fast).toBeGreaterThan(.3);
        await expect(player.locator('[data-cone-ball]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('cone-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-007'){
      const player=page.locator('[data-animation-kind="hydrogen-cascade"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      await expect(out).toContainText('現在 n=4');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){await page.setViewportSize({width,height});await ready(page);await player.locator('[data-cascade-route]').selectOption('0');await player.locator('[data-reset]').click();await slider.fill('1');await expect(out).toContainText('486.3 nm');await player.locator('[data-cascade-route]').selectOption('1');await slider.fill('2');await expect(out).toContainText('656.5 nm');await slider.fill('3');await expect(out).toContainText('12.750 eV');await player.screenshot({path:info.outputPath('atm-007-'+width+'.png')});}
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-008'){
      const player=page.locator('[data-animation-kind="two-rod-induction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      await expect(out).toContainText('I 2.000 A');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){
        await page.setViewportSize({width,height});await ready(page);
        await player.locator('[data-reset]').click();const before=await player.locator('[data-rod="B"]').getAttribute('x');
        await slider.fill('2');
        await expect(out).toContainText('I 0.271 A');await expect(out).toContainText('H 2.945 J');
        expect(await player.locator('[data-rod="B"]').getAttribute('x')).not.toBe(before);
        await expect(player.locator('[data-rod-point="A"]')).toHaveAttribute('cx','217');
        const a=await player.locator('[data-rod-motion] svg').boundingBox(),c=await player.locator('.controls').boundingBox(),g=await player.locator('[data-rod-graph] svg').boundingBox();
        expect(a.height).toBeLessThanOrEqual(255);expect(c.y+c.height-a.y).toBeLessThan(height);expect(g.y).toBeGreaterThan(c.y);
        await player.screenshot({path:info.outputPath('em-008-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      await expect(play).toHaveAttribute('aria-pressed','false');
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-rod-motion] svg')).toBeVisible();await expect(player.locator('[data-rod-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-013'){
      const player=page.locator('[data-animation-kind="gravity-gradient"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),common=player.locator('[data-common-accel]');
      for(const [width,height] of [[1280,720],[768,1024],[390,640]]){
        await page.setViewportSize({width,height});await ready(page);
        await common.selectOption('1');await slider.fill('10');await expect(out).toContainText('Aの変位 250.0 m');await expect(out).toContainText('間隔の増加 150.0 m');
        await common.selectOption('0');await expect(out).toContainText('Aの変位 200.0 m');await expect(out).toContainText('Bの変位 50.0 m');await expect(out).toContainText('間隔の増加 150.0 m');
        await expect(player.locator('[data-gradient-ball]')).toHaveCount(2);
        // Geometry: physical scene and the complete controls stay within one viewport.
        const scene=player.locator('[data-gradient-graphic] svg'),controls=player.locator('.controls'),graph=player.locator('[data-gradient-graph] svg');
        await slider.scrollIntoViewIfNeeded();
        const a=await scene.boundingBox(),c=await controls.boundingBox(),g=await graph.boundingBox();
        expect(c.y-a.y-a.height).toBeGreaterThanOrEqual(-1);
        expect(c.y-a.y-a.height).toBeLessThanOrEqual(24);
        expect(c.y+c.height-a.y).toBeLessThanOrEqual(height);
        expect(g.y).toBeGreaterThan(c.y+c.height);
        expect(a.height).toBeLessThanOrEqual(255);
        expect(g.height).toBeLessThanOrEqual(306);
        const before=await player.locator('[data-gradient-ball="A"]').getAttribute('cx');
        await slider.fill('5');
        expect(await player.locator('[data-gradient-ball="A"]').getAttribute('cx')).not.toBe(before);
        await expect(out).toContainText('間隔の増加 37.5 m');
        await expect(player.locator('[data-gradient-point]')).toHaveAttribute('cx','213');
        await slider.fill('10');
        await player.screenshot({path:info.outputPath('gravity-gradient-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('gradient-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('10');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(player.locator('[data-gradient-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('gravity-gradient-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-012'){
      const player=page.locator('[data-animation-kind="turntable-friction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('B：限界の 40.0%');
        await slider.fill('1');await expect(out).toContainText('B：限界の 100.0%');await expect(out).toContainText('滑り出す直前');
        await expect(player.locator('[data-turntable-body]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('turntable-'+width+'.png')});
        await page.locator('#setup figure').first().screenshot({path:info.outputPath('turntable-setup-'+width+'.png')});
        await page.locator('#answer-1 figure').first().screenshot({path:info.outputPath('turntable-uniform-fbd-'+width+'.png')});
        await page.locator('#answer-2 figure').first().screenshot({path:info.outputPath('turntable-fbd-'+width+'.png')});
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('turntable-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-004'){
      const player=page.locator('[data-animation-kind="pendulum-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-release]').click();await expect(out).toContainText('解除後');await expect(out).toContainText('13.33 N');
        const releaseTime=Number(await slider.inputValue());await slider.fill(String(releaseTime-.001));await expect(out).toContainText('固定中');await expect(out).toContainText('30.00 N');
        await player.locator('[data-release]').click();await player.screenshot({path:info.outputPath('pendulum-release-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('固定中');await expect(out).toContainText('0.00 N');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await player.locator('[data-release]').click();
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('pendulum-release-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-013'){
      const player=page.locator('[data-animation-kind="balance-calibration"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-mode]').selectOption('velocity');
        await player.locator('[data-speed]').selectOption('0.2');await expect(out).toContainText('0.130 V');await slider.fill('0.5');await expect(out).toContainText('t = 1.00 s');
      await player.locator('[data-speed]').selectOption('-0.2');await expect(out).toContainText('-0.110 V');
      await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      await player.locator('[data-mode]').selectOption('force');await player.locator('[data-ratio]').selectOption('1');await player.locator('[data-loaded]').uncheck();await expect(out).toContainText('I = 0.500 A');await player.locator('[data-loaded]').check();await expect(out).toContainText('I = 2.000 A');
      await player.locator('[data-ratio]').selectOption('1.2');await expect(out).toContainText('未補正質量 = 0.075 kg');await expect(out).toContainText('補正質量 = 0.090 kg');
      await player.screenshot({path:info.outputPath('balance-'+width+'.png')});
      await player.locator('[data-mode]').selectOption('velocity');await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-011'){
      const player=page.locator('[data-animation-kind="spring-drop"]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('series');await player.locator('[data-peak]').click();await expect(out).toContainText('圧縮 0.200 m');await expect(out).toContainText('ばね1 15.00 N');
        await player.locator('[data-trial]').selectOption('parallel');await player.locator('[data-peak]').click();await expect(out).toContainText('圧縮 0.050 m');await expect(out).toContainText('ばね1 5.00 N');await player.screenshot({path:info.outputPath('spring-drop-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await player.locator('[data-time]').inputValue())).toBeGreaterThan(0);await play.click();
      }
      await player.locator('[data-peak]').click();await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('spring-drop-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-003'){
      // A raw '<' in TeX can swallow the rest of a question as an HTML tag
      // without producing mjx-merror. Check actual rendered formula counts and prose.
      for(const [prefix,items] of [['q',p.questions.slice(0,2)],['answer',p.solution.slice(0,2)]]){
        for(const item of items){
          const section=page.locator('#'+prefix+'-'+item.id);
          const expected=(item.html.match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g)||[]).length;
          await expect(section.locator('mjx-container')).toHaveCount(expected);
          await expect(section).not.toContainText(/\\[([]/);
        }
      }
      await expect(page.locator('#q-2')).toContainText('とし、惑星外部で楕円軌道が実現するものとする。');
      await expect(page.locator('#q-2')).toContainText('P が近点または遠点になる条件も述べよ。');
      const player=page.locator('[data-animation-kind="orbit-shift"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-orbit-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption({index:0});await slider.fill('0.5');await expect(out).toContainText('24.00 × 10⁶ m');await expect(out).toContainText('3.46 km/s');
        await trial.selectOption({index:1});await slider.fill('0.5');await expect(out).toContainText('6.00 × 10⁶ m');await expect(out).toContainText('9.80 km/s');
        await trial.selectOption({index:2});await slider.fill('0.5');await expect(out).toContainText('18.00 × 10⁶ m');await player.screenshot({path:info.outputPath('orbit-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-006'){
      const player=page.locator('[data-animation-kind="sector-flux"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.2');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('0.6');await expect(out).toContainText('I = 0.200 A');
        await slider.fill('1');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('1.4');await expect(out).toContainText('I = -0.200 A');
        await slider.press('End');await expect.poll(async()=>Number(await slider.inputValue())).toBeCloseTo(2*Math.PI/4,12);await expect(out).toContainText('熱 = 6.28 mJ');
        const gap=await player.evaluate(el=>el.querySelector('.controls').getBoundingClientRect().top-el.querySelector('[data-sector-graphic]').getBoundingClientRect().bottom);expect(gap).toBeLessThan(150);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
        await player.screenshot({path:info.outputPath('sector-flux-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-sector-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-004'){
      const player=page.locator('[data-animation-kind="flux-loop"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('rect');await slider.fill('0.2');await expect(out).toContainText('I = -0.150 A');
        await slider.fill('0.8');await expect(out).toContainText('I = 0.000 A');
        await slider.fill('1.6');await expect(out).toContainText('熱 = 7.20 mJ');
        await player.locator('[data-trial]').selectOption('tri');await slider.fill('1.5');await expect(out).toContainText('I = 0.225 A');
        await slider.fill('1.6');await expect(out).toContainText('熱 = 9.60 mJ');
        await slider.fill('0.3');await player.screenshot({path:info.outputPath('flux-loop-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('flux-loop-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-005'){
      const player=page.locator('[data-animation-kind="rainbow-ray"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('86');await expect(out).toContainText('赤 θ = 42.03°');await expect(player.locator('[data-rainbow-ray]')).toBeVisible();
        await player.screenshot({path:info.outputPath('rainbow-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('70');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(70);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-004'){
      const player=page.locator('[data-animation-kind="prism-deviation"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('30');await expect(out).toContainText('δ = 30.00°');await expect(player.locator('[data-prism-point]')).toBeVisible();
        await player.screenshot({path:info.outputPath('prism-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('20');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(20);await play.click();
        await slider.fill('40');await expect(out).toContainText('δ = 34.30°');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-002'){
      const player=page.locator('[data-animation-kind="fringe-imaging"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [i,v] of [[0,'B = 9.600 mm'],[2,'B = 2.400 mm'],[4,'B = 0.600 mm']]){
          await slider.fill(String(i));await expect(out).toContainText(v);
        }
        await player.screenshot({path:info.outputPath('imaging-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-013'){
      const player=page.locator('[data-animation-kind="apparent-depth"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [i,v] of [[0,'D = 18.00 cm'],[80,'D = 13.50 cm'],[100,'臨界方向'],[108,'全反射']]){
          await slider.fill(String(i));await expect(out).toContainText(v);
        }
        await slider.fill('80');await player.screenshot({path:info.outputPath('apparent-depth-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-005'){
      const player=page.locator('[data-animation-kind="circular-flux"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const mode of ['linear','circle']){
          await player.locator('[data-trial]').selectOption(mode);
          for(const [i,v] of [[0,'I = 0.000 A'],[25,'I = -0.100 A'],[50,'I = 0.000 A'],[75,'I = 0.100 A']]){
            await slider.fill(String(i));await expect(out).toContainText(v);
          }
        }
        await slider.fill('25');await player.screenshot({path:info.outputPath('circular-flux-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-003'){
      const player=page.locator('[data-animation-kind="layered-refraction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [i,value] of [[1,'x = 26.2 mm / t = 0.198 ns'],[3,'液体・空気境界：臨界'],[5,'x = 216.0 mm / t = 0.983 ns'],[6,'ガラス・液体境界：臨界'],[8,'x = 43.2 mm / t = 0.234 ns']]){
          await slider.fill(String(i));await expect(out).toContainText(value);
        }
        await slider.fill('5');await player.screenshot({path:info.outputPath('layered-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-001'){
      const player=page.locator('[data-animation-kind="polarizer-angle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        for(const [a,value] of [[60,'C後 = 10.0'],[90,'C後 = 0.0'],[120,'C後 = 10.0'],[150,'C後 = 90.0'],[45,'C後 = 40.0']]){
          await slider.fill(String(a));await expect(out).toContainText(value);
        }
        await player.screenshot({path:info.outputPath('polarizer-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-002'){
      const player=page.locator('[data-animation-kind="two-gas-piston"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('Tₗ = 300.0 K');
        await player.locator('[data-contact]').click();await expect(out).toContainText('Tₗ = 800.0 K');await expect(out).toContainText('N = 0.0 N');
        await slider.fill('1');await expect(out).toContainText('N = 500.0 N');await expect(out).toContainText('Q = 2093.3 J');
        await player.screenshot({path:info.outputPath('two-gas-piston-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-023'){
      const player=page.locator('[data-animation-kind="hall-plate"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),reverse=player.locator('[data-hall-reverse]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('U = 0.000 V');
        await slider.fill('0.5');await expect(out).toContainText('U = -0.050 V');await expect(out).toContainText('右端 負');
        await reverse.click();await expect(out).toContainText('U = 0.050 V');await expect(out).toContainText('右端 正');
        await slider.fill('-0.5');await expect(out).toContainText('U = -0.050 V');
        await expect(player.locator('[data-hall-graph-point]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('hall-plate-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-115'){
      const player=page.locator('[data-animation-kind="latitude-plumb"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('地心向き 9.80 m/s²');await expect(out).toContainText('傾き 0.00°');
        await slider.fill('45');await expect(out).toContainText('地心向き 9.90 m/s²');await expect(out).toContainText('赤道向き 0.10 m/s²');await expect(out).toContainText('傾き 0.58°');await expect(player.locator('[data-latitude-bob]')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('latitude-plumb-'+width+'.png')});
        await slider.fill('90');await expect(out).toContainText('地心向き 10.00 m/s²');await expect(out).toContainText('傾き 0.00°');await expect(player.locator('[data-latitude-centrifugal]')).toHaveCount(0);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-002'){
      const player=page.locator('[data-animation-kind="accelerating-float"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('T = 12.00 N');
        await slider.fill('7.5');await expect(out).toContainText('tan θ = 0.750');await expect(out).toContainText('T = 15.00 N');
        await slider.fill('-7.5');await expect(out).toContainText('tan θ = -0.750');await expect(out).toContainText('水圧合力 = 25.00 N');
        await player.screenshot({path:info.outputPath('accelerating-float-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-002'){
      const player=page.locator('[data-animation-kind="em-002-charge"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('I = 0.1600 A');
        await player.locator('[data-switch]').click();await expect(out).toContainText('放電中');await expect(out).toContainText('U = 0.0800 J / H₁ = 0.2400 J');
        await slider.fill((3*Math.log(2)).toFixed(5));await expect(out).toContainText('H₂ = 0.0600 J');
        await player.screenshot({path:info.outputPath('em002-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-001')await checkResistorContacts(page,info,ready);
    if(p.id==='MEC-001')await checkImmersedCart(page,info,ready);
    if(p.id==='MEC-118'){
      const player=page.locator('[data-animation-kind="katankoton"]'),pad=player.locator('[data-katankoton-pad]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await pad.selectOption('B');await player.locator('[data-reset]').click();await expect(out).toContainText('内部移動開始');
        await slider.press('ArrowRight');await expect(out).toContainText('K = 14.40 mJ');
        await slider.fill('2');await expect(out).toContainText('K = 4.50 mJ');
        await slider.fill('3');await expect(out).toContainText('K = 1.12 mJ');await pad.selectOption('A');await expect(out).toContainText('到達不可');
        await pad.selectOption('B');await slider.fill('4');await expect(out).toContainText('供給 G = 55.53 mJ');
        await expect(player.locator('[data-katankoton-ball]')).toBeVisible();await expect(player.locator('[data-katankoton-graph] svg')).toBeVisible();
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        expect(await page.locator('#setup svg text,#answer-1 svg text,#answer-4 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        // Use actual rendered text rectangles and transformed guide paths, not only SVG bounds.
        const setup=page.locator('#setup svg').filter({has:page.locator('[data-slope-label="angle"]')});
        const collisions=await setup.evaluate(svg=>{
          const labels=[...svg.querySelectorAll('text')].map(e=>({e,r:e.getBoundingClientRect()})).filter(({r})=>r.width>0&&r.height>0);
          const result=[];
          for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
            const a=labels[i],b=labels[j];
            if(Math.min(a.r.right,b.r.right)>Math.max(a.r.left,b.r.left)&&Math.min(a.r.bottom,b.r.bottom)>Math.max(a.r.top,b.r.top))
              result.push(a.e.textContent+' / '+b.e.textContent);
          }
          const guides=[...svg.querySelectorAll('[data-slope-guide]')];
          for(const {e,r} of labels.filter(({e})=>e.hasAttribute('data-slope-label')))for(const path of guides){
            const matrix=path.getScreenCTM(),length=path.getTotalLength();
            const steps=Math.max(1,Math.ceil(length/0.5));
            for(let n=0;n<=steps;n++){
              const q=path.getPointAtLength(length*n/steps).matrixTransform(matrix);
              if(q.x>=r.left&&q.x<=r.right&&q.y>=r.top&&q.y<=r.bottom){
                result.push(e.textContent+' / '+path.dataset.slopeGuide);break;
              }
            }
          }
          return result;
        });
        await expect(setup.locator('[data-slope-label]')).toHaveCount(2);
        await expect(setup.locator('[data-slope-guide]')).toHaveCount(4);
        expect(collisions,'MEC-118 setup label/guide collisions at '+width+'px').toEqual([]);
        await setup.screenshot({path:info.outputPath('katankoton-setup-'+width+'.png')});
        await player.screenshot({path:info.outputPath('katankoton-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
      await player.locator('[data-reset]').click();await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await expect(player.locator('[data-katankoton-graphic] svg')).toBeVisible();await expect(player.locator('[data-katankoton-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-006'){
      const player=page.locator('[data-animation-kind="disk-balance"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await slider.fill('8');await expect(out).toContainText('重心 X = 0.000 cm');await expect(player.locator('[data-disk-com]')).toHaveAttribute('cx','190.000');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('7');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(7);await play.click();
        await player.screenshot({path:info.outputPath('disk-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-009'){
      const player=page.locator('[data-animation-kind="sliding-load"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('荷物 v = 6.00 m/s');
        await slider.fill('1');await expect(out).toContainText('荷物 v = 2.00 m/s / 台車 v = 2.00 m/s / 相対変位 = 3.00 m / 内部エネルギー増加 = 12.00 J / 荷物変位 = 4.00 m / 台車変位 = 1.00 m');
        await slider.fill('2');await expect(out).toContainText('内部エネルギー増加 = 12.00 J');
        expect(await player.locator('svg').first().evaluate(svg=>{
          const n=(s,a)=>Number(svg.querySelector(s).getAttribute(a));
          return n('[data-slide-load]','y')+n('[data-slide-load]','height')-n('[data-slide-deck]','y');
        })).toBe(0);
        await player.screenshot({path:info.outputPath('sliding-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('sliding-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-001'){
      const player=page.locator('[data-animation-kind="thermal-compression"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('V = 6.00 L / p = 100.0 kPa');
        await slider.fill('0.667');await expect(out).toContainText('V = 4.00 L / p = 200.1 kPa');
        await slider.fill('1');await expect(out).toContainText('V = 3.00 L / p = 400.0 kPa / 圧縮仕事 = 554.5 J / 理想気体 = 415.9 J');
        expect(await player.locator('svg').evaluate(svg=>{const n=(s,a)=>Number(svg.querySelector(s).getAttribute(a));return n('[data-thermal-gas]','x')+n('[data-thermal-gas]','width')-n('[data-thermal-piston]','x');})).toBe(0);
        await player.screenshot({path:info.outputPath('thermal-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='THM-004'){
      const player=page.locator('[data-animation-kind="vapor-transfer"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await expect(out).toContainText('液体 = 0.667 mmol');
        await slider.fill('50');await expect(out).toContainText('T = 400 K');await expect(out).toContainText('p = 3.320 kPa');await expect(out).toContainText('液体 = 0.000 mmol');
        await slider.fill('150');await expect(out).toContainText('p = 2.767 kPa');await expect(player.locator('[data-vapor-liquid]')).toHaveAttribute('height','0');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await player.locator('[data-reset]').click();
        await player.screenshot({path:info.outputPath('vapor-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('vapor-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-002'){
      const player=page.locator('[data-animation-kind="series-impulse"]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await player.locator('[data-peak]').click();
        await expect(out).toContainText('全伸び 0.250 m');
        await expect(out).toContainText('ばね1 0.167 m');
        await expect(out).toContainText('ばね2 0.083 m');
        const ground=await player.locator('[data-series-cart]').first().getAttribute('transform');
        await player.locator('[data-trial]').selectOption('cm');
        await expect(player.locator('[data-series-cart]').first()).not.toHaveAttribute('transform',ground);
        await player.locator('[data-trial]').selectOption('ground');
        await player.screenshot({path:info.outputPath('series-impulse-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('全伸び 0.000 m');
        await play.click();await expect(play).toHaveAttribute('aria-pressed','true');await play.click();
      }
      await player.locator('[data-peak]').click();await page.emulateMedia({media:'print'});
      await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();
      await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-001'){
      const player=page.locator('[data-animation-kind="doppler-pipe"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('17');await expect(out).toContainText('37.0 cm');await expect(out).toContainText('41.0 cm');
        await player.locator('[data-reset]').click();await expect(out).toContainText('u = 0.0 m/s');
        await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
        await player.screenshot({path:info.outputPath('doppler-pipe-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='WAV-002'){
      const player=page.locator('[data-animation-kind="reflection-beat"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('20');await expect(out).toContainText('98.0 Hz');await expect(out).toContainText('102.0 Hz');
        await player.locator('[data-reset]').click();await expect(out).toContainText('u/c = 0.000');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
        await player.screenshot({path:info.outputPath('beat-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-010'){
      const player=page.locator('[data-animation-kind="settling-drag"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-mass]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('0.014');await player.locator('[data-reset]').click();
        await expect(out).toContainText('v = 0.000 m/s');await expect(out).toContainText('a = 2.857 m/s²');
        await slider.fill('2');await expect(out).toContainText('v = 0.200 m/s');
        await expect(player.locator('[data-settling-point]')).toBeVisible();
        await trial.selectOption('0.046');await expect(out).toContainText('a = 7.826 m/s²');
        await slider.fill('2');await expect(out).toContainText('v = 0.600 m/s');await expect(out).toContainText('抵抗 = 0.360 N');
        expect(await player.locator('[data-settling-body]').evaluate(el=>Number(el.getAttribute('y'))+Number(el.getAttribute('height'))<222)).toBe(true);
        await player.screenshot({path:info.outputPath('settling-'+width+'.png')});
        await page.locator('#setup figure').first().screenshot({path:info.outputPath('settling-setup-'+width+'.png')});
        await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('settling-graph-'+width+'.png')});
        expect(await page.locator('#setup svg text,#answer-3 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.scrollIntoViewIfNeeded();
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('2');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('m = 46.0 g');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('settling-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-007'){
      const player=page.locator('[data-animation-kind="rectifier-wave"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-trial]').selectOption('direct');await player.locator('[data-resistance]').selectOption('24');await slider.fill('0.75');await expect(out).toContainText('i = -0.500 A');await slider.fill('1');await expect(out).toContainText('熱 = 60.0 mJ');
        await player.locator('[data-trial]').selectOption('half');await slider.fill('0.75');await expect(out).toContainText('i = 0.000 A');await player.locator('[data-resistance]').selectOption('12');await slider.fill('1');await expect(out).toContainText('熱 = 60.0 mJ');
        await player.locator('[data-trial]').selectOption('full');await player.locator('[data-resistance]').selectOption('24');await slider.fill('0.75');await expect(out).toContainText('i = 0.500 A');await slider.fill('1');await expect(out).toContainText('電荷 = 6.37 mC');await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');await player.screenshot({path:info.outputPath('rectifier-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('rectifier-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-009'){
      const player=page.locator('[data-animation-kind="mirror-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),color=player.locator('[data-mirror-color]'),plate=player.locator('[data-mirror-plate]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await color.selectOption('A');await plate.setChecked(false);await player.locator('[data-reset]').click();await expect(out).toContainText('明るさ / 最大値 = 1.000');
        await slider.fill('0.15');await expect(out).toContainText('明るさ / 最大値 = 0.000');await slider.fill('0.3');await expect(out).toContainText('明るさ / 最大値 = 1.000');
        await player.locator('[data-reset]').click();await plate.setChecked(true);await expect(out).toContainText('位相の周期数 = 25.00');await color.selectOption('B');await expect(out).toContainText('位相の周期数 = 30.00');
        await player.screenshot({path:info.outputPath('mirror-'+width+'.png')});await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='EM-021'){
      const player=page.locator('[data-animation-kind="floating-plate"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),mode=player.locator('[data-floating-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await mode.selectOption('voltage');await slider.fill('0');await expect(out).toContainText('B左面 -120.0 pC');
        await slider.fill('10');await expect(out).toContainText('B左面 0.0 pC');
        await slider.fill('14');await expect(out).toContainText('B左面 48.0 pC');
        await mode.selectOption('charge');await slider.fill('4');await expect(out).toContainText('A 16.0 V');await expect(out).toContainText('B 10.0 V');await expect(out).toContainText('900.0 pJ');
        await player.screenshot({path:info.outputPath('floating-plate-'+width+'.png')});
      }
    }
    if(p.id==='EM-020'){
      const player=page.locator('[data-animation-kind="transformer-transmission"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-transmission-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('voltage');await player.locator('[data-reset]').click();await expect(out).toContainText('負荷電力 27.00 W');
        await slider.fill('1');await expect(out).toContainText('負荷電力 40.90 W');
        await mode.selectOption('load');await expect(out).toContainText('線路損失 4.00 W');await expect(out).toContainText('負荷電力 48.00 W');
        await slider.fill('2');await expect(out).toContainText('効率 96.4%');await player.screenshot({path:info.outputPath('transmission-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(out).toContainText('線路損失 16.00 W');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='EM-022'){
      await expect(page.locator('[data-slab-free-body] svg')).toBeVisible();
      const player=page.locator('[data-animation-kind="charged-slab"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]'),mode=player.locator('[data-slab-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await mode.selectOption('slow');await slider.fill('0.25');await expect(out).toContainText('位置 0.050 m');await mode.selectOption('fast');await expect(out).toContainText('位置 0.150 m');await expect(out).toContainText('周期 3.571 s');await slider.fill('0.75');await expect(out).toContainText('位置 -0.150 m');await player.screenshot({path:info.outputPath('charged-slab-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='MIX-104'){
      const player=page.locator('[data-animation-kind="heat-loss-calorimetry"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('試行1 ΔT = 0.000 K');
        await slider.fill('20');await expect(out).toContainText('試行1 ΔT = 0.200 K');await expect(out).toContainText('試行2 ΔT = 0.400 K');await expect(out).toContainText('熱損失 80.0 J');
        await player.screenshot({path:info.outputPath('heat-loss-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveAttribute('aria-pressed','false');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='MIX-001'){
      const player=page.locator('[data-animation-kind="circuit-calorimetry"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-calorimetry-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await mode.selectOption('series');await player.locator('[data-reset]').click();await expect(out).toContainText('温度上昇 0.00 K');await slider.fill('100');await expect(out).toContainText('温度上昇 6.40 K');await expect(out).toContainText('電源内部 288.0 J');await mode.selectOption('parallel');await expect(out).toContainText('温度上昇 10.00 K');await expect(out).toContainText('電源内部 1800.0 J');await expect(player.locator('[data-calorimetry-temperature]')).toHaveText('ΔT = 10.00 K');
        await player.screenshot({path:info.outputPath('calorimetry-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='THM-013'){
      const player=page.locator('[data-animation-kind="hot-air-support"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-hot-air-mode]');
      for(const width of [390,768,1280]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await mode.selectOption('first');await player.locator('[data-reset]').click();await expect(out).toContainText('支持力 = +1200.0 N');await slider.fill('360');await expect(out).toContainText('支持力 = +200.0 N');await slider.fill('375');await expect(out).toContainText('支持力 = 0.0 N');await slider.fill('400');await expect(out).toContainText('支持力 = -300.0 N');await expect(player.locator('[data-hot-air-direction]')).toHaveText('下向き');await mode.selectOption('second');await slider.fill('420');await expect(out).toContainText('支持力 = -171.4 N');await player.screenshot({path:info.outputPath('hot-air-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(300);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});}
    }
    if(p.id==='EM-015'){
      const player=page.locator('[data-animation-kind="dielectric-configurations"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-dielectric-mode]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('isolated');await player.locator('[data-reset]').click();await expect(out).toContainText('体積割合 0.000');
        await slider.fill('0.25');await expect(out).toContainText('V = 10.00 V');await expect(out).toContainText('V = 8.00 V');
        expect(Number(await player.locator('[data-dielectric-a]').getAttribute('height'))).toBe(16.5);
        expect(Number(await player.locator('[data-dielectric-b]').getAttribute('width'))).toBe(35.5);
        await mode.selectOption('connected');await expect(out).toContainText('Q = 1.44 nC');await expect(out).toContainText('Q = 1.80 nC');
        await player.screenshot({path:info.outputPath('dielectric-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='EM-009'){
      const player=page.locator('[data-animation-kind="capacitor-overlap"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-overlap-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('A');await player.locator('[data-reset]').click();await expect(out).toContainText('C = 100.0 pF');
        const start=Number(await player.locator('[data-overlap-area]').getAttribute('width'));await slider.fill('4');await expect(out).toContainText('Q = 4.00 nC');await expect(out).toContainText('電気的な力の仕事 = 20.00 nJ');expect(Number(await player.locator('[data-overlap-area]').getAttribute('width'))).toBe(start*2);
        await mode.selectOption('B');await expect(out).toContainText('V = 10.00 V');await expect(out).toContainText('電気的な力の仕事 = 10.00 nJ');
        await player.screenshot({path:info.outputPath('overlap-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='ATM-004'){
      const player=page.locator('[data-animation-kind="radiation-pressure"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('法線力 24.00 nN / 接線力 18.00 nN');
        await slider.fill('0.5');await expect(out).toContainText('法線力 36.00 nN / 接線力 9.00 nN');
        await player.locator('[data-angle]').selectOption('normal');await expect(out).toContainText('法線力 45.00 nN / 接線力 0.00 nN');
        await player.locator('[data-angle]').selectOption('oblique');await slider.fill('1');await expect(out).toContainText('法線力 48.00 nN / 接線力 0.00 nN');
        await player.screenshot({path:info.outputPath('pressure-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='ATM-002'){
      const player=page.locator('[data-animation-kind="xray-spectrum"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),metal=player.locator('[data-xray-metal]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await metal.selectOption('A');await player.locator('[data-reset]').click();await expect(out).toContainText('V = 15.00 kV');
        await slider.fill('8');await expect(out).toContainText('短波長端 18.90');await expect(out).toContainText('特性線 6.90');
        const end=await player.locator('[data-xray-end]').getAttribute('d'),peak=await player.locator('[data-xray-peak]').getAttribute('d');
        await metal.selectOption('B');await expect(out).toContainText('特性線 10.10');await expect(player.locator('[data-xray-end]')).toHaveAttribute('d',end);expect(await player.locator('[data-xray-peak]').getAttribute('d')).not.toBe(peak);
        await player.screenshot({path:info.outputPath('xray-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).not.toBeVisible();await page.emulateMedia({media:'screen'});
      }
    }
    if(p.id==='OPT-010'){
      const player=page.locator('[data-animation-kind="grating-screen"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('11 か所');
        await expect(player.locator('[data-mixed="true"]')).toHaveCount(3);
        await slider.fill('0.3');await expect(out).toContainText('13 か所');
        await player.screenshot({path:info.outputPath('grating-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeLessThan(.6);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-012'){
      const player=page.locator('[data-animation-kind="defocus-circle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('ぼけ径 0.400 cm');
        await slider.fill('15');await expect(out).toContainText('ぼけ径 0.000 cm');
        await slider.fill('12');await player.locator('[data-aperture]').selectOption('0.5');await expect(out).toContainText('ぼけ径 0.200 cm / 全光量 0.25 倍');
        await expect(player.locator('[data-graph-point]')).toHaveCount(1);await player.screenshot({path:info.outputPath('defocus-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(12);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-011'){
      const player=page.locator('[data-animation-kind="slit-masks"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-probe="150"]').click();await expect(out).toContainText('全開 0.00、E 2.00、M 2.00');
        await player.locator('[data-probe="200"]').click();await expect(out).toContainText('全開 2.00、E 0.00、M 6.00');
        await expect(player.locator('[data-mask-point]')).toHaveCount(3);await player.screenshot({path:info.outputPath('slit-masks-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-008'){
      const player=page.locator('[data-animation-kind="newton-rings"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('共通環 なし');
        await slider.fill('0.6');await expect(out).toContainText('A 3 本（中心暗） / B 4 本');
        await expect(out).toContainText('共通環 1.90 mm');
        await expect(player.locator('[data-ring-wave="0"]')).toHaveCount(3);
        await expect(player.locator('[data-ring-wave="1"]')).toHaveCount(4);
        await expect(player.locator('[data-dark-center="0"]')).toHaveCount(1);
        await expect(player.locator('[data-shared-wave="1"]')).toHaveCount(1);
        await player.screenshot({path:info.outputPath('newton-rings-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(.15);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='OPT-007'){
      const player=page.locator('[data-animation-kind="wedge-fringes"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('2');await expect(out).toContainText('3.00 mm / 暗線 14 本');
        await player.locator('[data-medium]').selectOption('1.2');await expect(out).toContainText('2.50 mm / 暗線 17 本');
        await expect(player.locator('[data-dark-order="24"]')).toHaveCount(1);
        await player.screenshot({path:info.outputPath('wedge-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-001'){
      const player=page.locator('[data-animation-kind="photoelectron-filter"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0');await expect(out).toContainText('合計 = 10.00 μA');await slider.fill('1');await expect(out).toContainText('合計 = 7.00 μA');await slider.fill('2.5');await expect(out).toContainText('B = 0.00 μA / 合計 = 1.00 μA');await slider.fill('3');await expect(out).toContainText('合計 = 0.00 μA');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');await slider.fill('2.5');await player.screenshot({path:info.outputPath('photoelectron-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.screenshot({path:info.outputPath('photoelectron-print.png'),fullPage:true});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='ATM-003'){
      const player=page.locator('[data-animation-kind="electron-diffraction"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),order=player.locator('[data-order]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await order.selectOption('1');await player.locator('[data-reset]').click();await expect(out).toContainText('Y = 80.00');await expect(out).toContainText('前方最大次数 = 8');
        await order.selectOption('10');await slider.fill('129');await expect(out).toContainText('回折方向なし');await expect(player.locator('[data-diffraction-ray]')).toHaveCount(0);
        await slider.fill('130');await expect(out).toContainText('90°');await expect(out).toContainText('前方最大次数 = 9');await expect(player.locator('[data-diffraction-grazing]')).toHaveCount(1);await expect(player.locator('[data-diffraction-grazing]')).toHaveAttribute('stroke-width','2');await player.screenshot({path:info.outputPath('diffraction-grazing-'+width+'.png')});
        await slider.fill('131');await expect(player.locator('[data-diffraction-ray]')).toHaveCount(2);
        await order.selectOption('6');await slider.fill('130');await expect(out).toContainText('36.87°');
        await player.screenshot({path:info.outputPath('diffraction-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('diffraction-setup-'+width+'.png')});await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('diffraction-graph-'+width+'.png')});
        expect(await page.locator('#setup svg text,#answer-3 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),s=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<s.left-1||r.right>s.right+1||r.top<s.top-1||r.bottom>s.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.scrollIntoViewIfNeeded();await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(100);await play.click();
      }
      await slider.fill('280');await order.selectOption('14');await expect(out).toContainText('前方最大次数 = 14');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('14 次');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('diffraction-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-032'){
      const player=page.locator('[data-animation-kind="eddy-tube"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('通過距離 0.00 m');
        await slider.fill('0.5');await expect(out).toContainText('A: 2.5 s, 0.036 W, 0.090 J');await expect(out).toContainText('B: 1.0 s, 0.090 W, 0.090 J');
        await slider.fill('1');await expect(out).toContainText('A: 5.0 s, 0.036 W, 0.180 J');await expect(out).toContainText('B: 2.0 s, 0.090 W, 0.180 J');await expect(out).toContainText('指示値の増分（両筒） 0.30 N');
        await expect(player.locator('[data-eddy-magnet="A"]')).toBeVisible();await expect(player.locator('[data-eddy-magnet="B"]')).toBeVisible();await player.screenshot({path:info.outputPath('em-032-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-120'){
      const player=page.locator('[data-animation-kind="incline-scale"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),angle=player.locator('[data-angle]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('30');await player.locator('[data-reset]').click();await expect(out).toContainText('指示値 60.00 N');
        await slider.fill('0.5');await expect(out).toContainText('指示値 55.00 N');await expect(out).toContainText('速さ 1.41 m/s');
        await slider.fill('1');await expect(out).toContainText('指示値 55.00 N');await expect(out).toContainText('速さ 2.83 m/s');
        await angle.fill('60');await expect(out).toContainText('糸で静止');await slider.fill('0.5');await expect(out).toContainText('指示値 45.00 N');
        await player.screenshot({path:info.outputPath('mec-120-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect(out).toContainText('滑走中');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-103'){
      const player=page.locator('[data-animation-kind="hemisphere-release"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),beta=player.locator('[data-hemisphere-beta]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await beta.selectOption('0.25');await player.locator('[data-reset]').click();await expect(out).toContainText('N/(mg) = 0.75');
        await player.locator('[data-hemisphere-release]').click();await expect(out).toContainText('y = 0.90 m');await expect(out).toContainText('N/(mg) = 0.00');
        await slider.fill('1');await expect(out).toContainText('着地');await expect(out).toContainText('x = 1.40 m');
        await player.screenshot({path:info.outputPath('mec-103-'+width+'.png')});
        await beta.selectOption('0.60');await expect(out).toContainText('N/(mg) = 0.40');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-hemisphere-device] svg')).toBeVisible();await expect(player.locator('[data-hemisphere-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-108'){
      const player=page.locator('[data-animation-kind="two-string-circle"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),sel=player.locator('[data-strings-lambda]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await sel.selectOption('3.2');await expect(out).toContainText('上糸 5.20 N / 下糸 1.20 N');
        await sel.selectOption('1.25');await expect(out).toContainText('上糸 2.50 N / 下糸 0.00 N');await expect(out).toContainText('z = -0.15 m');
        await sel.selectOption('2');await expect(out).toContainText('境界');await expect(out).toContainText('上糸 4.00 N');
        await sel.selectOption('0.8');await expect(out).toContainText('円運動なし');
        await sel.selectOption('3.2');await slider.fill('0.25');await player.screenshot({path:info.outputPath('mec-108-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-strings-device] svg')).toBeVisible();await expect(player.locator('[data-strings-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-104'){
      const player=page.locator('[data-animation-kind="inclined-projectile"]'),angle=player.locator('[data-incline-angle]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await angle.fill('45');await slider.fill('1');await expect(out).toContainText('斜面方向距離=4.88 m');await expect(out).toContainText('飛行時間=0.60 s');
        await angle.fill('75');await slider.fill('1');await expect(out).toContainText('斜面方向距離=4.88 m');await expect(out).toContainText('飛行時間=1.63 s');
        await angle.fill('60');await slider.fill('1');await expect(out).toContainText('斜面方向距離=6.67 m');await expect(out).toContainText('接触なし');
        await player.screenshot({path:info.outputPath('mec-104-'+width+'.png')});await player.locator('[data-reset]').click();await slider.press('ArrowRight');expect(Number(await slider.inputValue())).toBeGreaterThan(0);await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-incline-device] svg')).toBeVisible();await expect(player.locator('[data-incline-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-026'){
      const player=page.locator('[data-animation-kind="field-cycle-impulse"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await slider.fill('0.05');await expect(out).toContainText('I=-0.0200 A');await expect(out).toContainText('F右=-0.000400 N');
        await slider.fill('0.15');await expect(out).toContainText('I=0 A');await expect(out).toContainText('累積力積=-0.0000400 N·s');
        await slider.fill('0.3');await expect(out).toContainText('I=0.0100 A');await expect(out).toContainText('F右=0.000200 N');
        await slider.fill('0.4');await expect(out).toContainText('累積力積=0 N·s');await expect(out).toContainText('累積熱量=0.000120 J');
        await player.screenshot({path:info.outputPath('em-026-'+width+'.png')});
        await player.locator('[data-reset]').click();await slider.press('ArrowRight');await expect(out).toContainText('t=0.00500 s');
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('0.4');await page.emulateMedia({media:'print'});await expect(player.locator('[data-field-device] svg')).toBeVisible();await expect(player.locator('[data-field-graph] svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-108'){
      const player=page.locator('[data-animation-kind="massive-spring"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-massive-mass]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('0.2');await expect(out).toContainText('過小評価 = 18.4%');
        await mode.selectOption('0.6');await expect(out).toContainText('T = 0.84 s');await slider.fill('1');await expect(out).toContainText('t = 0.84 s');
        await expect(player.locator('[data-massive-marker]')).toBeVisible();await player.screenshot({path:info.outputPath('massive-spring-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('[data-massive-device] svg')).toBeVisible();await expect(player.locator('[data-massive-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('massive-spring-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-106'){
      const player=page.locator('[data-animation-kind="slack-cords"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-slack-amplitude]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('0.2');await player.locator('[data-reset]').click();await expect(out).toContainText('x = 0.30 m');await expect(out).toContainText('周期 T = 1.66 s');
        await slider.fill('0.5');await expect(out).toContainText('x = -0.30 m');await expect(out).toContainText('v = 0.00 m/s');
        await mode.selectOption('0.1');await expect(out).toContainText('周期 T = 2.06 s');await expect(out).toContainText('x = 0.20 m');
        await slider.fill('1');await expect(out).toContainText('t = 2.06 s');
        await expect(player.locator('[data-slack-ball]')).toBeVisible();await expect(player.locator('[data-slack-marker]')).toBeVisible();
        await player.screenshot({path:info.outputPath('slack-cords-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('0.5');await page.emulateMedia({media:'print'});await expect(player.locator('[data-slack-device] svg')).toBeVisible();await expect(player.locator('[data-slack-graph] svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('slack-cords-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-106'){
      const player=page.locator('[data-animation-kind="free-wedge"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-wedge-mode]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await mode.selectOption('free');await player.locator('[data-reset]').click();await expect(out).toContainText('t = 0.00 s');
        await slider.fill('1');await expect(out).toContainText('u = 5.00 m/s');await expect(out).toContainText('V = -1.00 m/s');await expect(out).toContainText('地面基準の速さ = 4.24 m/s');
        await mode.selectOption('fixed');await expect(out).toContainText('u = 4.58 m/s');await expect(out).toContainText('V = 0.00 m/s');
        await mode.selectOption('free');await expect(player.locator('[data-free-wedge-ball]')).toBeVisible();
        await player.screenshot({path:info.outputPath('free-wedge-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('free-wedge-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-119'){
      const player=page.locator('[data-animation-kind="wedge-support"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('静止可能');
        await slider.fill('6');await expect(out).toContainText('13.00 N、V = 33.00 N');await slider.press('ArrowRight');await expect(out).toContainText('静止可能');
        await slider.press('ArrowRight');await expect(out).toContainText('右の摩擦不足');
        await slider.fill('-20');await expect(out).toContainText('静止可能（限界）');await expect(player.locator('[data-wedge-marker]')).toBeVisible();
        expect(await page.locator('#setup svg text,#answer-4 svg text,[data-animation-kind="wedge-support"] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('wedge-support-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('6');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(out).toContainText('静止可能');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('wedge-support-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-030'){
      const player=page.locator('[data-animation-kind="concentric-flux"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('合計: 0.00 mV');
        await slider.fill('1');await expect(out).toContainText('合計: -4.00 mV');
        await slider.fill('3');await expect(out).toContainText('合計: 0.00 mV');await expect(out).toContainText('II領域: +4.00 mV');
        await slider.press('ArrowRight');await expect(out).toContainText('合計: +0.10 mV');
        await slider.fill('4');await expect(out).toContainText('合計: +2.00 mV');
        await slider.fill('9');await expect(out).toContainText('合計: +2.00 mV');
        await expect(player.locator('[data-flux-ring]')).toBeVisible();await expect(player.locator('[data-flux-point]')).toBeVisible();
        expect(await page.locator('#setup svg text,#answer-3 svg text,[data-animation-kind="concentric-flux"] svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('concentric-flux-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('concentric-flux-setup-'+width+'.png')});await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('concentric-flux-graph-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('3');await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(out).toContainText('合計: 0.00 mV');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('concentric-flux-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-031'){
      const player=page.locator('[data-animation-kind="cell-array"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('負荷 153.6 W / 内部 38.4 W');
        await slider.press('ArrowRight');await expect(out).toContainText('負荷 240.0 W / 内部 240.0 W');
        await expect(player.locator('[data-cell-point]')).toHaveAttribute('cx','119');
        await slider.fill('2');await expect(out).toContainText('負荷 153.6 W / 内部 614.4 W');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        expect(await page.locator('#setup svg text,#answer-3 svg text,#answer-4 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('cell-array-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await play.click();await expect(play).toHaveText('再生');
      await slider.fill('1');await page.emulateMedia({media:'print'});await expect(player.locator('[data-cell-graphic] svg')).toBeVisible();await expect(play).toBeHidden();await expect(out).toContainText('負荷 240.0 W');await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-027'){
      const player=page.locator('[data-animation-kind="resistor-tree"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('I = 0.667 A');
        await slider.fill('1');await expect(out).toContainText('Uₗ = 3.00 V / Uᵣ = 2.00 V');
        await slider.press('ArrowRight');await expect(out).toContainText('Uₗ = 2.00 V / Uᵣ = 3.00 V');await expect(out).toContainText('P = 3.50 W');
        await slider.fill('3');await expect(out).toContainText('I = 0.833 A / Uₗ = 0.00 V');await expect(player.locator('svg')).toHaveAttribute('aria-label',/短絡/);
        await slider.fill('4');await expect(out).toContainText('Uᵣ = 0.00 V / P = 5.00 W');
        expect(await page.locator('#setup svg text,#answer-2 svg text,#answer-5 svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('resistor-tree-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('resistor-tree-setup-'+width+'.png')});await page.locator('#answer-2 figure').first().screenshot({path:info.outputPath('resistor-tree-graph-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect(play).toHaveText('停止');await expect.poll(async()=>Number(await slider.inputValue()),{timeout:5000}).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await slider.fill('2');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('P = 3.50 W');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('resistor-tree-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-025'){
      const player=page.locator('[data-animation-kind="dual-null-bridge"]'),slider=player.locator('[data-time]'),mode=player.locator('[data-bridge-switch]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await slider.fill('60');await expect(out).toContainText('I = 0.00 mA');
        await mode.selectOption('closed');await expect(out).toContainText('I = 88.24 mA');
        await slider.fill('40');await expect(out).toContainText('VP = 3.857 V');await expect(out).toContainText('I = 0.00 mA');
        await expect(player.locator('svg')).toHaveAttribute('aria-label',/電流計は零点/);
        await slider.press('ArrowLeft');await expect(player.locator('svg')).toHaveAttribute('aria-label',/QからP/);
        await slider.press('ArrowRight');await slider.press('ArrowRight');await expect(player.locator('svg')).toHaveAttribute('aria-label',/PからQ/);
        await expect(page.locator('mjx-merror')).toHaveCount(0);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
        await player.screenshot({path:info.outputPath('bridge-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('bridge-setup-'+width+'.png')});
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(30);await play.click();
      }
      await mode.selectOption('closed');await slider.fill('40');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('I = 0.00 mA');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('bridge-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='EM-003'){
      const player=page.locator('[data-animation-kind="electric-reversal"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),trial=player.locator('[data-trial]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('A');await player.locator('[data-reset]').click();await slider.fill('20');await expect(out).toContainText('x = 4.00 cm');await expect(out).toContainText('v = 0.000 km/s');
        await trial.selectOption('B');await slider.fill('10');await expect(out).toContainText('E = 100 N/C');await expect(out).toContainText('x = 3.00 cm');
        await slider.fill('30');await expect(out).toContainText('x = 5.00 cm');await expect(player.locator('[data-reversal-body]')).toBeVisible();
        await player.screenshot({path:info.outputPath('reversal-'+width+'.png')});await page.locator('#setup figure').first().screenshot({path:info.outputPath('reversal-setup-'+width+'.png')});await page.locator('#answer-3 figure').first().screenshot({path:info.outputPath('reversal-graph-'+width+'.png')});
        await slider.focus();await slider.press('End');await expect(out).toContainText('x = 0.00 cm');await expect(out).toContainText('v = -3.162 km/s');
        await player.locator('[data-reset]').click();await player.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();
      }
      await slider.fill('30');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(out).toContainText('試行 B');await expect(play).toBeHidden();await player.screenshot({path:info.outputPath('reversal-print.png')});await page.emulateMedia({media:'screen'});
    }
    if(p.id==='SHM-104'){
      const player=page.locator('[data-animation-kind="shm-coincidence"]'),slider=player.locator('[data-time]'),phase=player.locator('[data-coincidence-phase]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await phase.selectOption('0');await player.locator('[data-reset]').click();await expect(out).toContainText('印1 0.120 m / 印2 0.120 m');
        await slider.fill('0.5');await expect(out).toContainText('印1 -0.120 m / 印2 0.120 m');
        await phase.selectOption('1');await slider.fill('0.25');await expect(out).toContainText('印1 0.000 m / 印2 0.000 m / 相対速度 1.885 m/s');
        const a=Number(await player.locator('[data-coincidence-marker="1"]').getAttribute('cx')),b=Number(await player.locator('[data-coincidence-marker="2"]').getAttribute('x'))+6;
        expect(Math.abs(a-b)).toBeLessThan(0.001);
        expect(await player.locator('svg text').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),v=e.ownerSVGElement.getBoundingClientRect();return r.width>0&&(r.left<v.left-1||r.right>v.right+1||r.top<v.top-1||r.bottom>v.bottom+1);}).map(e=>e.textContent))).toEqual([]);
        await player.screenshot({path:info.outputPath('shm-104-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg').first()).toBeVisible();await expect(player.locator('svg').last()).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    if(p.id==='MEC-107'){
      const player=page.locator('[data-animation-kind="binary-star-orbit"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('質量比 A:B = 2.00:1');
        const A=player.locator('[data-binary-star="A"]'),B=player.locator('[data-binary-star="B"]');
        expect(Number(await A.getAttribute('cx'))).toBeLessThan(210);expect(Number(await B.getAttribute('cx'))).toBeGreaterThan(210);
        await slider.fill('0.25');expect(Math.abs(Number(await A.getAttribute('cx'))-210)).toBeLessThan(.001);expect(Math.abs(Number(await B.getAttribute('cx'))-210)).toBeLessThan(.001);expect(Number(await A.getAttribute('cy'))).toBeGreaterThan(145);expect(Number(await B.getAttribute('cy'))).toBeLessThan(145);
        await expect(out).toContainText('時刻 1.57e5 s');await player.screenshot({path:info.outputPath('mec-107-'+width+'.png')});
        await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
    }
    await page.locator('[data-close-answers]').click();
    await expect(page.locator('#solutions')).not.toHaveAttribute('open','');
  }
});
test('@merge-smoke affected formula pages and one card per page',async({page})=>{
  test.skip(!enabled||!formulaTargets.length,'no affected formula');
  test.setTimeout(90000);
  await page.setViewportSize({width:390,height:844});
  if(!selected||scope?.shared){
    const requested=[];
    const record=req=>{if(/\/formula-(?:details\/|cards\.json)/.test(req.url()))requested.push(req.url());};
    page.on('request',record);
    const f=formulas.find(x=>x.id==='MEC-HOOKE-01')||formulas[0];
    const expected=[...new Set(formulas.map(x=>x.category))];
    for(const width of [390,768,1440]){
      requested.length=0;
      await page.setViewportSize({width,height:900});await page.goto('/formulas.html');await ready(page);
      await expect(page.locator('#formula-reference .formula')).toHaveCount(0);
      await expect(page.locator('main mjx-container')).toHaveCount(0);
      expect(requested).toEqual([]);
      expect(await page.locator('[data-formula-unit]').evaluateAll(es=>es.map(e=>e.dataset.formulaUnit))).toEqual(expected);
      expect(expected.at(-1)).toBe('MATH');
      await expect(page.locator('[data-formula-unit][open]')).toHaveCount(0);
      const toc=page.locator('.toc');
      if(width<768)await toc.locator(':scope > summary').click();
      const unit=toc.locator('[data-formula-unit="'+f.category+'"]');
      await unit.locator(':scope > summary').click();
      await expect(unit.locator('a[href="#'+f.id+'"]')).toBeVisible();
      await unit.locator(':scope > summary').click();
      await expect(unit.locator('a[href="#'+f.id+'"]')).toBeHidden();
      await unit.locator(':scope > summary').click();
      await unit.locator('a[href="#'+f.id+'"]').click();
      await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
      await expect(page.locator('#formula-reference .formula')).toHaveCount(1);
      expect(new URL(page.url()).hash).toBe('#'+f.id);
      expect(requested.filter(u=>u.includes('/formula-details/')).length).toBe(1);
      await page.emulateMedia({media:'print'});await expect(page.locator('#'+f.id+' .formula-equation')).toBeVisible();await expect(toc).toBeHidden();await page.emulateMedia({media:'screen'});
      await page.reload();await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
      if(width===1440){
        const second=formulas.find(x=>x.category===f.category&&x.id!==f.id);
        if(second){
          await toc.locator('a[href="#'+second.id+'"]').click();
          await expect(page.locator('#'+second.id+' .formula-equation mjx-container').first()).toBeVisible();
          await page.goBack();
          expect(new URL(page.url()).hash).toBe('#'+f.id);
          await expect(page.locator('#'+f.id+' .formula-equation mjx-container').first()).toBeVisible();
        }
      }
      await page.locator('[data-mode="cards"]').click();
      await expect(page.locator('#flashcards')).toBeVisible();
      await page.locator('[data-f-category]').selectOption(f.category);
      await page.locator('[data-f-level]').selectOption('all');
      await page.locator('[data-f-reveal]').click();
      await expect(page.locator('[data-f-answer] mjx-container').first()).toBeVisible();
      await page.locator('[data-f-link]').click();await expect(page.locator('#formula-reference')).toBeVisible();
      await expect(page.locator('mjx-merror')).toHaveCount(0);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
      if(width===1440){
        const index=readFileSync('dist/formulas.html','utf8'),full=readFileSync('dist/formulas-all.html','utf8');
        const metrics=await page.evaluate(({index,full})=>[index,full].map(html=>{const d=new DOMParser().parseFromString(html,'text/html');return {nodes:d.querySelectorAll('*').length,formulaArticles:d.querySelectorAll('article.formula').length,mathTokens:(d.querySelector('main').textContent.match(/\\[([]/g)||[]).length};}),{index,full});
        console.log('FORMULA INDEX METRICS '+JSON.stringify({indexBytes:Buffer.byteLength(index),fullBytes:Buffer.byteLength(full),index:metrics[0],full:metrics[1]}));
        expect(Buffer.byteLength(index)).toBeLessThan(Buffer.byteLength(full)/4);
        expect(metrics[0].mathTokens).toBe(0);expect(metrics[1].mathTokens).toBeGreaterThan(0);
      }
    }
    page.off('request',record);
  }
  const groups=new Map();
  for(const f of formulaTargets){const url=pageFor(f);if(!groups.has(url))groups.set(url,[]);groups.get(url).push(f);}
  for(const [url,rows] of groups){
    await page.goto(url);await ready(page);
    for(const f of sample(rows)){
      const article=page.locator('#'+f.id);
      await expect(article.locator('h2')).toHaveText(f.title);
      await expect(article.locator('mjx-container').first()).toBeVisible();
      await expect(article.locator('.formula-symbols tbody tr')).toHaveCount(f.units.length);
    }
    await page.locator('[data-mode="cards"]').click();
    await page.locator('[data-f-level]').selectOption('all');
    await page.locator('[data-f-category]').selectOption(rows[0].category);
    const question=page.locator('[data-f-question]');
    const firstPrompt=formulas.find(f=>f.category===rows[0].category).cards[0].prompt;
    const inlineMathCount=(firstPrompt.match(/\\\(/g)||[]).length;
    await expect(question.locator('mjx-container')).toHaveCount(inlineMathCount);
    await expect(question).not.toContainText('\\\\(');
    const answer=page.locator('[data-f-answer]'),button=page.locator('[data-f-reveal]');
    const position=()=>button.evaluate(el=>{
      const r=el.getBoundingClientRect(),c=el.closest('[data-f-card]').getBoundingClientRect();
      return [r.x-c.x,r.y-c.y,r.width,r.height];
    });
    await expect(answer).toBeHidden();
    await button.scrollIntoViewIfNeeded();
    const before=await position();
    await button.click();
    await expect(answer.locator('mjx-container').first()).toBeVisible();
    await expect(button).toHaveText('答えを閉じる');
    expect(await position()).toEqual(before);
    expect((await button.boundingBox()).y+(await button.boundingBox()).height).toBeLessThanOrEqual((await answer.boundingBox()).y);
    await button.click();
    await expect(answer).toBeHidden();
    await expect(button).toHaveText('答えを表示');
    expect(await position()).toEqual(before);
    await expect(page.locator('mjx-merror')).toHaveCount(0);
  }
});
