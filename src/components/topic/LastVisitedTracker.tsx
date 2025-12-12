"use client";

import { useEffect } from "react";
import { saveLastVisitedSection } from "@/lib/last-visited";

interface LastVisitedTrackerProps {
  difficulty: string;
  sectionName: string;
  canonicalLink: string;
}

/**
 * Client component to track the last visited section
 * This runs on the client side to save to localStorage
 */
export function LastVisitedTracker({
  difficulty,
  sectionName,
  canonicalLink,
}: LastVisitedTrackerProps) {
  useEffect(() => {
    saveLastVisitedSection(difficulty, sectionName, canonicalLink);
  }, [difficulty, sectionName, canonicalLink]);

  return null;
}

