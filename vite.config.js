import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : "";
const seo = {
  name: "practice-metadata",
  transformIndexHtml(html) {
    if (!origin) return html;
    return {html, tags:[
      {tag:"link",attrs:{rel:"canonical",href:origin+"/"}},
      {tag:"meta",attrs:{property:"og:url",content:origin+"/"}},
      {tag:"meta",attrs:{property:"og:image",content:origin+"/images/portrait.webp"}}
    ]};
  },
  generateBundle(){
    const emit = (fileName, source) => this.emitFile({type:"asset",fileName,source});
    emit("robots.txt","User-agent: *\nAllow: /\n"+(origin ? "Sitemap: "+origin+"/sitemap.xml\n" : ""));
    if(origin) emit("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${origin}/</loc></url></urlset>`);
  }
};
export default defineConfig({plugins:[react(),seo]});
