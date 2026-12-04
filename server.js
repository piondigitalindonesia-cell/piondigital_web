const { createServer } = require("node:http");
const next = require("next");

const port = Number.parseInt(process.env.PORT || "3000", 10);
const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare()
	.then(() => {
		createServer((request, response) => handle(request, response)).listen(port, "0.0.0.0", () => {
			console.log(`Next.js server listening on port ${port}`);
		});
	})
	.catch((error) => {
		console.error("Failed to start Next.js server:", error);
		process.exit(1);
	});