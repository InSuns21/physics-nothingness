import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
