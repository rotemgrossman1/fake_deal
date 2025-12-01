console.log("⚠️ Fake Deal Detector is ACTIVE on this page! ⚠️");
const currentStatus = "red"; // This would be dynamically set based on real data
// 1. Define banner content based on status
const statusData = {
    red: {
        themeClass: "fdd-status-red",
        textClass: "fdd-text-red",
        icon: "🔴",
        title: "FAKE DEAL DETECTED",
        description: `Don't panic buy. This item was sold for <strong>$175.00</strong> just 3 weeks ago. <br><span style="font-size: 11px; color: #555;">(Current Price: $199.99)</span>`,
        verdict: "Verdict: WAIT. It will likely drop again."
    },
    green: {
        themeClass: "fdd-status-green",
        textClass: "fdd-text-green",
        icon: "🟢",
        title: "HISTORIC LOW PRICE",
        description: `Go for it! This is the lowest price we've seen in 6 months. <br><span style="font-size: 11px; color: #555;">(Average Price: $240.00)</span>`,
        verdict: "Verdict: BUY NOW."
    },
    yellow: {
        themeClass: "fdd-status-yellow",
        textClass: "fdd-text-yellow",
        icon: "🟡",
        title: "STANDARD PRICE",
        description: `This is the typical price for this item. Not a special deal, but not a ripoff either.`,
        verdict: "Verdict: Buy if you need it today."
    }
};
const data = statusData[currentStatus];
const bannerHTML = `
    <div class="fdd-header ${data.textClass}">
        <span>${data.icon}</span>
        <span>${data.title}</span>
    </div>
    <div class="fdd-description">
        ${data.description}
        <br>
        <span style="font-size: 11px; color: #555;">(Current Price: $199.99)</span>
    </div>
    <div class="fdd-verdict">
        ${data.verdict}
    </div>
`;

// 2. Function to inject the banner
function injectBanner() {
    // Amazon has many different layouts. We try to find the best spot.
    // This ID usually holds the price block on desktop.
    const priceBlock = document.querySelector('#corePrice_feature_div') 
                    || document.querySelector('#corePriceDisplay_desktop_feature_div');

    if (priceBlock) {
        if (document.querySelector('.fdd-header')) return; // Prevent duplicate banners

        // Create our container div
        const bannerDiv = document.createElement('div');
        bannerDiv.className = `fdd-banner ${data.themeClass}`;
        bannerDiv.innerHTML = bannerHTML;

        // Insert our banner AFTER the price block
        priceBlock.parentNode.insertBefore(bannerDiv, priceBlock.nextSibling);
        
        console.log(`✅ Banner injected: ${currentStatus.toUpperCase()} mode.`);
    } else {
        console.log("❌ Could not find the price block. Amazon might have changed their layout.");
    }
}

// 3. Run the function
// We wait 1 second to ensure Amazon's complex page has finished loading elements
setTimeout(injectBanner, 1000);