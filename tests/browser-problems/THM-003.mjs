import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
