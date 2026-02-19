import { render, screen, fireEvent } from "@testing-library/react";
import { UsersPage } from "./UsersPage";
import { MemoryRouter } from "react-router-dom";

describe("UsersPage", () => {
  it("should filter users by name", async () => {
    render(
      <MemoryRouter initialEntries={["/users"]}>
        <UsersPage />
      </MemoryRouter>
    );
    
    const nameInput = screen.getByTestId("user-search-input");
    fireEvent.change(nameInput, { target: { value: "Ruby" } });
    
    expect(await screen.findByText("Ruby Koch")).toBeInTheDocument();
  });
});