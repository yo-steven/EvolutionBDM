//////////////// Page System
let page = 0;

let pages = document.querySelectorAll(".surveyPage");

pages.forEach((page) => {
  page.style.display = "none";
});

pages[0].style.display = "flex";

buildPage();

////////////////
// Survey Data
////////////////
const surveyData = {
  personalInfo: {},
  responses: {
    brandVision: {},
    brandValues: {},
    visualIdentity: {},
    digitalPresence: {},
    customerExperience: {},
    brandPerformance: {},
  },
};

// Question mappings for each section
const questionBank = {
  brandVision: {
    Q1: "Our organization has a clear purpose for being in business beyond making money that everyone understands.",
    Q2: "Our organization has a clear and motivating mission statement that is well-known and understood by all employees.",
    Q3: "Our brand's purpose and mission are effectively communicated both internally and externally."
  },
  brandValues: {
    Q1: "Our organization has clear Core Values that guide employee behaviour and attitudes.",
    Q2: "Our employees fully understand and embody our brand's Core Values in their daily work.",
    Q3: "Our organization's internal culture and employee behaviours align with our brand image and values.",
    Q4: "Our employees are actively engaged in supporting and advocating for our brand, both inside and outside the workplace.",
    Q5: "We ensure that the employee experience matches the promises made in job postings and brand messaging."
  },
  visualIdentity: {
    Q1: "Our logo is memorable and represents our brand effectively.",
    Q2: "Our brand name, tagline/descriptor, and logo clearly explain what our business does.",
    Q3: "Our brand identity (including our name, logo, tagline, and colors) clearly shows what our business offers and matches the image we want to project to our customers (for example, whether we want to be seen as luxury, modern, or innovative).",
    Q4: "Our organization has clear and consistently enforced rules for using our logo, colours, fonts, and key visuals across all departments and external communications.",
    Q5: "The visual details of our logo, paperwork, brochures, website, packaging, vehicles, signage, office interior, and employee attire are consistent and up-to-date."
  },
  digitalPresence: {
    Q1: "Our organization has a clear and consistent social media presence that matches our brand image.",
    Q2: "Our online presence (website, social media, and email marketing) works together to reflect our business goals and the image we want to project to customers.",
    Q3: "We regularly update our digital platforms to reflect the latest brand strategies and ensure a consistent online experience.",
    Q4: "Our marketing campaigns and social media presence are guided by our brand strategy, ensuring they build trust, strengthen customer loyalty, and consistently reflect our brand’s values."
  },
  customerExperience: {
    Q1: "Our physical and digital spaces are aligned to deliver a consistent and memorable brand experience for customers and prospects.",
    Q2: "Our employees are regularly trained and monitored to deliver positive and memorable brand experiences to customers and vendors.",
    Q3: "We regularly gather insights on how customers and stakeholders perceive our brand and use this information to make immediate improvements or adjustments.",
    Q4: "We put significant effort into training staff to understand our brand, its values, and what makes it unique or better than the competition.",
    Q5: "Our sales and marketing teams use our brand’s values, beliefs, and purpose to connect with customers in a way that goes beyond promoting features, benefits, or solutions.",
    Q6: "We actively monitor customer feedback and industry trends to adapt and improve our customer experience."
  },
  brandPerformance: {
    Q1: "We regularly review customer feedback, sales data, and market trends to make sure our brand helps us stay competitive and achieve our business goals.",
    Q2: "Our brand regularly benchmarks its performance against competitors in areas like customer retention, product innovation, and overall market visibility."
  }
};


function collectSurveyData() {
  surveyData.personalInfo = {
    email: document.getElementById("email").value,
    fullName: document.getElementById("fullName").value,
    companyName: document.getElementById("companyName").value,
  };

  // Collect responses from each section
  const sections = {
    2: { name: "brandVision", title: "Brand Vision" },
    3: { name: "brandValues", title: "Brand Values" },
    4: { name: "visualIdentity", title: "Visual Identity" },
    5: { name: "digitalPresence", title: "Digital Presence" },
    6: { name: "customerExperience", title: "Customer Experience" },
    7: { name: "brandPerformance", title: "Brand Performance" },
  };

  // Collect scores for each section
  for (let pageNum = 2; pageNum <= 7; pageNum++) {
      const page = pages[pageNum];
      const section = sections[pageNum].name;
      const questions = page.querySelectorAll(".question");

    Object.keys(questionBank[section]).forEach((qKey) => {
      const idx = parseInt(qKey.substring(1)) - 1;
      const radios = page.querySelectorAll(`input[name="q${idx + 1}"]`);
      const selectedValue = Array.from(radios).find(
        (radio) => radio.checked,
      )?.value;
      if (selectedValue) {
        surveyData.responses[section][qKey] = parseInt(selectedValue);
      }
    });
  }

  return formatEmailContent();
}

function calculateSectionScore(section) {
  const scores = Object.values(surveyData.responses[section]);
  if (scores.length === 0) return 0;
  return (
    Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10
  );
}

function formatEmailContent() {
  const { email, fullName, companyName } = surveyData.personalInfo;
  // Calculate section scores
  const sectionScores = {};
  Object.keys(surveyData.responses).forEach(section => {
    sectionScores[section] = calculateSectionScore(section);
  });

  // Calculate overall score
  const overallScore = Math.round(
    (Object.values(sectionScores).reduce((a, b) => a + b, 0) / 
    Object.keys(sectionScores).length) * 10
  ) / 10;

  // Function to convert score to text rating
  function scoreToRating(score) {
    if (score <= 2) return "Needs Immediate Attention";
    if (score <= 3) return "Room for Improvement";
    if (score <= 4) return "Good";
    return "Excellent";
  }

  
  let emailContent = `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
      <h1 style="text-align: center; color: #333;">BRAND ASSESSMENT SURVEY RESULTS</h1>

      <div style="margin: 20px 0; padding: 20px; background-color: #f5f5f5;">
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Company:</strong> ${companyName}</p>
        <p><strong>Email:</strong> ${email}</p>
      </div>

      <div style="margin: 20px 0;">
        <h2>OVERALL BRAND HEALTH SCORE: ${overallScore}/5</h2>
        <p><strong>Overall Rating:</strong> ${scoreToRating(overallScore)}</p>
      </div>

      <h2>DETAILED SECTION ANALYSIS</h2>`;

  // Add each section with its questions and scores
  Object.entries(questionBank).forEach(([sectionKey, questions]) => {
    const sectionName = sectionKey.replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace('2', ' #2');

    const sectionScore = sectionScores[sectionKey];

    emailContent += `
      <div style="margin: 30px 0; padding: 20px; background-color: #f9f9f9;">
        <h3 style="color: #444;">${sectionName.toUpperCase()}</h3>
        <p><strong>Section Score:</strong> ${sectionScore}/5</p>
        <p><strong>Rating:</strong> ${scoreToRating(sectionScore)}</p>

        <h4>Detailed Responses:</h4>
        <div style="margin-left: 20px;">`;

    Object.entries(questions).forEach(([qKey, qText]) => {
      const response = surveyData.responses[sectionKey][qKey];
      emailContent += `
          <div style="margin: 10px 0;">
            <p><strong>${qKey}.</strong> ${qText}</p>
            <p style="margin-left: 20px;">Your Response: ${response}/5</p>
          </div>`;
    });

    emailContent += `
        </div>
      </div>`;
  });

  // Add summary and recommendations
  emailContent += `
      <div style="margin: 30px 0;">
        <h2>SUMMARY OF KEY FINDINGS</h2>
        <ul>
          ${Object.entries(sectionScores)
            .map(([section, score]) => {
              const sectionName = section.replace(/([A-Z])/g, ' $1')
                .replace(/^./, str => str.toUpperCase())
                .replace('2', ' #2');
              return `<li>${sectionName}: ${score}/5 - ${scoreToRating(score)}</li>`;
            })
            .join('')}
        </ul>
      </div>

      <div style="margin: 30px 0;">
        <h2>RECOMMENDED NEXT STEPS</h2>
        <ol>
          <li>Schedule a detailed review of your brand assessment results</li>
          <li>Prioritize improvement in areas scoring below 3</li>
          <li>Document and replicate successful practices in areas scoring above 4</li>
          <li>Develop a comprehensive action plan with timelines and responsibilities</li>
          <li>Consider engaging EvolutionBDM for strategic guidance and implementation support</li>
        </ol>
      </div>

      <div style="margin: 30px 0; padding: 20px; background-color: #f5f5f5; text-align: center;">
        <h3>For a comprehensive brand strategy consultation, please contact:</h3>
        <p><strong>EvolutionBDM</strong></p>
        <p>Email: kirk@evolutionbdm.com</p>
        <p>Website: evolutionbdm.com</p>
      </div>

      <p style="font-style: italic; text-align: center;">
        This assessment was completed on ${new Date().toLocaleDateString()}
      </p>
    </div>`;

  return emailContent;
}


function sendSurveyEmail() {
  const emailContent = collectSurveyData();

  fetch("/send-survey", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalInfo: surveyData.personalInfo,
      responses: surveyData.responses,
      content: emailContent
    }),
  })
  .then(response => response.json())
  .then(data => {
    console.log("Response:", data);
    if (data.success) {
      window.location.href = '/thankYou';
    } else {
      const errorMessage = data.error || data.message || 'An error occurred';
      alert("Error sending survey: " + errorMessage);
    }
  })
  .catch(error => {
    console.error("Error:", error);
    alert("Failed to send survey. Please try again.");
  });
}


function nextSurveyPage() {
  if (page < pages.length - 1) {
    if (!validateCurrentPage()) {
      return; // Returns if validation fails
    }

    page++;
    if (page >= pages.length - 1) {
      sendSurveyEmail();
    }
    buildPage();
    pages.forEach((page) => {
      page.style.display = "none";
    });
    pages[page].style.display = "flex";
  }
}

function previousSurveyPage() {
  if (page > 0) {
    page--;
    buildPage();
    pages.forEach((page) => {
      page.style.display = "none";
    });
    pages[page].style.display = "flex";
  }
}

function buildPage() {
  const prevBtn = document.querySelector(".surveyPages .prevBtn");
  const nextBtn = document.querySelector(".surveyPages .nextBtn");

  // Yo remember to ensure info is set, not added./
  //
  // Also make sure its collecting the previous on the next page
  // //////////////////////////////

  if (page == 0) {
    prevBtn.style.display = "none";
    nextBtn.style.display = "block";
  } else if (page == 1) {
    prevBtn.style.display = "block";
    nextBtn.style.display = "block";
  } else if (page == 2) {
  }
  // If they're on just scores now, only collect scores instead of individual forms
  else if (page > 2) {
    prevBtn.style.display = "block";
    nextBtn.style.display = "block";
  }

  // They're at the end
  if (page >= pages.length - 1) {
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
  }

  // Calculate and display percentage
  const percentage = (page / (pages.length - 1)) * 100;
  const progressStatus = document.querySelector(".surveyPages .progressStatus");
  progressStatus.style.width = `${percentage}%`;
  progressStatus.innerHTML = `<span>${Math.round(percentage)}% </span>`;

  // Ensures they are at the top of the page

  window.scrollTo(0, 0);
}

////////////////
// Validate Before Proceeding

function validateCurrentPage() {
  if (page === 0) {
    // Check email field on first page
    const email = document.getElementById("email");
    if (!email.value) {
      alert("Please enter your email before proceeding");
      return false;
    }
  } else if (page === 1) {
    // Check name and company fields on second page
    const fullName = document.getElementById("fullName");
    const companyName = document.getElementById("companyName");
    if (!fullName.value || !companyName.value) {
      alert("Please enter both your full name and company name before proceeding");
      return false;
    }
  } else if (page > 1 && page < pages.length - 1) {
    // Check if all radio buttons on current page are selected
    const currentPage = pages[page];
    const radioGroups = currentPage.querySelectorAll(".surveyForm");
    for (let group of radioGroups) {
      const questions = group.querySelectorAll(".question");
      for (let i = 0; i < questions.length; i++) {
        const radios = group.querySelectorAll(`input[name="q${i + 1}"]`);
        const isChecked = Array.from(radios).some((radio) => radio.checked);
        if (!isChecked) {
          alert("Please answer all questions before proceeding");
          return false;
        }
      }
    }
  }
  return true;
}
