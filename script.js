 
        const counters = document.querySelectorAll(".counter");

        const startCounter = (counter) => {
            const target = parseFloat(counter.getAttribute("data-target"));
            const suffix = counter.getAttribute("data-suffix") || "";
            const duration = 2000;

            let start = 0;
            const increment = target / (duration / 16);

            const updateCounter = () => {
                start += increment;

                if (start < target) {
                    counter.innerText =
                        (target % 1 !== 0 ? start.toFixed(1) : Math.floor(start)) + suffix;

                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target + suffix;
                }
            };

            updateCounter();
        };

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        startCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => {
            observer.observe(counter);
        }); 
        (function () {
            // Tab switching functionality
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');

            function switchTab(tabId) {
                // Hide all tab contents
                tabContents.forEach(content => {
                    content.style.display = 'none';
                    content.classList.remove('active-tab');
                });
                // Show selected tab content
                const activeContent = document.querySelector(`[data-tab-content="${tabId}"]`);
                if (activeContent) {
                    activeContent.style.display = 'block';
                    activeContent.classList.add('active-tab');
                }
                // Update button styles
                tabBtns.forEach(btn => {
                    const btnTabId = btn.getAttribute('data-tab');
                    if (btnTabId === tabId) {
                        btn.classList.remove('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
                        btn.classList.add('bg-primary', 'text-white');
                    } else {
                        btn.classList.remove('bg-primary', 'text-white');
                        btn.classList.add('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
                    }
                });
            }

            // Add click event listeners to all tab buttons
            tabBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const tabId = btn.getAttribute('data-tab');
                    if (tabId) {
                        switchTab(tabId);
                        // Reset counters animation when tab changes (remove and re-add observer or restart)
                        restartCountersForActiveTab();
                    }
                });
            });

            // Counter Animation Logic
            const counterElements = document.querySelectorAll('.counter-value');

            function animateCounter(element, targetValue, suffix = '') {
                let startValue = 0;
                const duration = 1500; // 1.5 seconds
                const stepTime = 16; // ~60fps
                const steps = duration / stepTime;
                const increment = targetValue / steps;
                let currentStep = 0;

                const updateCounter = () => {
                    currentStep++;
                    let currentValue = startValue + (increment * currentStep);
                    if (currentStep >= steps) {
                        currentValue = targetValue;
                        if (Number.isInteger(targetValue)) {
                            element.innerText = Math.floor(currentValue) + suffix;
                        } else {
                            element.innerText = currentValue.toFixed(1) + suffix;
                        }
                        return;
                    }
                    if (Number.isInteger(targetValue)) {
                        element.innerText = Math.floor(currentValue) + suffix;
                    } else {
                        element.innerText = currentValue.toFixed(1) + suffix;
                    }
                    requestAnimationFrame(() => setTimeout(updateCounter, stepTime));
                };
                updateCounter();
            }

            function isElementInViewport(el) {
                const rect = el.getBoundingClientRect();
                const buffer = 100;
                return (
                    rect.top <= (window.innerHeight + buffer) && rect.bottom >= 0
                );
            }

            let animatedCounters = new Set();

            function startCountersIfVisible() {
                const activeTab = document.querySelector('.tab-content.active-tab') || document.querySelector('[data-tab-content="travel"]');
                if (!activeTab) return;
                const counters = activeTab.querySelectorAll('.counter-value');
                counters.forEach(counter => {
                    if (animatedCounters.has(counter)) return;
                    if (isElementInViewport(counter)) {
                        const targetRaw = counter.getAttribute('data-target');
                        if (targetRaw) {
                            let target = parseFloat(targetRaw);
                            let suffix = '';
                            if (counter.innerText.includes('%') || (targetRaw && !isNaN(target) && counter.innerText.includes('%'))) suffix = '%';
                            else if (counter.innerText.includes('x') || (targetRaw && counter.innerText.includes('x'))) suffix = 'x';
                            else suffix = '';
                            animateCounter(counter, target, suffix);
                            animatedCounters.add(counter);
                        }
                    }
                });
            }

            function restartCountersForActiveTab() {
                // reset tracked counters set and restart for visible counters in new active tab
                animatedCounters.clear();
                startCountersIfVisible();
            }

            // Intersection Observer for scroll-based trigger
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const counter = entry.target;
                        if (!animatedCounters.has(counter)) {
                            const targetRaw = counter.getAttribute('data-target');
                            if (targetRaw) {
                                let target = parseFloat(targetRaw);
                                let suffix = '';
                                if (counter.innerText.includes('%') || (targetRaw && !isNaN(target) && counter.innerText.includes('%'))) suffix = '%';
                                else if (counter.innerText.includes('x') || (targetRaw && counter.innerText.includes('x'))) suffix = 'x';
                                else suffix = '';
                                animateCounter(counter, target, suffix);
                                animatedCounters.add(counter);
                            }
                        }
                        observer.unobserve(counter);
                    }
                });
            }, { threshold: 0.2 });

            // Observe all counters initially but only within active tab dynamically
            function observeAllCounters() {
                document.querySelectorAll('.counter-value').forEach(counter => {
                    observer.observe(counter);
                });
            }

            // For dynamic tabs, ensure counters are observed after tab switch
            function reObserveCounters() {
                const activeTab = document.querySelector('.tab-content.active-tab') || document.querySelector('[data-tab-content="travel"]');
                if (activeTab) {
                    const counters = activeTab.querySelectorAll('.counter-value');
                    counters.forEach(counter => {
                        if (!animatedCounters.has(counter)) {
                            observer.observe(counter);
                        }
                    });
                }
            }

            // Initially set travel as active and hide others
            document.querySelectorAll('.tab-content').forEach(content => {
                if (content.getAttribute('data-tab-content') !== 'travel') {
                    content.style.display = 'none';
                    content.classList.remove('active-tab');
                } else {
                    content.style.display = 'block';
                    content.classList.add('active-tab');
                }
            });

            // Set travel button active on pageload
            const defaultBtn = document.querySelector('.tab-btn[data-tab="travel"]');
            if (defaultBtn) {
                defaultBtn.classList.remove('bg-gray-100', 'text-gray-600', 'hover:bg-gray-200');
                defaultBtn.classList.add('bg-primary', 'text-white');
            }

            observeAllCounters();
            window.addEventListener('scroll', startCountersIfVisible);
            window.addEventListener('resize', startCountersIfVisible);
            startCountersIfVisible();
            setTimeout(() => {
                startCountersIfVisible();
                reObserveCounters();
            }, 300);
        })(); 
        // Make all FAQ accordions work - no design changes, just functionality
        (function () {
            var buttons = document.querySelectorAll('.faq-btn');

            buttons.forEach(function (button) {
                button.addEventListener('click', function () {
                    // Get the content div (next sibling is the content div)
                    var content = this.nextElementSibling;
                    var icon = this.querySelector('.faq-icon');

                    // Toggle the content visibility
                    if (content.style.display === 'none' || !content.style.display) {
                        content.style.display = 'block';
                        if (icon) {
                            icon.style.transform = 'rotate(45deg)';
                        }
                    } else {
                        content.style.display = 'none';
                        if (icon) {
                            icon.style.transform = 'rotate(0deg)';
                        }
                    }
                });
            });
        })(); 
        // Testimonial Slider Functionality
        (function () {
            const testimonials = document.querySelectorAll('.testimonial-item');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            let currentIndex = 0;
            const totalTestimonials = testimonials.length;

            // Function to show testimonial at given index
            function showTestimonial(index) {
                // Hide all testimonials
                testimonials.forEach(function (testimonial, i) {
                    if (i === index) {
                        testimonial.style.display = 'block';
                    } else {
                        testimonial.style.display = 'none';
                    }
                });
            }

            // Show previous testimonial
            function prevTestimonial() {
                currentIndex--;
                if (currentIndex < 0) {
                    currentIndex = totalTestimonials - 1;
                }
                showTestimonial(currentIndex);
            }

            // Show next testimonial
            function nextTestimonial() {
                currentIndex++;
                if (currentIndex >= totalTestimonials) {
                    currentIndex = 0;
                }
                showTestimonial(currentIndex);
            }

            // Add event listeners to buttons
            if (prevBtn) {
                prevBtn.addEventListener('click', prevTestimonial);
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', nextTestimonial);
            }

            // Initialize: show first testimonial
            showTestimonial(0);

            // Optional: Auto-slide every 5 seconds
            let autoSlide = setInterval(function () {
                nextTestimonial();
            }, 5000);

            // Pause auto-slide when hovering over the testimonials section
            const section = document.querySelector('#index.html');
            if (section) {
                section.addEventListener('mouseenter', function () {
                    clearInterval(autoSlide);
                });
                section.addEventListener('mouseleave', function () {
                    autoSlide = setInterval(function () {
                        nextTestimonial();
                    }, 5000);
                });
            }
        })(); 
        // FAQ Accordion Functionality
        (function () {
            // Select all FAQ buttons
            const faqButtons = document.querySelectorAll('#faqs .faq-btn');

            faqButtons.forEach(function (button) {
                button.addEventListener('click', function () {
                    // Get the content div (next sibling)
                    const content = this.nextElementSibling;
                    // Get the icon span inside this button
                    const icon = this.querySelector('.faq-icon');

                    // Close all other FAQs (optional - uncomment if you want only one open at a time)
                    // If you want only one FAQ open at a time, uncomment this section:
                    /*
                    faqButtons.forEach(function(otherBtn) {
                        if (otherBtn !== button) {
                            const otherContent = otherBtn.nextElementSibling;
                            const otherIcon = otherBtn.querySelector('.faq-icon');
                            if (otherContent && otherContent.style.display === 'block') {
                                otherContent.style.display = 'none';
                                if (otherIcon) {
                                    otherIcon.style.transform = 'rotate(0deg)';
                                    otherIcon.textContent = '+';
                                }
                            }
                        }
                    });
                    */

                    // Toggle current FAQ
                    if (content.style.display === 'none' || !content.style.display) {
                        content.style.display = 'block';
                        if (icon) {
                            icon.style.transform = 'rotate(45deg)';
                            icon.textContent = '×';
                        }
                    } else {
                        content.style.display = 'none';
                        if (icon) {
                            icon.style.transform = 'rotate(0deg)';
                            icon.textContent = '+';
                        }
                    }
                });
            });
        })(); 
        document.addEventListener("DOMContentLoaded", function () {
            var navToggle = document.getElementById("navToggle");
            var mobileMenu = document.getElementById("mobileMenu");
            if (!navToggle || !mobileMenu) return;

            // Mobile menu toggle
            navToggle.addEventListener("click", function () {
                var isHidden = mobileMenu.classList.toggle("hidden");
                var icon = navToggle.querySelector("i");
                if (icon)
                    icon.className = isHidden
                        ? "ri-menu-line text-xl"
                        : "ri-close-line text-xl";
            });

            // FAQ accordion (Index page)
            var faqSection = document.getElementById("faqs");
            if (faqSection) {
                var faqButtons = faqSection.querySelectorAll(
                    "button.w-full.flex.items-start.justify-between"
                );
                faqButtons.forEach(function (btn) {
                    btn.setAttribute("type", "button");
                    btn.setAttribute("aria-expanded", "false");

                    // Ensure we have an answer element right after the button.
                    // (If your HTML differs, it will fail silently.)
                    btn.addEventListener("click", function () {
                        var card = btn.closest(".border");
                        if (!card) return;

                        var expanded = btn.getAttribute("aria-expanded") === "true";
                        var next = btn.parentElement && btn.parentElement.nextElementSibling;

                        if (!expanded) {
                            btn.setAttribute("aria-expanded", "true");
                            if (next && next.classList.contains("hidden")) {
                                next.classList.remove("hidden");
                            }
                        } else {
                            btn.setAttribute("aria-expanded", "false");
                            if (next && next.classList.contains("hidden") === false) {
                                next.classList.add("hidden");
                            }
                        }
                    });
                });
            }

            // Services mega-menu: desktop hover + click toggle + outside click close
            (function () {
                var servicesMega = document.querySelector(".services-mega");
                var triggers = document.querySelectorAll(".services-trigger");
                if (!servicesMega || !triggers.length) return;

                // Close helper
                function close() {
                    triggers.forEach(function (btn) {
                        btn.classList.remove("services-open");
                        var arrow = btn.querySelector(".services-arrow");
                        if (arrow) arrow.style.transform = "";
                    });
                    servicesMega.classList.add("hidden");
                }

                // Open helper
                function open() {
                    triggers.forEach(function (btn) {
                        btn.classList.add("services-open");
                        var arrow = btn.querySelector(".services-arrow");
                        if (arrow) arrow.style.transform = "rotate(180deg)";
                    });
                    servicesMega.classList.remove("hidden");
                }

                // Outside click close
                document.addEventListener("click", function (e) {
                    var inside = e.target.closest(".services-trigger") || e.target.closest(".services-mega");
                    if (!inside) close();
                });

                // Click toggle
                triggers.forEach(function (btn) {
                    btn.addEventListener("click", function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        if (servicesMega.classList.contains("hidden")) open();
                        else close();
                    });

                    // Hover: show/hide on desktop
                    btn.addEventListener("mouseenter", function () {
                        // if user toggled off by click, still allow hover open
                        if (window.innerWidth >= 1024) open();
                    });

                    btn.addEventListener("mouseleave", function () {
                        if (window.innerWidth >= 1024) {
                            // Delay lets pointer move into mega
                            setTimeout(function () {
                                var stillHovering = btn.matches(":hover") || servicesMega.matches(":hover");
                                if (!stillHovering) close();
                            }, 120);
                        }
                    });
                });
            })();

            // Keyboard accessibility for Services trigger
            document.querySelectorAll(".services-trigger").forEach(function (btn) {
                btn.setAttribute("tabindex", "0");
                btn.addEventListener("keydown", function (ev) {
                    if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        btn.click();
                    }
                });
            });

        }); 
        document.addEventListener('DOMContentLoaded', function () {
            // Mobile menu toggle
            const navToggle = document.getElementById('navToggle');
            const mobileMenu = document.getElementById('mobileMenu');

            if (navToggle && mobileMenu) {
                navToggle.addEventListener('click', function (e) {
                    e.stopPropagation();
                    if (mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.remove('hidden');
                        navToggle.innerHTML = '<i class="fas fa-times text-xl"></i>';
                    } else {
                        mobileMenu.classList.add('hidden');
                        navToggle.innerHTML = '<i class="fas fa-bars text-xl"></i>';
                    }
                });
            }

            // Mobile accordion functionality
            const accordionBtns = document.querySelectorAll('.mobile-accordion-btn');

            accordionBtns.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    const content = this.nextElementSibling;
                    const icon = this.querySelector('.fa-chevron-down');

                    // Close other accordions (optional - uncomment if you want only one open at a time)
                    // accordionBtns.forEach(function(otherBtn) {
                    //     if (otherBtn !== btn) {
                    //         const otherContent = otherBtn.nextElementSibling;
                    //         const otherIcon = otherBtn.querySelector('.fa-chevron-down');
                    //         if (otherContent && !otherContent.classList.contains('hidden')) {
                    //             otherContent.classList.add('hidden');
                    //             if (otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                    //         }
                    //     }
                    // });

                    // Toggle current accordion
                    if (content.classList.contains('hidden')) {
                        content.classList.remove('hidden');
                        if (icon) icon.style.transform = 'rotate(180deg)';
                    } else {
                        content.classList.add('hidden');
                        if (icon) icon.style.transform = 'rotate(0deg)';
                    }
                });
            });
        }); 
        // Mobile menu toggle - WORKING with your original IDs
        const navToggle = document.getElementById('navToggle');
        const mobileMenu = document.getElementById('mobileMenu');

        if (navToggle && mobileMenu) {
            navToggle.addEventListener('click', function () {
                if (mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.remove('hidden');
                    // Change the icon to X when open
                    navToggle.innerHTML = '<i class="fas fa-times text-xl"></i>';
                } else {
                    mobileMenu.classList.add('hidden');
                    // Change the icon back to bars when closed
                    navToggle.innerHTML = '<i class="fas fa-bars text-xl"></i>';
                }
            });
        }
  
        const cards = document.querySelectorAll(".card");

        cards.forEach((card, index) => {
            card.addEventListener("mouseenter", () => {
                cards.forEach((c, i) => {
                    c.classList.remove("active", "move-up", "move-down");

                    if (i < index) {
                        c.classList.add("move-up"); // upar wale left
                    } else if (i > index) {
                        c.classList.add("move-down"); // neeche wale right
                    }
                });

                card.classList.add("active");
            });

            card.addEventListener("mouseleave", () => {
                cards.forEach((c) => {
                    c.classList.remove("active", "move-up", "move-down");
                });
            });
        }); 