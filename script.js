document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Supabase Configuration
    const supabaseUrl = 'https://vjerkcfmzmczivsjqcxi.supabase.co';
    const supabaseKey = 'sb_publishable_cUhv5GdCP6wJy0j-rPM3XA_9i5NjxyZ';
    window.supabase = supabase.createClient(supabaseUrl, supabaseKey);

    // Use local data as fallback
    window.siteData = {
        heroSubtitle: "The Art of Automotive Perfection",
        heroTitle: "PREMIUM CAR DETAILING STUDIO",
        heroDesc: "Protect • Restore • Shine Your Car. Experience the ultimate in automotive care with our bespoke detailing services.",
        heroImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070",
        beforeImage: "before detailing 1.jpg",
        afterImage: "after car 1.jpeg",
        contactAddress: "kgf car detailing planet",
        contactPhone: "123456789",
        contactEmail: "info@detailingplanet.com",
        socialInstagramUrl: "https://instagram.com/detailingplanet_studio",
        socialFacebookUrl: "https://facebook.com",
        socialTwitterUrl: "https://twitter.com",
        socialInstagramHandle: "@detailingplanet_studio",
        services: [
            { id: '1', title: 'Ceramic Coating', desc: 'Ultra-durable protection that provides a deep gloss and hydrophobic properties.', icon: 'shield', image: 'ceramic coating.jpg', price: 'Contact for Price', materials: 'Premium Materials Included' },
            { id: '2', title: 'PPF Installation', desc: 'Self-healing paint protection film to guard against rock chips and scratches.', icon: 'zap', image: 'ppf installation.jpg', price: 'Contact for Price', materials: 'Premium Materials Included' },
            { id: '3', title: 'Interior Detailing', desc: 'Deep cleaning and conditioning of all interior surfaces for a factory-fresh feel.', icon: 'wind', image: 'interior.jpg', price: 'Contact for Price', materials: 'Premium Materials Included' },
            { id: '4', title: 'Exterior Detailing', desc: 'Meticulous hand wash and decontamination followed by high-quality wax or sealant.', icon: 'droplets', image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800', price: 'Contact for Price', materials: 'Premium Materials Included' },
            { id: '5', title: 'Paint Correction', desc: 'Multi-stage machine polishing to remove swirls, scratches, and oxidation.', icon: 'eraser', image: 'paint correction.jpg', price: 'Contact for Price', materials: 'Premium Materials Included' },
            { id: '6', title: 'Foam Wash', desc: 'Touchless pre-wash and gentle hand wash using premium pH-balanced soaps.', icon: 'sparkles', image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800', price: 'Contact for Price', materials: 'Premium Materials Included' }
        ],
        packages: [
            { id: '1', title: 'Basic Wash', price: '₹2,499', features: ['Hand Wash & Dry', 'Wheel & Tire Cleaning', 'Interior Vacuum', 'Window Cleaning', 'Tire Dressing'], isPopular: false },
            { id: '2', title: 'Premium Detailing', price: '₹14,999', features: ['Everything in Basic', 'Clay Bar Treatment', 'Single Stage Polish', 'Interior Steam Cleaning', 'Leather Conditioning', 'Engine Bay Cleaning'], isPopular: true },
            { id: '3', title: 'Ultimate Protection', price: '₹44,999', features: ['Everything in Premium', 'Multi-Stage Correction', 'Ceramic Coating (2 Year)', 'Interior Ceramic Coating', 'Wheel Coating', 'Glass Coating'], isPopular: false }
        ],
        instagram: [
            { id: '1', image: 'https://images.unsplash.com/photo-1597404294360-feeeda04612e?auto=format&fit=crop&q=80&w=400', likes: '1.2k', comments: '48' },
            { id: '2', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=400', likes: '1.5k', comments: '52' },
            { id: '3', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400', likes: '1.8k', comments: '41' },
            { id: '4', image: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&q=80&w=400', likes: '2.1k', comments: '64' }
        ],
        reviews: [
            { id: '1', name: 'James Wilson', car: 'Porsche 911 GT3', review: 'The attention to detail is unmatched. My Porsche looks better than the day I picked it up from the showroom. The ceramic coating is incredible.', rating: 5, image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200' },
            { id: '2', name: 'Sarah Chen', car: 'Tesla Model S Plaid', review: 'Detailing Planet did an amazing job with the PPF installation. You can\'t even tell it\'s there, and the peace of mind while driving is worth every rupee.', rating: 5, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200' },
            { id: '3', name: 'Arjun Mehta', car: 'BMW M4 Competition', review: 'I\'ve tried many studios, but the level of professionalism here is superior. The interior detailing removed stains I thought were permanent. Highly recommended!', rating: 5, image: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&q=80&w=200' }
        ]
    };

    window.testimonials = window.siteData.reviews;
    let currentTestimonial = 0;

    // Helper to persist all real-time changes
    window.saveSiteData = async function() {
        try {
            await window.supabase.from('platform').update({ data: window.siteData }).eq('id', 'globalSettings');
        } catch (e) {
            console.error('Supabase sync failed:', e);
        }
    };

    // Try to load from Supabase, fallback to local data
    try {
        const { data: platformRow, error } = await window.supabase
            .from('platform')
            .select('data')
            .eq('id', 'globalSettings')
            .single();
            
        if (platformRow && platformRow.data) {
            window.siteData = { ...window.siteData, ...platformRow.data };
            window.testimonials = platformRow.data.reviews || window.siteData.reviews;
        }

        // Setup Realtime Listener
        window.supabase.channel('public:platform')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'platform', filter: 'id=eq.globalSettings' }, (payload) => {
                if(payload.new && payload.new.data) {
                    window.siteData = { ...window.siteData, ...payload.new.data };
                    window.testimonials = window.siteData.reviews;
                    updateMainPageContent();
                }
            }).subscribe();

    } catch (error) {
        console.log('Using local data, Supabase not available:', error.message);
    }

    const setText = (id, text) => { const el = document.getElementById(id); if(el) el.textContent = text; };
    const setSrc = (id, src) => { const el = document.getElementById(id); if(el) el.src = src; };
    const setHref = (id, hr) => { const el = document.getElementById(id); if(el) el.href = hr; };

    const data = window.siteData;

    // Update Hero Section
    if (data.heroTitle) {
        const titleEl = document.getElementById('dyn-heroTitle');
        if(titleEl) titleEl.innerHTML = data.heroTitle.replace('DETAILING STUDIO', '<br /><span class="text-white">DETAILING STUDIO</span>');
    }
    if (data.heroSubtitle) setText('dyn-heroSubtitle', data.heroSubtitle);
    if (data.heroDesc) setText('dyn-heroDesc', data.heroDesc);
    if (data.heroImage) setSrc('dyn-heroImage', data.heroImage);
    
    if (data.beforeImage) setSrc('dyn-beforeImage', data.beforeImage);
    if (data.afterImage) setSrc('dyn-afterImage', data.afterImage);
    if (data.contactAddress) setText('dyn-contactAddress', data.contactAddress);
    if (data.contactPhone) setText('dyn-contactPhone', data.contactPhone);
    if (data.contactEmail) setText('dyn-contactEmail', data.contactEmail);

    if (data.socialInstagramUrl) {
        setHref('dyn-socialInstagramUrl', data.socialInstagramUrl);
        setHref('dyn-socialInstagramBtnUrl', data.socialInstagramUrl);
    }
    if (data.socialFacebookUrl) setHref('dyn-socialFacebookUrl', data.socialFacebookUrl);
    if (data.socialTwitterUrl) setHref('dyn-socialTwitterUrl', data.socialTwitterUrl);
    if (data.socialInstagramHandle) setText('dyn-socialInstagramHandle', data.socialInstagramHandle);

    // Services
    if (data.services && data.services.length > 0) {
        const sGrid = document.getElementById('dyn-services-grid');
        if (sGrid) {
            sGrid.innerHTML = data.services.map((s, idx) => `
                <div class="reveal active service-card group relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 hover:border-premium-gold/50 transition-all duration-500 cursor-pointer" onclick="openServiceModal(${idx})">
                  <div class="aspect-video overflow-hidden">
                    <img src="${s.image}" alt="${s.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div class="p-8 flex flex-col h-full">
                    <div class="w-12 h-12 rounded-xl bg-premium-gold/10 flex items-center justify-center mb-6 group-hover:bg-premium-gold transition-colors duration-500">
                      <i data-lucide="${s.icon}" class="w-6 h-6 text-premium-gold group-hover:text-black transition-colors duration-500"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 group-hover:text-premium-gold transition-colors">${s.title}</h3>
                    <p class="text-zinc-400 text-sm leading-relaxed line-clamp-2 flex-grow">${s.desc}</p>
                    <p class="text-premium-gold text-sm font-bold mt-6 flex items-center gap-2 group-hover:translate-x-2 transition-transform">View Details & Pricing <i data-lucide="arrow-right" class="w-4 h-4"></i></p>
                  </div>
                </div>
            `).join('');
        }
    }

    // Packages
    if (data.packages && data.packages.length > 0) {
        const pGrid = document.getElementById('dyn-packages-grid');
        if (pGrid) {
            pGrid.innerHTML = data.packages.map(p => `
                <div class="reveal active ${p.isPopular ? 'relative p-8 rounded-3xl border bg-zinc-900 border-premium-gold shadow-[0_0_30px_rgba(212,175,55,0.1)] scale-105 z-10' : 'p-8 rounded-3xl border bg-zinc-900/50 border-white/5 hover:border-white/20'} transition-all duration-500">
                  ${p.isPopular ? '<div class="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Most Popular</div>' : ''}
                  <div class="mb-8">
                    <h3 class="text-2xl font-bold mb-2">${p.title}</h3>
                    <div class="flex items-baseline gap-1">
                      <span class="text-4xl font-black text-premium-gold">${p.price}</span>
                      <span class="text-zinc-500 text-sm">/ starting at</span>
                    </div>
                  </div>
                  <ul class="space-y-4 mb-10">
                    ${p.features.map(f => `
                        <li class="flex items-center gap-3 text-zinc-300 text-sm">
                          <i data-lucide="check" class="w-5 h-5 text-premium-gold shrink-0"></i> ${f}
                        </li>
                    `).join('')}
                  </ul>
                  <button onclick="openBookingModal('${p.title}')" class="w-full py-4 rounded-xl font-bold uppercase tracking-wider transition-all ${p.isPopular ? 'gold-gradient text-black hover:scale-[1.02]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}">Book Now</button>
                </div>
            `).join('');
        }
    }

    // Instagram
    if (data.instagram && data.instagram.length > 0) {
        const iGrid = document.getElementById('dyn-instagram-grid');
        if (iGrid) {
            iGrid.innerHTML = data.instagram.map(i => `
                <div class="reveal active group relative aspect-square overflow-hidden rounded-xl cursor-pointer">
                  <img src="${i.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <div class="flex items-center gap-2 text-white">
                      <i data-lucide="heart" class="w-5 h-5"></i>
                      <span class="font-bold">${i.likes}</span>
                    </div>
                    <div class="flex items-center gap-2 text-white">
                      <i data-lucide="message-circle" class="w-5 h-5"></i>
                      <span class="font-bold">${i.comments}</span>
                    </div>
                  </div>
                </div>
            `).join('');
        }
    }

    // Reviews
    if (data.reviews && data.reviews.length > 0) {
        window.testimonials = data.reviews;
        updateTestimonial(0);
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    const navLogo = document.getElementById('nav-logo');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('py-2', 'bg-black/90', 'backdrop-blur-md');
            navbar.classList.remove('py-4');
            if (navLogo) {
                navLogo.classList.remove('h-24', 'md:h-28');
                navLogo.classList.add('h-16');
            }
        } else {
            navbar.classList.remove('py-2', 'bg-black/90', 'backdrop-blur-md');
            navbar.classList.add('py-4');
            if (navLogo) {
                navLogo.classList.remove('h-16');
                navLogo.classList.add('h-24', 'md:h-28');
            }
        }
    });
    
    // Load Gallery asynchronously
    if (typeof window.loadGallery === 'function') {
        window.loadGallery();
    }

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Comparison Slider
    const container = document.getElementById('comparison-container');
    if (container) {
        const beforeImage = container.querySelector('#dyn-beforeImage');
        const afterImage = container.querySelector('#after-image');
        const slider = container.querySelector('#slider-handle');
        const sliderLine = container.querySelector('#slider-handle');


        if (beforeImage && afterImage && slider && sliderLine) {
            let isDragging = false;

            const updateSliderPosition = (x) => {
                const rect = container.getBoundingClientRect();
                let position = x - rect.left;
                position = Math.max(0, Math.min(position, rect.width));
                const percentage = (position / rect.width) * 100;
                
                slider.style.left = `${percentage}%`;
                sliderLine.style.left = `${percentage}%`;
                afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
            };

            slider.addEventListener('mousedown', () => isDragging = true);
            document.addEventListener('mouseup', () => isDragging = false);
            document.addEventListener('mousemove', (e) => {
                if (isDragging) updateSliderPosition(e.clientX);
            });
            
            slider.addEventListener('touchstart', () => isDragging = true);
            document.addEventListener('touchend', () => isDragging = false);
            document.addEventListener('touchmove', (e) => {
                if (isDragging) updateSliderPosition(e.touches[0].clientX);
            });

            // Initialize slider at 50%
            updateSliderPosition(container.getBoundingClientRect().left + container.getBoundingClientRect().width / 2);
        }
    }

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');

    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });

    // Booking Modal
    const bookingModal = document.getElementById('booking-modal');
    const closeModal = document.getElementById('close-modal');
    const bookButtons = document.querySelectorAll('[onclick*="booking-modal"], .gold-gradient');

    const bindBookingButtons = () => {
        bookButtons.forEach(btn => {
            if (!btn.hasAttribute('data-listener')) {
                btn.setAttribute('data-listener', 'true');
                btn.addEventListener('click', (e) => {
                    if(btn.type !== 'submit') e.preventDefault();
                    bookingModal.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                });
            }
        });
        lucide.createIcons();
    }
    bindBookingButtons();

    closeModal.addEventListener('click', () => {
        bookingModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    // Service Modal Logic
    window.openServiceModal = (idx) => {
        const service = window.siteData?.services?.[idx];
        if (!service) return;
        
        const setEl = (id, text) => { const el = document.getElementById(id); if(el) el.textContent = text; };
        
        setEl('sm-title', service.title);
        setEl('sm-price', service.price);
        setEl('sm-desc', service.desc);
        setEl('sm-materials', service.materials);
        
        const img = document.getElementById('sm-image');
        if (img) img.src = service.image;
        
        const icon = document.getElementById('sm-icon');
        if (icon) icon.setAttribute('data-lucide', service.icon);
        
        document.getElementById('service-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        lucide.createIcons();
    };

    document.getElementById('sm-book-btn')?.addEventListener('click', () => {
        document.getElementById('service-modal').classList.add('hidden');
        const serviceTitle = document.getElementById('sm-title')?.textContent;
        if(window.openBookingModal) window.openBookingModal(serviceTitle);
    });

    window.openBookingModal = (serviceName) => {
        const modal = document.getElementById('booking-modal');
        if (modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            const select = document.getElementById('mb-service');
            if (select && serviceName) {
                let found = false;
                Array.from(select.options).forEach(opt => {
                    if (opt.value === serviceName) {
                        opt.selected = true;
                        found = true;
                    }
                });
                if (!found) select.value = 'Other';
            }
        }
    };

    document.getElementById('close-service-modal')?.addEventListener('click', () => {
        document.getElementById('service-modal').classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    // Handle Form Submission for all booking forms
    document.querySelectorAll('#booking-form, #modal-booking-form').forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = e.target.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Get values from the submitted form's inputs using attribute selectors
            const getName = () => e.target.querySelector('[id$="-name"]').value;
            const getPhone = () => e.target.querySelector('[id$="-phone"]').value;
            const getCar = () => e.target.querySelector('[id$="-car"]').value;
            const getService = () => e.target.querySelector('[id$="-service"]').value;
            const getDate = () => e.target.querySelector('[id$="-date"]').value;
            const getSuccessEl = () => e.target.querySelector('[id$="-success"]');

            const payload = {
                name: getName(),
                phone: getPhone(),
                carmodel: getCar(),
                servicetype: getService(),
                date: getDate(),
                createdat: new Date().toISOString()
            };

            submitBtn.textContent = 'Submitting...';
            submitBtn.disabled = true;

            try {
            const { data, error } = await window.supabase.from('appointments').insert([payload]).select();
            if (error) throw error;
            const docRef = data[0];


                const successEl = getSuccessEl();
                if (successEl) successEl.classList.remove('hidden');
                
                setTimeout(() => {
                    if (e.target.id === 'modal-booking-form') {
                        bookingModal.classList.add('hidden');
                        document.body.style.overflow = 'auto';
                    }
                    if (successEl) successEl.classList.add('hidden');
                    e.target.reset();
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                }, 2000);
            } catch (err) {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                console.error(err);
            }
        });
    });

    // Testimonials Carousel UI Logic
    function updateTestimonial(index) {
        if (window.testimonials.length === 0) return;
        const t = window.testimonials[index];


        const testimonialName = document.getElementById('testimonial-name');
        const testimonialCar = document.getElementById('testimonial-car');
        const testimonialReview = document.getElementById('testimonial-review');
        const testimonialImage = document.getElementById('testimonial-image');
        const testimonialRating = document.getElementById('testimonial-rating');
        
        if (testimonialName) testimonialName.textContent = t.name;
        if (testimonialCar) testimonialCar.textContent = t.car;
        if (testimonialReview) testimonialReview.textContent = t.review;
        if (testimonialImage) testimonialImage.src = t.image;
        if (testimonialRating) {
            testimonialRating.innerHTML = '';
            for (let i = 0; i < 5; i++) {
                const star = document.createElement('i');
                star.setAttribute('data-lucide', i < t.rating ? 'star' : 'star');
                star.className = i < t.rating ? 'w-5 h-5 text-yellow-400 fill-current' : 'w-5 h-5 text-zinc-600';
                testimonialRating.appendChild(star);
            }
            lucide.createIcons();
        }
    }

    if (window.testimonials.length > 0) {
        updateTestimonial(0);

        const prevBtn = document.getElementById('prev-testimonial');
        const nextBtn = document.getElementById('next-testimonial');

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                if(window.testimonials.length === 0) return;
                currentTestimonial = (currentTestimonial - 1 + window.testimonials.length) % window.testimonials.length;
                updateTestimonial(currentTestimonial);
            });

            nextBtn.addEventListener('click', () => {
                if(window.testimonials.length === 0) return;
                currentTestimonial = (currentTestimonial + 1) % window.testimonials.length;
                updateTestimonial(currentTestimonial);
            });
        }
    }

    // Scroll Reveal Animation
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach((r) => {
            const windowHeight = window.innerHeight;
            const elementTop = r.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                r.classList.add('active');
            }
        });
    }

    // Call reveal slightly later so DOM renders
    setTimeout(reveal, 200);
    window.addEventListener('scroll', reveal);
});

// Admin Authentication
const ADMIN_PIN = "admin123"; // Change this to your secure PIN

document.getElementById('admin-login-btn')?.addEventListener('click', () => {
    const pin = prompt('Enter Admin PIN:');
    if (pin === ADMIN_PIN) {
        showAdminDashboard();
    } else if (pin !== null) {
        alert('Invalid PIN. Access denied.');
    }
});

document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
    hideAdminDashboard();
});

function showAdminDashboard() {
    document.getElementById('secure-admin-dashboard').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    loadAdminContent();
}

function hideAdminDashboard() {
    document.getElementById('secure-admin-dashboard').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

async function loadAdminContent() {
    // Load initial tab content
    await loadAdminHero();
    setupTabNavigation();
}

function setupTabNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            // Update active states
            tabBtns.forEach(b => {
                b.classList.remove('bg-blue-600', 'text-white');
                b.classList.add('text-zinc-600', 'hover:bg-zinc-100');
            });
            btn.classList.remove('text-zinc-600', 'hover:bg-zinc-100');
            btn.classList.add('bg-blue-600', 'text-white');
            
            // Load content based on tab
            const tab = btn.dataset.tab;
            await loadAdminTab(tab);
        });
    });
}

async function loadAdminTab(tab) {
    const content = document.getElementById('admin-content');
    switch(tab) {
        case 'hero':
            await loadAdminHero();
            break;
        case 'services':
            await loadAdminServices();
            break;
        case 'packages':
            await loadAdminPackages();
            break;
        case 'reviews':
            await loadAdminReviews();
            break;
        case 'instagram':
            await loadAdminInstagram();
            break;
        case 'gallery':
            await loadAdminGallery();
            break;
        case 'appointments':
            await loadAdminAppointments();
            break;
    }
}

// Update main page content in real-time
function updateMainPageContent() {
    const data = window.siteData;
    
    // Update Hero Section
    const setText = (id, text) => { const el = document.getElementById(id); if(el) el.textContent = text; };
    const setSrc = (id, src) => { const el = document.getElementById(id); if(el) el.src = src; };
    
    if (data.heroTitle) {
        const titleEl = document.getElementById('dyn-heroTitle');
        if(titleEl) titleEl.innerHTML = data.heroTitle.replace('DETAILING STUDIO', '<br /><span class="gold-text-gradient">DETAILING STUDIO</span>');
    }
    if (data.heroSubtitle) setText('dyn-heroSubtitle', data.heroSubtitle);
    if (data.heroDesc) setText('dyn-heroDesc', data.heroDesc);
    if (data.heroImage) setSrc('dyn-heroImage', data.heroImage);
    if (data.beforeImage) setSrc('dyn-beforeImage', data.beforeImage);
    if (data.afterImage) setSrc('dyn-afterImage', data.afterImage);
    
    // Update Services
    if (data.services && data.services.length > 0) {
        const sGrid = document.getElementById('dyn-services-grid');
        if (sGrid) {
            sGrid.innerHTML = data.services.map((s, idx) => `
                <div class="reveal active service-card group relative overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 hover:border-premium-gold/50 transition-all duration-500 cursor-pointer" onclick="openServiceModal(${idx})">
                  <div class="aspect-video overflow-hidden">
                    <img src="${s.image}" alt="${s.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div class="p-8 flex flex-col h-full">
                    <div class="w-12 h-12 rounded-xl bg-premium-gold/10 flex items-center justify-center mb-6 group-hover:bg-premium-gold transition-colors duration-500">
                      <i data-lucide="${s.icon}" class="w-6 h-6 text-premium-gold group-hover:text-black transition-colors duration-500"></i>
                    </div>
                    <h3 class="text-xl font-bold mb-3 group-hover:text-premium-gold transition-colors">${s.title}</h3>
                    <p class="text-zinc-400 text-sm leading-relaxed line-clamp-2 flex-grow">${s.desc}</p>
                    <p class="text-premium-gold text-sm font-bold mt-6 flex items-center gap-2 group-hover:translate-x-2 transition-transform">View Details & Pricing <i data-lucide="arrow-right" class="w-4 h-4"></i></p>
                  </div>
                </div>
            `).join('');
        }
    }
    
    // Re-initialize Lucide icons
    lucide.createIcons();
}

async function loadAdminServices() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="shield-check" class="w-8 h-8 text-blue-600"></i> 
                Services Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">Manage your detailing services here.</p>
                <div class="mb-6 p-4 border border-zinc-200 rounded-lg bg-zinc-50">
                    <h3 class="font-bold text-zinc-900 mb-4">Add New Service</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Service Title *</label>
                            <input type="text" id="new-service-title" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Price</label>
                            <input type="text" id="new-service-price" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Icon (Lucide name)</label>
                            <input type="text" id="new-service-icon" placeholder="e.g. shield, spark, tool" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Description</label>
                            <textarea id="new-service-desc" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2" rows="2"></textarea>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Materials Used</label>
                            <input type="text" id="new-service-materials" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Upload Image</label>
                            <input type="file" accept="image/*" id="new-service-image" class="mb-2 w-full text-zinc-900">
                            <button id="new-service-btn" onclick="addService()" class="bg-green-600 text-white px-4 py-2 rounded text-sm w-full mt-2 hover:bg-green-700 transition">Add Service</button>
                        </div>
                    </div>
                </div>

                <h3 class="font-bold text-zinc-900 mb-4 mt-8">Current Services</h3>
                <div class="space-y-6">
                    ${window.siteData.services.map((service, idx) => `
                        <div class="p-4 border border-zinc-200 rounded-lg">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Service Title</label>
                                    <input type="text" value="${service.title}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="service-title-${idx}">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Price</label>
                                    <input type="text" value="${service.price}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="service-price-${idx}">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Description</label>
                                    <textarea class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" rows="3" id="service-desc-${idx}">${service.desc}</textarea>
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Materials Used</label>
                                    <input type="text" value="${service.materials || ''}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="service-materials-${idx}">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Icon (Lucide name)</label>
                                    <input type="text" value="${service.icon || 'tool'}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="service-icon-${idx}">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Service Image</label>
                                    <div class="flex items-center gap-4">
                                        <img src="${service.image}" class="w-20 h-20 object-cover border rounded">
                                        <div>
                                            <input type="file" accept="image/*" class="mb-2 text-zinc-900" id="service-image-${idx}">
                                            <div class="flex gap-2">
                                                <button type="button" onclick="uploadServiceImage(${idx})" class="bg-blue-600 text-white px-4 py-2 rounded text-sm">Upload New</button>
                                                <button type="button" onclick="deleteService(${idx})" class="bg-red-600 text-white px-4 py-2 rounded text-sm">Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button onclick="saveServices()" class="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg">Save All Services</button>
            </div>
        </section>
    `;
    lucide.createIcons();


}

async function loadAdminPackages() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="package" class="w-8 h-8 text-blue-600"></i> 
                Packages Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">Manage your service packages here.</p>
                <div class="space-y-6">
                    ${window.siteData.packages.map((pkg, idx) => `
                        <div class="p-4 border border-zinc-200 rounded-lg">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Package Title</label>
                                    <input type="text" value="${pkg.title}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="package-title-${idx}">
                                </div>
                                <div>
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Price</label>
                                    <input type="text" value="${pkg.price}" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" id="package-price-${idx}">
                                </div>
                                <div class="md:col-span-2">
                                    <label class="block text-sm font-medium text-zinc-900 mb-2">Features (one per line)</label>
                                    <textarea class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900" rows="4" id="package-features-${idx}">${pkg.features.join('\n')}</textarea>
                                </div>
                                <div class="md:col-span-2">
                                    <label class="flex items-center gap-2">
                                        <input type="checkbox" ${pkg.isPopular ? 'checked' : ''} id="package-popular-${idx}">
                                        <span class="text-sm font-medium text-zinc-900">Mark as Popular</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button onclick="savePackages()" class="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg">Save All Packages</button>
            </div>
        </section>
    `;
    lucide.createIcons();
}

async function loadAdminInstagram() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="instagram" class="w-8 h-8 text-blue-600"></i> 
                Instagram Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">Manage Instagram posts here. Add new posts or update existing ones.</p>
                
                <div class="mb-6 p-4 border border-zinc-200 rounded-lg bg-zinc-50">
                    <h3 class="font-bold text-zinc-900 mb-4">Add New Instagram Post</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Upload Image</label>
                            <input type="file" accept="image/*" id="new-instagram-image" class="mb-2 text-zinc-900">
                            <img id="new-instagram-preview" class="w-24 h-24 object-cover border rounded hidden">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Likes Count</label>
                            <input type="text" placeholder="1.2k" id="new-instagram-likes" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Comments Count</label>
                            <input type="text" placeholder="48" id="new-instagram-comments" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <button onclick="addInstagramPost()" class="bg-green-600 text-white px-4 py-2 rounded text-sm w-full">Add Post</button>
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <h3 class="font-bold text-zinc-900">Current Posts</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${window.siteData.instagram.map((post, idx) => `
                            <div class="p-4 border border-zinc-200 rounded-lg">
                                <div class="flex gap-4">
                                    <img src="${post.image}" class="w-20 h-20 object-cover border rounded">
                                    <div class="flex-1">
                                        <input type="file" accept="image/*" id="instagram-image-${idx}" class="mb-2 text-zinc-900">
                                        <input type="text" value="${post.likes}" placeholder="Likes" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2" id="instagram-likes-${idx}">
                                        <input type="text" value="${post.comments}" placeholder="Comments" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2" id="instagram-comments-${idx}">
                                        <div class="flex gap-2">
                                            <button onclick="updateInstagramPost(${idx})" class="bg-blue-600 text-white px-3 py-1 rounded text-sm">Update</button>
                                            <button onclick="deleteInstagramPost(${idx})" class="bg-red-600 text-white px-3 py-1 rounded text-sm">Delete</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>
    `;
    
    // Setup preview for new image
    document.getElementById('new-instagram-image')?.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const preview = document.getElementById('new-instagram-preview');
                preview.src = e.target.result;
                preview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    });
    
    lucide.createIcons();
}

async function loadAdminReviews() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="star" class="w-8 h-8 text-blue-600"></i> 
                Reviews Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">Manage customer reviews here.</p>
                
                <div class="mb-6 p-4 border border-zinc-200 rounded-lg bg-zinc-50">
                    <h3 class="font-bold text-zinc-900 mb-4">Add New Review</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Customer Name</label>
                            <input type="text" id="new-review-name" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Car Model</label>
                            <input type="text" id="new-review-car" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Rating (1-5)</label>
                            <input type="number" min="1" max="5" value="5" id="new-review-rating" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2">
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Review Content</label>
                            <textarea id="new-review-text" class="w-full border border-zinc-300 rounded px-3 py-2 text-zinc-900 mb-2" rows="2"></textarea>
                            <label class="block text-sm font-medium text-zinc-900 mb-2">Customer Image</label>
                            <input type="file" accept="image/*" id="new-review-image" class="mb-2 w-full text-zinc-900">
                            <button id="add-review-btn" onclick="addReview()" class="bg-green-600 text-white px-4 py-2 rounded text-sm w-full mt-2">Add Review</button>
                        </div>
                    </div>
                </div>

                <h3 class="font-bold text-zinc-900 mb-4">Current Reviews</h3>
                <div class="space-y-4">
                    ${window.siteData.reviews.map((review, idx) => `
                        <div class="p-4 border border-zinc-200 rounded-lg flex flex-col md:flex-row gap-4">
                            <img src="${review.image}" class="w-16 h-16 object-cover rounded-full border">
                            <div class="flex-1 w-full">
                                <input type="text" value="${review.name}" id="review-name-${idx}" class="w-full border border-zinc-300 rounded px-3 py-1 text-zinc-900 mb-1 text-sm font-bold">
                                <input type="text" value="${review.car}" id="review-car-${idx}" class="w-full border border-zinc-300 rounded px-3 py-1 text-zinc-900 mb-1 text-sm">
                                <textarea id="review-text-${idx}" class="w-full border border-zinc-300 rounded px-3 py-1 text-zinc-900 mb-1 text-sm" rows="2">${review.review}</textarea>
                                
                                <div class="flex flex-wrap items-center gap-2 mt-2">
                                    <label class="text-xs font-bold text-zinc-700">Rating:</label>
                                    <input type="number" min="1" max="5" value="${review.rating}" id="review-rating-${idx}" class="w-16 border border-zinc-300 rounded px-2 py-1 text-sm text-zinc-900">
                                    
                                    <input type="file" accept="image/*" id="review-image-${idx}" class="text-xs text-zinc-900">
                                </div>
                                <div class="flex gap-2 mt-3">
                                    <button onclick="updateReview(${idx})" class="bg-blue-600 text-white px-3 py-1 rounded text-sm">Update</button>
                                    <button onclick="deleteReview(${idx})" class="bg-red-600 text-white px-3 py-1 rounded text-sm">Delete</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
    lucide.createIcons();
}

async function loadAdminGallery() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="image" class="w-8 h-8 text-blue-600"></i> 
                Gallery Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">Upload and manage gallery images.</p>
                <div class="mb-6">
                    <input type="file" accept="image/*" id="gallery-upload" multiple class="mb-2 text-zinc-900">
                    <button onclick="uploadGalleryImages()" class="bg-blue-600 text-white px-4 py-2 rounded">Upload Selected Images</button>
                    <span id="gallery-upload-status" class="ml-4 text-zinc-500 font-medium"></span>
                </div>
                <div id="gallery-preview" class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <!-- Gallery images will appear here -->
                </div>
            </div>
        </section>
    `;
    lucide.createIcons();
    if(typeof window.loadGallery === 'function') {
        window.loadGallery();
    }
}

async function loadAdminAppointments() {
    const content = document.getElementById('admin-content');


    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="calendar" class="w-8 h-8 text-blue-600"></i> 
                Appointments Management
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
                <p class="text-sm text-zinc-700 mb-4">View and manage customer appointments.</p>
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="border-b border-zinc-200">
                                <th class="py-3 px-4 text-sm font-semibold text-zinc-600">Submitted</th>
                                <th class="py-3 px-4 text-sm font-semibold text-zinc-600">Customer</th>
                                <th class="py-3 px-4 text-sm font-semibold text-zinc-600">Service</th>
                                <th class="py-3 px-4 text-sm font-semibold text-zinc-600">Details</th>
                                <th class="py-3 px-4 text-sm font-semibold text-zinc-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="appointments-body" class="divide-y divide-zinc-200">
                            <tr><td colspan="5" class="py-8 text-center text-zinc-500">Loading appointments...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
    lucide.createIcons();
    if(typeof window.loadAppointments === 'function') {
        await window.loadAppointments();
    }
}

// Image Upload Functions
window.previewServiceImage = function(idx) {
    const fileInput = document.getElementById(`service-image-${idx}`);
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = fileInput.parentElement.previousElementSibling;
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

window.uploadServiceImage = async function(idx) {
    const fileInput = document.getElementById(`service-image-${idx}`);
    const file = fileInput.files[0];
    if (!file) {
        alert("Please browse and select an image file first using 'Choose File'!");
        return;
    }
    
    document.getElementById(`service-image-${idx}`).parentElement.querySelector('button').textContent = 'Uploading...';

    try {
        const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
        const { error } = await window.supabase.storage.from('images').upload(filename, file);
        if(error) throw error;
        const { data } = window.supabase.storage.from('images').getPublicUrl(filename);
        
        window.siteData.services[idx].image = data.publicUrl;
        updateMainPageContent();
        window.saveSiteData();
        
        const img = fileInput.parentElement.parentElement.querySelector('img');
        if(img) img.src = data.publicUrl;
        
        fileInput.parentElement.querySelector('button').textContent = 'Upload New';
        fileInput.value = '';
        alert('Image updated successfully to Supabase!');
    } catch(e) {
        alert('Failed to upload image.');
        fileInput.parentElement.querySelector('button').textContent = 'Upload New';
    }
};

window.uploadHeroImage = function() {
    const fileInput = document.getElementById('hero-image-file');
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('hero-image-preview').src = e.target.result;
            window.siteData.heroImage = e.target.result;
            
            // Update main page hero image
            const heroImg = document.getElementById('dyn-heroImage');
            if (heroImg) {
                heroImg.src = e.target.result;
            }
            
            alert('Hero image updated successfully!');
        };
        reader.readAsDataURL(file);
    }
};

window.uploadBeforeImage = function() {
    const fileInput = document.getElementById('before-image-file');
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('before-image-preview').src = e.target.result;
            window.siteData.beforeImage = e.target.result;
            
            // Update main page before image
            const beforeImg = document.getElementById('dyn-beforeImage');
            if (beforeImg) {
                beforeImg.src = e.target.result;
            }
            

            alert('Before image updated successfully!');
        };
        reader.readAsDataURL(file);
    }
};

window.uploadAfterImage = function() {
    const fileInput = document.getElementById('after-image-file');
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('after-image-preview').src = e.target.result;
            window.siteData.afterImage = e.target.result;
            
            // Update main page after image
            const afterImg = document.getElementById('dyn-afterImage');
            if (afterImg) {
                afterImg.src = e.target.result;
            }
            

            alert('After image updated successfully!');
        };
        reader.readAsDataURL(file);
    }
};

window.uploadGalleryImages = async function() {
    const fileInput = document.getElementById('gallery-upload');
    const files = fileInput.files;
    const btn = document.querySelector('button[onclick="uploadGalleryImages()"]');
    const statusText = document.getElementById('gallery-upload-status');
    
    if (files.length === 0) {
        alert("Please select images by clicking 'Choose Files' first!");
        return;
    }
    
    if (files.length > 0) {
        let uploadedCount = 0;
        const total = files.length;
        btn.disabled = true;
        
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if(statusText) statusText.textContent = `Uploading ${i + 1} of ${total}...`;
            try {
                const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
                const { error } = await window.supabase.storage.from('gallery').upload(filename, file);
                if (error) throw error;
                const { data: urlData } = window.supabase.storage.from('gallery').getPublicUrl(filename);
                
                const { error: dbError } = await window.supabase.from('gallery').insert([{
                    url: urlData.publicUrl,
                    uploadedat: new Date().toISOString()
                }]);
                if (dbError) throw dbError;
                
                uploadedCount++;
            } catch (error) {
                console.error('Gallery upload error for file:', file.name, error);
            }
        }

        btn.disabled = false;
        fileInput.value = '';
        if(statusText) statusText.textContent = '';
        alert(`${uploadedCount} images uploaded successfully!`);
        window.loadGallery(); // Render updated gallery in admin view
    }
};

window.addService = async function() {
    const title = document.getElementById('new-service-title').value;
    const price = document.getElementById('new-service-price').value;
    const desc = document.getElementById('new-service-desc').value;
    const materials = document.getElementById('new-service-materials').value;
    const icon = document.getElementById('new-service-icon').value || 'tool';
    const fileInput = document.getElementById('new-service-image');
    
    if(!title) { alert('Title is required!'); return; }
    
    const btn = document.getElementById('new-service-btn');
    btn.textContent = 'Adding...';
    btn.disabled = true;
    
    try {
        let imageUrl = 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800'; // fallback
        if(fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
            const { error } = await window.supabase.storage.from('images').upload(filename, file);
            if(error) throw error;
            const { data } = window.supabase.storage.from('images').getPublicUrl(filename);
            imageUrl = data.publicUrl;
        }
        
        window.siteData.services.push({
            id: String(Date.now()),
            title, price, desc, materials, icon,
            image: imageUrl
        });
        
        updateMainPageContent();
        window.saveSiteData();
        alert('Service added successfully!');
        loadAdminServices();
    } catch(e) {
        console.error('Failed to add service:', e);
        alert('Failed to add service!');
        btn.textContent = 'Add Service';
        btn.disabled = false;
    }
};

window.deleteService = function(idx) {
    if(confirm('Are you sure you want to delete this service?')) {
        window.siteData.services.splice(idx, 1);
        updateMainPageContent();
        window.saveSiteData();
        alert('Service deleted!');
        loadAdminServices();
    }
};

window.addReview = async function() {
    const name = document.getElementById('new-review-name').value;
    const car = document.getElementById('new-review-car').value;
    const rating = parseInt(document.getElementById('new-review-rating').value) || 5;
    const reviewText = document.getElementById('new-review-text').value;
    const fileInput = document.getElementById('new-review-image');
    
    if(!name || !reviewText) { alert('Name and Review Content are required!'); return; }
    
    const btn = document.getElementById('add-review-btn');
    btn.textContent = 'Adding...';
    btn.disabled = true;
    
    try {
        let imageUrl = 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200';
        if(fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
            const { error } = await window.supabase.storage.from('images').upload(filename, file);
            if(error) throw error;
            const { data } = window.supabase.storage.from('images').getPublicUrl(filename);
            imageUrl = data.publicUrl;
        }
        
        window.siteData.reviews.push({
            id: String(Date.now()),
            name, car, rating, review: reviewText, image: imageUrl
        });
        
        window.testimonials = window.siteData.reviews;
        updateMainPageContent();
        window.saveSiteData();
        alert('Review added successfully!');
        loadAdminReviews();
    } catch(e) {
        console.error(e);
        alert('Failed to add review!');
        btn.textContent = 'Add Review';
        btn.disabled = false;
    }
};

window.updateReview = async function(idx) {
    const name = document.getElementById(`review-name-${idx}`).value;
    const car = document.getElementById(`review-car-${idx}`).value;
    const rating = parseInt(document.getElementById(`review-rating-${idx}`).value) || 5;
    const reviewText = document.getElementById(`review-text-${idx}`).value;
    const fileInput = document.getElementById(`review-image-${idx}`);
    
    if(!name || !reviewText) { alert('Name and Review Content are required!'); return; }
    
    let imageUrl = window.siteData.reviews[idx].image;
    
    try {
        if(fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
            const { error } = await window.supabase.storage.from('images').upload(filename, file);
            if(error) throw error;
            const { data } = window.supabase.storage.from('images').getPublicUrl(filename);
            imageUrl = data.publicUrl;
        }
        
        window.siteData.reviews[idx] = { ...window.siteData.reviews[idx], name, car, rating, review: reviewText, image: imageUrl };
        window.testimonials = window.siteData.reviews;
        updateMainPageContent();
        window.saveSiteData();
        alert('Review updated successfully!');
        loadAdminReviews();
    } catch(e) {
        console.error(e);
        alert('Failed to update review image.');
    }
};

window.deleteReview = function(idx) {
    if(confirm('Delete this review?')) {
        window.siteData.reviews.splice(idx, 1);
        window.testimonials = window.siteData.reviews;
        updateMainPageContent();
        window.saveSiteData();
        alert('Review deleted!');
        loadAdminReviews();
    }
};

window.saveServices = function() {
    for (let i = 0; i < window.siteData.services.length; i++) {
        window.siteData.services[i].title = document.getElementById(`service-title-${i}`).value;
        window.siteData.services[i].price = document.getElementById(`service-price-${i}`).value;
        window.siteData.services[i].desc = document.getElementById(`service-desc-${i}`).value;
        window.siteData.services[i].materials = document.getElementById(`service-materials-${i}`).value;
        window.siteData.services[i].icon = document.getElementById(`service-icon-${i}`).value;
    }
    
    // Update main page in real-time
    updateMainPageContent();
    window.saveSiteData();
    
    alert('Services saved and updated successfully!');
};

window.savePackages = function() {
    for (let i = 0; i < window.siteData.packages.length; i++) {
        window.siteData.packages[i].title = document.getElementById(`package-title-${i}`).value;
        window.siteData.packages[i].price = document.getElementById(`package-price-${i}`).value;
        const featuresText = document.getElementById(`package-features-${i}`).value;
        window.siteData.packages[i].features = featuresText.split('\n').filter(f => f.trim());
        window.siteData.packages[i].isPopular = document.getElementById(`package-popular-${i}`).checked;
    }
    
    // Update main page in real-time
    updateMainPageContent();
    window.saveSiteData();
    
    alert('Packages saved and updated successfully!');
};

// Instagram Management Functions
window.previewInstagramImage = function(idx) {
    const fileInput = document.getElementById(`instagram-image-${idx}`);
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = fileInput.parentElement.previousElementSibling;
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

window.addInstagramPost = function() {
    const imageFile = document.getElementById('new-instagram-image').files[0];
    const likes = document.getElementById('new-instagram-likes').value;
    const comments = document.getElementById('new-instagram-comments').value;
    
    if (imageFile && likes && comments) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newPost = {
                id: Date.now().toString(),
                image: e.target.result,
                likes: likes,
                comments: comments
            };
            window.siteData.instagram.push(newPost);
            
            // Clear form
            document.getElementById('new-instagram-image').value = '';
            document.getElementById('new-instagram-likes').value = '';
            document.getElementById('new-instagram-comments').value = '';
            document.getElementById('new-instagram-preview').classList.add('hidden');
            
            // Update main page in real-time
            updateMainPageContent();
            window.saveSiteData();
            
            alert('Instagram post added and updated successfully!');
            loadAdminInstagram(); // Refresh admin view
        };
        reader.readAsDataURL(imageFile);
    } else {
        alert('Please fill all fields and select an image');
    }
};

window.updateInstagramPost = function(idx) {
    const likes = document.getElementById(`instagram-likes-${idx}`).value;
    const comments = document.getElementById(`instagram-comments-${idx}`).value;
    
    if (likes && comments) {
        window.siteData.instagram[idx].likes = likes;
        window.siteData.instagram[idx].comments = comments;
        
        // Update main page in real-time
        updateMainPageContent();
        window.saveSiteData();
        
        alert('Instagram post updated successfully!');
    } else {
        alert('Please fill all fields');
    }
};

window.deleteInstagramPost = function(idx) {
    if (confirm('Are you sure you want to delete this Instagram post?')) {
        window.siteData.instagram.splice(idx, 1);
        window.saveSiteData();
        alert('Instagram post deleted!');
        loadAdminInstagram(); // Refresh the view
    }
};

async function loadAdminHero() {
    const content = document.getElementById('admin-content');
    content.innerHTML = `
        <section class="w-full max-w-5xl">
            <h2 class="text-3xl font-bold mb-6 flex items-center gap-3 text-zinc-900">
                <i data-lucide="layout" class="w-8 h-8 text-blue-600"></i> 
                Global Settings
            </h2>
            <div class="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 mb-8">
                <p class="text-sm text-zinc-700 mb-4">Update global site settings like Hero Text, Before/After Slider, and Footer Contact Details.</p>
                <form id="form-hero" class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium text-zinc-900 mb-1">Hero Title</label>
                        <input type="text" id="hero-title" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-zinc-900 mb-1">Hero Subtitle</label>
                        <input type="text" id="hero-subtitle" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-zinc-900 mb-1">Hero Description</label>
                        <textarea id="hero-desc" rows="3" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900"></textarea>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-zinc-900 mb-1">Hero Background Image</label>
                        <div class="flex items-center gap-4">
                            <img id="hero-image-preview" src="${window.siteData.heroImage}" class="w-32 h-20 object-cover border border-zinc-300 rounded shadow-sm bg-zinc-100">
                            <div>
                                <input type="file" accept="image/*" id="hero-image-file" class="mb-2 text-zinc-900">
                                <button type="button" onclick="uploadHeroImage()" class="bg-blue-600 text-white px-4 py-2 rounded text-sm">Upload New</button>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-zinc-200 pt-6 mt-6">
                        <h3 class="text-lg font-bold mb-4 text-zinc-900">Transformation Slider Settings</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Before Image</label>
                                <div class="flex items-center gap-4">
                                    <img id="before-image-preview" src="${window.siteData.beforeImage}" class="w-24 h-16 object-cover border border-zinc-300 rounded shadow-sm bg-zinc-100">
                                    <div>
                                        <input type="file" accept="image/*" id="before-image-file" class="mb-2 text-zinc-900">
                                        <button type="button" onclick="uploadBeforeImage()" class="bg-blue-600 text-white px-4 py-2 rounded text-sm">Upload New</button>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">After Image</label>
                                <div class="flex items-center gap-4">
                                    <img id="after-image-preview" src="${window.siteData.afterImage}" class="w-24 h-16 object-cover border border-zinc-300 rounded shadow-sm bg-zinc-100">
                                    <div>
                                        <input type="file" accept="image/*" id="after-image-file" class="mb-2 text-zinc-900">
                                        <button type="button" onclick="uploadAfterImage()" class="bg-blue-600 text-white px-4 py-2 rounded text-sm">Upload New</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-zinc-200 pt-6 mt-6">
                        <h3 class="text-lg font-bold mb-4 text-zinc-900">Footer Contact Details</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Contact Address</label>
                                <input type="text" id="contact-address" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Contact Phone</label>
                                <input type="text" id="contact-phone" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Contact Email</label>
                                <input type="email" id="contact-email" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-zinc-200 pt-6 mt-6">
                        <h3 class="text-lg font-bold mb-4 text-zinc-900">Social Media Links</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Instagram URL</label>
                                <input type="url" id="social-instagram-url" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Instagram Handle (without @)</label>
                                <input type="text" id="social-instagram-handle" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Facebook URL</label>
                                <input type="url" id="social-facebook-url" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-zinc-900 mb-1">Twitter URL</label>
                                <input type="url" id="social-twitter-url" class="w-full border border-zinc-300 rounded-lg px-4 py-2 focus:border-blue-500 outline-none text-zinc-900">
                            </div>
                        </div>
                    </div>
                    <div class="flex justify-end pt-6 border-t border-zinc-200 mt-6">
                        <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">Save All Settings</button>
                    </div>
                </form>
            </div>
        </section>
    `;
    
    // Populate form with current data
    if (window.siteData) {
        document.getElementById('hero-title').value = window.siteData.heroTitle || '';
        document.getElementById('hero-subtitle').value = window.siteData.heroSubtitle || '';
        document.getElementById('hero-desc').value = window.siteData.heroDesc || '';
        document.getElementById('contact-address').value = window.siteData.contactAddress || '';
        document.getElementById('contact-phone').value = window.siteData.contactPhone || '';
        document.getElementById('contact-email').value = window.siteData.contactEmail || '';
        document.getElementById('social-instagram-url').value = window.siteData.socialInstagramUrl || '';
        document.getElementById('social-instagram-handle').value = window.siteData.socialInstagramHandle || '';
        document.getElementById('social-facebook-url').value = window.siteData.socialFacebookUrl || '';
        document.getElementById('social-twitter-url').value = window.siteData.socialTwitterUrl || '';
    }
    
    // Setup form submission
    document.getElementById('form-hero').addEventListener('submit', async (e) => {
        e.preventDefault();
        const updates = {
            heroTitle: document.getElementById('hero-title').value,
            heroSubtitle: document.getElementById('hero-subtitle').value,
            heroDesc: document.getElementById('hero-desc').value,
            heroImage: document.getElementById('hero-image-preview').src,
            beforeImage: document.getElementById('before-image-preview').src,
            afterImage: document.getElementById('after-image-preview').src,
            contactAddress: document.getElementById('contact-address').value,
            contactPhone: document.getElementById('contact-phone').value,
            contactEmail: document.getElementById('contact-email').value,
            socialInstagramUrl: document.getElementById('social-instagram-url').value,
            socialInstagramHandle: document.getElementById('social-instagram-handle').value,
            socialFacebookUrl: document.getElementById('social-facebook-url').value,
            socialTwitterUrl: document.getElementById('social-twitter-url').value
        };
        
        // Update local data
        window.siteData = { ...window.siteData, ...updates };
        
        // Try to save to Supabase
        try {
            await window.supabase.from('platform').update({ data: window.siteData }).eq('id', 'globalSettings');
            alert('Settings saved successfully to Supabase!');
        } catch(e) {
            console.log('Supabase not available, saved locally only', e);
            alert('Settings saved locally!');
        }
    });
    
    lucide.createIcons();
}

// Firebase Image Upload Functions
window.uploadDirectImage = async (fileInput, imageElement, hiddenInput) => {
    const file = fileInput.files[0];
    if (!file) return;
    
    const statusEl = fileInput.nextElementSibling;
    statusEl.classList.remove('hidden');
    statusEl.textContent = 'Uploading...';
    
    try {
        const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
        
        const { error: uploadError } = await window.supabase.storage.from('images').upload(filename, file);
        if (uploadError) throw uploadError;
        
        const { data: urlData } = window.supabase.storage.from('images').getPublicUrl(filename);
        
        imageElement.src = urlData.publicUrl;
        hiddenInput.value = urlData.publicUrl;
        statusEl.textContent = 'Done';
        statusEl.classList.add('text-green-600');
        setTimeout(() => {
            statusEl.classList.add('hidden');
            statusEl.classList.remove('text-green-600', 'text-red-600');
        }, 2000);
        
    } catch (error) {
        console.error('Upload error:', error);
        statusEl.textContent = 'Error';
        statusEl.classList.add('text-red-600');
    }
};

// Gallery Functions
window.loadGallery = async () => {
    try {
        const { data: querySnapshot, error } = await window.supabase.from("gallery").select('*').order('uploadedat', { ascending: false });
        if (error) throw error;
        
        const adminGrid = document.getElementById('gallery-preview');
        const mainGrid = document.getElementById('dyn-gallery-grid');
        
        let adminHtml = '';
        let mainHtml = '';

        if (!querySnapshot || querySnapshot.length === 0) {
            if(adminGrid) adminGrid.innerHTML = '<p class="text-zinc-500 col-span-full">No images in gallery.</p>';
            if(mainGrid) mainGrid.innerHTML = '<p class="text-zinc-500 col-span-full text-center">No images have been added to the portfolio gallery yet.</p>';
            return;
        }
        
        querySnapshot.forEach((img) => {
            adminHtml += `
            <div class="group relative aspect-square bg-zinc-100 rounded-xl border border-zinc-200 overflow-hidden shadow-sm">
                <img src="${img.url}" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button onclick="deleteImage('${img.id}', '${img.url}')" class="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-colors shadow-lg cursor-pointer">
                    <i data-lucide="trash-2" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>`;
            
            mainHtml += `
            <div class="aspect-square overflow-hidden rounded-2xl cursor-pointer group gallery-item">
                <img src="${img.url}" alt="Gallery" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div class="absolute inset-0 bg-premium-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>`;
        });
        
        if (adminGrid) adminGrid.innerHTML = adminHtml;
        if (mainGrid) {
            mainGrid.innerHTML = mainHtml;
            // Dynamically re-bind the lightbox for the new loaded images
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            mainGrid.querySelectorAll('.gallery-item img').forEach(img => {
                img.addEventListener('click', () => {
                    lightboxImg.src = img.src;
                    lightbox.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                });
            });
        }
        
        if(window.lucide) window.lucide.createIcons();
    } catch(e) { console.error("Gallery load fail:", e); }
};

window.deleteImage = async (docId, url) => {
    if(!confirm('Delete this image from Cloud?')) return;
    try {
        await window.supabase.from('gallery').delete().eq('id', docId);
        
        try { 
            const filename = url.split('/').pop();
            await window.supabase.storage.from('gallery').remove([filename]);
        } catch(err) { console.error('Failed to clear storage:', err); }
        window.loadGallery();
    } catch(e) { alert('Failed to delete image.'); }
};

window.uploadGalleryImage = async (fileInput) => {
    const file = fileInput.files[0];
    if (!file) return;
    
    const btn = document.querySelector('#upload-form button');
    btn.textContent = 'Uploading...';
    btn.disabled = true;
    
    try {
        const filename = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.\-_]/g, '')}`;
        
        const { error: uploadError } = await window.supabase.storage.from('gallery').upload(filename, file);
        if (uploadError) throw uploadError;
        
        const { data: urlData } = window.supabase.storage.from('gallery').getPublicUrl(filename);
        
        await window.supabase.from('gallery').insert([{
            url: urlData.publicUrl,
            uploadedat: new Date().toISOString()
        }]);
        
        btn.textContent = 'Upload Media';
        btn.disabled = false;
        fileInput.value = '';
        window.loadGallery();
    } catch (error) {
        console.error('Gallery upload error:', error);
        btn.textContent = 'Upload Media';
        btn.disabled = false;
        alert('Upload failed');
    }
};

// Appointments Functions
window.loadAppointments = async () => {
    try {

        const { data: querySnapshot, error } = await window.supabase.from("appointments").select('*').order('createdat', { ascending: false });
        if (error) throw error;
        const tbody = document.getElementById('appointments-body');



        if (!tbody) return;
        tbody.innerHTML = '';
        if (!querySnapshot || querySnapshot.length === 0) { tbody.innerHTML = `<tr><td colspan="5" class="py-8 text-center text-zinc-500">No appointments scheduled yet.</td></tr>`; return; }
        querySnapshot.forEach(apt => {
            const creationDate = new Date(apt.createdat).toLocaleString();
            const targetDate = new Date(apt.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-zinc-100 transition-colors';
            tr.innerHTML = `<td class="py-4 px-4 text-sm text-zinc-500 whitespace-nowrap">${creationDate}</td>
            <td class="py-4 px-4"><div class="font-bold text-zinc-900">${apt.name}</div><div class="text-sm"><a href="tel:${apt.phone}" class="text-blue-600 hover:text-blue-800 hover:underline font-medium">${apt.phone}</a></div></td>
            <td class="py-4 px-4"><span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">${apt.servicetype}</span></td>
            <td class="py-4 px-4"><div class="font-bold text-zinc-800">${apt.carmodel}</div><div class="text-sm text-zinc-500 flex items-center gap-1 mt-1"><i data-lucide="calendar" class="w-3 h-3"></i> ${targetDate}</div></td>
            <td class="py-4 px-4 text-right"><button onclick="deleteAppointment('${apt.id}')" class="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors cursor-pointer"><i data-lucide="trash-2" class="w-5 h-5"></i></button></td>`;
            tbody.appendChild(tr);
        });
        if(window.lucide) window.lucide.createIcons();
    } catch(e) { console.error("Appointments load fail:", e); }
};

window.deleteAppointment = async (id) => {
    if(!confirm('Delete this booking history?')) return;
    try {
        await window.supabase.from('appointments').delete().eq('id', id);
        window.loadAppointments();
    } catch(e) { alert('Failed to delete booking.'); }
};
