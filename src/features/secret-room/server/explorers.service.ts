import "server-only";
import { ApiError } from "@/lib/server/http";
import { newStarSchema, type LitStar, type Sky } from "../schemas/star.schema";
import { explorersRepository } from "./explorers.repository";

/** BUSINESS LOGIC for the secret-room sky. */
const SKY_SIZE = 60;
const STARS_PER_DAY = 2;

/** A random spot in the upper part of the sky (percent of the screen). */
const randomSpot = () => ({
  x: Math.round((6 + Math.random() * 74) * 10) / 10,
  y: Math.round((6 + Math.random() * 34) * 10) / 10,
});

export const explorersService = {
  async sky(): Promise<Sky> {
    const [stars, total] = await Promise.all([explorersRepository.latest(SKY_SIZE), explorersRepository.count()]);
    return { stars, total };
  },

  async light(input: unknown, ipHash: string): Promise<LitStar> {
    const { name } = newStarSchema.parse(input);

    const since = new Date(Date.now() - 24 * 60 * 60_000).toISOString();
    if ((await explorersRepository.countRecentByVisitor(ipHash, since)) >= STARS_PER_DAY) {
      throw new ApiError(429, "rate_limited", "You already lit a star today");
    }

    const star = await explorersRepository.insert({ name, ...randomSpot(), ipHash });
    const number = await explorersRepository.count();
    return { star, number };
  },
};
