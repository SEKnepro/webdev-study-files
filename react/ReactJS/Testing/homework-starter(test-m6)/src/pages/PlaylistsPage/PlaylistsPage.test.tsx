import { render, screen, fireEvent } from "@testing-library/react";
import { PlaylistsPage } from "./PlaylistsPage";
import { MemoryRouter } from "react-router-dom";

describe("PlaylistsPage", () => {
  it("should filter playlists by genre", async () => {
    render(
      <MemoryRouter initialEntries={["/playlists"]}>
        <PlaylistsPage />
      </MemoryRouter>
    );
    
    const genreInput = screen.getByTestId("input-genre");
    fireEvent.change(genreInput, { target: { value: "rock" } });
    
    expect(await screen.findByText("Great Rock Hits")).toBeInTheDocument();
  });

  it("should filter playlists by name", async () => {
    render(
      <MemoryRouter initialEntries={["/playlists"]}>
        <PlaylistsPage />
      </MemoryRouter>
    );
    
    const nameInput = screen.getByTestId("input-name");
    fireEvent.change(nameInput, { target: { value: "rapp" } });
    
    expect(await screen.findByText("Gansta Rapp")).toBeInTheDocument();
  });
});