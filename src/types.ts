/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Exhibit {
  id: string;
  title: string;
  description: string;
  content: string;
  category: "evolution" | "frauds" | "transition" | "tragedies" | "inclusion";
  year?: string;
  image?: string;
  sources: string[];
}

export interface Room {
  id: string;
  title: string;
  description: string;
  exhibits: Exhibit[];
}
