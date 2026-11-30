const https = require("https");

https.get("https://www.armsconsulting.in/assets/blog._slug-DvumKwVE.js", (res) => {
  let data = "";
  res.on("data", chunk => data += chunk);
  res.on("end", () => {
    const idx = data.indexOf("About the author");
    if (idx > 0) {
      console.log("Snippet 10000 chars before 'About the author':\n");
      console.log(data.substring(Math.max(0, idx - 10000), idx));
    }
  });
});
