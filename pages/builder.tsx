import { useEffect, useRef } from "react";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import "grapesjs-preset-webpage";

export default function BuilderPage() {
  const editorRef = useRef<any | null>(null);

  useEffect(() => {
    if (editorRef.current) return;

    const editor = grapesjs.init({
      container: "#gjs",
      height: "100vh",
      storageManager: false,
      plugins: ["gjs-preset-webpage"],
      pluginsOpts: {
        "gjs-preset-webpage": {},
      },
      canvas: {
        styles: [
          "https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css",
        ],
      },
    });

    editor.BlockManager.add("tailwind-button", {
      label: "Button (Tailwind)",
      category: "Tailwind Components",
      content: `<button class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Click me</button>`,
    });

    editor.BlockManager.add("tailwind-hero", {
      label: "Hero Section",
      category: "Tailwind Components",
      content: `
        <section class="bg-gray-100 py-20 text-center">
          <h1 class="text-4xl font-bold mb-4">Welcome to Our Site</h1>
          <p class="text-lg text-gray-600 mb-6">Build pages visually with Tailwind + GrapesJS</p>
          <button class="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">Get Started</button>
        </section>
      `,
    });

    editor.BlockManager.add("tailwind-cards", {
      label: "Card Grid",
      category: "Tailwind Components",
      content: `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-xl font-semibold mb-2">Card Title</h2>
            <p class="text-gray-600">Card content goes here...</p>
          </div>
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-xl font-semibold mb-2">Card Title</h2>
            <p class="text-gray-600">Card content goes here...</p>
          </div>
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-xl font-semibold mb-2">Card Title</h2>
            <p class="text-gray-600">Card content goes here...</p>
          </div>
        </div>
      `,
    });

    editor.Panels.addButton("options", {
      id: "save-page",
      className: "fa fa-save",
      label: "<b>Save</b>",
      command: async () => {
        const html = editor.getHtml();
        const css = editor.getCss();
        const components = editor.getComponents();

        await fetch("http://localhost:4000/pages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: "landing",
            title: "Landing Page",
            html,
            css,
            components,
          }),
        });

        alert("Saved to CMS!");
      },
      attributes: { title: "Save to CMS" },
    });

    editorRef.current = editor;
  }, []);

  return (
    <div style={{ height: "100vh" }}>
      <div id="gjs" style={{ height: "100vh" }} />
    </div>
  );
}
