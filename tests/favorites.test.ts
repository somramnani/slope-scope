import { describe, expect, it } from "vitest";
import {
  readFavorites,
  writeFavorites,
  type StorageLike,
} from "../lib/favorites";

function storage(): StorageLike & { values: Map<string, string> } {
  const values = new Map<string, string>();
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

describe("favorites persistence", () => {
  it("persists distinct favorite ids", () => {
    const fakeStorage = storage();
    writeFavorites(fakeStorage, ["belleayre", "belleayre", "mountain-creek"]);
    expect(readFavorites(fakeStorage)).toEqual(["belleayre", "mountain-creek"]);
  });

  it("returns an empty list for invalid stored values", () => {
    const fakeStorage = storage();
    fakeStorage.setItem("slopescope-favorites", "not json");
    expect(readFavorites(fakeStorage)).toEqual([]);
  });
});
