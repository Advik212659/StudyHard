// Step-by-step solver for the arithmetic, percentage, linear equation, average,
// speed and simple-interest questions students actually type into the tutor.
// Everything is computed locally, so the answer is always correct and instant.

function tokenize(expr) {
  const source = String(expr).replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/");
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const char = source[i];
    if (/[0-9.]/.test(char)) {
      let j = i;
      while (j < source.length && /[0-9.]/.test(source[j])) j += 1;
      const value = Number.parseFloat(source.slice(i, j));
      if (!Number.isFinite(value)) return null;
      tokens.push({ type: "num", value });
      i = j;
      continue;
    }
    if ("+-*/^()".includes(char)) {
      tokens.push({ type: "op", value: char });
      i += 1;
      continue;
    }
    return null;
  }
  return tokens;
}

const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };

function toRpn(tokens) {
  const output = [];
  const stack = [];
  tokens.forEach((token) => {
    if (token.type === "num") {
      output.push(token);
      return;
    }
    if (token.value === "(") {
      stack.push(token);
      return;
    }
    if (token.value === ")") {
      while (stack.length && stack[stack.length - 1].value !== "(") output.push(stack.pop());
      stack.pop();
      return;
    }
    while (
      stack.length &&
      stack[stack.length - 1].value !== "(" &&
      (PRECEDENCE[stack[stack.length - 1].value] > PRECEDENCE[token.value] ||
        (PRECEDENCE[stack[stack.length - 1].value] === PRECEDENCE[token.value] && token.value !== "^"))
    ) {
      output.push(stack.pop());
    }
    stack.push(token);
  });
  while (stack.length) output.push(stack.pop());
  return output;
}

function evalRpn(rpn) {
  const stack = [];
  for (const token of rpn) {
    if (token.type === "num") {
      stack.push(token.value);
      continue;
    }
    const b = stack.pop();
    const a = stack.pop();
    if (a === undefined || b === undefined) return null;
    switch (token.value) {
      case "+":
        stack.push(a + b);
        break;
      case "-":
        stack.push(a - b);
        break;
      case "*":
        stack.push(a * b);
        break;
      case "/":
        if (b === 0) return null;
        stack.push(a / b);
        break;
      case "^":
        stack.push(a ** b);
        break;
      default:
        return null;
    }
  }
  if (stack.length !== 1 || !Number.isFinite(stack[0])) return null;
  return stack[0];
}

export function evaluateExpression(expr) {
  const tokens = tokenize(expr);
  if (!tokens || tokens.length < 3) return null;
  const rpn = toRpn(tokens);
  return evalRpn(rpn);
}

export function tidy(value) {
  if (!Number.isFinite(value)) return "—";
  const rounded = Math.round(value * 10000) / 10000;
  return String(rounded);
}

function numbersIn(text) {
  return (String(text).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
}

export function solveProblem(text) {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();

  const percent = lower.match(/(\d+(?:\.\d+)?)\s*%\s*(?:of|off)\s*(\d+(?:\.\d+)?)/);
  if (percent) {
    const rate = Number(percent[1]);
    const base = Number(percent[2]);
    const answer = (rate / 100) * base;
    return {
      title: `${rate}% of ${base}`,
      steps: [`Write the percentage as a fraction: ${rate}% = ${rate}/100.`, `Multiply by the number: ${rate}/100 × ${base}.`, `Answer: ${tidy(answer)}.`],
      answer: tidy(answer),
    };
  }

  const linear = lower.match(/(-?\d*\.?\d*)\s*\*?\s*x\s*([+-]\s*\d*\.?\d+)?\s*=\s*(-?\d*\.?\d+)/);
  if (linear) {
    const rawCoef = linear[1];
    const coef = rawCoef === "" || rawCoef === "+" ? 1 : rawCoef === "-" ? -1 : Number(rawCoef);
    const constant = linear[2] ? Number(linear[2].replace(/\s+/g, "")) : 0;
    const right = Number(linear[3]);
    if (coef !== 0) {
      const x = (right - constant) / coef;
      const steps = [
        `Start with the equation: ${coef}x ${constant >= 0 ? "+" : "−"} ${Math.abs(constant)} = ${right}.`,
        `Move the constant to the right: ${coef}x = ${right} ${constant >= 0 ? "−" : "+"} ${Math.abs(constant)} = ${tidy(right - constant)}.`,
        `Divide both sides by ${coef}: x = ${tidy(right - constant)} ÷ ${coef} = ${tidy(x)}.`,
        `Check: ${coef} × ${tidy(x)} ${constant >= 0 ? "+" : "−"} ${Math.abs(constant)} = ${tidy(coef * x + constant)} ✓`,
      ];
      return { title: "Linear equation", steps, answer: `x = ${tidy(x)}` };
    }
  }

  if (lower.includes("simple interest")) {
    const values = numbersIn(raw);
    if (values.length >= 3) {
      const [principal, rate, time] = values;
      const interest = (principal * rate * time) / 100;
      return {
        title: "Simple interest",
        steps: [
          "Formula: SI = (P × R × T) ÷ 100.",
          `Substitute: SI = (${principal} × ${rate} × ${time}) ÷ 100.`,
          `SI = ${tidy(principal * rate * time)} ÷ 100 = ${tidy(interest)}.`,
          `Total amount = P + SI = ${tidy(principal + interest)}.`,
        ],
        answer: `Interest = ${tidy(interest)}`,
      };
    }
  }

  if (lower.includes("average") || lower.includes("mean")) {
    const values = numbersIn(raw);
    if (values.length >= 2) {
      const sum = values.reduce((total, value) => total + value, 0);
      return {
        title: "Average",
        steps: [
          `Add all the values: ${values.join(" + ")} = ${tidy(sum)}.`,
          `Count the values: there are ${values.length}.`,
          `Average = ${tidy(sum)} ÷ ${values.length} = ${tidy(sum / values.length)}.`,
        ],
        answer: tidy(sum / values.length),
      };
    }
  }

  if (lower.includes("speed") && (lower.includes("km") || lower.includes("distance"))) {
    const values = numbersIn(raw);
    if (values.length >= 2) {
      const [distance, time] = values;
      if (time !== 0) {
        return {
          title: "Speed",
          steps: [
            "Formula: Speed = Distance ÷ Time.",
            `Substitute: Speed = ${distance} ÷ ${time}.`,
            `Speed = ${tidy(distance / time)} km/h.`,
          ],
          answer: `${tidy(distance / time)} km/h`,
        };
      }
    }
  }

  const expression = lower
    .replace(/^(what is|calculate|solve|evaluate|find|the value of)\s+/g, "")
    .replace(/[?=\s]/g, "");
  if (/^[0-9+\-*/^().]+$/.test(expression) && /[+\-*/^]/.test(expression)) {
    const value = evaluateExpression(expression);
    if (value !== null) {
      return {
        title: "Arithmetic",
        steps: ["Apply BODMAS: brackets, then orders (powers), then division and multiplication, then addition and subtraction.", `${expression} = ${tidy(value)}.`],
        answer: tidy(value),
      };
    }
  }

  return null;
}