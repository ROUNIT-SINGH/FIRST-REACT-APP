*** Begin Patch
*** Add File: 2-create-react-comp/tailwind.config.js
+/** @type {import('tailwindcss').Config} */
+module.exports = {
+	content: [
+		'./src/**/*.{js,jsx,ts,tsx,mdx}',
+		'./public/index.html',
+	],
+	theme: {
+		extend: {},
+	},
+	plugins: [],
+};
+
*** End Patch