---
title: "Bridging the Gap: Bits, Bytes, and Everything Nice"
description: Part 1 of a series connecting low-level computer systems topics to real-world software development.
slug: bridging-the-gap-bits-bytes-and-everything-nice
published: 2025-11-25
format: article
tags: [systems, engineering]
---

Originally published on [Medium](https://medium.com/@aa270/bridging-the-gap-bits-bytes-and-everything-nice-38f089573ac8).

This is the first article in a series aimed at demystifying core computer systems topics by showing how they can directly impact and enhance real-world software development. If you haven’t taken a low-level systems class yet, I hope this series motivates you to peek behind the abstraction of high-level languages like Python and JavaScript, and of our favourite web frameworks (React, anyone?), to understand the *why* behind how things work.

I’m writing this because just a year ago, I was the target audience. I was sitting in my Computer Organisation class, doing a false cost-benefit analysis between attending lectures and spending my time learning React and building a side project to help me stand out in the job market. This kind of college-as-vocational-program mindset has always been popular, and in my opinion, has grown significantly amid fear-mongering about AI replacing developer roles.

I joined a research lab at Rice for CS Education under Dr Schreib, proposing to develop a 1–1 interactive reference tool for the concepts in Computer Systems: A Programmer’s Perspective. We started by tackling a key point of student struggle — how x86–64 assembly works, and how it modifies the stack frame, registers, and heap instruction by instruction. I was motivated to take on this project not out of a huge affinity for low-level systems, but out of an understanding of the pressing need for better ways to teach these concepts. I struggled to understand caller and callee saved registers, compiler optimizations, and how function calls actually worked. Through creating this tool, I wanted to help future students gain more intuition so they could perform better in the class.

While building Memstep-ASM, however, my motivations changed. Through developing the tool and reengaging with low-level concepts outside of the stressful classroom environment, I began to gain a greater appreciation and curiosity for how these topics could help me **actually understand the code I was writing**, whether it was making connections to training parameters that I had learned from previous machine learning courses (BF16 vs. FP32), or researching WebAssembly and how to execute code in the browser efficiently. As the software development field continues to evolve, I think that whether or not agentic AI initiatives in industry pan out long-term, people who’ve taken the time to learn the fundamentals and foundational concepts will always be valuable. Abstractions and frameworks can rise and fall in popularity, but ultimately, a foundational understanding is what allows you to adapt to industry changes.

## How computers store numbers

What is a number?

Let’s say you write the following JavaScript code:

```js
let x = 42;
```

What does the computer actually understand from this high-level code? Your computer doesn’t store the abstract concept of 42, but rather, a **pattern of bits — 0s & 1s arranged in a particular ordering.**

![Eight bytes representing the JavaScript number 42, with 00101010 in the first byte and zeros in the rest](/writing-figures/bridging-the-gap/bytes-of-42.png "JavaScript stores 42 as eight bytes. The value sits in the first byte.")

> *Byte: A set of 8 consecutive bits*
>
> **Note:** JavaScript stores all numbers as 64-bit floats, which is why we are representing 42 with 8 bytes. Other languages handle this differently — C uses 32 bits for standard integers, Python allows arbitrary precision, and some languages distinguish between signed (positive/negative) and unsigned (positive only) types.

**Why does this equal 42?** Let’s focus on byte 1, the left-most byte, which contains the entirety of the value 42. All other bytes contain only 0 bits since 42 can be represented with just a single byte.

**Each bit position represents a power of 2.** This is similar to how our decimal (base-10) system works, where each digit represents ones, tens, hundreds, and so on, except in binary (base-2), each position represents 2⁰, 2¹, 2², and so on.

```
┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
│ Bit │  0  │  0  │  1  │  0  │  1  │  0  │  1  │  0  │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ 2^n │ 2^7 │ 2^6 │ 2^5 │ 2^4 │ 2^3 │ 2^2 │ 2^1 │ 2^0 │
├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
│ Val │ 128 │ 64  │ 32  │ 16  │  8  │  4  │  2  │  1  │
└─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
                    ✓           ✓           ✓
                   32    +      8     +     2    = 42
```

Reading from right to left, the bits at **positions 1, 3, and 5** are “on” (set to 1). Since position counting starts at 0, this means:

2¹ + 2³ + 2⁵ = 2 + 8 + 32 = **42**

For integers like 42, binary representation is relatively straightforward. The value you store is the value you get back, with no rounding errors. (There are complications with negative numbers and a concept called overflow, which we’ll cover later.) However, choosing how to represent decimal numbers can be tricky, and leads to some of the most puzzling programming errors and bugs that can show up in your console.

**Let’s dive into another JavaScript code example: Now, we’ll add two decimal numbers.**

```js
let x = 0.1;
let y = 0.2;
console.log(x + y == 0.3);
// Returns false???
```

Surprisingly, the equality comparison between 0.1 + 0.2 and 0.3 returns false. This outcome relates to the precision limits in storing decimal numbers under the hood.

```js
console.log(0.1 + 0.2); // Outputs 0.30000000000000004
```

In binary, the decimal value 0.1 is represented as 0.0001100110011…..

**It never terminates.** The sequence ‘1001’ repeats infinitely. To see why, let’s explore how binary fractions work.

**Binary Fractions: Powers of 2**

Just like decimal places represent powers of 10 (tenths, hundredths, thousandths), binary places to the right of the binary point represent negative powers of 2:

```
Position After Binary Point: 1     2     3     4     5     6     7     8
Power of 2:                   2⁻¹   2⁻²   2⁻³   2⁻⁴   2⁻⁵   2⁻⁶   2⁻⁷   2⁻⁸
Fraction:                     1/2   1/4   1/8  1/16  1/32  1/64 1/128 1/256
Decimal value:                0.5  0.25  0.125 0.0625 ...
```

Representing 0.1 in binary requires a sum of binary fractions that only approximates 0.1, since no finite sum can exactly equal it.

- 1/16 = 0.0625
- 1/16 + 1/32 = 0.0625 + 0.03125 = 0.09375
- 1/16 + 1/32 + 1/256 = 0.0625 + 0.03125 + 0.00390625 = 0.09765625

We can use more binary fractions to get closer to 0.1, but it will always be an approximation, not an exact value. The 1001 pattern repeats infinitely, requiring an infinite number of bits to represent 0.1 with perfect accuracy.

**The rounding error**

Your computer does not have an infinite number of bits to represent each number. JavaScript in particular uses 64 bits, so that infinitely repeating pattern has to be truncated. Cutting off the bits causes rounding errors.

The fraction 0.2 has the same issue of not being able to be represented in a finite number of bits. When we’re adding multiple numbers that have rounding errors, those errors compound, which is what causes us to get 0.30000000000000004 when we add 0.1 and 0.2.

This isn’t an isolated JavaScript bug, but a fundamental consequence of the imprecision of representing decimal numbers with the binary system.

**How we store floats: IEEE 754**

So, how does JavaScript store 0.1, 0.2, or any other decimal number in memory? Like most other programming languages, JavaScript uses the IEEE 754 Standard for Floating-Point Arithmetic. This is a universal standard for storing decimal numbers in a fixed number of bits, created in 1985 to reduce portability issues, so that a program that interacted with floating-point numbers written on one machine would produce the same results when run on another machine.

![IEEE 754 layout with a 1-bit sign, 11-bit exponent, and 52-bit mantissa](/writing-figures/bridging-the-gap/ieee-754-layout.png "A 64-bit IEEE 754 float uses 1 sign bit, 11 exponent bits, and 52 mantissa bits.")

**Components of IEEE 754:**

- Sign Bit (1 bit): Determines if the number is positive (0) or negative (1)
- Exponent (11 bits): Determines magnitude, scales the number by powers of two, similar to scientific notation.
- Mantissa/Fractional Component (52 bits): Determines precision, stores the number’s significant digits.

**0.1 and 0.2 represented in IEEE 754 Format, respectively:**

![IEEE 754 encodings of 0.1 and 0.2, showing the repeating binary mantissa](/writing-figures/bridging-the-gap/ieee-754-0-1-and-0-2.png "0.1 and 0.2 in IEEE 754 format. Both mantissas repeat and have to be truncated.")

## Real-World Consequences

Seemingly minor errors like rounding imprecision or overflow, a phenomenon where a number grows to a magnitude that is larger than can be represented in the number of bits allocated to it, can have devastating outcomes in real-world software development. This is particularly impactful in domains in which precision is critical, such as financial systems, real-time systems like avionics, and robotics.

### Example 1: Integer Overflow Error derails 1996 European Space Agency Satellite Launch

On June 4, 1996, the European Space Agency’s Ariane 5 rocket self-destructed 40 seconds after launch, destroying four scientific satellites, all caused by an integer overflow error in the guidance system. The software attempted to convert the rocket’s horizontal velocity from a 64-bit floating-point number to a 16-bit signed integer; however, a 16-bit signed integer can only store values from -32,768 to +32,767. Ariane 5 was faster than its predecessor, Ariane 4, and its velocity exceeded this maximum.

When the conversion failed, the system lacked exception handling and transmitted the raw overflow value to the main computer, which interpreted it as valid navigation data. The computer concluded that the rocket was off-course and initiated self-destruction. Although the same code functioned correctly on Ariane 4, it was not validated for Ariane 5’s higher velocities. A single unchecked type conversion resulted in the loss of $370 million in hardware.

### Example 2: Floating-Point Imprecision-induced Patriot Missile Failure kills 28 U.S. soldiers

On February 25, 1991, a U.S. Patriot missile battery in Dhahran, Saudi Arabia, failed to intercept an incoming Iraqi Scud missile. The Scud struck an Army barracks, killing 28 soldiers and injuring around 100 others. This wasn’t caused by any particular abrupt system failure, but floating-point precision drift accumulated over 100 hours of continuous operation.

The Patriot’s targeting system tracked time by querying the system clock, which returned tenths of a second as an integer. To convert this to seconds for trajectory calculations, the software multiplied by 1/10. But 1/10 in binary is 0.0001100110011…, as we covered earlier, and the system truncated this to fit a 24-bit register, introducing a drift of 0.000000095 seconds per calculation. Over 100 hours, these tiny errors compounded to 0.34 seconds, causing the predicted missile location to be off by a factor of over 500 meters. The Patriot assumed the missile had passed because it was not visible within that range and never fired.

## Defensive Programming: How to account for Numerical Imprecision

Now that we’re aware of the insidious issues that can arise from minute details in how numbers are represented under the hood, how can we write better programs that avoid them?

The answer is defensive programming, a style of programming in which you preemptively assume and strategize for undetected faults in code and intermediate execution results, writing code that remains robust even when things don’t work exactly as expected.

For numeric types, this can look like applying different techniques for floating-point vs. integer numbers to catch and handle representation edge cases.

### Avoid Equality Comparisons between Floats — Use an appropriate epsilon error threshold

```js
// Bad
let amountOne = 1.1;
if (amountOne == 1.1) {...}

// Good
let amountTwo = 1.2;
let EPSILON = 1e-9;
if (Math.abs(amountTwo - 1.1) <= EPSILON) {...}
```

### Avoid accumulation errors like the plague

```c
// Bad -- accumulates error
double sum = 0.0;
for (int i = 0; i < 1000000; i++) {
    sum += 0.1;
}

// Good -- use compensated summation (Kahan algorithm)
double sum = 0.0, compensation = 0.0;
for (int i = 0; i < 1000000; i++) {
    double y = 0.1 - compensation;
    double t = sum + y;
    compensation = (t - sum) - y;
    sum = t;
}
```

### Write Explicit Checks for Value Validity before Arithmetic Operations

```java
public static int safeMultiply(int a, int b) {
    // Handle zero and one cases (no overflow possible)
    if (a == 0 || b == 0) return 0;
    if (a == 1) return b;
    if (b == 1) return a;

    // Both positive: check if a > MAX_VALUE / b
    if (a > 0 && b > 0 && a > Integer.MAX_VALUE / b) {
        throw new ArithmeticException("Multiplication overflow");
    }

    // Both negative: check if a < MAX_VALUE / b
    if (a < 0 && b < 0 && a < Integer.MAX_VALUE / b) {
        throw new ArithmeticException("Multiplication overflow");
    }

    // Mixed signs (result will be negative): check against MIN_VALUE
    if (a > 0 && b < 0 && b < Integer.MIN_VALUE / a) {
        throw new ArithmeticException("Multiplication underflow");
    }

    if (a < 0 && b > 0 && a < Integer.MIN_VALUE / b) {
        throw new ArithmeticException("Multiplication underflow");
    }

    return a * b;
}
```

### Use unlimited precision types like BigDecimal sparingly, but intelligently

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public static String calculatePrice(String priceStr, int quantity, String taxRate) {
    // Use BigDecimal for financial calculations to avoid floating point errors
    BigDecimal price = new BigDecimal(priceStr);
    BigDecimal qty = new BigDecimal(quantity);
    BigDecimal tax = new BigDecimal(taxRate);

    BigDecimal subtotal = price.multiply(qty);
    BigDecimal taxAmount = subtotal.multiply(tax);
    BigDecimal total = subtotal.add(taxAmount);

    // Round to 2 decimal places for currency
    return total.setScale(2, RoundingMode.HALF_UP).toString();
}
// calculatePrice("19.99", 3, "0.0825") returns "64.93"
// Without BigDecimal: 19.99 * 3 * 1.0825 = 64.92742499999999 (precision loss!)
```

## Not all Floats are Created Equal: BF16 Case Study

However, it’s essential to consider that sometimes, less precision is more. In software domains with greater room for error, such as deep learning training, it can sometimes be beneficial to trade precision for speed. IEEE 754’s 64-bit format prioritizes precision, but neural networks don’t need exact numbers. Gradient descent, an optimization algorithm that allows models like neural networks to learn from data, works even with noisy, imprecise calculations. This insight led engineers to create **BF16 (Brain Float 16)**, a format that sacrifices precision for performance.

BF16 is a 16-bit format developed by Google that represents a strategic trade-off between precision and performance.

BF16 retains the same 8-bit exponent as FP32, preserving the numerical range from 10⁻³⁸ to 10³⁸, but significantly reduces the mantissa from 23 to 7 bits. As a result, BF16 can represent the same magnitude of numbers as FP32, but with substantially less precision — approximately 2–3 significant decimal digits instead of 6–7.

### Why this works for machine learning

Neural networks function by making incremental parameter adjustments using gradient descent. The gradients do not require exact values; they only need to indicate the general direction for optimization. A mantissa or fractional component with 7 bits is sufficient for this purpose. The 8-bit exponent prevents overflow and underflow during training, while the reduced mantissa precision has minimal impact on model accuracy.

### The payoff

BF16 utilizes half the memory of FP32, requires half the memory bandwidth, and enables the development of simpler and faster hardware. Google’s TPUs, NVIDIA’s modern GPUs, and many AI accelerators now natively support BF16. As a result, models can be trained more rapidly with negligible loss in accuracy. This exemplifies systems thinking: by understanding the function of each bit, engineers determined that all 23 mantissa bits were unnecessary for neural networks. Reducing the mantissa by 16 bits resulted in double the throughput and significantly lower energy consumption, demonstrating the value of understanding bit-level representation.

Sometimes, concepts like bit representations can seem overly pedantic when taught in the classroom environment. However, understanding fundamentals like these can allow you to write robust code, understand cryptic errors, and optimize intelligently. In the rest of this series, we’ll go over even more systems topics that are crucial to growing as a programmer, including x86–64 assembly, caching, and multi-threading.
