import ft from "@gauts/reqly-js";

type Account = {
    email: string;
    id: string;
};

const account = await ft
    .get("https://api.example.com/accounts/123")
    .json<Account>();

console.log(account);
