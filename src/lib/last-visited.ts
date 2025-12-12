/**
 * Service to track and retrieve the last visited section
 * Uses localStorage for client-side persistence
 */

export interface LastVisitedSection {
  difficulty: string;
  sectionName: string;
  canonicalLink: string;
  timestamp: number;
}

const STORAGE_KEY = "bytePrep_lastVisitedSection";

/**
 * Save the last visited section
 */
export function saveLastVisitedSection(
  difficulty: string,
  sectionName: string,
  canonicalLink: string
): void {
  if (typeof window === "undefined") return;

  try {
    const data: LastVisitedSection = {
      difficulty,
      sectionName,
      canonicalLink,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving last visited section:", error);
  }
}

/**
 * Get the last visited section
 */
export function getLastVisitedSection(): LastVisitedSection | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const data = JSON.parse(stored) as LastVisitedSection;
    return data;
  } catch (error) {
    console.error("Error reading last visited section:", error);
    return null;
  }
}

/**
 * Clear the last visited section
 */
export function clearLastVisitedSection(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing last visited section:", error);
  }
}

