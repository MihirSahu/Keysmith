import type { ActivityEntry } from "../../shared/types";

class ActivityService {
  private entries: ActivityEntry[] = [
    {
      id: "boot",
      time: "local",
      title: "Keysmith started",
      kind: "device",
    },
  ];

  list(): ActivityEntry[] {
    return this.entries;
  }

  add(title: string, kind: ActivityEntry["kind"]): void {
    this.entries = [
      {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        title,
        kind,
      },
      ...this.entries,
    ].slice(0, 100);
  }

  clear(): void {
    this.entries = [];
  }
}

export const activityService = new ActivityService();
