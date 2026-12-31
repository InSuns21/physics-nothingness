import {expect} from '@playwright/test';
export default async function check({page}){
 const root=page.locator('[data-animation-kind="ring-side-stop"]');
 await expect(root).toBeVisible();
 const slider=root.locator('[data-time]');
 const end=()=>slider.evaluate(el=>{el.value='1';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await end();await expect(root.locator('[data-state]')).toContainText('高さ 0.800 m');
 await root.locator('[data-ring-mode]').selectOption('stop');
 await expect(root.locator('[data-state]')).toContainText('接触・静止');
 await end();await expect(root.locator('[data-state]')).toContainText('高さ 0.600 m');
 await expect(root.locator('[data-state]')).toContainText('1.600 kg·m/s');
 await expect(root.locator('[data-ring-ball]')).toBeVisible();
 await root.locator('[data-reset]').click();await expect(root.locator('[data-state]')).toContainText('0.000 s');
}
