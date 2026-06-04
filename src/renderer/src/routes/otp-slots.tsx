import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function OtpSlotsPage() {
  return (
    <Page
      eyebrow="Explore later"
      title="OTP Slots"
      actions={
        <>
          <Button disabled>Swap slots</Button>
          <Button disabled variant="primary">Configure</Button>
        </>
      }
    >
      <div className="grid flex-1 grid-cols-[1fr_308px] gap-6">
        <div className="flex flex-col gap-6">
          <Card className="grid grid-cols-[104px_1fr_90px] items-center gap-6">
            <div className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-gold font-mono text-5xl text-ink">
              1
            </div>
            <div>
              <div className="text-3xl">Slot 1</div>
              <p className="mt-4 text-sm leading-6 text-muted">
                Inspect configured slot type and public metadata
                <br />
                Yubico OTP, static password, challenge-response, or HOTP
              </p>
            </div>
            <Button disabled>Edit</Button>
          </Card>
          <Card className="grid grid-cols-[104px_1fr_90px] items-center gap-6">
            <div className="flex h-[104px] w-[104px] items-center justify-center rounded-full bg-raised font-mono text-5xl">
              2
            </div>
            <div>
              <div className="text-3xl">Slot 2</div>
              <p className="mt-4 text-sm leading-6 text-muted">
                Configure or overwrite with confirmation
                <br />
                Include access-code and NFC behavior support where available
              </p>
            </div>
            <Button disabled variant="primary">Set up</Button>
          </Card>
        </div>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Overwrite warning
            </div>
            <div className="mt-5 text-3xl">Replace Slot 1?</div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Changing this slot may affect services that expect the current short-touch
              behavior.
            </p>
            <Button className="mt-5 w-full" disabled variant="danger">
              Overwrite slot
            </Button>
          </Card>
          <Card>
            <p className="whitespace-pre-line text-sm leading-6 text-muted">
              Supported types{"\n"}Yubico OTP{"\n"}Static password{"\n"}Challenge-response
              {"\n"}OATH HOTP{"\n"}NFC OTP behavior
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
