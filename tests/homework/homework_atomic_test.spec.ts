import { test, expect } from "@playwright/test";
import { IphonePage } from "../../src/pages/tredgate-eshop/iphone_page.ts";

test.describe("Atomic Tests - iPhone", () => {
  test.beforeEach(async ({ page }) => {
    const iphonePage = new IphonePage(page);
    await iphonePage.open();
  });

  test("Product Structure Tests", async ({ page }) => {
    const iphonePage = new IphonePage(page);

    await test.step("Product Name Tests", async () => {
      await expect
        .soft(iphonePage.productName, "Product Name is Visible")
        .toBeVisible();

      await expect
        .soft(iphonePage.productName, "Product Name has Text")
        .toHaveText("iPhone");
    });

    await test.step("Brand Tests", async () => {
      await expect.soft(iphonePage.brand).toBeVisible();
      await expect.soft(iphonePage.brand).toContainText("Apple");
    });

    await test.step("Product Code Tests", async () => {
      await expect.soft(iphonePage.productCode).toBeVisible();
      await expect
        .soft(iphonePage.productCode)
        .toHaveText("Product Code: product 11");
    });

    await test.step("Availability Tests", async () => {
      await expect.soft(iphonePage.availability).toBeVisible();
      await expect.soft(iphonePage.availability).toContainText("In Stock");
    });

    await test.step("Price Tests", async () => {
      await expect.soft(iphonePage.price).toBeVisible();
      await expect.soft(iphonePage.price).toContainText("$101.00");
    });

    await test.step("Ex Tax Tests", async () => {
      await expect.soft(iphonePage.exTax).toBeVisible();
      await expect.soft(iphonePage.exTax).toContainText("$101.00");
    });

    await test.step("Wishlist Button Tests", async () => {
      await expect.soft(iphonePage.addToWishlist).toBeVisible();
    });

    await test.step("Compare Product Button Tests", async () => {
      await expect.soft(iphonePage.compareProduct).toBeVisible();
    });

    await test.step("Quantity Input Tests", async () => {
      await expect.soft(iphonePage.quantityInput).toBeVisible();
      await expect.soft(iphonePage.quantityInput).toHaveValue("1");
    });

    await test.step("Add to Cart Button Tests", async () => {
      await expect.soft(iphonePage.addToCartButton).toBeVisible();
      await expect.soft(iphonePage.addToCartButton).toHaveText("Add to Cart");
    });
  });

  test("Add to Cart Functionality Test", async ({ page }) => {
    const iphonePage = new IphonePage(page);

    await iphonePage.addToCart();

    await expect.soft(page.locator(".alert-success")).toBeVisible();

    await expect.soft(page.locator(".alert-success")).toContainText("iPhone");
  });
});
