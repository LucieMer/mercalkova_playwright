import { Page, Locator } from "@playwright/test";

export class IphonePage {
  private readonly page: Page;
  private readonly url =
    "https://tredgate.com/eshop/index.php?route=product/product&product_id=40";

  readonly productName: Locator;
  readonly brand: Locator;
  readonly productCode: Locator;
  readonly availability: Locator;
  readonly price: Locator;
  readonly exTax: Locator;
  readonly addToWishlist: Locator;
  readonly compareProduct: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName = page.locator("//h1[text()='iPhone']");
    this.brand = page.locator("//li[a[text()='Apple']]");
    this.productCode = page.locator("//li[text()='Product Code: product 11']");
    this.availability = page.locator(
      "//li[starts-with(text(), 'Availability:')]",
    );
    this.price = page.locator(
      "#content > div:nth-child(1) > div.col-sm-4 > ul:nth-child(4) > li:nth-child(1)",
    );
    this.exTax = page.locator(
      "//li[starts-with(normalize-space(), 'Ex Tax:')]",
    );
    this.addToWishlist = page.locator(
      "#content > div:nth-child(1) > div.col-sm-4 > div.btn-group > button:nth-child(1)",
    );
    this.compareProduct = page.locator(
      "#content > div:nth-child(1) > div.col-sm-4 > div.btn-group > button:nth-child(2)",
    );
    this.quantityInput = page.locator("#input-quantity");
    this.addToCartButton = page.locator("#button-cart");
  }

  async open() {
    await this.page.goto(this.url);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
