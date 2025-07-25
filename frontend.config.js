module.exports = {
    apps: [
      {
        name: "next-app",
        script: "npm",
        args: "start",
        cwd: "/app/frontend",
        watch: false,
        env: {
          NODE_ENV: "production"
        }
      }
    ]
  };