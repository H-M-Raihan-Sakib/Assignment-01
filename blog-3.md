# How Generics Help Build Reusable and Type-Safe Code in TypeScript

## Introduction

Generics are one of the most powerful features of TypeScript. They allow developers to create reusable functions, classes, and components that work with different data types while still keeping strong type safety. Without generics, developers often need to write the same logic multiple times for different types. Generics solve this problem by making code flexible and reusable.

---

## What are Generics?

Generics allow us to write code that can work with different data types without losing type information. A generic type is usually written using angle brackets `< >`.

### Example:

```ts
function identity<T>(value: T): T {
    return value;
}
```

Here, `T` is a generic type parameter. It represents any type passed into the function.

---

## Example of Generics

```ts
function identity<T>(value: T): T {
    return value;
}
console.log(identity<string>("Hello"));
console.log(identity<number>(100));
```

This same function works for both strings and numbers. TypeScript automatically keeps the correct type.

---

## Keeping Code Strictly Typed

Generics keep the original type information.

### Example:

```ts
function firstElement<T>(arr: T[]): T {
    return arr[0];
}
const num = firstElement([1, 2, 3]);
const str = firstElement(["a", "b", "c"]);
```

Here: 'num' becomes 'number'. 'str' becomes 'string'. TypeScript automatically understands the correct type. This keeps the code strictly typed and safe.

---

## Conclusion

Generics allow developers to build reusable and flexible code that works with different data types while still keeping strict type safety. Instead of writing separate functions or components for each type, developers can create one generic solution that adapts automatically. This reduces code duplication, improves maintainability, and makes TypeScript applications safer and more efficient.