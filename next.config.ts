import type { NextConfig } from "next";
import { API_URL } from "./src/shared/config/api";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "utfs.io" }],
  },
  // O navegador fala sempre com o próprio site. Assim, o cookie da sessão
  // pertence a este domínio e não é bloqueado como cookie de terceiros.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/:path*` }];
  },
};

export default nextConfig;
