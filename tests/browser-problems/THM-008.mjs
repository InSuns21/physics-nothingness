import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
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
