import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
