"use strict";

const port = process.env.PION_PORT || "3000";

module.exports = {
  apps: [
    {
      name: "piondigital",
      script: "./node_modules/next/dist/bin/next",
      args: `start --hostname 127.0.0.1 --port ${port}`,
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
