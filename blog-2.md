# How `Pick` and `Omit` Utility Types Keep Code DRY in TypeScript

## Introduction

TypeScript provides many utility types that help developers write clean and reusable code. Two very useful utility types are 'Pick' and 'Omit'. They help create smaller versions or “slices” of a large interface without rewriting code. This reduces duplication and keeps the code DRY, which means “Don’t Repeat Yourself.”

---

## What is `Pick`?

'Pick' is used to select specific properties from an existing interface.

### Syntax

```ts
Pick<Type, Keys>
```

### Example of `Pick`

```ts
interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}
type UserProfile = Pick<User, "id" | "name" | "email">;
```

Here, UserProfile only contains: id, name, email. The password field is removed automatically.

---

## What is `Omit`?

Omit is used to remove specific properties from an interface.

### Syntax

```ts
Omit<Type, Keys>
```

### Example of `Omit`

```ts
interface User {
    id: number;
    name: string;
    email: string;
    password: string;
}
type PublicUser = Omit<User, "password">;
```

Here, PublicUser contains all properties except password.

---

## Keeping Code DRY (Don’t Repeat Yourself)

The DRY principle means we should avoid writing the same code multiple times. Pick and Omit help follow DRY because: We reuse the master interface. We avoid rewriting properties. Changes automatically update related types. Code becomes cleaner and easier to maintain  

---

## Real Example

```ts
interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}
type ProductCard = Pick<Product, "name" | "price">;
type ProductWithoutStock = Omit<Product, "stock">;
```

Here: ProductCard only uses needed fields. ProductWithoutStock removes unnecessary data. No duplicate interface writing is needed.

---

## Conclusion

`Pick` and `Omit` are powerful TypeScript utility types that help developers create smaller and specialized versions of a main interface. They prevent code duplication by reusing existing types instead of rewriting them. This keeps the code DRY (Don’t Repeat Yourself), cleaner, safer, and easier to maintain. Therefore, `Pick` and `Omit` are very useful tools in modern TypeScript development.