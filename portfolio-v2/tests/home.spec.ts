import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("portfolio navigation and contact form", async ({ page, request }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Engineering.*beyond the code/i }),
  ).toBeVisible();
  const viewport = page.viewportSize();
  if (viewport && viewport.width <= 760) {
    await page.locator(".mobile-menu > summary").click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Diaries — articles and posts" })
      .click();
  } else {
    await page.getByRole("link", { name: "Diaries — articles and posts" }).click();
  }
  await expect(page).toHaveURL(/\/diaries$/);

  await page.goto("/");
  await page.getByRole("link", { name: "Explore selected work" }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(
    page.getByRole("heading", { name: "Systems shaped around real work." }),
  ).toBeVisible();
  await expect(page.getByText("Sovereign OS")).toBeVisible();
  await page.locator(".technical-inventory > summary").click();
  await expect(page.getByText("Meilisearch", { exact: true })).toBeVisible();
  await expect(page.getByText("Infrastructure familiarity")).toBeVisible();
  await expect(page.getByText("PHPUnit", { exact: true })).toBeVisible();
  await expect(page.getByText("Laravel Auth", { exact: true })).toBeVisible();
  await expect(page.getByText("Laravel Sanctum", { exact: true })).toBeVisible();
  await expect(page.getByText("Laravel Facades", { exact: true })).toBeVisible();
  await expect(page.getByText("Laravel Fortify", { exact: true })).toBeVisible();
  await expect(page.getByText("OAuth 2.0", { exact: true })).toBeVisible();
  await expect(page.getByText("OpenID Connect", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Authentication middleware", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("External API integration", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Code. Create. Captivate.").first()).toBeVisible();
  await expect(page.getByAltText("AWS Certified Cloud Practitioner badge")).toBeVisible();
  await expect(
    page.getByRole("img", { name: "CodeSpace Academy logo" }),
  ).toBeVisible();
  await expect(
    page.getByAltText("AWS Certified Cloud Practitioner badge"),
  ).toHaveCSS("object-position", "50% 50%");
  await expect(
    page.getByAltText("GitHub Silver Pull Shark achievement badge"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View AWS certificate PDF" }),
  ).toHaveAttribute("href", "/certifications/aws-certified-cloud-practitioner.pdf");
  await expect(
    page.getByRole("link", { name: "View verified badges on Credly" }),
  ).toHaveAttribute("href", "https://www.credly.com/users/otshepeng-setuke/badges");
  await expect(
    page.getByRole("heading", {
      name: "AWS Partner: Cloud Economics Essentials",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "AWS Partner: Sales Accredited" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "AWS Partner: Technical Accredited" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "View CodeSpace certificate PDF" }),
  ).toHaveAttribute(
    "href",
    "/certifications/codespace-certificate-in-software-engineering.pdf",
  );
  for (const certificatePath of [
    "/certifications/aws-certified-cloud-practitioner.pdf",
    "/certifications/codespace-certificate-in-software-engineering.pdf",
  ]) {
    const response = await request.get(certificatePath);
    await expect(response).toBeOK();
    expect(response.headers()["content-type"]).toContain("application/pdf");
  }
  await expect(
    page.getByText("Course completed December 2023."),
  ).toBeVisible();
  await expect(
    page.getByText("Awarded January 2024"),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Chrome DevTools User" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Badge information" }).first(),
  ).toHaveAttribute(
    "href",
    "https://me.developers.google.com/badges/activity/chrome-devtools/code-whisperer",
  );
  await expect(
    page.locator('a[href="https://g.dev/otshepengsetukework"]').first(),
  ).toBeVisible();
  await page
    .getByText("More developer achievements and community activity")
    .click();
  await expect(page.getByText("Google Maps Platform Innovators")).toBeVisible();
  await expect(
    page.locator('a[href="https://g.dev/otshepengsetuke"]').first(),
  ).toBeVisible();

  await page.getByRole("link", { name: "Explore Software Diaries" }).click();
  await expect(page).toHaveURL(/\/diaries$/);
  await expect(
    page.getByRole("heading", { name: "Software Diaries.", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "On the Other Side of the Table: Lessons from My First Hackathon as a Judge",
    }),
  ).toBeVisible();
  await expect(page.getByText("Submissions reviewed")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /View Credify's announcement/ }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/feed/update/urn:li:ugcPost:7521969399185125377/",
  );
  await expect(page.locator(".editorial-entry")).toHaveCount(5);
  await expect(page.locator(".editorial-entry").first()).toHaveAttribute("id", "human-bottleneck");
  await expect(page.locator("#human-bottleneck")).toHaveClass(/editorial-entry--lead/);
  await expect(page.getByRole("heading", { name: "The Human Bottleneck in Agentic Engineering" })).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  const embedRequests: string[] = [];
  await page.route("https://www.linkedin.com/embed/**", route => {
    embedRequests.push(route.request().url());
    return route.abort();
  });
  const postEmbeds = [
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536080615763419136",
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7535411148452524032",
    "https://www.linkedin.com/embed/feed/update/urn:li:share:7353854057444270080",
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7521969399185125377",
  ];
  const disclosures = page.locator(".editorial-embed");
  await expect(disclosures).toHaveCount(postEmbeds.length);
  for (const [index, embedUrl] of postEmbeds.entries()) {
    const disclosure = disclosures.nth(index);
    await disclosure.locator("summary").press("Enter");
    await expect(page.locator(".editorial-embed[open]")).toHaveCount(1);
    await expect(page.locator("iframe")).toHaveCount(1);
    await expect(disclosure.locator("iframe")).toHaveAttribute("src", embedUrl);
    const fallback = disclosure.getByRole("link", { name: "View post on LinkedIn" });
    await expect(fallback).toBeVisible();
    await expect(fallback).toHaveAttribute("href", embedUrl.replace("/embed/", "/") + "/");
    await expect.poll(() => embedRequests.length).toBe(index + 1);
  }
  await disclosures.last().locator("summary").press("Enter");
  await expect(page.locator("iframe")).toHaveCount(0);

  await page.goto("/");
  await page.route("**/api/contact", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        message: "Thanks for your message. I'll be in touch.",
      }),
    });
  });

  const nameInput = page.getByLabel("Name");
  const emailInput = page.getByRole("textbox", { name: "Email", exact: true });
  const inquiryType = page.getByLabel("What would you like to discuss?");
  const submitButton = page.getByRole("button", { name: "Send message" });
  await expect(page.locator(".contact-form")).toHaveCSS(
    "border-bottom-width",
    "1px",
  );
  await expect(page.locator(".contact-links")).toHaveCSS(
    "border-top-width",
    "0px",
  );
  await expect(nameInput).toHaveCSS("height", "52px");
  await expect(inquiryType).toHaveCSS("height", "52px");
  await expect(inquiryType).not.toHaveCSS("border-color", "rgb(199, 88, 70)");
  expect(
    await submitButton.evaluate((element) => getComputedStyle(element).backgroundColor),
  ).not.toBe(
    await page
      .locator(".contact-section")
      .evaluate((element) => getComputedStyle(element).backgroundColor),
  );
  await submitButton.click();
  await expect(nameInput).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#name-error")).toBeVisible();
  await expect(nameInput).toHaveAttribute("aria-describedby", "name-error");
  await expect(inquiryType).toHaveAttribute("aria-invalid", "true");
  await expect(inquiryType).toHaveCSS("border-color", "rgb(199, 88, 70)");

  await page.getByLabel("Name").fill("Test Sender");
  await emailInput.fill("recruiter@test");
  await page.getByLabel("What would you like to discuss?").selectOption("opportunity");
  await page.getByLabel("Subject").fill("Engineering opportunity");
  await page.getByLabel("Message").fill("This is an automated browser test.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(emailInput).toHaveJSProperty("validity.valid", false);
  await expect(emailInput).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("#email-error")).toBeVisible();
  await expect(emailInput).toHaveAttribute(
    "aria-describedby",
    "email-hint email-error",
  );
  await expect(page.locator(".contact-form").getByRole("status")).toHaveText(
    "Please correct the marked fields and try again.",
  );
  await expect(emailInput).toHaveCSS(
    "border-color",
    "rgb(199, 88, 70)",
  );

  await emailInput.fill("sender@example.com");
  await page.getByLabel("Subject").fill("Engineering opportunity");
  await page.getByLabel("Message").fill("This is an automated browser test.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("button", { name: "Sending..." })).toBeDisabled();

  await expect(page.locator(".contact-form").getByRole("status")).toHaveText(
    "Thanks for your message. I'll be in touch.",
  );
  await expect(page.getByLabel("Name")).toHaveValue("");

  await page.unroute("**/api/contact");
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        ok: false,
        error: "The form is temporarily unavailable. Please email directly.",
      }),
    });
  });
  await page.getByLabel("Name").fill("Test Sender");
  await page.getByRole("textbox", { name: "Email", exact: true }).fill("sender@example.com");
  await page.getByLabel("What would you like to discuss?").selectOption("technical");
  await page.getByLabel("Subject").fill("Technical conversation");
  await page.getByLabel("Message").fill("This is an automated browser test.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator(".contact-form").getByRole("status")).toHaveText(
    "The form is temporarily unavailable. Please email directly.",
  );
  await expect(page.getByLabel("Name")).toHaveValue("Test Sender");
  await expect(emailInput).toHaveValue("sender@example.com");
  await expect(page.getByLabel("What would you like to discuss?")).toHaveValue(
    "technical",
  );
  await expect(page.getByLabel("Subject")).toHaveValue("Technical conversation");
  await expect(page.getByLabel("Message")).toHaveValue(
    "This is an automated browser test.",
  );

  await page.unroute("**/api/contact");
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        ok: false,
        error: "Please correct the marked fields and try again.",
        fieldErrors: { email: "Enter a work email address." },
      }),
    });
  });
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator(".contact-form").getByRole("status")).toHaveText(
    "Please correct the marked fields and try again.",
  );
  await expect(page.locator("#email-error")).toHaveText(
    "Enter a work email address.",
  );
  await expect(emailInput).toHaveAttribute("aria-invalid", "true");
  await expect(emailInput).toHaveValue("sender@example.com");
  await expect(emailInput).toBeFocused();

  await expect(
    page.getByRole("link", { name: "Compose in Gmail" }),
  ).toHaveAttribute(
    "href",
    "https://mail.google.com/mail/?view=cm&fs=1&to=or.setuke%40gmail.com&su=Portfolio%20inquiry",
  );
  await expect(page.getByRole("link", { name: "Use your email app" })).toHaveAttribute(
    "href",
    /^mailto:or\.setuke@gmail\.com\?subject=/,
  );
  await expect(page.getByRole("link", { name: "View LinkedIn profile" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/otshepeng-setuke",
  );
  await expect(page.getByRole("link", { name: "Message me on LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/messaging/thread/new/?recipientUrns=List%28ACoAACZOiywBt3EWwsUr1Ixk48WOr5FWPojGdj0%29",
  );

  expect(
    await page.locator("body").evaluate((body) => body.scrollWidth <= window.innerWidth),
  ).toBeTruthy();
  expect(
    await page.locator(".diagram-steps li").evaluateAll((nodes) =>
      nodes.every((node) => node.scrollWidth <= node.clientWidth),
    ),
  ).toBeTruthy();
});

test("mobile navigation opens the Diaries route and returns home", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByText("Menu", { exact: true }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Diaries — articles and posts" })
    .click();
  await expect(page).toHaveURL(/\/diaries$/);
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("résumé can be viewed and downloaded without private phone details", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Download résumé" }),
  ).toHaveAttribute("href", "/resume/Otshepeng-Setuke-Resume.pdf");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download résumé" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Otshepeng-Setuke-Resume.pdf");
  await page.goto("/");
  await page.getByRole("link", { name: "View résumé" }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(
    page.getByRole("link", { name: "Download résumé PDF" }),
  ).toHaveAttribute("href", "/resume/Otshepeng-Setuke-Resume.pdf");
  // Check the public résumé for telephone contact details without storing private data.
  await expect(page.locator('main a[href^="tel:"]')).toHaveCount(0);
  const resumeText = await page.locator("main").innerText();
  expect(resumeText).not.toMatch(/(?:\+27|0027|\b0)[\s().-]*(?:\d[\s().-]*){9}(?!\d)/);
  await expect(
    page.getByRole("heading", { name: "Technical capabilities" }),
  ).toBeVisible();
});

test("homepage and editorial page pass automated accessibility checks", async ({
  page,
  isMobile,
}) => {
  test.setTimeout(60_000);
  if (isMobile) await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/diaries", "/resume"]) {
    await page.goto(path);
    if (path === "/") {
      await expect(page.locator(".brand")).toHaveAccessibleName("Otshepeng Setuke Product Engineer");
      await expect(page.locator(".brand")).toHaveAttribute("href", "/");
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});

test("legacy about detail URLs redirect to the About section", async ({
  page,
  request,
}) => {
  for (const path of [
    "/aboutme/tech-skills",
    "/aboutme/education",
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect([307, 308]).toContain(response.status());
  }

  await page.goto("/aboutme/tech-skills");
  await expect(page).toHaveURL(/\/#about$/);
  await expect(
    page.getByRole("heading", {
      name: "Where product thinking meets engineering practice.",
    }),
  ).toBeVisible();
});

test("historical resume redirects to the current public PDF", async ({ request }) => {
  const response = await request.get("/resume-download/FullStack_JS_Software_Dev_Intern_Resume.pdf", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/resume/Otshepeng-Setuke-Resume.pdf");
  const location = response.headers().location;
  if (!location) throw new Error("Missing résumé redirect Location header");
  const pdf = await request.get(location);
  expect(pdf.ok()).toBeTruthy();
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});

test("missing routes offer recovery navigation", async ({ page }) => {
  const response = await page.goto("/sovereign-regression-missing-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "View résumé" })).toBeVisible();
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("mobile navigation closes on selection and Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".mobile-menu");
  const summary = menu.locator("summary");
  await summary.click();
  await menu.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(menu).not.toHaveAttribute("open", "");
  await summary.click();
  await menu.getByRole("link", { name: "About", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open", "");
  await expect(summary).toBeFocused();
});

test("credential and editorial components reflow at narrow widths", async ({ page }) => {
  const viewports = [
    [320, 568], [360, 800], [390, 844], [430, 932], [768, 1024],
    [1024, 768], [1280, 800], [1440, 900], [1920, 1080],
  ] as const;
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const awsArtwork = page.locator(".credential--aws img");
    await awsArtwork.scrollIntoViewIfNeeded();
    expect(await awsArtwork.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      const frame = image.parentElement!;
      const outer = frame.getBoundingClientRect();
      const inner = image.getBoundingClientRect();
      const style = getComputedStyle(image);
      return frame.scrollWidth <= frame.clientWidth
        && inner.width > 0 && inner.height > 0
        && inner.left >= outer.left && inner.right <= outer.right
        && inner.top >= outer.top && inner.bottom <= outer.bottom
        && style.objectFit === "contain" && style.clipPath === "none";
    }), `AWS artwork at ${width} × ${height}`).toBe(true);
    expect(await page.locator(".credential, .credential-copy, .diaries-layout, .diaries-layout > *").evaluateAll(nodes =>
      nodes.every(node => node.scrollWidth <= node.clientWidth + 1)
    )).toBeTruthy();
    if (width <= 760) {
      expect(await page.locator(".diaries-layout").evaluate(node => getComputedStyle(node).gridTemplateColumns.split(" ").length)).toBe(1);
    }
  }
});

test("contact form rejects concurrent submissions without sending real mail", async ({ page }) => {
  await page.goto("/");
  let requests = 0;
  let release: () => void = () => {};
  const pending = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/api/contact", async route => {
    requests += 1;
    await pending;
    await route.fulfill({ status: 200, json: { ok: true, message: "Test complete." } });
  });
  try {
    await page.getByLabel("Name").fill("Test Sender");
    await page.getByRole("textbox", { name: "Email", exact: true }).fill("test+qa@example.com");
    await page.getByLabel("What would you like to discuss?").selectOption("technical");
    await page.getByLabel("Subject").fill("Regression test");
    await page.getByLabel("Message").fill("Synthetic test; no email is sent.");
    await page.locator("form.contact-form").evaluate(form => {
      const element = form as HTMLFormElement;
      element.requestSubmit();
      element.requestSubmit();
    });
    await expect(page.getByRole("button", { name: "Sending..." })).toBeDisabled();
    await expect.poll(() => requests).toBe(1);
    release();
    await expect(page.locator(".contact-form").getByRole("status")).toHaveText("Test complete.");
    expect(requests).toBe(1);
  } finally {
    release();
  }
});

 test("education case study is discoverable and has recovery navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the education workflow case study" }).click();
  await expect(page).toHaveURL(/\/work\/education-workflows$/);
  await expect(page.getByRole("heading", { name: "159 schools supported" })).toBeVisible();
  await page.getByRole("link", { name: "Back to selected work" }).click();
  await expect(page).toHaveURL(/#work$/);
});
test("canonical and social metadata match each route and crawler routes exist", async ({ page, request }) => {
  for (const [path, title, description] of [
    ["/diaries", "Software Diaries", "Writing on product engineering, applied AI and dependable software."],
    ["/resume", "Résumé", "Public professional résumé for Otshepeng Setuke."],
    ["/work/education-workflows", "Education workflows", "An engineering case study in education document workflows."],
  ] as const) {
    await page.goto(path);
    const canonical = `https://or-setuke.vercel.app${path}`;
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('head meta[property="og:url"]')).toHaveAttribute("content", canonical);
    await expect(page.locator('head meta[property="og:title"]')).toHaveAttribute("content", `${title} | Otshepeng Setuke`);
    await expect(page.locator('head meta[property="og:description"]')).toHaveAttribute("content", description);
    await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute("content", "https://or-setuke.vercel.app/images/otshepeng-setuke-portrait.png");
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  await expect(await request.get("/robots.txt")).toBeOK();
  await expect(await request.get("/sitemap.xml")).toBeOK();
});

test("complete engineering inventory remains discoverable on demand", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Full-stack product engineering" })).toBeVisible();
  const inventory = page.locator(".technical-inventory");
  await expect(inventory.locator(".capability-row")).toHaveCount(8);
  await expect(inventory.locator(".capability-row").first()).toBeHidden();
  await inventory.locator("summary").click();
  await expect(inventory.locator(".capability-row").last()).toBeVisible();
  await inventory.locator("summary").click();
  await expect(inventory.locator(".capability-row").first()).toBeHidden();
});
test("credential classifications preserve all existing credentials", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".credential-group")).toHaveCount(3);
  await expect(page.locator(".credential-group .credential")).toHaveCount(7);
  await expect(page.getByRole("region", { name: "Certification & education" })).toBeVisible();
});
