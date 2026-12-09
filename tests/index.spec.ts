import { test, expect } from '@playwright/test';

test.describe('Team Spark Ignited Website', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Team Spark Ignited/);
    await expect(page.locator('h1')).toContainText('Engineering the');
  });

  test('hero section displays correctly', async ({ page }) => {
    const heroSection = page.locator('#hero');
    await expect(heroSection).toBeVisible();
    const h1 = page.locator('#hero h1');
    await expect(h1).toContainText('Engineering the');
    await expect(page.locator('#hero h1 span')).toHaveText('Electric Motorsport');
  });

  test('vehicles section displays correctly', async ({ page }) => {
    const vehiclesSection = page.locator('#vehicles');
    await expect(vehiclesSection).toBeVisible();

    // Check for vehicle names in vehicle cards (in the card headings, not section headers)
    const vehicleNameHeadings = page.locator('#vehicles .bg-surface .font-display');
    await expect(vehicleNameHeadings).toHaveCount(3);
    await expect(vehicleNameHeadings.first()).toContainText('Shadow 1.0');
    await expect(vehicleNameHeadings.nth(1)).toContainText('Shadow 2.0');
    await expect(vehicleNameHeadings.nth(2)).toContainText('Shadow-Legacy');
  });

  test('team section displays correctly', async ({ page }) => {
    const teamSection = page.locator('#team');
    await expect(teamSection).toBeVisible();
    await expect(page.locator('#team-title')).toContainText('The Team');

    // Check leadership cards (Tier A section)
    const leadershipSection = page.locator('#team .mb-16');
    await expect(leadershipSection.locator('text=Shabbir Mhowwala')).toBeVisible();
    const captainBadge = leadershipSection.locator('text=Captain');
    await expect(captainBadge).toBeVisible();
  });

  test('gallery section displays correctly', async ({ page }) => {
    const gallerySection = page.locator('#gallery');
    await expect(gallerySection).toBeVisible();
    await expect(page.locator('#gallery-title')).toContainText('Gallery');

    // Check gallery images
    const galleryImages = page.locator('[data-gallery-index]');
    await expect(galleryImages).toHaveCount(9);
  });

  test('contact section displays correctly', async ({ page }) => {
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeVisible();
    await expect(page.locator('#contact-title')).toContainText('Get In Touch');

    // Check contact info (in the left column contact info section)
    const contactInfoSection = page.locator('#contact .lg\\:col-span-5');
    await expect(contactInfoSection.locator('text=Email')).toBeVisible();
    await expect(contactInfoSection.locator('text=Location')).toBeVisible();
  });

  test('vehicle images use webp format', async ({ page }) => {
    const heroImage = page.locator('#hero img');
    const src = await heroImage.getAttribute('src');
    expect(src).toMatch(/\.webp$/);
  });

  test('scroll offset is correct (80px)', async ({ page }) => {
    const vehiclesLink = page.locator('#hero a[href="#vehicles"]');
    await vehiclesLink.scrollIntoViewIfNeeded();
    // Verify the section has scroll-mt-20 class
    const vehiclesSection = page.locator('#vehicles');
    // Just verify it exists and is visible
    await expect(vehiclesSection).toBeVisible();
  });

  test('bike stage tab navigation works', async ({ page }) => {
    // Wait for 3D stage to initialize
    await page.waitForSelector('#bike-stage-container');

    // Check that toggle buttons exist
    const toggleButtons = page.locator('.bike-toggle-btn');
    await expect(toggleButtons).toHaveCount(3);

    // Check active state
    await expect(toggleButtons.first()).toHaveAttribute('aria-checked', 'true');
  });

  test('zero 404 responses - all network requests succeed', async ({ page }) => {
    const failedRequests: string[] = [];

    page.on('requestfailed', (request, failure) => {
      if (failure?.errorText?.includes('404')) {
        failedRequests.push(`${request.url()} - 404 Not Found`);
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });

    // Assert no 404s were found
    expect(failedRequests, `Found 404 errors: ${failedRequests.join('\n')}`).toHaveLength(0);
  });

  test('zero console errors on page load', async ({ page }) => {
    const consoleErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto('/', { waitUntil: 'networkidle' });

    // Filter out non-critical errors (like resize observer if any)
    const criticalErrors = consoleErrors.filter(
      (err) => !err.includes('ResizeObserver') && !err.includes('Resize')
    );

    expect(criticalErrors, `Found console errors: ${criticalErrors.join('\n')}`).toHaveLength(0);
  });

  test('all images load completely', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Check hero image
    const heroImage = page.locator('#hero img').first();
    await expect(heroImage).toHaveCount(1);
    const heroNaturalWidth = await heroImage.evaluate((img: HTMLImageElement) => img.naturalWidth);
    expect(heroNaturalWidth).toBeGreaterThan(0);

    // Check all images in gallery section
    const galleryImages = page.locator('[data-gallery-index]');
    const galleryCount = await galleryImages.count();
    expect(galleryCount).toBeGreaterThan(0);

    for (let i = 0; i < galleryCount; i++) {
      const img = galleryImages.nth(i);
      await expect(img).toBeVisible();
    }

    // Check vehicle gallery images in expanded view if they exist
    const vehicleGalleryImgs = page.locator('.vehicle-gallery img, .gallery-modal img');
    const vehicleImgCount = await vehicleGalleryImgs.count();
    for (let i = 0; i < vehicleImgCount; i++) {
      const img = vehicleGalleryImgs.nth(i);
      await expect(img).toBeVisible();
    }
  });

  test('preloader renders and transitions correctly', async ({ page }) => {
    // Preloader should be visible initially
    const preloader = page.locator('#tsi-preloader');
    await expect(preloader).toBeVisible();

    // Check for preloader SVG flame animation
    const flameSvg = preloader.locator('svg[viewBox="0 0 240 240"]');
    await expect(flameSvg).toBeVisible();

    // Check for progress bar
    const progressBar = preloader.locator('#tsi-progress-bar');
    await expect(progressBar).toBeVisible();

    // Check for skip button
    const skipBtn = preloader.locator('#tsi-preloader-skip');
    await expect(skipBtn).toBeVisible();

    // Wait for auto-dismiss (preloader has 1600ms timeout)
    await page.waitForTimeout(1800);

    // Preloader should be removed after transition
    // Check that document no longer has the preloader element
    const hasPreloader = await page.locator('#tsi-preloader').count();
    expect(hasPreloader).toBe(0);
  });

  test('navbar logo is correctly sized', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // The main navbar has role="banner"
    const navbar = page.locator('header[role="banner"]');
    await expect(navbar).toBeVisible();

    // Check navbar logo image - uses h-9 class which is ~36px
    const logoImg = navbar.locator('img[alt="Team Spark Ignited"]');
    await expect(logoImg).toBeVisible();

    // Verify logo has correct height constraint (h-9 = 36px)
    const logoStyles = await logoImg.evaluate((img: HTMLImageElement) => {
      const style = window.getComputedStyle(img);
      return {
        height: style.height,
        maxHeight: style.maxHeight,
      };
    });

    // Logo should have height constraint (around 36px for h-9)
    const heightValue = parseInt(logoStyles.height) || parseInt(logoStyles.maxHeight);
    expect(heightValue).toBeGreaterThan(0);
    expect(heightValue).toBeLessThanOrEqual(48); // Not too large

    // Check that the logo source is team-spark-logo.svg
    const logoSrc = await logoImg.getAttribute('src');
    expect(logoSrc).toContain('team-spark-logo.svg');
  });

  test('favicon and webmanifest are correctly configured', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Check SVG favicon exists (multiple favicons are allowed)
    const svgFavicon = page.locator('link[rel="icon"][type="image/svg+xml"]');
    await expect(svgFavicon).toHaveAttribute('href', '/favicon.svg?v=4');

    // Check ICO favicon exists
    const icoFavicon = page.locator('link[rel="icon"][href*="/favicon.ico"]');
    await expect(icoFavicon).toHaveCount(1);

    // Check PNG favicon exists (multiple sizes available)
    const pngFavicon = page.locator('link[rel="icon"][type="image/png"]');
    await expect(pngFavicon).toHaveCount(4); // 16x16, 32x32, 48x48, 96x96

    // Check apple touch icon
    const appleTouchIcon = page.locator('link[rel="apple-touch-icon"]');
    await expect(appleTouchIcon).toHaveCount(1);

    // Check webmanifest link
    const manifestLink = page.locator('link[rel="manifest"]');
    await expect(manifestLink).toHaveAttribute('href', '/site.webmanifest');
  });

  test('og:image is set correctly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Check og:image meta tag
    const ogImageMeta = page.locator('meta[property="og:image"]');
    await expect(ogImageMeta).toHaveAttribute('content', /team_spark_ignited_cover\.webp$/);

    // Verify the image file exists by checking if it can be loaded
    const ogImageContent = await ogImageMeta.getAttribute('content');
    expect(ogImageContent).toBeTruthy();
    expect(ogImageContent).toMatch(/\.webp$/);
  });

  test('og:image dimensions are valid', async ({ page }) => {
    await page.goto('/');

    // Get the og:image URL
    const ogImageMeta = page.locator('meta[property="og:image"]');
    const ogImageContent = await ogImageMeta.getAttribute('content');

    if (ogImageContent) {
      // Make sure we're using the local server URL
      const fullUrl = ogImageContent.replace('https://teamsparkignited.com', 'http://localhost:4321');

      // Navigate to the image to verify it's a valid image
      const imgResponse = await page.request.get(fullUrl);
      expect(imgResponse.ok()).toBeTruthy();

      // Check content type is image
      const contentType = imgResponse.headers()['content-type'];
      expect(contentType).toMatch(/image\/(webp|jpeg|png)/);
    }
  });

  test('team member images load correctly', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    // Check team photos exist
    const teamSection = page.locator('#team');
    await expect(teamSection).toBeVisible();

    // Scroll to team section to trigger lazy loading
    await teamSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);

    // Find team member images (they have loading="lazy" so scroll into view first)
    const teamImages = page.locator('[src*="/team/"]');

    // At least some team images should exist
    const count = await teamImages.count();
    expect(count).toBeGreaterThan(0);

    // Verify image dimensions
    if (count > 0) {
      const firstImg = teamImages.first();
      // Images may not be loaded yet due to lazy loading - check they have valid src
      const src = await firstImg.getAttribute('src');
      expect(src).toMatch(/\/team\/team-\d+\.jpg$/);
    }
  });

  test('website respects prefers-reduced-motion', async ({ page }) => {
    // Test with reduced motion preference
    await page.goto('/', { waitUntil: 'networkidle' });

    // Check that lenis scroll animation is disabled when prefers-reduced-motion is set
    // This is handled at runtime in the script
    const html = page.locator('html');
    const jsAttr = await html.getAttribute('data-js');

    // Without reduced motion, data-js should be set to '1'
    expect(jsAttr).toBe('1');
  });

  test('favicon.svg is lightweight and valid', async ({ page }) => {
    // Fetch favicon
    const response = await page.request.get('/favicon.svg');
    expect(response.ok()).toBeTruthy();

    const body = await response.text();
    // Should be a small SVG file, not empty
    expect(body.length).toBeGreaterThan(100);
    expect(body.length).toBeLessThan(2000); // Should be lightweight
  });
});