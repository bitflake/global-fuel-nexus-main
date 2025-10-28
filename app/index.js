const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const cors = require("cors");
const nodemailer = require("nodemailer");
const app = express();
const fs = require("fs");

const emailStaffRequest = fs.readFileSync("./emailStaffRequest.html", "utf8");

let transporter = nodemailer.createTransport({
  host: "mail.ajberic-associates.com",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: "mail@ajberic-associates.com",
    pass: "Berics!!247",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

app.use(cors());

// app.options(function (req, res, next) {
// res.setHeader("Access-Control-Allow-Origin", "*");
// res.setHeader(
//   "Access-Control-Allow-Methods",
//   "GET, POST, OPTIONS, PUT, PATCH, DELETE"
// );
// res.setHeader("Access-Control-Allow-Headers", "Content-Type");
// next();
// });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up multer for file upload
const storage = multer.memoryStorage(); // Store file in memory (change if needed)
const upload = multer({ storage: storage });

app.post("/contact-us", (req, res) => {
  try {
    const formData = req.body; // Get text fields
    // const file = req.file;

    const response = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      practiceArea: formData.practiceArea,
      message: formData.message,
    };

    // console.log("Received Data:", response);
    let mailOptions = {
      from: '"A&J Beric Associates" <info@ajberic-associates.com>', //
      to: "info@ajberic-associates.com", // list of
      subject: "New Contact Request", // Subject line
      text: "Rich Text", // plain text body
      html: emailStaffRequest
        .replace("{{name}}", formData.name)
        .replace("{{email}}", formData.email)
        .replace("{{phone}}", formData.phone)
        .replace("{{practiceArea}}", formData.practiceArea)
        .replace("{{message}}", formData.message),
    };
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log(error);
        res.render("contact", { msg: "Email Error" });
      }
      console.log("Message sent: %s", info.messageId);
      // console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

      // res.render("contact", {
      //   msg: "Thanks for contacting us, You would hear from us.",
      // });
    });

    return res.status(200).json({
      message: "Message Sent Successfully, We will contact you shortly !",
      data: null,
      success: true,
    });
  } catch (error) {
    console.error("Error processing form:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server listening to port ${PORT}`);
});
