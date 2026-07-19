const express = require('express');
const rateLimit = require('express-rate-limit');
axios = require('axios');
const { body, validationResult } = require('express-validator');
const validator = require('validator');
const sanitizeHtml = require('sanitize-html');
const helmet = require('helmet');

const app = express();

const path = require('path');
const fs = require('fs');


app.use(express.static(path.join(__dirname, 'crossFile')));
app.use(express.json());

// Use helmet to set the Referrer-Policy header
app.use(helmet.referrerPolicy({ policy: 'no-referrer' }));

const partials = require('express-partials')
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'pages'));
app.use(express.static(path.join(__dirname, 'pageExtras')));
app.use(partials())

app.get('/privacy-policy', (req, res) => {
  res.render('0 - privacy');
});

app.get('/', (req, res) => {
  res.render('1 - home');
});

// Branding Pages
app.get('/full-spectrum-branding', (req, res) => {
  res.render('2 - fullBranding/full');
});
app.get('/brand-identity', (req, res) => {
  res.render('2 - fullBranding/identityActivation');
});
app.get('/brand-strategy', (req, res) => {
  res.render('2 - fullBranding/insightsAndImpact');
});
app.get('/identity-design', (req, res) => {
  res.render('2 - fullBranding/identity');
});
app.get('/brand-management', (req, res) => {
  res.render('2 - fullBranding/thriveAndEvolve');
});
app.get('/brand-naming', (req, res) => {
  res.render('2 - fullBranding/naming');
});

app.get('/personal-branding', (req, res) => {
  res.render('4 - auditBranding/personal');
});

// Our Team Pages
app.get('/about/team', (req, res) => {
  res.render('5 - about/team');
});
app.get('/about/contact', (req, res) => {
  res.render('5 - about/contact');
});

// Survey Pages
app.get('/brand-assessment', (req, res) => {
  res.render('10 - survey/brand');
});
app.get('/brand-audit', (req, res) => {
  res.render('10 - survey/brandIntro');
});
app.get('/survey/employee', (req, res) => {
  res.render('10 - survey/employee');
});
app.get('/survey/employer-branding', (req, res) => {
  res.render('10 - survey/employerBranding');
});



// Additional Pages
app.get('/thankYou', (req, res) => {
  res.render('0 - additional/thankYou');
});



app.get('/BingSiteAuth.xml', (req, res) => {
  res.sendFile(path.join(__dirname, 'BingSiteAuth.xml'));
});
app.get('/sitemap.xml', (req, res) => {
  res.sendFile(path.join(__dirname, 'sitemap.xml'));
});
app.get('/google65e51b403aaf38d4.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'google65e51b403aaf38d4.html'));
});


////////////////
// Mailing
////////////////
const nodemailer = require('nodemailer');
// Nodemailer configuration
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "exceeltrcode@gmail.com",
    pass: process.env["emailPassword"],
  },
});
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Rate limiter middleware -----------------
app.set('trust proxy', 1);
const formSubmissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Only 5 form submissions per hour
  message: 'Too many form submissions. Please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
  trustProxy: true,
});
// Survey submission rate limiter
const surveySubmissionLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  max: 2, // Only 2 survey submissions per day
  message: 'Survey submission limit reached. Please try again tomorrow.',
  standardHeaders: true,
  legacyHeaders: false,
  trustProxy: true,
});
const chatbotLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 15, // 20 messages per minute
  message: 'Please slow down your messages',
  standardHeaders: true,
  legacyHeaders: false,
  trustProxy: true,
});


// POST route to handle form submission
// Form submission validation middleware
const validateFormSubmission = [
  body('email').trim().isEmail().normalizeEmail(),
  body('firstName').trim().isLength({ min: 2, max: 50 })
    .matches(/^[A-Za-z\s'-]+$/).withMessage('First name contains invalid characters'),
  body('lastName').trim().isLength({ min: 2, max: 50 })
    .matches(/^[A-Za-z\s'-]+$/).withMessage('Last name contains invalid characters'),
  body('website').optional().trim().isURL().withMessage('Invalid website URL'),
  body('message').trim().isLength({ min: 1, max: 1000 })
];

// Updated form submission handler
app.post('/submit-form', formSubmissionLimiter, validateFormSubmission, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log("Validation errors:", errors.array());
      return res.status(400).json({ 
        success: false,
        error: 'Invalid submission data',
        details: errors.array()
      });
    }

    const { firstName, lastName, email, website, message } = req.body;

    // Additional security checks
    const securityChecks = {
      isSpam: false,
      isBot: false,
      isSuspicious: false
    };

    // Check for spam indicators
    if (firstName.toLowerCase().includes('http') ||
        lastName.toLowerCase().includes('http')) {
      securityChecks.isSpam = true;
    }

    // Check for suspicious patterns
    const suspiciousPatterns = ['viagra', 'casino', 'crypto'];
    if (suspiciousPatterns.some(pattern => 
        message.toLowerCase().includes(pattern))) {
      securityChecks.isSuspicious = true;
    }

    if (Object.values(securityChecks).some(check => check)) {
      console.log('Security check failed:', {
        ip: req.ip,
        data: { firstName, lastName, email, website },
        securityChecks
      });
      return res.status(400).json({
        error: 'Submission rejected due to security concerns'
      });
    }

    // Sanitize HTML content
    const sanitizeOptions = {
      allowedTags: ['b', 'i', 'em', 'strong', 'p', 'br'],
      allowedAttributes: {}
    };

    const sanitizedMessage = sanitizeHtml(message, sanitizeOptions);

    // Prepare email
    const mailOptions = {
      from: "exceeltrcode@gmail.com",
      to: "kirk@evolutionbdm.com",
      subject: "EvolutionBDM - Website Report",
      html: `
        <h1>This is a new contact submission from your website.</h1>
        <p><strong>Their Name:</strong> ${sanitizeHtml(firstName)} ${sanitizeHtml(lastName)}</p>
        <p><strong>Their Website:</strong> ${website ? sanitizeHtml(website) : 'N/A'}</p>
        <p><strong>Their Email:</strong> ${sanitizeHtml(email)}</p>
        <p><strong>Their Message:</strong> ${sanitizedMessage}</p>
        <p><em>This is an automated message from your website (evolutionbdm.replit.app), do not reply to this email.</em></p>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);
    res.redirect('/thankYou');

  } catch (error) {
    console.error("Form submission error:", error);
    res.status(500).json({ 
      error: 'An error occurred processing your submission'
    });
  }
});


////////////////////
// ChatBot bro
////////////////////

app.post('/webhook', chatbotLimiter, async (req, res) => {
    const userMessage = req.body.message;

    // Sanitize the user input
    const sanitizedMessage = userMessage.replace(/[\W_]+/g, " ");
    try {
        // Send the message to the chat bot
        const response = await axios.post(process.env['chatbotLink'], {
          sender: 'user',
          message: sanitizedMessage
        }, {
          headers: {
            'X-API-KEY': process.env['chatbotKey']
          }
        });

        const botResponse = response.data[0]?.text || 'No response from bot';
        const buttons = response.data[0]?.buttons || [];

      
        res.json({ response: botResponse, buttons: buttons });
    } catch (error) {
        console.error('Error communicating with chat bot:', {
            message: error.message,
        });
        res.status(500).json({ error: 'Failed to communicate with chat bot' });
    }
});

////////////
// Sending Survey Results

const surveySanitizer = {
  sanitizeString: (str) => {
    if (!str) return '';
    const cleaned = sanitizeHtml(str.toString(), {
      allowedTags: [],
      allowedAttributes: {},
    });
    return validator.trim(validator.escape(cleaned));
  },

  // Validate email specifically
  validateEmail: (email) => {
    if (!email || !validator.isEmail(email)) {
      throw new Error('Invalid email format');
    }
    return validator.normalizeEmail(email);
  },

  // Validate and sanitize scores
  validateScore: (score) => {
    const num = parseInt(score);
    if (isNaN(num) || num < 1 || num > 5) {
      throw new Error('Invalid score value');
    }
    return num;
  },

  // Rate limiting by IP
  rateLimiter: {
    windowMs: 15 * 60 * 1000,
    max: 5
  }
};

const validateSurveySubmission = [
  // Personal Info Validation
  body('personalInfo.email').trim().isEmail().normalizeEmail(),
  body('personalInfo.fullName')
    .trim()
    .isLength({ min: 2, max: 100 }),
  body('personalInfo.companyName')
    .trim()
    .isLength({ min: 2, max: 100 }),

  // Content validation
  body('content').notEmpty().withMessage('Email content is required'),
];

// Process survey submission
app.post('/send-survey', surveySubmissionLimiter, validateSurveySubmission, async (req, res) => {
  try {
    // Log the received data
    console.log("Received data:", {
      personalInfo: req.body.personalInfo,
      contentLength: req.body.content?.length || 0,
    });

    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log("Validation errors:", errors.array());
      return res.status(400).json({ 
        success: false,
        error: 'Invalid submission data',
        details: errors.array()
      });
    }

    const sanitizedData = {
      personalInfo: {
        email: surveySanitizer.validateEmail(req.body.personalInfo.email),
        fullName: surveySanitizer.sanitizeString(req.body.personalInfo.fullName),
        companyName: surveySanitizer.sanitizeString(req.body.personalInfo.companyName)
      },
      responses: {}
    };

    // Sanitize and validate all survey responses
    Object.keys(req.body.responses).forEach(section => {
      sanitizedData.responses[section] = {};
      Object.keys(req.body.responses[section]).forEach(question => {
        sanitizedData.responses[section][question] = 
          surveySanitizer.validateScore(req.body.responses[section][question]);
      });
    });

    // Security checks
    const securityChecks = {
      isSpam: false,
      isBot: false,
      isSuspicious: false
    };

    if (sanitizedData.personalInfo.fullName.toLowerCase().includes('http') ||
        sanitizedData.personalInfo.companyName.toLowerCase().includes('http')) {
      securityChecks.isSpam = true;
    }

    if (req.body.submitTime && req.body.submitTime < 30) {
      securityChecks.isBot = true;
    }

    const suspiciousPatterns = ['viagra', 'casino'];
    if (suspiciousPatterns.some(pattern => 
        sanitizedData.personalInfo.fullName.toLowerCase().includes(pattern) ||
        sanitizedData.personalInfo.companyName.toLowerCase().includes(pattern))) {
      securityChecks.isSuspicious = true;
    }

    if (Object.values(securityChecks).some(check => check)) {
      console.log('Security check failed:', {
        ip: req.ip,
        data: sanitizedData,
        securityChecks
      });
      return res.status(400).json({
        error: 'Submission rejected due to security concerns'
      });
    }

    try {
    // Email sending
      const sanitizeOptions = {
        allowedTags: [
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'p', 'br', 'strong', 'em', 'b', 'i',
          'ul', 'ol', 'li', 'span', 'div',
          'table', 'tr', 'td', 'th', 'thead', 'tbody'
        ],
        allowedAttributes: {
          '*': ['style', 'align', 'class'],
          'table': ['border', 'cellpadding', 'cellspacing'],
          'td': ['colspan', 'rowspan']
        },
        allowedStyles: {
          '*': {
            'color': [/^#(0x)?[0-9a-f]+$/i, /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/],
            'text-align': [/^left$/, /^right$/, /^center$/],
            'font-size': [/^\d+(?:px|em|rem|%)$/],
            'margin': [/^\d+(?:px|em|rem|%)$/],
            'padding': [/^\d+(?:px|em|rem|%)$/],
            'width': [/^\d+(?:px|em|rem|%)$/]
          }
        }
      };

      const htmlContent = req.body.content.replace(/\n/g, '<br>');

    
      const adminMailOptions = {
        from: "exceeltrcode@gmail.com",
        to: "kirk@evolutionbdm.com",
        subject: "EvolutionBDM - Brand Survey Results",
        html: sanitizeHtml(htmlContent, sanitizeOptions),
      };

      const userMailOptions = {
        from: "exceeltrcode@gmail.com",
        to: sanitizedData.personalInfo.email, // Use sanitized email
        subject: "Your EvolutionBDM Brand Survey Results",
        html: sanitizeHtml(htmlContent, sanitizeOptions),
      };

      await transporter.sendMail(adminMailOptions);
      console.log("Admin email sent");
      await transporter.sendMail(userMailOptions);
      console.log("User email sent");

      res.json({ 
        success: true, 
        message: 'Survey submitted and emails sent successfully' 
      });
    } catch (emailError) {
      console.error("Email sending error:", emailError);
      res.status(500).json({ error: "Failed to send emails" });
    }

  } catch (error) {
    console.error('Survey submission error:', error);
    res.status(500).json({ 
      error: 'An error occurred processing your submission' 
    });
  }
});




// Start the server
app.listen(3000, () => {
});