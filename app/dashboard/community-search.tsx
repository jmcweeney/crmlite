"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  searchCommunities,
  type Community,
} from "@/lib/mock-data";

type Result = Community & { distanceKm: number };

export function CommunitySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [view, setView] = useState<"list" | "map">("map");

  useEffect(() => {
    setResults(searchCommunities(""));
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setResults(searchCommunities(query));
  }

  function handleUseForReferral(c: Result) {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      "crmlite-selected-community",
      JSON.stringify({ id: c.id, name: c.name, city: c.city, state: c.state })
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          A4 — Proximity-based community search
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Search for nearby communities by name or city. Results are ordered by
          proximity and can be used when referring a lead (Epic C3).
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={handleSearch} className="flex flex-wrap items-center gap-2">
            <Input
              placeholder="Search by city, ZIP, address, or name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="max-w-xs"
            />
            <Button type="submit" variant="outline">
              Search
            </Button>
          </form>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>View</span>
            <div className="inline-flex gap-1 rounded-md border border-border bg-muted/40 p-0.5">
              <Button
                type="button"
                size="xs"
                variant={view === "list" ? "default" : "ghost"}
                onClick={() => setView("list")}
              >
                List
              </Button>
              <Button
                type="button"
                size="xs"
                variant={view === "map" ? "default" : "ghost"}
                onClick={() => setView("map")}
              >
                Map
              </Button>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {results.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No nearby communities found for this search. Try a different city,
              ZIP, or address.
            </p>
          ) : view === "list" ? (
            results.slice(0, 5).map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-2"
              >
                <div>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-muted-foreground text-xs">
                    {c.city}, {c.state} · ~{c.distanceKm.toFixed(1)} km
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleUseForReferral(c)}
                >
                  Use for referral
                </Button>
              </div>
            ))
          ) : (
            <div className="relative aspect-square w-full overflow-hidden rounded-md border border-border">
              <Image
                src="/cc-map-placeholder.png"
                alt="Map placeholder for Classical Conversations communities"
                fill
                className="object-cover"
                priority
              />
              <div className="pointer-events-none absolute left-3 top-2 z-10 rounded bg-background/80 px-1 text-xs font-medium text-muted-foreground">
                Map view (placeholder)
              </div>
              {/* Optional: basic pin overlay showing closest community */}
              {results[0] && (
                <button
                  type="button"
                  className="absolute right-4 bottom-4 flex -translate-y-1/2 flex-col rounded-full bg-primary px-2 py-1 text-left text-[10px] text-primary-foreground shadow-sm"
                  onClick={() => handleUseForReferral(results[0])}
                >
                  <span className="font-medium max-w-[140px] truncate">
                    {results[0].name}
                  </span>
                  <span className="opacity-80">
                    ~{results[0].distanceKm.toFixed(1)} km
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

