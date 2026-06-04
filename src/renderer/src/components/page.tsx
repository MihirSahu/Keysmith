import type { PropsWithChildren, ReactNode } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface PageProps extends PropsWithChildren {
  eyebrow: string;
  title: string;
  actions?: ReactNode;
}

export function Page({ eyebrow, title, actions, children }: PageProps) {
  return (
    <div className="flex min-h-screen flex-col gap-6 p-12">
      <header className="flex min-h-[106px] items-start justify-between gap-6">
        <div>
          <Badge>{eyebrow}</Badge>
          <h1 className="mt-5 text-[52px] font-normal leading-none tracking-[-1.3px]">
            {title}
          </h1>
        </div>
        <div className="flex gap-3">{actions}</div>
      </header>
      {children}
    </div>
  );
}

export function RefreshButton({ onClick }: { onClick?: () => void }) {
  return (
    <Button variant="secondary" onClick={onClick}>
      Refresh
    </Button>
  );
}
