// Single source of truth for job openings shown on the Careers page.
// Leave the array empty when there are no vacancies - the page renders
// a friendly empty state automatically.

export type JobOpening = {
  id: string;
  title: string;
  /** Team or facility the role belongs to (e.g. "Gym", "Restaurant"). */
  department: string;
  /** Employment type shown as a badge (e.g. "Full-Time", "Part-Time"). */
  type: string;
  description: string;
  requirements: string[];
  /** Optional salary hint shown on the card (e.g. "NRs. 25,000+"). */
  salary?: string;
};

/**
 * Add openings here as the business hires. Example shape:
 *
 * {
 *   id: "gym-trainer",
 *   title: "Gym Trainer",
 *   department: "Gym",
 *   type: "Full-Time",
 *   description: "Guide members through safe, effective training sessions…",
 *   requirements: ["Licensed/certified trainer", "1+ years experience"],
 *   salary: "NRs. 25,000+",
 * },
 */
export const JOB_OPENINGS: JobOpening[] = [];
