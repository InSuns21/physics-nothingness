import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="oscillating-receiver"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');

      async function typography(){
        const labels=await page.locator('svg .svg-math-label,svg .svg-math-upright').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>{const s=getComputedStyle(n);return {family:s.fontFamily,style:s.fontStyle,expected:n.classList.contains('svg-math-label')?'italic':'normal'};}));
        expect(labels.length).toBeGreaterThan(5);for(const label of labels){expect(label.family).toContain('Times New Roman');expect(label.style).toBe(label.expected);}
      }
      async function scripts(){
        const data=await page.locator('svg text.svg-math-label tspan[baseline-shift="sub"]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({text:n.textContent,lower:n.getStartPositionOfChar(0).y>n.parentElement.getStartPositionOfChar(0).y,smaller:parseFloat(getComputedStyle(n).fontSize)<parseFloat(getComputedStyle(n.parentElement).fontSize),upright:getComputedStyle(n).fontStyle==='normal'})));expect(data.map(d=>d.text)).toEqual(expect.arrayContaining(['R','max','min','0']));for(const d of data){expect(d.lower).toBe(true);expect(d.smaller).toBe(true);expect(d.upright).toBe(true);}
      }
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
        await typography();await scripts();await page.locator('svg[aria-label*="左に固定音源"]').screenshot({path:info.outputPath('mix002-setup-'+width+'.png')});await page.locator('svg[aria-label*="受信振動数は時刻ゼロ"]').screenshot({path:info.outputPath('mix002-graph-'+width+'.png')});await player.screenshot({path:info.outputPath('mix002-'+width+'.png')});
      }
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);
      await play.click();await expect(play).toHaveText('再生');
      await page.emulateMedia({media:'print'});await expect(play).toBeHidden();await typography();await scripts();await player.screenshot({path:info.outputPath('mix002-print.png')});await expect(player.locator('[data-receiver-graphic] svg')).toBeVisible();await expect(player.locator('[data-receiver-graph] svg')).toBeVisible();await page.emulateMedia({media:'screen'});
}
