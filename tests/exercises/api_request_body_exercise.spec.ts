import { test } from "@playwright/test";
import { faker } from "@faker-js/faker";

test("POST Request with Faker Body", async ({ request }) => {
  const username =
    faker.internet.username() + faker.number.int({ max: 10_000_000 });
  const email = faker.internet.email();

  await request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/eshop/register",
    {
      data: {
        username,
        password: "123456",
        email: email,
      },
    },
  );
});
