// ===== Products Data - محدث مع امتدادات الصور المحلية الخاصة بك =====
const products = [
    // ===== الهواتف الذكية (3) =====
    {
        id: 1,
        name: 'آيفون 17',
        price: 4500,
        category: 'phones',
        rating: 5,
        image: 'image/iphone-17.jpg.webp',
        specs: 'شاشة 6.9 بوصة | معالج A18 Pro | كاميرا 48MP | بطارية 5000mAh'
    },
    {
        id: 2,
        name: 'جوجل بكسل',
        price: 3200,
        category: 'phones',
        rating: 4.7,
        image: 'image/google-pixel.jpg',
        specs: 'شاشة 6.3 بوصة | Tensor G4 | كاميرا ذكية | بطارية 5050mAh'
    },
    {
        id: 3,
        name: 'سامسونج S24',
        price: 3900,
        category: 'phones',
        rating: 4.8,
        image: 'image/samsung-s24.jpg',
        specs: 'شاشة 6.8 بوصة | Snapdragon 8 Gen 3 | كاميرا 200MP'
    },

    // ===== الحواسيب المحمولة (4) =====
    {
        id: 4,
        name: 'ديل XPS',
        price: 6500,
        category: 'laptops',
        rating: 4.8,
        image: 'image/dell-xps.jpg',
        specs: 'Intel Core i7 | رام 32GB | SSD 1TB | شاشة OLED 4K'
    },
    {
        id: 5,
        name: 'اتش بي بافيليون',
        price: 3800,
        category: 'laptops',
        rating: 4.5,
        image: 'image/hp-pavilion.jpg',
        specs: 'Intel Core i5 | رام 16GB | SSD 512GB | شاشة 15.6 HD'
    },
    {
        id: 6,
        name: 'لينوفو ثينك باد',
        price: 4800,
        category: 'laptops',
        rating: 4.7,
        image: 'image/lenovo-thinkpad.jpg',
        specs: 'Intel Core i7 | رام 16GB | SSD 512GB | وزن 1.2 كجم'
    },
    {
        id: 7,
        name: 'ماك بوك برو',
        price: 7500,
        category: 'laptops',
        rating: 5,
        image: 'image/macbook-pro.jpg',
        specs: 'معالج M3 Max | رام 36GB | SSD 1TB | شاشة Retina'
    },

    // ===== الأجهزة اللوحية (5) =====
    {
        id: 8,
        name: 'كروم بوك تاب',
        price: 1500,
        category: 'tablets',
        rating: 4.5,
        image: 'image/chromebook-tab.jpg',
        specs: 'شاشة 11 بوصة | MediaTek | رام 4GB | بطارية 15 ساعة'
    },
    {
        id: 9,
        name: 'هواوي ميت باد',
        price: 1800,
        category: 'tablets',
        rating: 4.6,
        image: 'image/huawei-matepad.jpg',
        specs: 'معالج Kirin 9000s | رام 8GB | شاشة 2K'
    },
    {
        id: 10,
        name: 'آيباد برو',
        price: 4200,
        category: 'tablets',
        rating: 5,
        image: 'image/ipad-pro.jpg',
        specs: 'معالج M2 | رام 8GB | شاشة Liquid Retina'
    },
    {
        id: 11,
        name: 'سامسونج جالاكسي تاب',
        price: 2900,
        category: 'tablets',
        rating: 4.8,
        image: 'image/samsung-galaxy-tab.jpg',
        specs: 'شاشة 14.6 AMOLED | Snapdragon 8 Gen 2'
    },
    {
        id: 12,
        name: 'سيرفس برو',
        price: 5200,
        category: 'tablets',
        rating: 4.7,
        image: 'image/surface-pro.jpg',
        specs: 'شاشة 13" 120Hz | معالج Intel i5 | رام 8GB'
    },

    // ===== الأجهزة الكهربائية (4) =====
    {
        id: 13,
        name: 'غلاية كهربائية',
        price: 150,
        category: 'electrical',
        rating: 4.6,
        image: 'image/electric-kettle.jpg',
        specs: 'سعة 1.7 لتر | تسخين سريع | حماية من الجفاف'
    },
    {
        id: 14,
        name: 'فرن كهربائي',
        price: 800,
        category: 'electrical',
        rating: 4.7,
        image: 'image/electric-oven.jpg',
        specs: 'سعة 72 لتر | حرارة 230-300 درجة | 12 وظيفة طاهي'
    },
    {
        id: 15,
        name: 'ثلاجة ذكية',
        price: 5500,
        category: 'electrical',
        rating: 4.9,
        image: 'image/smart-refrigerator.jpg',
        specs: 'سعة 680 لتر | شاشة LCD | WiFi Connect'
    },
    {
        id: 16,
        name: 'غسالة ملابس',
        price: 3200,
        category: 'electrical',
        rating: 4.8,
        image: 'image/washing-machine.jpg',
        specs: 'سعة 9 كجم | تقنية AI | توفير الطاقة 70%'
    },

    // ===== الأجهزة التعليمية (2) =====
    {
        id: 17,
        name: 'السبورة الذكية',
        price: 8500,
        category: 'educational',
        rating: 4.8,
        image: 'image/smart-board.jpg',
        specs: 'دقة 4K | لمس متعدد | متوافق مع تطبيقات التعليم'
    },
    {
        id: 18,
        name: 'تابلت واكوم للرسم',
        price: 1200,
        category: 'educational',
        rating: 4.9,
        image: 'image/wacom-tablet.jpg',
        specs: 'قلم ضغط 8192 | شاشة OLED | ألوان دقيقة'
    },

    // ===== الإكسسوارات (3) =====
    {
        id: 19,
        name: 'ماوس لوجيتك',
        price: 250,
        category: 'accessories',
        rating: 4.8,
        image: 'image/logitech-mouse.jpg',
        specs: 'دقة 8K | بطارية 70 يوم | اتصال متعدد'
    },
    {
        id: 20,
        name: 'ماجيك كيبورد',
        price: 600,
        category: 'accessories',
        rating: 4.7,
        image: 'image/magic-keyboard.jpg',
        specs: 'لوحة مفاتيح مضاءة | trackpad | تصميم رفيع'
    },
    {
        id: 21,
        name: 'سماعات سامسونج بودز',
        price: 450,
        category: 'accessories',
        rating: 4.8,
        image: 'image/samsung-buds.jpg',
        specs: 'إلغاء ضوضاء نشط | مدة تشغيل 8 ساعات | IP7'
    }
];

// ===== بيانات بوت الدردشة =====
const chatbotResponses = {
    'السلام عليكم|تحية|مرحبا|أهلا': 'وعليكم السلام ورحمة الله وبركاته! أهلا وسهلا بك في ويبي نت 😊',
    'كم السعر|أسعار|سعر': 'أسعارنا تنافسية جداً! تتراوح من 150 ريال إلى 8500 ريال. هل تريد معرفة سعر منتج معين؟',
    'الشحن|التوصيل|الدفع': 'نوفر خدمة الشحن لجميع أنحاء السعودية! الدفع آمن والشحن مجاني للطلبات فوق 300 ريال.',
    'المنتجات|فئات|أقسام': 'لدينا 6 فئات رئيسية: هواتف ذكية، حواسيب محمولة، أجهزة لوحية، أجهزة كهربائية، أجهزة تعليمية، وإكسسوارات.',
    'ساعات العمل|وقت|موعد': 'نعمل من الساعة 8 صباحاً إلى 11 مساءً، طوال أيام الأسبوع!',
    'تواصل|هاتف|بريد|عنوان': 'تواصل معنا: ☎️ +966-50-1234567 | 📧 info@webynet.com',
    'شكرا|أشكرك|تشكر': 'العفو! يسعدنا خدمتك دائماً 😊',
    'باي|وداعا|إلى اللقاء': 'شكراً لزيارتك! نتمنى أن تعود قريباً 👋'
};

// تحديد عناصر واجهة المستخدم (DOM)
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbot = document.getElementById('chatbot');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const sendMessage = document.getElementById('sendMessage');
const closeChatbot = document.getElementById('closeChatbot');
const themeToggle = document.getElementById('themeToggle');
const fontSizeToggle = document.getElementById('fontSizeToggle');

// ===== دالة لتوليد نجوم التقييم =====
function generateRatingStars(rating) {
    let starsHTML = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    return `<span>${starsHTML} (${rating})</span>`;
}

// ===== دالة عرض المنتجات في الصفحة =====
function displayProducts(filteredProducts) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-products" role="status" aria-live="polite">عذراً، لا توجد منتجات تطابق خيارات البحث.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = `
            <div class="product-card" data-category="${product.category}" role="article" aria-label="${product.name}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/200';">
                </div>
                <div class="product-info">
                    <h4 class="product-title">${product.name}</h4>
                    <div class="product-rating" aria-label="تقييم: ${product.rating} من 5">${generateRatingStars(product.rating)}</div>
                    <p class="product-specs" style="font-size: 0.85rem; color: #666; margin: 5px 0;">${product.specs}</p>
                    <p class="product-price" style="font-weight: bold; color: #2ecc71; margin: 8px 0;">${product.price} ريال</p>
                    <button class="btn-add-cart" aria-label="إضافة ${product.name} للسلة"><i class="fas fa-shopping-cart"></i> إضافة للسلة</button>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productCard;
    });
}

// ===== دالة الفلترة =====
function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const maxPrice = parseInt(priceFilter.value);

    if (priceValue) {
        priceValue.textContent = `0 - ${maxPrice} ريال`;
        priceValue.setAttribute('aria-live', 'polite');
    }

    const filtered = products.filter(product => {
        const matchesCategory = selectedCategory === '' || product.category === selectedCategory;
        const matchesPrice = product.price <= maxPrice;
        return matchesCategory && matchesPrice;
    });

    displayProducts(filtered);
}

// ===== بوت الدردشة =====
function initChatbot() {
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbot.classList.add('active');
            chatbot.setAttribute('aria-hidden', 'false');
            chatbotInput.focus();
            if (chatbotMessages.children.length === 0) {
                addChatbotMessage('مرحبا! أنا مساعد ويبي نت 🤖\nكيف يمكنني مساعدتك؟', 'bot');
            }
        });
    }

    if (closeChatbot) {
        closeChatbot.addEventListener('click', () => {
            chatbot.classList.remove('active');
            chatbot.setAttribute('aria-hidden', 'true');
        });
    }

    if (sendMessage) {
        sendMessage.addEventListener('click', sendChatbotMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatbotMessage();
            }
        });
    }
}

function addChatbotMessage(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}`;
    messageElement.textContent = message;
    messageElement.setAttribute('role', 'listitem');
    chatbotMessages.appendChild(messageElement);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function sendChatbotMessage() {
    const userMessage = chatbotInput.value.trim();
    if (userMessage === '') return;

    addChatbotMessage(userMessage, 'user');
    chatbotInput.value = '';

    let botResponse = 'معذرة، لم أفهم سؤالك. كيف يمكنني مساعدتك؟';

    for (const [keywords, response] of Object.entries(chatbotResponses)) {
        const keywordArray = keywords.split('|');
        if (keywordArray.some(keyword => userMessage.includes(keyword))) {
            botResponse = response;
            break;
        }
    }

    setTimeout(() => {
        addChatbotMessage(botResponse, 'bot');
    }, 500);
}

// ===== إمكانية الوصول (Accessibility) =====
function initAccessibility() {
    // الوضع الليلي (Dark Mode)
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.setAttribute('aria-pressed', 'true');
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.setAttribute('aria-pressed', isDark);
            announceAccessibility(isDark ? 'تم تفعيل الوضع الليلي' : 'تم تعطيل الوضع الليلي');
        });
    }

    // تكبير/تصغير الخط
    if (fontSizeToggle) {
        let fontSize = localStorage.getItem('fontSize') || 'normal';
        if (fontSize !== 'normal') {
            document.body.classList.add(`${fontSize}-font`);
        }

        fontSizeToggle.addEventListener('click', () => {
            if (fontSize === 'normal') {
                fontSize = 'large';
                document.body.classList.remove('small-font');
                document.body.classList.add('large-font');
                announceAccessibility('تم تكبير حجم الخط');
            } else if (fontSize === 'large') {
                fontSize = 'small';
                document.body.classList.remove('large-font');
                document.body.classList.add('small-font');
                announceAccessibility('تم تصغير حجم الخط');
            } else {
                fontSize = 'normal';
                document.body.classList.remove('small-font', 'large-font');
                announceAccessibility('تم إعادة حجم الخط للطبيعي');
            }
            localStorage.setItem('fontSize', fontSize);
        });
    }
}

function announceAccessibility(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.textContent = message;
    announcement.style.position = 'absolute';
    announcement.style.left = '-9999px';
    document.body.appendChild(announcement);

    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// ===== قائمة الهامبرغر =====
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'فتح القائمة');

        hamburger.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);
            hamburger.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
        });
    }
}

// ===== تفعيل الأحداث =====
if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
if (priceFilter) priceFilter.addEventListener('input', filterProducts);

// تشغيل البرنامج
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    initChatbot();
    initAccessibility();
    initHamburger();
});
