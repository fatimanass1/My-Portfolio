import "server-only";
import { ApiError } from "@/lib/server/http";
import { finderSchema, newStarSchema, type Finder, type LitStar, type Sky } from "../schemas/star.schema";
import { explorersRepository } from "./explorers.repository";

/** BUSINESS LOGIC for the secret-room sky. */
const SKY_SIZE = 60;
const STARS_PER_DAY = 2;
/** New finders one visitor (IP) can register per day — blocks scripts that would inflate the count. */
const FINDERS_PER_DAY = 10;

/** A random spot in the upper part of the sky (percent of the screen). */
const randomSpot = () => ({
  x: Math.round((6 + Math.random() * 74) * 10) / 10,
  y: Math.round((6 + Math.random() * 34) * 10) / 10,
});

export const explorersService = {
  async sky(): Promise<Sky> {
    // `total` = everyone who found the room (not only those who lit a star)
    const [stars, total] = await Promise.all([
      explorersRepository.latest(SKY_SIZE),
      explorersRepository.countFinders(),
    ]);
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

  /** Registers a visitor who found the room (idempotent per browser) and tells them their place. */
  async found(input: unknown, ipHash: string): Promise<Finder> {
    const { id } = finderSchema.parse(input);

    let number = await explorersRepository.finderNumber(id);
    if (number === null) {
      const since = new Date(Date.now() - 24 * 60 * 60_000).toISOString();
      if ((await explorersRepository.countRecentFindersByVisitor(ipHash, since)) >= FINDERS_PER_DAY) {
        throw new ApiError(429, "rate_limited", "Too many new explorers from one place today");
      }
      number = await explorersRepository.insertFinder(id, ipHash);
    }

    return { number, total: Math.max(number, await explorersRepository.countFinders()) };
  },
};
