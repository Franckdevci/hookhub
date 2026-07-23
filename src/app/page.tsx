import { Suspense } from "react";
import { allHooks } from "@/lib/hooks-data";
import HookGalleryPage from "@/components/HookGalleryPage";

export default function Home() {
  return (
    <Suspense>
      <HookGalleryPage hooks={allHooks} />
    </Suspense>
  );
}
