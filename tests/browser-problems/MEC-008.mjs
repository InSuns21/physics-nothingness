import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="banked-support"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]');
      for(const width of [1280,768,390]){await page.setViewportSize({width,height:844});await player.scrollIntoViewIfNeeded();await ready(page);}
      await slider.fill('20');await expect(out).toContainText('N_A = 100.0 N');await expect(out).toContainText('N_B = 900.0 N');
      await player.locator('[data-slope]').selectOption('0.2');await expect(out).toContainText('N_A = 333.4 N');
      await slider.fill('30');await expect(out).toContainText('両点接触不可');
      await player.locator('[data-mode]').selectOption('wheel');await expect(out).toContainText('変位上限超過');
      await slider.fill('80');await expect(out).toContainText('変位範囲内');
      await slider.fill('100');await expect(out).toContainText('48.0 mm');
      await player.locator('[data-reset]').click();await expect(slider).toHaveValue('60');
      await player.locator('[data-play]').click();await expect(player.locator('[data-play]')).toHaveAttribute('aria-pressed','true');await player.locator('[data-play]').click();
}
