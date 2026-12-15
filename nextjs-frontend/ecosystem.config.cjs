module.exports = {
    apps: [
        {
            name: "art-club-frontend",
            cwd: "/var/www/art-club/nextjs-frontend",
            script: "pnpm",
            interpreter: "none",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3006,
            },
        },
    ],
};
