/**
 * Beowulf IDE - Website JavaScript
 * Handles interactivity, pricing toggle, and AI chat widget
 */

// ========================================
// Pricing Toggle
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('pricing-toggle');
    const monthlyPrices = document.querySelectorAll('.monthly-price, .monthly-period');
    const annualPrices = document.querySelectorAll('.annual-price, .annual-period');
    const annualSavings = document.querySelectorAll('.annual-savings');
    const toggleLabels = document.querySelectorAll('.toggle-label');

    if (toggle) {
        toggle.addEventListener('click', function() {
            this.classList.toggle('active');
            const isAnnual = this.classList.contains('active');

            monthlyPrices.forEach(el => el.style.display = isAnnual ? 'none' : 'inline');
            annualPrices.forEach(el => el.style.display = isAnnual ? 'inline' : 'none');
            annualSavings.forEach(el => el.style.display = isAnnual ? 'block' : 'none');

            toggleLabels.forEach(label => {
                const period = label.getAttribute('data-period');
                if ((period === 'annual' && isAnnual) || (period === 'monthly' && !isAnnual)) {
                    label.classList.add('active');
                } else {
                    label.classList.remove('active');
                }
            });
        });

        // Set initial state
        toggleLabels[0].classList.add('active');
    }
});

// ========================================
// Mobile Menu
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            // Could expand to show/hide mobile nav
        });
    }
});

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Chat Widget
// ========================================
let chatOpen = false;

function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    const chatIcon = document.querySelector('.chat-icon');
    const closeIcon = document.querySelector('.close-icon');

    chatOpen = !chatOpen;

    if (chatOpen) {
        chatWindow.classList.add('open');
        chatIcon.style.display = 'none';
        closeIcon.style.display = 'block';
    } else {
        chatWindow.classList.remove('open');
        chatIcon.style.display = 'block';
        closeIcon.style.display = 'none';
    }
}

function openChat() {
    if (!chatOpen) {
        toggleChat();
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();

    if (message) {
        addUserMessage(message);
        input.value = '';

        // Simulate typing indicator
        showTypingIndicator();

        // Simulate AI response after a delay
        setTimeout(() => {
            hideTypingIndicator();
            const response = getAIResponse(message);
            addBotMessage(response);
        }, 1000 + Math.random() * 1000);
    }
}

function sendQuickReply(message) {
    document.getElementById('chat-input').value = message;
    sendChatMessage();
}

function addUserMessage(message) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = `<div class="message-content"><p>${escapeHtml(message)}</p></div>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addBotMessage(message) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `<div class="message-content">${message}</div>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    const indicator = document.createElement('div');
    indicator.id = 'typing-indicator';
    indicator.className = 'message bot';
    indicator.innerHTML = `
        <div class="message-content" style="display: flex; gap: 4px; padding: 12px 16px;">
            <span style="width: 8px; height: 8px; background: var(--gray-400); border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: -0.32s;"></span>
            <span style="width: 8px; height: 8px; background: var(--gray-400); border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: -0.16s;"></span>
            <span style="width: 8px; height: 8px; background: var(--gray-400); border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both;"></span>
        </div>
    `;
    messagesContainer.appendChild(indicator);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// AI Response Logic - Simulated responses based on keywords
function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Pricing questions
    if (lowerMessage.includes('price') || lowerMessage.includes('pricing') || lowerMessage.includes('cost') || lowerMessage.includes('subscription')) {
        return `<p>Great question! Here's our pricing:</p>
        <ul>
            <li><strong>Monthly:</strong> $9.95/month</li>
            <li><strong>Annual:</strong> $79/year (save 34%!)</li>
        </ul>
        <p>Both plans include a <strong>7-day free trial</strong> with full access to all features. No credit card required to start!</p>
        <p>Would you like to <a href="#pricing" onclick="toggleChat()">start your free trial</a>?</p>`;
    }

    // Trial questions
    if (lowerMessage.includes('trial') || lowerMessage.includes('free')) {
        return `<p>Yes! We offer a <strong>7-day free trial</strong> with full access to all features:</p>
        <ul>
            <li>No credit card required</li>
            <li>Full HIPAA-compliant AI access</li>
            <li>All data import/export features</li>
            <li>Document generation</li>
        </ul>
        <p>You can cancel anytime during the trial without being charged.</p>`;
    }

    // Cancellation questions
    if (lowerMessage.includes('cancel') || lowerMessage.includes('refund')) {
        return `<p>You can cancel your subscription at any time from your account settings.</p>
        <p><strong>Important:</strong></p>
        <ul>
            <li>Cancellation takes effect at the start of your next billing cycle</li>
            <li>You'll retain access until your current period ends</li>
            <li>We don't offer refunds for partial billing periods</li>
        </ul>
        <p>Need help with cancellation? Email us at support@beowulfbiostats.com</p>`;
    }

    // HIPAA questions
    if (lowerMessage.includes('hipaa') || lowerMessage.includes('compliance') || lowerMessage.includes('security') || lowerMessage.includes('phi')) {
        return `<p>Beowulf is designed from the ground up for HIPAA compliance:</p>
        <ul>
            <li><strong>Automatic PHI Scrubbing:</strong> All data is scrubbed before leaving your machine</li>
            <li><strong>Local Processing:</strong> Your actual data never leaves your computer</li>
            <li><strong>Audit Logging:</strong> Complete logs of all AI interactions</li>
            <li><strong>SOC 2 Type II Certified:</strong> Our infrastructure is independently audited</li>
        </ul>
        <p>We can provide a BAA (Business Associate Agreement) for enterprise customers. <a href="pages/hipaa.html">Learn more about our HIPAA compliance</a>.</p>`;
    }

    // Technical support
    if (lowerMessage.includes('technical') || lowerMessage.includes('support') || lowerMessage.includes('help') || lowerMessage.includes('issue') || lowerMessage.includes('problem') || lowerMessage.includes('bug')) {
        return `<p>I'm here to help! For technical support:</p>
        <ul>
            <li><strong>Documentation:</strong> <a href="pages/docs.html">User Guide & Tutorials</a></li>
            <li><strong>Email Support:</strong> support@beowulfbiostats.com</li>
            <li><strong>Response Time:</strong> Within 24 hours for paid subscribers</li>
        </ul>
        <p>Can you describe what issue you're experiencing? I'll do my best to help or connect you with the right resources.</p>`;
    }

    // Features
    if (lowerMessage.includes('feature') || lowerMessage.includes('what can') || lowerMessage.includes('capabilities')) {
        return `<p>Beowulf IDE includes everything you need for healthcare data analytics:</p>
        <ul>
            <li><strong>HIPAA-Compliant AI:</strong> Claude-powered coding assistant</li>
            <li><strong>Data Import:</strong> CSV, Excel, SQL, REDCap support</li>
            <li><strong>Statistical Analysis:</strong> scipy, statsmodels, and more</li>
            <li><strong>Visualization:</strong> matplotlib, seaborn, plotly</li>
            <li><strong>Document Generation:</strong> PowerPoint, Word, PDF export</li>
            <li><strong>GPU Acceleration:</strong> Native CUDA support</li>
        </ul>
        <p>Would you like to see it in action? <a href="#demo" onclick="toggleChat()">Watch our demo</a>!</p>`;
    }

    // Enterprise
    if (lowerMessage.includes('enterprise') || lowerMessage.includes('team') || lowerMessage.includes('organization') || lowerMessage.includes('company')) {
        return `<p>Our Enterprise plan is perfect for organizations:</p>
        <ul>
            <li>On-premise deployment option</li>
            <li>SSO & Active Directory integration</li>
            <li>Custom compliance reports</li>
            <li>Dedicated account manager</li>
            <li>Volume licensing & SLA</li>
        </ul>
        <p>Would you like to schedule a demo with our sales team? Email enterprise@beowulfbiostats.com or I can have someone reach out to you.</p>`;
    }

    // Contact/Sales
    if (lowerMessage.includes('contact') || lowerMessage.includes('sales') || lowerMessage.includes('talk to') || lowerMessage.includes('speak')) {
        return `<p>I'd be happy to connect you with our team!</p>
        <ul>
            <li><strong>Sales:</strong> sales@beowulfbiostats.com</li>
            <li><strong>Support:</strong> support@beowulfbiostats.com</li>
            <li><strong>Enterprise:</strong> enterprise@beowulfbiostats.com</li>
        </ul>
        <p>Or leave your email and someone will reach out within 1 business day!</p>`;
    }

    // Default response
    return `<p>Thanks for your message! I can help with:</p>
    <ul>
        <li>Pricing and subscription questions</li>
        <li>HIPAA compliance information</li>
        <li>Technical support</li>
        <li>Feature inquiries</li>
    </ul>
    <p>What would you like to know more about?</p>`;
}

// Add CSS for typing indicator animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 80%, 100% { transform: scale(0); }
        40% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// ========================================
// Navbar Scroll Effect
// ========================================
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ========================================
// Start Trial Button Handler
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const trialBtn = document.getElementById('start-trial-btn');
    if (trialBtn) {
        trialBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // In production, this would redirect to signup
            alert('Thank you for your interest! In production, this would take you to the signup page.\n\nFor now, please contact sales@beowulfbiostats.com to get started with your free trial.');
        });
    }
});

// ========================================
// Intersection Observer for Animations
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

console.log('Beowulf IDE Website loaded successfully');
