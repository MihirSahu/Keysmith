import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function FingerprintsPage() {
  return (
    <Page
      eyebrow="Explore later"
      title="Fingerprints"
      actions={<Button disabled variant="primary">Add fingerprint</Button>}
    >
      <div className="grid flex-1 grid-cols-[1fr_378px] gap-6">
        <Card>
          <h2 className="text-2xl font-normal">Planned fingerprint workflows</h2>
          {[
            ["Enroll fingerprint", "Guide repeated touch captures on FIDO2 Bio keys"],
            ["Rename fingerprint", "Keep local labels separate from hardware secrets"],
            ["Delete fingerprint", "Confirm destructive changes before applying"],
          ].map(([name, label]) => (
            <div
              key={name}
              className="grid grid-cols-[40px_1fr_80px] items-center gap-4 border-t border-hairline py-5"
            >
              <div className="h-10 w-10 rounded-full border border-hairline bg-raised" />
              <div>
                <div className="font-semibold">{name}</div>
                <div className="text-sm text-muted">{label}</div>
              </div>
              <div className="font-semibold text-muted">Later</div>
            </div>
          ))}
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Enrollment
            </div>
            <div className="mt-5 text-3xl">Explore later</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Enrollment will be hidden on non-Bio keys and will show progress only
              while a real capture session is active.
            </p>
          </Card>
          <Card>
            <p className="text-sm leading-6 text-muted">
              FIDO2 reset removes passkeys and fingerprints. Hide this route on non-Bio
              keys.
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
