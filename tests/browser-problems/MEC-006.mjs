import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="disk-balance"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await slider.fill('8');await expect(out).toContainText('重心 X = 0.000 cm');await expect(player.locator('[data-disk-com]')).toHaveAttribute('cx','190.000');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('7');await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(7);await play.click();
        await player.screenshot({path:info.outputPath('disk-'+width+'.png')});
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
