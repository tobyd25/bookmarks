import { buildApp } from "./app.js";

const start = async () => {
	const fastify = await buildApp();
	fastify.listen(
		{
			port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
			host: process.env.HOST || "127.0.0.1",
		},
		(err, address) => {
			if (err) {
				fastify.log.error(err);
				process.exit(1);
			}
			fastify.log.info(`Listening on ${address}`);
		},
	);
	
	const shutdown = async (signal: string) => {
		fastify.log.info(`Received ${signal}, shutting down gracefully...`);
		await fastify.close();
		process.exit(0);
	};
	process.on("SIGTERM", () => shutdown("SIGTERM"));
	process.on("SIGINT", () => shutdown("SIGINT"));
}

start()

