import {expect} from '@playwright/test';
export default async function check({page,ready}){
 const root=page.locator('[data-animation-kind="capstan-pair"]'),slider=root.locator('[data-time]'),out=root.locator('[data-state]'),a=root.locator('[data-capstan-a]'),b=root.locator('[data-capstan-b]');
 const questionFigures=[page.locator('#setup').getByRole('img',{name:/単一固定円柱の設定図/}),page.locator('#q-1').getByRole('img',{name:/問1の微小円弧の幾何図/}),page.locator('#q-2').getByRole('img',{name:/問2の二円柱の設定図/})];
 for(const figure of questionFigures)await expect(figure).toBeVisible();
 await expect(page.locator('#questions').getByRole('img',{name:/自由物体図/})).toHaveCount(0);
 const derivation=page.locator('#answer-1');
 await expect(derivation.getByRole('img',{name:/微小円弧の自由物体図/})).toBeVisible();
 await expect(derivation).toContainText('平均値の定理');
 await expect(derivation).toContainText('静止摩擦の上限');
 for(const width of [1280,768,390]){
  await page.setViewportSize({width,height:900});await root.scrollIntoViewIfNeeded();await ready(page);
  for(const figure of questionFigures)await expect(figure).toBeVisible();
  await root.locator('[data-reset]').click();await expect(out).toContainText('限界 6.00');await expect(out).toContainText('静止限界');
  await slider.fill('7');await expect(out).toContainText('静止不能');
  const path=await root.locator('[data-capstan-rope]').getAttribute('d');
  await b.selectOption('180');await expect(root.locator('[data-capstan-rope]')).not.toHaveAttribute('d',path);
  await slider.fill('15');await expect(out).toContainText('限界 18.00');await expect(out).toContainText('静止可能');await expect(out).toContainText('0.333–0.400 N');
  await slider.fill('18');await expect(out).toContainText('静止限界');
  await slider.fill('19');await expect(out).toContainText('静止不能');
  await a.selectOption('0');await b.selectOption('0');await slider.fill('1');await expect(out).toContainText('限界 1.00');
  await root.locator('[data-reset]').click();await expect(a).toHaveValue('90');await expect(b).toHaveValue('90');await expect(slider).toHaveValue('6');await expect(root.locator('[data-play]')).toHaveAttribute('aria-pressed','false');
 }
 await page.emulateMedia({media:'print'});for(const figure of questionFigures)await expect(figure).toBeVisible();await expect(root.locator('[data-capstan-graphic] svg')).toBeVisible();await expect(root.locator('[data-play]')).toBeHidden();await page.emulateMedia({media:'screen'});
}
