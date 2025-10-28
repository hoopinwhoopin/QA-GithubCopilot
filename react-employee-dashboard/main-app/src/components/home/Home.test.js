import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Home from "./Home";

describe("Home component", () => {
  test("renders welcome message", () => {
    render(<Home />);
    expect(screen.getByText(/welcome to the home page/i)).toBeInTheDocument();
  });

  test("shows message after button click", () => {
    render(<Home />);
    const button = screen.getByText(/click me/i);
    fireEvent.click(button);
    expect(screen.getByText(/you clicked the button/i)).toBeInTheDocument();
  });
});
