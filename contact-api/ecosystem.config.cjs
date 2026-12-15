module.exports = {
  apps: [
    {
      name: "trader-contact-api",
      cwd: "/var/www/trader/contact-api",
      script: "src/index.ts",
      interpreter: "node",
      node_args: "--import tsx",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
