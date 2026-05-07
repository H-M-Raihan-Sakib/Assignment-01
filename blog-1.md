# Why `any` Is Called a “Type Safety Hole” and Why `unknown` Is Safer in TypeScript

## Introduction

TypeScript helps developers write safer code by checking data types before the program runs. This feature is called **type safety**. In TypeScript, 'any' and 'unknown' are used for uncertain or unknown data. Although both can store any kind of value, they work differently. The 'any' type removes TypeScript’s safety system, so it is called a “type safety hole.” On the other hand, 'unknown' is safer because it forces developers to check the type before using the value.

---

## Why `any` Is Called a “Type Safety Hole”

The 'any' type tells TypeScript not to check the variable type. This means developers can do anything with the variable, even if it is wrong.

```ts
let value: any = 10;
value.toUpperCase(); // No TypeScript error
```

Here, 'value' is a number, but 'toUpperCase()' is a string method. TypeScript does not show any error because the variable type is 'any'. When the code runs, it gives an error. This is why 'any' is dangerous. It can create runtime errors and make code unsafe.

---

## Why `unknown` Is Safer

The 'unknown' type can also store any value, but TypeScript does not allow unsafe operations directly.

```ts
let value: unknown = "Hello";
value.toUpperCase(); // Error
```

TypeScript gives an error because it does not know if 'value' is really a string. Before using the value, we must check its type.

```ts
let value: unknown = "Hello";
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```

Now the code is safe because TypeScript knows the value is a string inside the 'if' block.

---

## What Is Type Narrowing?

Type narrowing means checking a variable type and changing it from a general type to a specific type.

### Example of Type Narrowing

```ts
function print(input: unknown) {
    if (typeof input === "string") {
        return input.toUpperCase();
    }
}
```

At first, input is unknown. After checking with 'typeof', TypeScript understands that input is a string. This process is called **type narrowing**.

---

## Conclusion

'any' is called a “type safety hole” because it removes TypeScript’s safety system and may cause runtime errors. 'unknown' is safer because it forces developers to check the type before using the value. Type narrowing helps TypeScript safely identify the correct type. Therefore, 'unknown' is the better choice for handling unpredictable data.