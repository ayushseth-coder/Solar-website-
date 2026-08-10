/**
 * DG Power Solar Application Controller (v18.0 Production Ready)
 * Manages 1.5s Auto Background Carousel, Scroll Up/Down Re-Triggering Animations, Click-to-Zoom Image, State Subsidies, ROI Calculator & Lead Form.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. 1.5-SECOND HERO BACKGROUND IMAGE CAROUSEL
    const heroSlides = document.querySelectorAll('.hero-bg-slide');
    if (heroSlides.length > 0) {
        let currentSlideIndex = 0;
        setInterval(() => {
            heroSlides[currentSlideIndex].classList.remove('active');
            currentSlideIndex = (currentSlideIndex + 1) % heroSlides.length;
            heroSlides[currentSlideIndex].classList.add('active');
        }, 1500); // Auto-switch background image every 1.5 seconds (1500ms)
    }

    // 2. DYNAMIC SCROLL RE-TRIGGERING SLIDE ANIMATIONS (SCROLL UP & DOWN)
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                // Re-trigger slide animation when scrolling up/down!
                entry.target.classList.remove('is-visible');
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => scrollObserver.observe(el));

    // 3. CLICK-TO-ZOOM IMAGE EFFECT FOR WORKFLOW PROCESS SECTION
    const processImgWrapper = document.getElementById('processImgWrapper');
    const processImg = document.getElementById('processImg');
    if (processImgWrapper && processImg) {
        processImgWrapper.addEventListener('click', () => {
            processImg.classList.toggle('zoomed');
        });
    }

    // 4. STICKY HEADER SCROLL OBSERVER
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 5. MOBILE NAVIGATION DRAWER
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerCloseBtn = document.getElementById('drawerCloseBtn');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function openMobileDrawer() {
        mobileDrawer.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileDrawer() {
        mobileDrawer.classList.remove('open');
        drawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
    if (drawerOverlay) drawerOverlay.addEventListener('click', closeMobileDrawer);
    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileDrawer));

    // 6. STATE-WISE SUBSIDY TABLE & CALCULATOR SYNC
    const stateSelect = document.getElementById('stateSelect');
    const stateSubsidyGrid = document.getElementById('stateSubsidyGrid');
    const quoteStateSelect = document.getElementById('quoteState');
    
    function renderStateSubsidyGrid() {
        if (!stateSubsidyGrid || !window.SOLAR_DATA) return;

        stateSubsidyGrid.innerHTML = window.SOLAR_DATA.stateSubsidies.map(s => `
            <div class="state-subsidy-card reveal-on-scroll slide-up">
                <div class="state-card-header">
                    <span class="state-name">${s.state}</span>
                    <span class="total-subsidy-chip">Up to ₹${(s.totalSubsidy).toLocaleString('en-IN')} Subsidy</span>
                </div>
                <div class="subsidy-breakdown-rows">
                    <div class="sub-row">
                        <span>Central PM Surya Ghar:</span>
                        <strong>₹${(s.centralSubsidy).toLocaleString('en-IN')}</strong>
                    </div>
                    <div class="sub-row">
                        <span>State Extra Top-Up:</span>
                        <strong style="color: var(--clr-secondary-hover);">+ ₹${(s.stateSubsidy).toLocaleString('en-IN')}</strong>
                    </div>
                </div>
                <p class="state-notes">${s.notes}</p>
                <div class="discom-tags">
                    DISCOMs: ${s.discoms.slice(0, 3).join(', ')}${s.discoms.length > 3 ? '...' : ''}
                </div>
            </div>
        `).join('');

        // Observe newly rendered state subsidy cards
        document.querySelectorAll('#stateSubsidyGrid .reveal-on-scroll').forEach(el => scrollObserver.observe(el));
    }

    renderStateSubsidyGrid();

    // Populate Dropdown Options
    if (window.SOLAR_DATA) {
        const optionsHtml = window.SOLAR_DATA.stateSubsidies.map(s => 
            `<option value="${s.code}">${s.state} (Total Subsidy: ₹${(s.totalSubsidy).toLocaleString('en-IN')})</option>`
        ).join('');

        if (stateSelect) stateSelect.innerHTML = optionsHtml;

        if (quoteStateSelect) {
            quoteStateSelect.innerHTML = window.SOLAR_DATA.stateSubsidies.map(s => 
                `<option value="${s.state}">${s.state}</option>`
            ).join('');
        }
    }

    // 7. SOLAR ROI CALCULATOR UI LOGIC
    const billSlider = document.getElementById('billSlider');
    const billDisplayVal = document.getElementById('billDisplayVal');
    const billPills = document.querySelectorAll('.bill-pill');
    
    const resRecommendedKw = document.getElementById('resRecommendedKw');
    const resMonthlySavings = document.getElementById('resMonthlySavings');
    const resAnnualSavings = document.getElementById('resAnnualSavings');
    const resSubsidy = document.getElementById('resSubsidy');
    const resNetInvestment = document.getElementById('resNetInvestment');
    const resPaybackYears = document.getElementById('resPaybackYears');
    const calcClaimBtn = document.getElementById('calcClaimBtn');

    function updateCalculatorUI(billAmount) {
        if (!window.solarCalc) return;
        
        const res = window.solarCalc.calculate(billAmount);

        let extraStateSubsidy = 30000;
        if (stateSelect && window.SOLAR_DATA) {
            const selectedCode = stateSelect.value;
            const match = window.SOLAR_DATA.stateSubsidies.find(s => s.code === selectedCode);
            if (match) extraStateSubsidy = match.stateSubsidy;
        }

        const totalCombinedSubsidy = res.subsidyAmount + (res.recommendedKw >= 2 ? extraStateSubsidy : Math.round(extraStateSubsidy / 2));
        const netAfterTotalSubsidy = Math.max(0, res.grossCost - totalCombinedSubsidy);

        if (billDisplayVal) billDisplayVal.textContent = window.solarCalc.formatINR(res.monthlyBill);
        if (resRecommendedKw) resRecommendedKw.textContent = `${res.recommendedKw} kW`;
        if (resMonthlySavings) resMonthlySavings.textContent = window.solarCalc.formatINR(res.monthlySavings);
        if (resAnnualSavings) resAnnualSavings.textContent = window.solarCalc.formatINR(res.annualSavings);
        if (resSubsidy) resSubsidy.textContent = window.solarCalc.formatINR(totalCombinedSubsidy);
        if (resNetInvestment) resNetInvestment.textContent = window.solarCalc.formatINR(netAfterTotalSubsidy);
        if (resPaybackYears) resPaybackYears.textContent = `${(netAfterTotalSubsidy / res.annualSavings).toFixed(1)} Years`;

        billPills.forEach(pill => {
            if (Number(pill.dataset.amount) === Number(billAmount)) {
                pill.classList.add('active');
            } else {
                pill.classList.remove('active');
            }
        });
    }

    if (billSlider) {
        billSlider.addEventListener('input', (e) => {
            updateCalculatorUI(e.target.value);
        });
    }

    if (stateSelect) {
        stateSelect.addEventListener('change', () => {
            const currentBill = billSlider ? billSlider.value : 3000;
            updateCalculatorUI(currentBill);
        });
    }

    billPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const amount = pill.dataset.amount;
            if (billSlider) billSlider.value = amount;
            updateCalculatorUI(amount);
        });
    });

    if (calcClaimBtn) {
        calcClaimBtn.addEventListener('click', () => {
            const currentBill = billSlider ? billSlider.value : 3000;
            const formBillInput = document.getElementById('quoteBill');
            if (formBillInput) {
                formBillInput.value = currentBill;
            }
            const quoteSection = document.getElementById('quote-form');
            if (quoteSection) {
                quoteSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    updateCalculatorUI(3000);

    // 8. RENDER TESTIMONIALS
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid && window.SOLAR_DATA && testimonialsGrid.children.length === 0) {
        testimonialsGrid.innerHTML = window.SOLAR_DATA.testimonials.map(t => `
            <div class="review-card reveal-on-scroll slide-up">
                <div>
                    <div class="star-rating">
                        ${'★'.repeat(t.rating)}
                    </div>
                    <p class="review-text">"${t.comment}"</p>
                </div>
                <div>
                    <div class="review-bill-chip">
                        <span>Pehle: <del>${t.previousBill}</del></span>
                        <span style="color: var(--clr-secondary-hover);">Ab: ${t.currentBill}</span>
                    </div>
                    <div class="reviewer-profile">
                        <div class="reviewer-avatar">${t.name.charAt(0)}</div>
                        <div>
                            <div class="reviewer-name">${t.name}</div>
                            <div class="reviewer-city">${t.city} • ${t.systemSize}</div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    if (testimonialsGrid) {
        document.querySelectorAll('#testimonialsGrid .reveal-on-scroll').forEach(el => scrollObserver.observe(el));
    }

    // 9. RENDER FAQ ACCORDION
    const faqContainer = document.getElementById('faqContainer');
    if (faqContainer && window.SOLAR_DATA) {
        faqContainer.innerHTML = window.SOLAR_DATA.faqs.map((faq, index) => `
            <div class="faq-item reveal-on-scroll slide-up ${index === 0 ? 'active' : ''}">
                <button class="faq-button" type="button" aria-expanded="${index === 0}">
                    <span>${faq.question}</span>
                    <svg class="faq-icon" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div class="faq-answer">
                    <div class="faq-answer-inner">
                        ${faq.answer}
                    </div>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('#faqContainer .reveal-on-scroll').forEach(el => scrollObserver.observe(el));

        const faqButtons = faqContainer.querySelectorAll('.faq-button');
        faqButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.parentElement;
                const isActive = item.classList.contains('active');
                
                faqContainer.querySelectorAll('.faq-item').forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.faq-button').setAttribute('aria-expanded', 'false');
                });

                if (!isActive) {
                    item.classList.add('active');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    // 10. LEAD FORM SUBMISSION & MODAL
    const quoteForm = document.getElementById('solarQuoteForm');
    const successModal = document.getElementById('successModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const whatsappLeadLink = document.getElementById('whatsappLeadLink');
    const modalRefNo = document.getElementById('modalRefNo');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('quoteName').value.trim();
            const phone = document.getElementById('quotePhone').value.trim();
            const city = document.getElementById('quoteCity').value.trim();
            const state = quoteStateSelect ? quoteStateSelect.value : 'Uttar Pradesh';
            const bill = document.getElementById('quoteBill').value;

            if (!name || !phone || !city) {
                alert('Kripya apna Naam, Mobile Number aur City sahi se bharein.');
                return;
            }

            const refId = 'DG-' + Math.floor(100000 + Math.random() * 900000);
            if (modalRefNo) modalRefNo.textContent = refId;

            const waText = encodeURIComponent(`Namaste DG Power Solar! Maine Website par Solar Inquiry submit ki hai. 
Booking Ref: ${refId}
Naam: ${name}
State: ${state}
City: ${city}
Monthly Bill: ₹${bill}
Kripya mere state ki total Govt Subsidy breakdown aur free site survey schedule karein.`);
            
            const waUrl = `https://wa.me/${window.SOLAR_DATA.company.whatsapp}?text=${waText}`;
            if (whatsappLeadLink) whatsappLeadLink.setAttribute('href', waUrl);

            if (successModal) {
                successModal.classList.add('open');
            }

            quoteForm.reset();
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            if (successModal) successModal.classList.remove('open');
        });
    }
});
