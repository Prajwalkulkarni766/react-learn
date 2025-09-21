import { render, screen, fireEvent } from "@testing-library/react";
import TestingCounter from "./TestingCounter";

test('increment on click', () => {
  render(<TestingCounter />);
  const btn = screen.getByRole('button', { name: "increment" });
  fireEvent.click(btn);
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
})

test("decrements on click", () => {
  render(<TestingCounter />);

  const decrementBtn = screen.getByRole("button", { name: "decrement" });

  fireEvent.click(decrementBtn);

  expect(screen.getByText("Count: -1")).toBeInTheDocument();
});
