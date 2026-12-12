import { expect } from '@playwright/test';
import { test } from './page';

test('navigates to a section from the header', async ({ page, isMobile }) => {
  await page.goto('/');
  const toggle = page.locator('[data-nav-toggle]');
  const skillsLink = page.locator('header nav a[href="#skills"]');
  const main = page.locator('main');

  if (isMobile) {
    await expect(skillsLink).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(main).toHaveAttribute('inert', '');

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
    await expect(main).not.toHaveAttribute('inert', '');

    await toggle.click();
  } else {
    await expect(toggle).toBeHidden();
  }

  await skillsLink.click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.locator('#skills-title')).toBeInViewport();
  if (isMobile) await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('opens at the section named in the address', async ({ page }) => {
  await page.goto('/#contact');
  await expect(page.locator('#contact-title')).toBeInViewport();
});

test('reaches a home page section from the not found page', async ({ page, isMobile }) => {
  await page.goto('/this-page-does-not-exist/');
  await page.getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL('/#contact');
  await expect(page.locator('#contact-title')).toBeInViewport();

  await page.goto('/this-page-does-not-exist/');
  if (isMobile) await page.locator('[data-nav-toggle]').click();
  await page.locator('header nav a[href$="#skills"]').click();
  await expect(page).toHaveURL('/#skills');
  await expect(page.locator('#skills-title')).toBeInViewport();
});

test('highlights Certifications in the header, then Education when scrolled back', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'the header links sit behind the menu on mobile');
  await page.goto('/');
  const certifications = page.locator('header nav a[href="#certifications"]');
  const education = page.locator('header nav a[href="#education"]');

  await certifications.click();
  await expect(page.locator('#certifications-title')).toBeInViewport();
  await expect(certifications).toHaveAttribute('aria-current', 'location');

  await page.locator('#education-title').evaluate((node) => {
    node.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await expect(education).toHaveAttribute('aria-current', 'location');
  await expect(certifications).not.toHaveAttribute('aria-current', 'location');
});
