import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="floating-plate"]'),slider=player.locator('[data-time]'),out=player.locator('[data-state]'),mode=player.locator('[data-floating-mode]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});
        await mode.selectOption('voltage');await slider.fill('0');await expect(out).toContainText('B左面 -120.0 pC');
        await slider.fill('10');await expect(out).toContainText('B左面 0.0 pC');
        await slider.fill('14');await expect(out).toContainText('B左面 48.0 pC');
        await mode.selectOption('charge');await slider.fill('4');await expect(out).toContainText('A 16.0 V');await expect(out).toContainText('B 10.0 V');await expect(out).toContainText('900.0 pJ');
        await player.screenshot({path:info.outputPath('floating-plate-'+width+'.png')});
      }
}
