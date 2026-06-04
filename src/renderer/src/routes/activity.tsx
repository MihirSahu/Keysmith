import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useActivity, useClearActivity } from "../hooks/use-keysmith";

export function ActivityPage() {
  const activity = useActivity();
  const clearActivity = useClearActivity();
  const rows = activity.data ?? [];

  return (
    <Page
      eyebrow="Trust surface"
      title="Activity"
      actions={
        <Button disabled={clearActivity.isPending} onClick={() => clearActivity.mutate()}>
          Clear log
        </Button>
      }
    >
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          {rows.length > 0 ? (
            rows.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-[120px_1fr_140px] border-t border-hairline py-4"
              >
                <div className="font-mono text-sm text-muted">{entry.time}</div>
                <div className="font-semibold">{entry.title}</div>
                <div
                  className={
                    entry.kind === "destructive"
                      ? "font-semibold text-danger"
                      : entry.kind === "device" || entry.kind === "read"
                        ? "font-semibold text-good"
                        : "font-semibold text-white"
                  }
                >
                  {entry.kind}
                </div>
              </div>
            ))
          ) : (
            <div className="flex min-h-[320px] items-center justify-center text-center">
              <div>
                <div className="text-xl font-semibold">No activity yet</div>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                  Device reads and sensitive operations will appear here.
                </p>
              </div>
            </div>
          )}
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Redaction policy
            </div>
            <div className="mt-5 text-3xl leading-tight">Never log secrets</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              PINs, OATH secrets, management keys, private keys, and raw APDU traffic
              are excluded by default.
            </p>
          </Card>
          <Card className="bg-gold text-ink">
            <div className="text-2xl leading-tight">Local transparency</div>
            <p className="mt-5 text-sm leading-6">
              A local activity log helps users trust what Keysmith did without
              telemetry.
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
