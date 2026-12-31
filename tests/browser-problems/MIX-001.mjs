import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="circuit-calorimetry"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]'),mode=player.locator('[data-calorimetry-mode]');

      async function typography(){
        const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));
        expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
      }
      for(const width of [390,768,1280]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);await mode.selectOption('series');await player.locator('[data-reset]').click();await expect(out).toContainText('温度上昇 0.00 K');await slider.fill('100');await expect(out).toContainText('温度上昇 6.40 K');await expect(out).toContainText('電源内部 288.0 J');await mode.selectOption('parallel');await expect(out).toContainText('温度上昇 10.00 K');await expect(out).toContainText('電源内部 1800.0 J');await expect(player.locator('[data-calorimetry-temperature]')).toHaveText('ΔT = 10.00 K');
        await typography();await expect(player.locator('[data-calorimetry-temperature]')).toHaveCSS('font-style','italic');await page.locator('svg[aria-label*="同一電源の内部抵抗"]').screenshot({path:info.outputPath('mix001-setup-'+width+'.png')});await player.screenshot({path:info.outputPath('calorimetry-'+width+'.png')});await player.locator('[data-reset]').click();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await typography();await player.screenshot({path:info.outputPath('mix001-print-'+width+'.png')});await page.emulateMedia({media:'screen'});
      }
}
