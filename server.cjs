// Startup file for cPanel "Setup Node.js App" (Phusion Passenger).
// Passenger loads startup files with require(), which cannot load the ES module
// that Nuxt builds, so this file imports it instead. Passenger supplies the port.
// Upload the .output folder next to this file; no npm install is needed on the server.
import('./.output/server/index.mjs')
