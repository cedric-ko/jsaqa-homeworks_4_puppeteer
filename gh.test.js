let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toEqual(
      "GitHub · Change is constant. GitHub keeps you ahead. · GitHub",
    );
  }, 50000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 50000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Get started with Team");
  }, 50000);
});

test("Should get Copilot page title", async () => {
  await page.goto("https://github.com/features/copilot");
  await page.waitForSelector("h1");
  const actual = await page.title();
  expect(actual).toContain("GitHub Copilot · Your AI pair programmer · GitHub");
}, 50000);

test("Should get Spark page title", async () => {
  await page.goto("https://github.com/features/spark");
  await page.waitForSelector("h1");
  const actual = await page.title();
  expect(actual).toContain(
    "GitHub Spark · Dream it. See it. Ship it. · GitHub",
  );
}, 50000);

test("Should get Models page title", async () => {
  await page.goto("https://github.com/team");
  const platformButton = await page.$(
    "li:nth-child(1) div:nth-child(1) button:nth-child(1)",
  );
  await platformButton.click();
  const modelsLink = await page.waitForXPath(
    '//span[normalize-space()="GitHub Models"]',
  );
  await modelsLink.click();
  await page.waitForSelector("h1");
  const actual = await page.title();
  expect(actual).toContain(
    "GitHub Models · Build AI-powered projects with industry-leading · GitHub",
  );
}, 50000);
