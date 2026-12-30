import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const setup=page.locator('#setup > p').nth(1);
      await expect(setup.locator('mjx-container')).toHaveCount(6);
      await expect(setup).toContainText('の水を噴出した直後、残った台車と水の速度は');
      await expect(setup).toContainText('噴出した水はこの直後の台車に対して後方へ速さ');
      await expect(setup).not.toContainText(/\\[([]/);
      await expect(page.locator('#answer-3')).toContainText('なので正であり');
      await expect(page.locator('#answer-3')).not.toContainText(/\\[([]/);
      const player=page.locator('[data-animation-kind="water-cart"]'),slider=player.locator('[data-time]'),trial=player.locator('[data-water-trial]'),out=player.locator('[data-state]'),play=player.locator('[data-play]');
      for(const width of [1280,390]){
        await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);
        await trial.selectOption('single');await slider.fill('2.5');await expect(out).toContainText('台車速度 = 3.00 m/s');await expect(out).toContainText('18.00 J');
        await trial.selectOption('double');await slider.fill('1');await expect(out).toContainText('台車速度 = 1.50 m/s');
        await slider.fill('2.5');await expect(out).toContainText('台車速度 = 3.50 m/s');await expect(out).toContainText('25.50 J');await expect(out).toContainText('全運動量 = 0.00');
        await expect(player.locator('[data-water-packet]')).toHaveCount(2);
        await player.screenshot({path:info.outputPath('water-cart-'+width+'.png')});
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');await play.scrollIntoViewIfNeeded();await play.click();await expect.poll(async()=>Number(await slider.inputValue())).toBeGreaterThan(0);await play.click();await expect(play).toHaveText('再生');
      }
      await page.emulateMedia({media:'print'});await expect(player.locator('svg')).toBeVisible();await expect(play).toBeHidden();await page.emulateMedia({media:'screen'});
}
