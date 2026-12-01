import { expect, Locator, Page, test } from "@playwright/test";

export class ProductPage {
  private readonly page: Page;
  private readonly url =
    "https://tredgate.com/eshop/index.php?route=product/product&product_id=40 ";

  readonly wishlistButton: Locator;
  readonly compareButton: Locator;
  readonly productTitle: Locator;
  readonly brandLabel: Locator;
  readonly brandLink: Locator;
  readonly productCode: Locator;
  readonly availability: Locator;
  readonly price: Locator;
  readonly exTax: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartTotal: Locator;
}
