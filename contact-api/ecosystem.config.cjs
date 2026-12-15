module.exports = {
  apps: [
    {
      name: "art-club-contact-api",
      cwd: "/var/www/art-club/contact-api",
      script: "src/index.ts",
      interpreter: "node",
      node_args: "--import tsx",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
