module.exports = {
    apps: [
        {
            name: "trader-frontend",
            cwd: "/var/www/trader/nextjs-frontend",
            script: "pnpm",
            interpreter: "none",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3005,
            },
        },
    ],
};
