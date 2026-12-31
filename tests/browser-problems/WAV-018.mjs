import {expect} from '@playwright/test';
export default async function check({page,ready}){
  await ready(page);
  await expect(page.locator('svg[aria-label="地上の音源機、マイク、増幅器とスピーカー、片端を閉じた管および両端を開いた管"]')).toBeVisible();
  await expect(page.locator('svg[aria-label="同じ高さの水平飛行。左の音源機D1と右の中継機D2がともに右に移動し、地上のOから等距離にある"]')).toBeVisible();
  await expect(page.locator('#answer-4')).toBeVisible();
}
