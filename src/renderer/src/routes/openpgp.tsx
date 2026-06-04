import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function OpenPgpPage() {
  return (
    <Page
      eyebrow="Explore later"
      title="OpenPGP"
      actions={<Button disabled variant="primary">Change touch policy</Button>}
    >
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          <h2 className="text-2xl font-normal">Key slots</h2>
          {[
            ["Signature", "Read key metadata and touch policy", "Planned"],
            ["Encryption", "Inspect slot state and certificate links", "Planned"],
            ["Authentication", "Manage policy and reset workflows", "Planned"],
          ].map(([slot, detail, state]) => (
            <div
              key={slot}
              className="grid grid-cols-[170px_1fr_80px] border-t border-hairline py-6"
            >
              <div className="font-semibold">{slot}</div>
              <div className="text-sm text-muted">{detail}</div>
              <div className="font-semibold text-muted">
                {state}
              </div>
            </div>
          ))}
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Status
            </div>
            <div className="mt-5 text-3xl leading-tight">Advanced route</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              OpenPGP stays later because the MVP is focused on passkeys and device
              inspection.
            </p>
          </Card>
          <Card>
            <p className="whitespace-pre-line text-sm leading-6 text-muted">
              Planned actions{"\n"}View key metadata{"\n"}Change touch policy{"\n"}Reset OpenPGP
              {"\n"}Preview ykman commands
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
