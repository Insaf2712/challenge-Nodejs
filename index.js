import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/test", (req, res) => {
  res.send("Server is working!");
});

app.get("/", (req, res) => {
  console.log("Serving Home Page");
  const filePath = path.join(__dirname, "views", "home.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(err.status).end();
    }
  });
});

app.get("/about", (req, res) => {
  console.log("Serving About Page");
  const filePath = path.join(__dirname, "views", "about.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(err.status).end();
    }
  });
});

app.get("/contact", (req, res) => {
  console.log("Serving Contact Page");
  const filePath = path.join(__dirname, "views", "contact.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(err.status).end();
    }
  });
});

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Contact form submission received:", { name, email, message });
  res.send(
    '<h1>Thank you!</h1><p>Your message has been received.</p><p><a href="/">Back to Home</a></p>',
  );
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
