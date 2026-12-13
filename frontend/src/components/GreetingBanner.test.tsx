import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import GreetingBanner, { greetingFor } from "./GreetingBanner";

test("greetingFor picks the right time of day", () => {
  expect(greetingFor(2)).toBe("Burning the midnight oil");
  expect(greetingFor(9)).toBe("Good morning");
  expect(greetingFor(14)).toBe("Good afternoon");
  expect(greetingFor(20)).toBe("Good evening");
});

test("renders greeting and date", () => {
  render(<GreetingBanner now={new Date(2026, 11, 13, 9, 0)} />);
  expect(screen.getByText("Good morning")).toBeInTheDocument();
  expect(screen.getByText(/2026/)).toBeInTheDocument();
});
