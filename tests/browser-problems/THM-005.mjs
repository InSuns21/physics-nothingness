import {expect} from '@playwright/test';

export default async function check({page,info,ready,p}){
      const player=page.locator('[data-animation-kind="ice-calorimetry"]'),out=player.locator('[data-state]'),slider=player.locator('[data-time]');
      for(const width of [1280,768,390]){
        await page.setViewportSize({width,height:900});await player.scrollIntoViewIfNeeded();await ready(page);
        await player.locator('[data-reset]').click();await expect(out).toContainText('平衡温度 = 21.00 ℃');
        await player.locator('[data-ice-limit]').click();await expect(slider).toHaveValue('62.5');await expect(out).toContainText('平衡温度 = 0.00 ℃');await expect(out).toContainText('残氷 = 0.0 g');
        await slider.evaluate(el=>{el.value='80';el.dispatchEvent(new Event('input',{bubbles:true}));});await expect(out).toContainText('残氷 = 17.5 g');await expect(out).toContainText('放出熱 = 21.00 kJ');
        await slider.evaluate(el=>{el.value='25';el.dispatchEvent(new Event('input',{bubbles:true}));});await expect(out).toContainText('平衡温度 = 11.40 ℃');
        await player.locator('[data-reset]').click();await expect(slider).toHaveValue('0');
      }
}
