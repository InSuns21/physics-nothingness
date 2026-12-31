import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="thermal-resonance"]'),out=player.locator('[data-state]');
      async function typography(){
        const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
      }
      async function scripts(){
        const data=await page.locator('svg .svg-math-label > tspan[baseline-shift]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,dir:n.getAttribute('baseline-shift'),dy:n.getStartPositionOfChar(0).y-n.parentElement.getStartPositionOfChar(0).y,smaller:parseFloat(getComputedStyle(n).fontSize)<parseFloat(getComputedStyle(n.parentElement).fontSize),upright:getComputedStyle(n).fontStyle==='normal'})));expect(data.map(d=>d.dir)).toEqual(expect.arrayContaining(['sub','super']));for(const d of data){expect(d.dir==='sub'?d.dy>0:d.dy<0).toBe(true);expect(d.smaller).toBe(true);expect(d.upright).toBe(true);}
      }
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
        await typography();await scripts();await player.screenshot({path:info.outputPath('mix103-'+width+'.png')});
        const figures=page.locator('svg[aria-label*="左端開口の管"],svg[aria-label*="第一共鳴の有効長"],svg[aria-label*="原点を通る比例直線"],svg[aria-label*="絶対温度Tと共鳴間隔"]');expect(await figures.count()).toBe(4);for(let j=0;j<4;j++)await figures.nth(j).screenshot({path:info.outputPath('mix103-figure-'+j+'-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});
      await expect(player.locator('svg')).toBeVisible();
      await typography();await scripts();await page.emulateMedia({media:'screen'});
}
