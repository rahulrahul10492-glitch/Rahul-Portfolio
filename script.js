
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// INTERACTIVE DIGITAL MARKETING SECTION
const marketingTopics = {
    seo: {
        count: "01 / 05",
        icon: "⌕",
        title: "Search Engine Optimisation",
        description: "Learning how search engines work, keyword research, on-page SEO and ways to improve website visibility.",
        tags: ["Keyword Research", "On-page SEO", "Website Visibility"]
    },
    social: {
        count: "02 / 05",
        icon: "◎",
        title: "Social Media Marketing",
        description: "Understanding social media platforms, audience engagement, brand presence and campaign planning.",
        tags: ["Instagram", "LinkedIn", "Audience Engagement"]
    },
    content: {
        count: "03 / 05",
        icon: "✎",
        title: "Content Marketing",
        description: "Exploring how useful content, storytelling and communication can attract and engage an audience.",
        tags: ["Content Strategy", "Storytelling", "Copywriting"]
    },
    ads: {
        count: "04 / 05",
        icon: "↗",
        title: "Digital Advertising",
        description: "Building an understanding of paid advertising, campaign objectives, audience targeting and performance measurement.",
        tags: ["Google Ads", "Meta Ads", "Campaign Planning"]
    },
    ai: {
        count: "05 / 05",
        icon: "✧",
        title: "AI in Digital Marketing",
        description: "Exploring how artificial intelligence can support marketing research, content ideas, data analysis and campaign optimisation.",
        tags: ["AI Tools", "Marketing Analytics", "Automation"]
    }
};

const marketingButtons = document.querySelectorAll(".marketing-tab");

marketingButtons.forEach(button => {
    button.addEventListener("click", () => {
        const topic = marketingTopics[button.dataset.topic];

        marketingButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        document.getElementById("marketingCount").textContent = topic.count;
        document.getElementById("marketingIcon").textContent = topic.icon;
        document.getElementById("marketingTitle").textContent = topic.title;
        document.getElementById("marketingDescription").textContent = topic.description;

        const tagContainer = document.getElementById("marketingTags");
        tagContainer.innerHTML = "";

        topic.tags.forEach(tag => {
            const span = document.createElement("span");
            span.textContent = tag;
            tagContainer.appendChild(span);
        });
    });
});
