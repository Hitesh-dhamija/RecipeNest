import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors());

app.use(express.json({ limit: "900kb" }));
app.use(express.urlencoded({ extended: true, limit: "900kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// routes

import userRoute from "./routes/user.route.js";
import recipeRoute from "./routes/recipe.route.js";
import commentRoute from "./routes/comment.route.js";
import reactionRoute from "./routes/reaction.route.js";

// routes declaration

app.use("/users/", userRoute);
app.use("/recipe/", recipeRoute);
app.use("/comments/", commentRoute);
app.use("/reactions/", reactionRoute);

export { app };
