import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function CertificatesPage() {
  return (
    <Page
      eyebrow="Explore later"
      title="Certificates"
      actions={
        <>
          <Button disabled>Generate CSR</Button>
          <Button disabled variant="primary">Import certificate</Button>
        </>
      }
    >
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          <div className="grid grid-cols-[190px_1fr_120px] text-xs font-semibold uppercase tracking-[0.04em] text-muted">
            <div>PIV slot</div>
            <div>Certificate</div>
            <div>State</div>
          </div>
          {[
            ["9A Authentication", "Read certificate subject, algorithm, and expiry", "Planned"],
            ["9C Signature", "Generate keys, CSRs, and import certificates", "Planned"],
            ["9D Key mgmt", "Inspect key metadata and certificate chain state", "Planned"],
            ["9E Card auth", "Manage card-authentication certificate workflows", "Planned"],
          ].map(([slot, certificate, state]) => (
            <div
              key={slot}
              className="grid grid-cols-[190px_1fr_120px] border-t border-hairline py-5"
            >
              <div className="font-semibold">{slot}</div>
              <div className="text-sm text-muted">{certificate}</div>
              <div className="font-semibold text-muted">
                {state}
              </div>
            </div>
          ))}
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Management key
            </div>
            <div className="mt-5 text-3xl">Explore later</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Keysmith will show algorithm, retry, and Protect with PIN state when PIV
              support is wired.
            </p>
            <Button className="mt-5" disabled variant="primary">
              Change management key
            </Button>
          </Card>
          <Card>
            <p className="whitespace-pre-line text-sm leading-6 text-muted">
              PIN and PUK{"\n"}Retry counts{"\n"}PUK unblock flow{"\n"}Management
              key rotation
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
