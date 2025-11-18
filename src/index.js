import server from "./app.setup.js";
import { getOrThrowKey } from "./config/config.js";
import { connectToDatabase } from "./common/db.js";

const PORT = getOrThrowKey("PORT");

const bootstrap = async () => {
  await connectToDatabase();
  server.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
  });
};

bootstrap();
