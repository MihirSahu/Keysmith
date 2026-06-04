import { Page } from "../components/page";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

export function AuthenticatorCodesPage() {
  return (
    <Page
      eyebrow="Explore later"
      title="Authenticator Codes"
      actions={
        <>
          <Button disabled>Import QR</Button>
          <Button disabled variant="primary">Add account</Button>
        </>
      }
    >
      <div className="grid flex-1 grid-cols-[1fr_268px] gap-6">
        <Card>
          {[
            ["List OATH accounts", "Read TOTP and HOTP credentials from the YubiKey"],
            ["Calculate codes", "Support timed, counter-based, and touch-required codes"],
            ["Import safely", "Add QR, manual, and Google transfer flows without logging secrets"],
          ].map(([title, copy]) => (
            <div
              key={title}
              className="grid grid-cols-[40px_1fr] items-center gap-4 border-t border-hairline py-5"
            >
              <div className="h-10 w-10 rounded-full bg-raised" />
              <div>
                <div className="font-semibold">{title}</div>
                <div className="text-sm text-muted">{copy}</div>
              </div>
            </div>
          ))}
        </Card>
        <div className="flex flex-col gap-6">
          <Card>
            <div className="text-xs font-semibold uppercase tracking-[0.04em] text-muted">
              Add credential
            </div>
            <div className="mt-5 text-4xl leading-tight">
              QR, manual secret, or Google transfer
            </div>
            <p className="mt-5 text-sm leading-6 text-muted">
              Capture issuer, account, OTP type, algorithm, digits, period, counter,
              and touch requirement.
            </p>
          </Card>
          <Card>
            <p className="whitespace-pre-line text-sm leading-6 text-muted">
              OATH password{"\n"}Set, change, remove, remember, and forget locally.
              {"\n"}Never log OATH secrets.
            </p>
          </Card>
        </div>
      </div>
    </Page>
  );
}
