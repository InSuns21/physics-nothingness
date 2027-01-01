import {expect} from '@playwright/test';
export default async function check({page,ready}){
 await ready(page);
 const a=page.locator('[data-animation-kind="rass-coherence"]');
 await expect(a).toBeVisible();
 const q=a.locator('[data-rass-frequency]'),phase=a.locator('[data-time]'),plane=a.locator('[data-rass-plane="0"]'),out=a.locator('[data-state]');
 await expect(out).toContainText('規格化強度 1.0000');
 const initial=await plane.getAttribute('d');
 await phase.fill('1');
 await expect(plane).not.toHaveAttribute('d',initial);
 await q.fill('1.15');
 await expect(out).not.toContainText('規格化強度 1.0000');
 await a.locator('[data-reset]').click();
 await expect(q).toHaveValue('1');
 await expect(phase).toHaveValue('0');
 await expect(plane).toHaveAttribute('d',initial);
 await expect(out).toContainText('規格化強度 1.0000');
 await expect(page.locator('#answer-5')).toBeVisible();
}
