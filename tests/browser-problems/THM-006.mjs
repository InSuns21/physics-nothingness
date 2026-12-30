import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
