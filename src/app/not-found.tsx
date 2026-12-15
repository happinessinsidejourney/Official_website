import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <PageHeader
        eyebrow="404"
        title="Lost on the trail"
        subtitle="The page you're looking for has wandered off. Let's get you back on the journey."
      />
      <div className="container-wide py-16 text-center">
        <Link href="/" className="btn-primary">Return home</Link>
      </div>
    </SiteShell>
  );
}
