export type HealthSnapshot = {
  uptimeSeconds: number;
  timestamp: string;
};

export class HealthRepository {
  readSnapshot(): HealthSnapshot {
    return {
      uptimeSeconds: process.uptime(),
      timestamp: new Date().toISOString()
    };
  }
}
