import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="atmosphere-layers"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]'),play=player.locator('[data-play]');
      const lecture=page.locator('#lecture'), lapse=lecture.locator('#dry-adiabatic-lapse');
      if(!(await lecture.evaluate(el=>el.open)))await lecture.locator(':scope > summary').click();
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:800});
        await player.scrollIntoViewIfNeeded();
        await slider.fill('3');await expect(out).toContainText('72.90 kPa');
        await slider.fill('4');await expect(out).toContainText('64.75 kPa');
        await player.locator('[data-layer-choice]').selectOption('same');await expect(out).toContainText('65.61 kPa');
        await player.locator('[data-layer-choice]').selectOption('cold');
        await player.locator('[data-reset]').click();await expect(out).toContainText('高度 0 m');
        await play.click();await expect(out).toContainText('高度 900 m');await play.click();await expect(play).toHaveText('再生');
        await player.screenshot({path:info.outputPath('atmosphere-layers-'+width+'.png')});
        await expect(lapse.getByRole('heading',{name:'上昇する空気塊と乾燥断熱減率'})).toBeVisible();
        await expect(lapse.locator('mjx-container').first()).toBeVisible();
        await expect(lapse.locator('mjx-merror')).toHaveCount(0);
        await expect(lapse).toContainText('乾燥断熱減率は空気塊の変化を表す量');
        await lapse.screenshot({path:info.outputPath('dry-adiabatic-lapse-'+width+'.png')});
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await expect(lapse.locator('mjx-container').first()).toBeVisible();await page.emulateMedia({media:'screen'});
}
