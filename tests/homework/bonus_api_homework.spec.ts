import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { UserApi } from "../../src/api/tegb/user_api.ts";

test("Bonus API Homework - Create User and Bank Account", async ({
  page,
  request,
}) => {
  const apiUrl = "http://localhost:3000";

  const username =
    faker.internet.username() + "_" + faker.number.int({ max: 1_000_000 });
  const password = faker.internet.password();
  const email = faker.internet.exampleEmail();

  const userApi = new UserApi(request);

  // * 1. Registrace uživatele přes API
  const userResponse = await userApi.registerUser(username, password, email);

  expect(userResponse.ok()).toBeTruthy();

  const userResponseBody = await userResponse.json();
  console.log("Registration response:", userResponseBody);

  const userId = userResponseBody.userId;

  expect(userId).toBeTruthy();

  // * 2. Login uživatele přes API
  const loginResponse = await userApi.loginUser(username, password);

  expect(loginResponse.status()).toBe(201);

  const loginResponseBody = await loginResponse.json();
  const accessToken = loginResponseBody.access_token;

  expect(accessToken).toBeTruthy();

  // * 3. Vytvoření bankovního účtu přes API
  const bankAccountResponse = await request.post(apiUrl + "/accounts", {
    headers: {
      "Content-Type": "application/json",
      authorization: "Bearer " + accessToken,
    },
    data: {
      userId: userId,
      accountType: "checking",
      transactionLimits: {
        dailyLimit: 1000,
        monthlyLimit: 5000,
      },
      deposit: 500,
      createdAt: "2023-05-07T12:00:00.000Z",
    },
  });

  expect(bankAccountResponse.ok()).toBeTruthy();

  console.log("Bank account response:", await bankAccountResponse.json());

  // * 4. Uložení access tokenu do cookies
  await page.context().addCookies([
    {
      name: "access_token",
      value: accessToken,
      path: "/",
      domain: "localhost",
    },
  ]);

  // * 5. Otevření aplikace
  await page.goto("http://localhost:3001/app");

  await expect(page.locator('[data-testid="logout_button"]')).toBeVisible();

  // * 6. Kliknutí na Accounts
  await page.locator('[data-testid="accounts_section_link"]').click();

  // * 7. Kontrola zobrazení účtu
  await expect(page.locator('[data-testid="select_account"]')).toBeVisible();

  // * 8. Kontrola balance
  await expect(page.locator('[data-testid="account_balance"]')).toContainText(
    "€500",
  );

  // * 9. Přeskočení testu
  test.skip();
});
