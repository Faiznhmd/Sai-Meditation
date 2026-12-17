import { test,expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test('homepage navigation, carousel and accessible content',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{level:1})).toContainText('Sai Meditation');
 await page.getByRole('button',{name:'Show slide 1'}).click();await page.getByRole('button',{name:'Next slide'}).click();await expect(page.getByRole('group',{name:'2 of 3'})).toBeVisible();
 await page.getByRole('button',{name:'Show slide 3'}).click();await expect(page.getByRole('group',{name:'3 of 3'})).toBeVisible();
 await page.getByRole('button',{name:'Brain Jam'}).click();await page.getByRole('link',{name:'Little Warriors'}).click();await expect(page.getByRole('heading',{level:1})).toHaveText('Little Warriors');
 await page.goto('/');const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();expect(audit.violations).toEqual([]);
});
test('all required pages render without horizontal overflow on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 for(const path of ['/','/about','/brain-jam/little-warriors','/brain-jam/young-champions','/franchise','/gallery','/contact','/enrolment','/login','/portal','/content-notes']){await page.goto(path);await expect(page.getByRole('heading',{level:1})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);}
 await page.getByRole('button',{name:'Toggle navigation'}).click();await expect(page.getByRole('navigation')).toBeVisible();await page.getByRole('link',{name:'About',exact:true}).click();await expect(page).toHaveURL(/about/);
});
test('account form reports service errors without claiming success',async({page})=>{
 await page.route('**/api/auth/me',route=>route.fulfill({status:401,contentType:'application/json',body:'{"error":"Please sign in"}'}));
 await page.route('**/api/auth/register',route=>route.fulfill({status:409,contentType:'application/json',body:'{"error":"An account with this email already exists. Please sign in."}'}));
 await page.goto('/login');await page.locator('.auth-tabs').getByRole('button',{name:'Create account'}).click();await page.getByLabel('Full name').fill('Test Parent');await page.getByLabel('Email address').fill('test@example.com');await page.getByLabel('Password',{exact:true}).fill('a-long-unique-passphrase');await page.locator('form').getByRole('button',{name:'Create account'}).click();await expect(page.locator('.form-error')).toContainText('already exists');
 const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze();expect(audit.violations).toEqual([]);
});
test('source archive retains every table and original paragraphs',async({page})=>{await page.goto('/content-notes');await page.getByText('Read every section and table').click();await expect(page.locator('.source-archive table')).toHaveCount(9);await expect(page.locator('.source-archive')).toContainText('Where Spirituality Meets Achievement');});

test('discovery form reports request status without claiming confirmation',async({page})=>{
 await page.route('**/api/bookings',route=>route.fulfill({status:201,contentType:'application/json',body:'{"id":"test-request","status":"REQUESTED","message":"Request received. This is not a confirmed appointment."}'}));
 await page.goto('/contact');
 await page.getByLabel('Parent or guardian name').fill('Test Parent');
 await page.getByLabel('Email address').fill('parent@example.com');
 await page.getByLabel('Phone number').fill('+91 9876543210');
 await page.getByLabel("Child's age").fill('12');
 await page.getByLabel('Preferred program').selectOption('LW');
 await page.getByLabel('Preferred date and time').fill('2027-01-20T10:30');
 await page.getByLabel('Online').check();
 await page.getByLabel(/I consent/).check();
 await page.getByRole('button',{name:'Book free discovery session'}).click();
 await expect(page.locator('.form-success')).toContainText('not a confirmed appointment');
});

