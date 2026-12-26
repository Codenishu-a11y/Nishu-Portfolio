document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("ethical-intro");
    const overview = document.getElementById("ethical-overview");
    const predictor = document.getElementById("ethical-predictor");

    const enterBtn = document.getElementById("enter-ethical");
    const skipBtn = document.getElementById("skip-ethical-intro");
    const openPredictorBtn = document.getElementById("open-predictor-btn");
    const backToOverviewBtn = document.getElementById("back-to-overview-btn");

    const form = document.getElementById("prediction-form");
    const categoryEl = document.getElementById("product-category");
    const baseCostEl = document.getElementById("base-cost");
    const fairWageEl = document.getElementById("fair-wage");
    const ecoMaterialEl = document.getElementById("eco-material");
    const carbonEl = document.getElementById("carbon-rating");
    const certEl = document.getElementById("certification");

    const baseCostVal = document.getElementById("base-cost-val");
    const fairWageVal = document.getElementById("fair-wage-val");
    const ecoMaterialVal = document.getElementById("eco-material-val");

    const predictedPriceEl = document.getElementById("predicted-price");
    const conventionalPriceEl = document.getElementById("conventional-price");
    const priceDeltaEl = document.getElementById("price-delta");
    const ethicsGradeEl = document.getElementById("ethics-grade");
    const ethicsScoreEl = document.getElementById("ethics-score");

    const presetButtons = document.querySelectorAll(".preset-btn");

    const PRESETS = {
        "cotton-tee": {
            label: "Organic Cotton Tee",
            category: "apparel",
            baseCost: 650,
            fairWage: 85,
            ecoMaterial: 80,
            carbon: "low",
            cert: "gots"
        },
        sneakers: {
            label: "Recycled Sneakers",
            category: "footwear",
            baseCost: 1950,
            fairWage: 78,
            ecoMaterial: 72,
            carbon: "medium",
            cert: "fairtrade"
        },
        "leather-bag": {
            label: "Artisan Tote Bag",
            category: "accessories",
            baseCost: 1400,
            fairWage: 92,
            ecoMaterial: 88,
            carbon: "low",
            cert: "fairtrade"
        },
        "ceramic-mug": {
            label: "Handcrafted Mug",
            category: "home",
            baseCost: 350,
            fairWage: 90,
            ecoMaterial: 85,
            carbon: "low",
            cert: "none"
        }
    };

    function notifyAi(stage, text) {
        window.dispatchEvent(new CustomEvent("ai-presenter-stage", {
            detail: { stage, text: text || "" }
        }));
    }

    function hideIntro() {
        if (intro && !intro.classList.contains("is-hidden")) {
            intro.classList.add("is-hidden");
            setTimeout(() => {
                if (intro) intro.style.display = "none";
            }, 750);
        } else if (intro) {
            intro.style.display = "none";
        }
    }

    function showOverview() {
        hideIntro();
        if (predictor) predictor.style.display = "none";
        if (overview) overview.style.display = "flex";
        window.scrollTo({ top: 0, behavior: "smooth" });
        notifyAi("ethical-overview");
    }

    function showPredictor() {
        hideIntro();
        if (overview) overview.style.display = "none";
        if (predictor) predictor.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
        runPrediction(false);
        notifyAi("ethical-predictor");
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "predictor") {
        if (intro) intro.style.display = "none";
        if (overview) overview.style.display = "none";
        if (predictor) predictor.style.display = "block";
        setTimeout(() => notifyAi("ethical-predictor"), 350);
    }

    if (enterBtn) enterBtn.addEventListener("click", showOverview);
    if (skipBtn) skipBtn.addEventListener("click", showPredictor);
    if (openPredictorBtn) openPredictorBtn.addEventListener("click", showPredictor);
    if (backToOverviewBtn) backToOverviewBtn.addEventListener("click", showOverview);

    function computePrediction() {
        const baseCost = Number(baseCostEl.value);
        const fairWage = Number(fairWageEl.value);
        const ecoMaterial = Number(ecoMaterialEl.value);
        const category = categoryEl.value;
        const carbon = carbonEl.value;
        const cert = certEl.value;

        const categoryMargin = {
            apparel: 1.7,
            footwear: 1.85,
            accessories: 1.8,
            home: 1.65
        }[category] || 1.7;

        const conventionalPrice = Math.round(baseCost * categoryMargin);

        const fairWageUplift = Math.round(baseCost * (fairWage / 100) * 0.24);
        const ecoUplift = Math.round(baseCost * (ecoMaterial / 100) * 0.16);
        const carbonOffset = carbon === "low" ? 45 : carbon === "medium" ? 80 : 120;
        const certUplift = cert === "none" ? 0 : Math.round(baseCost * 0.05);

        const ethicalPrice = conventionalPrice + fairWageUplift + ecoUplift + certUplift;

        const carbonScore = carbon === "low" ? 95 : carbon === "medium" ? 68 : 40;
        const certScore = cert === "none" ? 50 : 95;
        const ethicsScore = Math.round(
            fairWage * 0.42 +
            ecoMaterial * 0.30 +
            carbonScore * 0.18 +
            certScore * 0.10
        );

        let grade = "C";
        if (ethicsScore >= 85) grade = "A+";
        else if (ethicsScore >= 75) grade = "A";
        else if (ethicsScore >= 60) grade = "B";

        return {
            baseCost,
            conventionalPrice,
            ethicalPrice,
            uplift: ethicalPrice - conventionalPrice,
            fairWageUplift,
            ecoUplift,
            carbonOffset,
            marginPart: Math.max(0, conventionalPrice - baseCost - carbonOffset),
            ethicsScore,
            grade
        };
    }

    function runPrediction(announce) {
        baseCostVal.textContent = "₹" + Number(baseCostEl.value).toLocaleString("en-IN");
        fairWageVal.textContent = fairWageEl.value + "%";
        ecoMaterialVal.textContent = ecoMaterialEl.value + "%";

        const res = computePrediction();

        predictedPriceEl.textContent = "₹" + res.ethicalPrice.toLocaleString("en-IN");
        conventionalPriceEl.textContent = "₹" + res.conventionalPrice.toLocaleString("en-IN");
        priceDeltaEl.textContent = `+₹${res.uplift.toLocaleString("en-IN")} fair-value uplift vs conventional`;
        ethicsGradeEl.textContent = res.grade;
        ethicsScoreEl.textContent = `Score: ${res.ethicsScore} / 100`;

        const chartCanvas = document.getElementById("price-breakdown-chart");
        if (window.ethicalChart) {
            window.ethicalChart.destroy();
        }

        if (chartCanvas && typeof Chart !== "undefined") {
            window.ethicalChart = new Chart(chartCanvas, {
                type: "doughnut",
                data: {
                    labels: [
                        "Base Production",
                        "Fair-Wage Uplift",
                        "Eco-Materials",
                        "Logistics & Margin"
                    ],
                    datasets: [{
                        data: [
                            res.baseCost,
                            res.fairWageUplift,
                            res.ecoUplift,
                            res.marginPart + res.carbonOffset
                        ],
                        backgroundColor: [
                            "#e5a496",
                            "#55e6c1",
                            "#60a5fa",
                            "#fbbf24"
                        ],
                        borderWidth: 0,
                        hoverOffset: 10
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: "bottom",
                            labels: {
                                color: "#e9e4f7",
                                padding: 14,
                                boxWidth: 12
                            }
                        }
                    }
                }
            });
        }

        if (announce) {
            notifyAi(
                "ethical-predicted",
                `Predicted Ethical Price is ₹${res.ethicalPrice.toLocaleString("en-IN")} (Grade ${res.grade}, Ethics Score ${res.ethicsScore}/100) — including ₹${res.fairWageUplift.toLocaleString("en-IN")} for fair wages and ₹${res.ecoUplift.toLocaleString("en-IN")} for sustainable materials!`
            );
        }
    }

    presetButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const p = PRESETS[btn.dataset.preset];
            if (!p) return;

            presetButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            categoryEl.value = p.category;
            baseCostEl.value = p.baseCost;
            fairWageEl.value = p.fairWage;
            ecoMaterialEl.value = p.ecoMaterial;
            carbonEl.value = p.carbon;
            certEl.value = p.cert;

            runPrediction(true);
        });
    });

    [baseCostEl, fairWageEl, ecoMaterialEl, categoryEl, carbonEl, certEl].forEach((el) => {
        el.addEventListener("input", () => runPrediction(false));
        el.addEventListener("change", () => runPrediction(false));
    });

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            runPrediction(true);
        });
    }

    runPrediction(false);
});
