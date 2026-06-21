import { render, route } from "rwsdk/router";
import { defineApp } from "rwsdk/worker";

import { Document } from "@/app/document";
import { setCommonHeaders } from "@/app/headers";
import { BlogPostPage } from "@/app/pages/blog-post";
import { DesktopPage } from "@/app/pages/desktop";
import { SplashPage } from "@/app/pages/splash";

export type AppContext = Record<string, never>;

export default defineApp([
  setCommonHeaders(),
  render(Document, [
    route("/", SplashPage),
    route("/desktop", DesktopPage),
    route("/blog/:slug", BlogPostPage),
  ]),
]);
