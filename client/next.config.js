const path = require("node:path");

module.exports = {
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.inpha.in" }],
        destination: "https://inpha.in/:path*",
        permanent: true,
      },
    ];
  },
};
