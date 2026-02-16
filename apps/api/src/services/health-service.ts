import type { HealthResponse } from "@soundscope/contracts";

import { HealthRepository } from "../repositories/health-repository.js";

export class HealthService {
  constructor(private readonly repository: HealthRepository = new HealthRepository()) {}

  getHealth(): HealthResponse {
    const snapshot = this.repository.readSnapshot();

    return {
      status: "ok",
      uptimeSeconds: snapshot.uptimeSeconds,
      service: "soundscope-api",
      timestamp: snapshot.timestamp
    };
  }
}
