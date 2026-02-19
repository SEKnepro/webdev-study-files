import { render, screen } from "@testing-library/react";
import { PlaylistsInfoPage } from "./PlaylistsInfoPage";
import { PLAYLISTS } from "../../data";
import { MemoryRouter, Route, Routes } from "react-router-dom";

describe("PlaylistsInfoPage", () => {
  it("should display default text when no playlist is available", () => {
    render(
      <MemoryRouter
        initialEntries={["/playlists/invalid-id"]}
        future={{ v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/playlists/:playlistId" element={<PlaylistsInfoPage />} />
        </Routes>
      </MemoryRouter>
    );
    
    expect(screen.getByTestId("empty-playlist-message")).toBeInTheDocument();
  });

  it("should display correct playlist data when playlist exists", () => {
    const testPlaylist = PLAYLISTS[0]; // Убедитесь, что это валидный плейлист
    render(
      <MemoryRouter
        initialEntries={[`/playlists/${testPlaylist.id}`]}
        future={{ v7_relativeSplatPath: true }}
      >
        <Routes>
          <Route path="/playlists/:playlistId" element={<PlaylistsInfoPage />} />
        </Routes>
      </MemoryRouter>
    );
    
    expect(screen.getByTestId("playlist-genre")).toBeInTheDocument();
    expect(screen.getByTestId("playlist-name")).toBeInTheDocument();
    expect(screen.getByTestId("songs-list")).toBeInTheDocument();
  });
});