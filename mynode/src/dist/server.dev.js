"use strict";

var _cors = _interopRequireDefault(require("cors"));

var _dotenv = _interopRequireDefault(require("dotenv"));

var _express = _interopRequireDefault(require("express"));

var _nodemailer = _interopRequireDefault(require("nodemailer"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

_dotenv["default"].config();

var app = (0, _express["default"])();
app.use((0, _cors["default"])({
  origin: 'http://localhost:5173'
})); //Localhost will be changed

app.use(_express["default"].json());
app.post('/api/contact', function _callee(req, res) {
  var _req$body, firstname, email, phone, message, transporter, mailOptions;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _req$body = req.body, firstname = _req$body.firstname, email = _req$body.email, phone = _req$body.phone, message = _req$body.message;
          _context.prev = 1;
          transporter = _nodemailer["default"].createTransport({
            service: 'gmail',
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS
            }
          });
          mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: 'Lets Connect',
            html: "\n        <h2>Contact Form-Submission</h2>\n        <p><strong>First Name:</strong> ".concat(firstname, "</p>\n        <p><strong>Email:</strong> ").concat(email, "</p>\n        <p><strong>Phone:</strong> ").concat(phone, "</p>\n        <p><strong>Message:</strong><br>").concat(message, "</p>\n      ")
          };
          _context.next = 6;
          return regeneratorRuntime.awrap(transporter.sendMail(mailOptions));

        case 6:
          res.status(200).json({
            message: 'Message sent successfully!'
          });
          _context.next = 13;
          break;

        case 9:
          _context.prev = 9;
          _context.t0 = _context["catch"](1);
          console.error('Email Error:', _context.t0);
          res.status(500).json({
            error: 'Failed to send message'
          });

        case 13:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[1, 9]]);
});
app.post('/api/subscribe', function _callee2(req, res) {
  var email, transporter, mailOptions;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          email = req.body.email;
          _context2.prev = 1;
          transporter = _nodemailer["default"].createTransport({
            service: 'gmail',
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS
            }
          });
          mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: 'New Question from User',
            html: "\n        <p><strong>User wants to ask a Question:</strong></p>\n        <p>Email: ".concat(email, "</p>\n      ")
          };
          _context2.next = 6;
          return regeneratorRuntime.awrap(transporter.sendMail(mailOptions));

        case 6:
          res.status(200).json({
            message: 'Email sent successfully!'
          });
          _context2.next = 13;
          break;

        case 9:
          _context2.prev = 9;
          _context2.t0 = _context2["catch"](1);
          console.error('Error sending email:', _context2.t0);
          res.status(500).json({
            error: 'Failed to send email'
          });

        case 13:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[1, 9]]);
});
var PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
  return console.log("Server running on port ".concat(PORT));
}); // export default app;
//# sourceMappingURL=server.dev.js.map
