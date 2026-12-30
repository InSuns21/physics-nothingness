import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
