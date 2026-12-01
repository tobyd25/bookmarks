import Fastify from "fastify";
import { AppError } from "./app-error.js";
import type { HTTPError } from "./types/http-error.js";

export const buildApp = () => {
	const fastify = Fastify({ logger: true });
	
	fastify.setErrorHandler((error: Error, request, reply) => {
		if (error instanceof AppError) {
			if (error.statusCode >= 400 && error.statusCode < 500) {
				request.log.warn({
					err: error,
				});
			} else {
				request.log.error({
					err: error,
				});
			}
	
			return reply.status(error.statusCode).send({
				error: error.name,
				message: error.message,
				code: error.errorCode,
			});
		}
	
		const err = error as HTTPError;
	
		if (err.validation || err.statusCode === 400) {
			request.log.error({
				err: error,
			});
	
			return reply.status(400).send({
				error: "BadRequest",
				message: "Bad Request",
				code: "BAD_REQUEST",
			});
		}
	
		request.log.error(error);
	
		reply.status(500).send({
			error: "Internal Server Error",
			message: "An unexpected error occured",
		});
	});
	
	fastify.register(import("./database.js"));
	
	fastify.register(import("./modules/items/items.routes.js"));
	fastify.register(import("./modules/types/types.routes.js"));

	return fastify
} 