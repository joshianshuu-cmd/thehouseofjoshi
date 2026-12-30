import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import type { getRouter } from "@/router";
import { WalletProvider } from "./WalletProvider";

export function SiteApp({ router }: { router: ReturnType<typeof getRouter> }) {
  return (
    <QueryClientProvider client={router.options.context.queryClient}>
      <WalletProvider>
        <RouterProvider router={router} />
      </WalletProvider>
    </QueryClientProvider>
  );
}
