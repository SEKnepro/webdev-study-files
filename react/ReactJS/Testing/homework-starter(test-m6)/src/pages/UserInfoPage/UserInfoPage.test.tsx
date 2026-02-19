import { render, screen } from "@testing-library/react";
import { UserInfoPage } from "./UserInfoPage";
import { USERS } from "../../data";
import { MemoryRouter, Route, Routes } from "react-router-dom";

describe("UserInfoPage", () => {
  it("should display default text when user is not found", () => {
    render(
      <MemoryRouter
        initialEntries={["/users/invalid-id"]}
        future={{ v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/users/:userId" element={<UserInfoPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByTestId("default-text")).toBeInTheDocument();
  });

  it("should display user data when user exists", () => {
    const testUser = USERS[0];
    render(
      <MemoryRouter
        initialEntries={[`/users/${testUser.id}`]}
        future={{ v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/users/:userId" element={<UserInfoPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByTestId("user-email")).toBeInTheDocument();
    expect(screen.getByTestId("user-fullname")).toBeInTheDocument();
    expect(screen.getByTestId("user-playlist-link")).toBeInTheDocument();
  });
});