import {expect} from '@playwright/test';
export default async function check({page,ready,p}){
  await ready(page);
  await expect(page.locator('#answer-'+p.questions[0].id)).toBeVisible();
  await expect(page.locator('svg[aria-label*="上半平面"]')).toBeVisible();
  await expect(page.locator('svg[aria-label*="入射点で速度"]')).toBeVisible();
  await expect(page.locator('svg[aria-label*="横軸は運動エネルギー"]')).toBeVisible();
  await expect(page.getByText('極稀に起こる意味のある行動です。',{exact:false})).toHaveCount(1);
}
