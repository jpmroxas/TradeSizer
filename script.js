function calculateSize() {
    const balance = parseFloat(document.getElementById('balance').value);
    const riskPercent = parseFloat(document.getElementById('risk').value);
    const pips = parseFloat(document.getElementById('stoploss').value);
    const multiplier = parseFloat(document.getElementById('asset-type').value);

    // Validate inputs
    if (!balance || !riskPercent || !pips || balance <= 0 || riskPercent <= 0 || pips <= 0) {
        animateError();
        return;
    }

    // Core Calculation Logic (equivalent to MQL5)
    const riskAmt = balance * (riskPercent / 100);
    const lotSize = riskAmt / (pips * multiplier);

    // Update UI numbers
    const resRisk = document.getElementById('res-risk');
    const resLots = document.getElementById('res-lots');

    resRisk.innerText = `$${riskAmt.toFixed(2)}`;
    resLots.innerText = lotSize.toFixed(2);

    // Add CSS micro-animation on calculation
    triggerAnimation(resRisk);
    triggerAnimation(resLots);
    
    // Simulate updating real-time MT5 stats
    const spreadNum = (Math.random() * 0.5 + 0.5).toFixed(1);
    const atrNum = (Math.random() * 20 + 30).toFixed(1);
    document.getElementById('res-spread').innerText = `${spreadNum} pips`;
    document.getElementById('res-atr').innerText = `${atrNum} pips`;
}

function triggerAnimation(element) {
    // Reset animation
    element.classList.remove('animate-pulse');
    void element.offsetWidth; // Trigger reflow
    element.classList.add('animate-pulse');
}

function animateError() {
    const btn = document.querySelector('.neo-btn');
    btn.style.backgroundColor = 'var(--vibrant-red)';
    btn.style.transform = 'translateY(0) scale(0.95)';
    setTimeout(() => {
        btn.style.backgroundColor = 'var(--neon-orange)';
        btn.style.transform = '';
    }, 300);
}

// Add real-time evaluation functionality on manual keystrokes
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', () => {
        // Active interactivity: Auto calculation if populated
        const b = document.getElementById('balance').value;
        const r = document.getElementById('risk').value;
        const p = document.getElementById('stoploss').value;
        if(b && r && p) {
            calculateSize();
        }
    });
});