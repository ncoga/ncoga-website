import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

const widths = [320, 375, 430, 768, 1024, 1280, 1440, 1920];
const membershipUrl = "https://forms.gle/H79ctbo7RD1oLnad8";

test("YAY presents its sourced branch identity, statements, and routes", async ({
  page,
}) => {
  await page.goto("/ncoga-yay");

  await expect(page).toHaveTitle("NCOGA Young Adult & Youth | NCOGA YAY");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://ncoga.com/ncoga-yay",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Young Adult & Youth.",
  );
  await expect(
    page.getByText(
      "In October 2024, the NCOGA Young Adult and Youth (YAY) was established as a dynamic branch of the organization, dedicated to empowering the next generation of Ghanaian leaders.",
    ),
  ).toBeVisible();
  await expect(page.getByText("Official statement")).toHaveCount(2);
  await expect(
    page.getByRole("heading", { name: "Mission", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Vision", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      /On March 8, 2025, during the Ghana Independence Gala and Fundraising Event, the inaugural leadership team was officially announced/,
    ),
  ).toBeVisible();
  await expect(page.locator(".ncoga-yay-pillar")).toHaveCount(5);
  await expect(
    page.getByRole("link", { name: "Find learning opportunities" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/education");
  await expect(
    page.getByRole("link", { name: "Meet mentors and peers" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/networking-career-growth");
  await expect(
    page.getByRole("link", { name: "Volunteer with your community" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/community-health-philanthropy");
  await expect(
    page.getByRole("link", { name: "Take part in civic work" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/internal-public-affairs");
  await expect(
    page.getByRole("link", { name: "See what we share" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/public-communications");
  await expect(
    page.getByRole("heading", { name: "Internal & Public Affairs" }),
  ).toBeVisible();
  await expect(page.getByText("Getrude Eshun")).toBeVisible();
  await expect(page.getByText("Shumuel Ofosu-Koranteng")).toBeVisible();
  await expect(page.getByText("Irene Dwamena-Ansong")).toBeVisible();
  await expect(page.getByText("Kuukua Abraham")).toHaveCount(0);
  await expect(
    page.locator(".ncoga-yay-join").getByRole("link", {
      name: /Register to be a member/,
    }),
  ).toHaveAttribute("href", membershipUrl);
  await expect(
    page.getByRole("link", { name: "Register to Become a Member" }),
  ).toHaveCount(2);
  await expect(
    page.locator(".ncoga-yay-join").getByRole("link", {
      name: "info@ncoga.com",
    }),
  ).toHaveAttribute("href", "mailto:info@ncoga.com");
  await expect(page.getByText("Platinum Staffing")).toHaveCount(0);
  await expect(page.getByText("Good Heart")).toHaveCount(0);
  await expect(page.getByText("Learn more")).toHaveCount(0);
  await expect(page.getByText("Wade Warren")).toHaveCount(0);
  await expect(page.getByText("17000")).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);

  const main = page.getByRole("navigation", { name: "Main navigation" });
  await expect(
    main.getByRole("link", { name: "Mission & vision" }),
  ).toHaveCount(0);
  await expect(main.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(main.getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "/about",
  );
  await expect(
    main.getByRole("link", { name: "Our Programs" }),
  ).toHaveAttribute("href", "/ncoga-yay/programs");
  await expect(
    main.getByRole("link", { name: "Partner with Us" }),
  ).toHaveAttribute("href", "/ncoga-yay/partner");
  await expect(
    main.getByRole("link", { name: "Press & Media" }),
  ).toHaveAttribute("href", "/press");
  const events = main.getByRole("button", { name: "Events & Meetings" });
  await expect(events).toHaveAttribute("aria-expanded", "false");
  await events.click();
  await expect(events).toHaveAttribute("aria-expanded", "true");
  await expect(
    main.getByRole("link", { name: "NCOGA Events" }),
  ).toHaveAttribute("href", "/events");
  await expect(
    main.getByRole("link", { name: "NCOGA YAY Events" }),
  ).toHaveAttribute("href", "/ncoga-yay/events");
  await page.keyboard.press("Escape");
  await expect(events).toBeFocused();
  await expect(events).toHaveAttribute("aria-expanded", "false");
  await expect(main.getByRole("link", { name: "Contact" })).toHaveAttribute(
    "href",
    "/contact",
  );
  const yay = main.getByRole("button", { name: "NCOGA YAY" });
  await expect(yay).toHaveAttribute("aria-expanded", "false");
  await yay.click();
  await expect(yay).toHaveAttribute("aria-expanded", "true");
  const yayMenu = main.locator(".ncoga-nav-menu");
  await expect(
    yayMenu.getByRole("link", { name: "About", exact: true }),
  ).toHaveAttribute("href", "/ncoga-yay");
  await expect(yayMenu.getByRole("link", { name: "Our Programs" })).toHaveCount(
    0,
  );
  await expect(
    yayMenu.getByRole("link", { name: "Partner with Us" }),
  ).toHaveCount(0);
  const pillars = yayMenu.getByRole("button", { name: "Pillars" });
  await pillars.click();
  await expect(pillars).toHaveAttribute("aria-expanded", "true");
  await expect(
    yayMenu.getByRole("link", { name: "Education" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/education");
  await expect(
    yayMenu.getByRole("link", { name: "Public Communications" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/public-communications");
  await page.keyboard.press("Escape");
  await expect(yay).toBeFocused();
  await expect(yay).toHaveAttribute("aria-expanded", "false");

  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const bar = await page.locator(".ncoga-header").boundingBox();
    expect(bar?.height ?? 0).toBeLessThanOrEqual(80);
  }

  await page.getByRole("link", { name: "Meet the five pillars" }).click();
  await expect(page).toHaveURL(/#yay-pillars$/);
  await expect(
    page.getByRole("heading", { name: "Five pillars." }),
  ).toBeInViewport();
});

test("YAY film plays after cookies are accepted and pauses back to a still", async ({
  page,
}) => {
  await page.goto("/ncoga-yay");
  await expect(page.locator(".ncoga-yay-film iframe")).toHaveCount(0);
  await page.getByRole("button", { name: "Accept" }).click();
  const frame = page.locator(".ncoga-yay-film iframe");
  await expect(frame).toBeVisible();
  const src = await frame.getAttribute("src");
  expect(src).toContain("https://www.youtube-nocookie.com/embed/izmN42dVWBM");
  expect(src).toContain("autoplay=1");
  expect(src).toContain("mute=1");
  expect(src).toContain("playsinline=1");
  expect(src).toContain("enablejsapi=1");
  await expect(frame).toHaveAttribute("allow", /autoplay/);
  await page.getByRole("button", { name: "Pause" }).click();
  await expect(frame).toHaveCount(0);
  await expect(page.locator(".ncoga-yay-film-still")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("YAY keeps the film paused when reduced motion is preferred", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ncoga-yay");
  await page.getByRole("button", { name: "Accept" }).click();
  await expect(page.locator(".ncoga-yay-film iframe")).toHaveCount(0);
  await expect(page.locator(".ncoga-yay-film-still")).toBeVisible();
  await expect(page.getByRole("button", { name: "Play" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#yay-page-title")).toHaveCSS("opacity", "1");
});

test("a council card opens and closes without inventing a biography", async ({
  page,
}) => {
  await page.goto("/ncoga-yay");
  const card = page.getByRole("button", { name: "Anna Agbotse, MPA Bio" });
  await expect(card.locator("img")).toHaveAttribute("src", /anna-agbotse-2/);
  await card.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Anna Agbotse, MPA" }),
  ).toBeVisible();
  await expect(dialog.locator("img")).toHaveAttribute("src", /anna-agbotse/);
  await expect(
    dialog.getByText(
      /Chair of Public Affairs and Co-Chair of Internal Affairs/,
    ),
  ).toBeVisible();
  await expect(
    dialog.getByText(
      "A biography for this council member has not been published yet.",
    ),
  ).toHaveCount(0);
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();

  await card.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(card).toBeFocused();

  await card.click();
  await page.locator("[data-slot='dialog-overlay']").click({
    position: { x: 8, y: 8 },
  });
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(card).toBeFocused();

  await expect(
    page.getByRole("button", { name: "Michael Dwamena-Ansong" }).locator("img"),
  ).toHaveAttribute("src", /Micheal/);
  await expect(
    page.getByRole("button", { name: "Derrick Dwamena" }).locator("img"),
  ).toHaveAttribute("src", /derrick/);
  await expect(
    page
      .getByRole("button", { name: "Shumuel Ofosu-Koranteng" })
      .locator("img"),
  ).toHaveAttribute("src", /shumuel/);
  await expect(
    page.getByRole("button", { name: "Kuukua Abraham" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Getrude Eshun" }).locator("img"),
  ).toHaveAttribute("src", /getrude/);
  await expect(page.getByText("Tizard Ofori Twum Carlton")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Daphne Johnson Bio" }).locator("img"),
  ).toHaveAttribute("src", /daphne-johnson/);
  await expect(
    page.getByRole("button", { name: "Bennet Brown" }).locator("img"),
  ).toHaveAttribute("src", /Bennet/);

  await expect(page.getByRole("button", { name: "Martina Antwi" })).toHaveCount(
    0,
  );

  await page.getByRole("button", { name: "Gaylord Jehu Appiah Bio" }).click();
  await expect(
    page
      .getByRole("dialog")
      .getByText(/Co-Chair of the NCOGA YAY Ambassador Program/),
  ).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Close" }).click();

  await page.getByRole("button", { name: "Elizabeth Ameke" }).click();
  const milestones = page.getByRole("dialog").getByRole("link", {
    name: /elizabethameke\.com\/milestones/,
  });
  await expect(milestones).toHaveAttribute(
    "href",
    "https://www.elizabethameke.com/milestones",
  );
  await expect(milestones).toHaveAttribute("target", "_blank");
  await expect(milestones).toHaveAttribute("rel", "noopener noreferrer");
  await page.getByRole("dialog").getByRole("button", { name: "Close" }).click();
});

test("YAY fits required widths and mobile navigation remains keyboard accessible", async ({
  page,
}) => {
  await page.goto("/ncoga-yay");
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      `overflow at ${width}px`,
    ).toBeLessThanOrEqual(width);
  }

  await page.setViewportSize({ width: 375, height: 812 });
  const menu = page.locator(".ncoga-menu-button");
  await menu.click();
  const sidebar = page.getByRole("dialog", { name: "Navigation menu" });
  await expect(sidebar).toBeVisible();
  const mobile = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(
    mobile.getByRole("link", { name: "Home", exact: true }),
  ).toBeFocused();
  const events = mobile.getByRole("button", { name: "Events & Meetings" });
  await events.click();
  const ncogaEvents = mobile.getByRole("link", { name: "NCOGA Events" });
  await expect(ncogaEvents).toHaveAttribute("href", "/events");
  await expect(
    mobile.getByRole("link", { name: "NCOGA YAY Events" }),
  ).toHaveAttribute("href", "/ncoga-yay/events");
  expect(
    await ncogaEvents.evaluate((link) => link.getBoundingClientRect().height),
  ).toBeGreaterThanOrEqual(44);
  await events.click();

  const yay = mobile.getByRole("button", { name: "NCOGA YAY" });
  await yay.click();
  await expect(yay).toHaveAttribute("aria-expanded", "true");
  const branch = mobile
    .locator(".ncoga-mobile-subnav")
    .getByRole("link", { name: "About", exact: true });
  await expect(branch).toBeVisible();
  const pillars = mobile.getByRole("button", { name: "Pillars" });
  await pillars.click();
  await expect(mobile.getByRole("link", { name: "Education" })).toHaveAttribute(
    "href",
    "/ncoga-yay/pillars/education",
  );
  expect(
    await branch.evaluate((link) => link.getBoundingClientRect().height),
  ).toBeGreaterThanOrEqual(44);
  await branch.click();
  await expect(page).toHaveURL(/\/ncoga-yay$/);
  await expect(page.locator("#ncoga-mobile-nav")).toHaveAttribute("inert", "");

  await menu.click();
  await expect(
    page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", {
        name: "Home",
        exact: true,
      }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("Press, Events, Partner, Programs, and pillars use the September draft", async ({
  page,
}) => {
  await page.goto("/press");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Latest News & Announcements",
  );
  await expect(page.getByText("This section is being prepared.")).toHaveCount(
    0,
  );
  await expect(page.getByText(/\$|fee|dues/i)).toHaveCount(0);
  await expect(page.locator('a[href*="zoom.us"]')).toHaveCount(0);
  await expect(page.getByText(/fiscal calendar/i)).toHaveCount(0);
  await expect(page.locator(".ncoga-hero-wave")).toHaveCount(0);
  await expect(page.locator(".ncoga-supplied-hero img")).toBeVisible();
  await expect(page.locator(".ncoga-press-lead")).toHaveAttribute(
    "href",
    "/press/our-next-steps",
  );
  await page.goto("/press/our-next-steps");
  await expect(
    page.getByRole("heading", { name: "Opportunities through our pillars" }),
  ).toBeVisible();
  const pillarNotes: Array<[string, string]> = [
    ["Education", "/ncoga-yay/pillars/education"],
    [
      "Networking & Career Growth",
      "/ncoga-yay/pillars/networking-career-growth",
    ],
    ["Internal Affairs", "/ncoga-yay/pillars/internal-public-affairs"],
    ["Public Affairs", "/ncoga-yay/pillars/internal-public-affairs"],
    ["Public Communications", "/ncoga-yay/pillars/public-communications"],
    [
      "Community Engagement, Health & Philanthropy",
      "/ncoga-yay/pillars/community-health-philanthropy",
    ],
  ];
  for (const [name, href] of pillarNotes) {
    await expect(
      page
        .locator(".ncoga-pillar-notes")
        .getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href);
  }
  await page.goto("/press");
  await expect(
    page.getByRole("link", {
      name: /A Diaspora Conversation with Dr. Dabrinze, Getrude, and Michael/,
    }),
  ).toBeVisible();
  await expect(page.locator('a[href="/press/2027-horizon"]')).toBeHidden();
  await page.getByRole("button", { name: "Load more news" }).click();
  await expect(
    page.getByRole("link", { name: /A Quick Look at the 2027 Horizon/ }),
  ).toBeVisible();
  await expect(page.locator(".ncoga-press-placeholder").first()).toBeVisible();
  const fisherman = page.getByRole("link", {
    name: /The Fisherman: Storytelling/,
  });
  await expect(fisherman).toHaveAttribute("href", "/press/the-fisherman");
  await expect(
    page.getByRole("link", { name: /Restore Ghana/ }),
  ).toHaveAttribute("href", "/press/restore-ghana");
  await expect(
    page.getByRole("link", { name: /We Are All Javits Frimpong/ }),
  ).toHaveAttribute("href", "/press/we-are-all-javits-frimpong");
  await expect(
    page.getByRole("link", {
      name: /A Diaspora Conversation with Dr. Dabrinze, Getrude, and Michael/,
    }),
  ).toHaveAttribute("href", "/press/diaspora-conversation");

  await page.goto("/press/diaspora-conversation");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "A Diaspora Conversation with Dr. Dabrinze, Getrude, and Michael",
  );
  await expect(page.getByText(/Aska/)).toHaveCount(0);
  await expect(page.getByText(/Dr\. Grace/)).toHaveCount(0);
  await expect(page.getByText("Our Stories, Our Scars")).toBeVisible();
  await expect(
    page.getByText("Dr. Dabrinze, a licensed pediatric psychologist"),
  ).toBeVisible();
  const watch = page.getByRole("link", { name: "Watch on Instagram" });
  await expect(watch).toHaveAttribute(
    "href",
    "https://www.instagram.com/reel/Dfnzkq1E8g9/",
  );
  await expect(watch).toHaveAttribute("target", "_blank");

  await page.goto("/press/we-are-all-javits-frimpong");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "We Are All Javits Frimpong",
  );
  await expect(page.getByText("He’s my everything.")).toBeVisible();
  const sources = [
    [
      "News 12 Bronx",
      "https://bronx.news12.com/2026/10/30/teen-dies-after-shooting-in-claremont-section-of-the-bronx-police-looking-for-3-people/MMEY8UNWKfjtw0nIMvzw3",
    ],
    ["FOX 5 New York", "https://www.fox5ny.com/video/fmc-cqmchjuwqfnm01ds"],
    [
      "Graphic Online",
      "https://www.graphic.com.gh/international/international-news/video-hes-my-everything-father-mourns-ghanaian-son-killed-in-bronx-shooting.html",
    ],
    ["NCOGA YAY on Instagram", "https://www.instagram.com/p/DfHtX99Dudc/"],
  ] as const;
  for (const [label, href] of sources) {
    const link = page.getByRole("link", { name: label });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  const donate = page.getByRole("link", { name: "Donate now" });
  await expect(donate).toHaveAttribute("href", "https://gofund.me/4c5d5f9ba");
  await expect(donate).toHaveAttribute("target", "_blank");
  await expect(donate).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    page.getByText(
      "Tracy Boampong is organizing Support for Javits Frimpong\u2019s Family",
    ),
  ).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /we-are-javits-frimpong\.PNG/,
  );

  await page.goto("/about");
  const aboutImages = await page
    .locator('meta[property="og:image"]')
    .evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("content") ?? ""),
    );
  expect(
    aboutImages.some((src) => src.includes("/about/opengraph-image")),
  ).toBe(true);
  expect(aboutImages.some((src) => src.includes("og-metadata.jpg"))).toBe(
    false,
  );

  await page.goto("/press/the-fisherman");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "The Fisherman",
  );
  await expect(page.getByText("Michael Ansong-Dwamena")).toBeVisible();
  await expect(page.getByText("Anna Agbotse")).toBeVisible();
  await expect(page.getByText("Zoey Martinson").first()).toBeVisible();
  await expect(page.getByText("Quad Cinema").first()).toBeVisible();
  await expect(
    page.getByText("authentically Ghanaian from beginning to end"),
  ).toBeVisible();

  await page.goto("/press/health-is-wealth");
  await expect(page.getByText("Williams Oppong")).toBeVisible();
  await expect(
    page.getByText(/Dorothy.s Hope Foundation/).first(),
  ).toBeVisible();

  await page.goto("/press/restore-ghana");
  const vision = page.getByRole("link", { name: /infn8vzn\.org/ });
  await expect(vision).toHaveAttribute("href", "http://infn8vzn.org");
  await expect(vision).toHaveAttribute("target", "_blank");
  await expect(vision).toHaveAttribute("rel", "noopener noreferrer");
  await expect(
    page.getByRole("link", { name: /restoreghana\.ca/ }),
  ).toHaveAttribute("href", "http://restoreghana.ca");
  await expect(
    page.getByText("first approved strategic external partnership"),
  ).toBeVisible();

  await page.goto("/press/membership-2026-2027");
  await expect(page.getByText("Membership is free.")).toBeVisible();
  await expect(page.getByText(/\$|fee|dues/i)).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Become a member/ }),
  ).toHaveAttribute("href", membershipUrl);

  await page.goto("/press/ambassador-program");
  await expect(
    page.getByRole("link", {
      name: /Express interest or nominate an ambassador/,
    }),
  ).toHaveAttribute("href", "https://forms.gle/U1bRPMErkXgAQqmW8");

  await page.goto("/press/first-general-members-meeting");
  await expect(
    page.getByRole("link", { name: "Watch on YouTube" }),
  ).toHaveAttribute("href", "https://youtu.be/BwCKNCsvpW0");
  await expect(page.locator("iframe")).toHaveAttribute(
    "src",
    /youtube-nocookie\.com\/embed\/BwCKNCsvpW0/,
  );
  await expect(page.locator('a[href*="zoom.us"]')).toHaveCount(0);

  await page.goto("/events");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "NCOGA Events & Meetings",
  );
  await expect(
    page.getByRole("heading", { name: "Ghana @70 Independence Day Gala" }),
  ).toBeVisible();
  await expect(page.getByText("Saturday, March 6, 2027")).toBeVisible();
  await expect(page.locator(".ncoga-gala-highlight img")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Watch Highlights from the 2026 Gala/ }),
  ).toHaveAttribute("href", "https://youtu.be/8dlv2JMmmIc?is=useI3S12TjTKLv9I");
  await expect(page.locator("img[alt*='Independence Day Gala']")).toBeVisible();
  await expect(page.locator(".ncoga-supplied-hero")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "NCOGA YAY Events" }),
  ).toHaveAttribute("href", "/ncoga-yay/events");

  await page.goto("/ncoga-yay/events");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "NCOGA YAY Events & Meetings",
  );
  await expect(
    page.getByRole("heading", { name: "Council Leaders Internal Meeting" }),
  ).toBeVisible();
  await expect(
    page.getByText("Friday, December 11, 2026 | 6:00 PM EST"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "NCOGA YAY First General Membership Meeting",
    }),
  ).toBeVisible();
  await expect(
    page.getByText("Saturday, November 7, 2026 | 12:00 noon–1:00 PM EST"),
  ).toBeVisible();
  await expect(page.getByText("Via Zoom")).toHaveCount(2);
  await expect(
    page.locator("img[alt*='Council Leadership Internal Meeting']"),
  ).toBeVisible();
  await expect(
    page.getByText("Activate. Connect. Execute. Expand."),
  ).toBeVisible();
  await expect(
    page.getByText(
      "This meeting is exclusively for NCOGA YAY Council Leadership.",
    ),
  ).toBeVisible();
  await expect(page.locator("img[alt*='First General Meeting']")).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Read the reflection and watch the recording",
    }),
  ).toHaveAttribute("href", "/press/first-general-members-meeting");
  await expect(
    page.getByText(
      "The time and place will be posted when the pillar sets them.",
    ),
  ).toHaveCount(5);
  await expect(page.getByText("Date to follow", { exact: true })).toHaveCount(
    5,
  );
  await expect(page.getByText("October 2026")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Visit Education Pillar" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/education");
  await expect(page.getByText("This section is being prepared.")).toHaveCount(
    0,
  );
  await expect(page.locator('a[href*="zoom.us"]')).toHaveCount(0);
  await expect(page.getByText(/fiscal calendar/i)).toHaveCount(0);
  await expect(page.getByText("READ EVENT RECAP")).toHaveCount(0);
  const eventHeadings = await page.getByRole("heading").allTextContents();
  expect(eventHeadings.every((heading) => heading.trim().length > 0)).toBe(
    true,
  );

  await page.goto("/ncoga-yay/partner");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Building Opportunities. Strengthening Connections. Expanding Access.",
  );
  await expect(page.getByText(/not published here yet/)).toHaveCount(0);
  await expect(page.getByText("READ THE PARTNERSHIP ANNOUNCEMENT")).toHaveCount(
    0,
  );
  const inquiries = page.getByRole("link", {
    name: /Become a Partner or Supporter/,
  });
  await expect(inquiries).toHaveCount(3);
  await expect(inquiries.first()).toHaveAttribute(
    "href",
    "https://forms.gle/CWjmYktQ8yTi89YHA",
  );
  await expect(inquiries.first()).toHaveAttribute("target", "_blank");
  await expect(page.getByRole("link", { name: "Education" })).toHaveAttribute(
    "href",
    "/ncoga-yay/pillars/education",
  );
  await expect(
    page.getByRole("link", { name: "info@ncoga.com" }),
  ).toHaveAttribute("href", "mailto:info@ncoga.com");
  await expect(page.getByText("August 24, 2026")).toBeVisible();

  await page.goto("/ncoga-yay/programs");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Creating Opportunities. Building Community. Expanding Access.",
  );
  await expect(page.getByText("Launching in 2027")).toBeVisible();
  await expect(
    page.getByRole("link", { name: /learn about mission/i }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Click here to apply\/nominate/ }),
  ).toHaveAttribute("href", "https://forms.gle/U1bRPMErkXgAQqmW8");
  await expect(
    page.getByText("July 1, 2027 | Ghana Republic Day"),
  ).toBeVisible();
  await expect(page.getByText("#WeDey")).toBeVisible();
  await expect(page.locator("img[alt*='Ambassador Program']")).toBeVisible();
  await expect(
    page.getByText("no single location you have to travel to participate"),
  ).toBeVisible();
  await expect(page.locator(".ncoga-program h2")).toHaveText([
    "NCOGA YAY Ambassador Program",
    "Explore Our 2027 Programs & Initiatives",
    "We Dey! Community Beach Day",
    "Mission 50,000",
  ]);
  await expect(
    page.getByRole("link", { name: "View 2027 Initiatives Here" }),
  ).toHaveAttribute("href", "#programs-ahead");
  await expect(
    page.locator("img[alt*='2027 Programs and Initiatives']"),
  ).toBeVisible();
  await expect(page.locator(".ncoga-ahead-flyer img")).toBeVisible();
  await expect(page.getByRole("link", { name: /All pillars/ })).toHaveAttribute(
    "href",
    /ALLPillarInitiatives\.pdf/,
  );
  await expect(
    page.getByRole("link", { name: "Internal & Public Affairs" }),
  ).toHaveAttribute("href", "/ncoga-yay/pillars/internal-public-affairs");

  await page.goto("/ncoga-yay/pillars/community-health-philanthropy");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Community Engagement, Health & Philanthropy",
  );
  await expect(page.locator(".ncoga-pillar-hero-photo")).toHaveAttribute(
    "alt",
    "",
  );
  await expect(page.locator(".ncoga-hero-wave")).toHaveCount(1);
  await expect(page.locator(".ncoga-supplied-hero")).toHaveCount(0);
  await expect(
    page.getByRole("link", {
      name: "Community Engagement, Health & Philanthropy Pillar Meeting",
    }),
  ).toHaveAttribute("href", "/ncoga-yay/events");
  await expect(
    page.getByText(
      "The time and place will be posted when the pillar sets them.",
    ),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Mabel Adu" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Martina Antwi" })).toHaveCount(
    0,
  );
  await expect(page.getByText("ages 18")).toHaveCount(0);
  await expect(page.getByText("Date to follow")).toBeVisible();
  await expect(page.getByText("October 2026")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Download the minutes/ }),
  ).toHaveCount(0);
  const communityGuide = page.getByRole("link", {
    name: "Community Engagement, Health & Philanthropy Initiatives through December 2027 Download the guide",
  });
  await expect(communityGuide).toHaveAttribute(
    "href",
    /Community%20Engagement/,
  );
  await expect(page.locator(".ncoga-ahead-flyer img")).toBeVisible();

  await page.goto("/ncoga-yay/pillars/internal-public-affairs");
  await expect(
    page.getByRole("link", {
      name: "Internal Affairs Initiatives through December 2027 Download the guide",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Public Affairs Initiatives through December 2027 Download the guide",
    }),
  ).toBeVisible();
  await expect(page.getByText("Date to follow")).toBeVisible();
  const minutes = page.getByRole("link", {
    name: "Meeting minutes Saturday, November 7, 2026 Download the minutes",
  });
  await expect(minutes).toHaveAttribute(
    "href",
    /First%20General%20Meeting%20Minutes/,
  );
  await expect(
    page.locator("img[alt*='first general membership meeting minutes']"),
  ).toBeVisible();

  await page.goto("/ncoga-yay/pillars/public-communications");
  const communicationLeaders = page.locator(".ncoga-yay-council-grid button");
  await expect(communicationLeaders.nth(0)).toContainText(
    "Michael Dwamena-Ansong",
  );
  await expect(communicationLeaders.nth(1)).toContainText("Getrude Eshun");
  await communicationLeaders.nth(0).click();
  await expect(
    page.getByRole("dialog").getByText("Chair of Public Communications"),
  ).toBeVisible();
  await expect(
    page.getByRole("dialog").getByText("Co-Chair of Public Communications"),
  ).toHaveCount(0);

  await page.goto("/ncoga-yay");
  const council = page.locator(".ncoga-yay-council-grid button");
  await expect(council.nth(0)).toContainText("Akwasi");
  await expect(council.nth(1)).toContainText("Anna Agbotse, MPA");
});

for (const width of [375, 1440]) {
  test(`YAY has no detectable WCAG A/AA violations at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/ncoga-yay");
    const results = await new AxeBuilder({ page })
      .exclude(".ncoga-yay-film")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
