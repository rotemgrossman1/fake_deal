console.log("⚠️ Fake Deal Detector is ACTIVE on this page! ⚠️");

// 1. Define the HTML for our "Red Light" Banner
// (Later, we will make this dynamic based on real data)
const bannerHTML = `
    <div class="fdd-header fdd-text-red">
        <span>🔴</span>
        <span>FAKE DEAL DETECTED</span>
    </div>
    <div class="fdd-description">
        Don't panic buy. This item was sold for <strong>$175.00</strong> just 3 weeks ago.
        <br>
        <span style="font-size: 11px; color: #555;">(Current Price: $199.99)</span>
    </div>
    <div class="fdd-verdict">
        Verdict: WAIT. It will likely drop again.
    </div>
`;

// 2. Function to inject the banner
function injectBanner() {
    // Amazon has many different layouts. We try to find the best spot.
    // This ID usually holds the price block on desktop.
    const priceBlock = document.querySelector('#corePrice_feature_div') 
                    || document.querySelector('#corePriceDisplay_desktop_feature_div');

    if (priceBlock) {
        // Create our container div
        const bannerDiv = document.createElement('div');
        bannerDiv.className = 'fdd-banner fdd-status-red'; // Apply our CSS classes
        bannerDiv.innerHTML = bannerHTML;

        // Insert our banner AFTER the price block
        priceBlock.parentNode.insertBefore(bannerDiv, priceBlock.nextSibling);
        
        console.log("✅ Banner injected successfully!");
    } else {
        console.log("❌ Could not find the price block. Amazon might have changed their layout.");
    }
}

// 3. Run the function
// We wait 1 second to ensure Amazon's complex page has finished loading elements
setTimeout(injectBanner, 1000);