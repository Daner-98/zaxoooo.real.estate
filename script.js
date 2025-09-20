// Property data array - Initially empty for CEO to add their own data
// Property data array - Initially empty for CEO to add their own data
let properties = [];

// Helper function to convert file to data URL
function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Sample data for transactions (initially empty)
// Sample data for transactions (initially empty)
let transactions = [];

// Sample data for contacts (initially empty)
// Sample data for contacts (initially empty)
let contacts = [];

// Sample data for finances (initially empty)
let finances = [];

// Function to load data from localStorage
function loadDataFromLocalStorage() {
    try {
        // Load properties data
        const propertiesData = localStorage.getItem('properties');
        if (propertiesData) {
            properties = JSON.parse(propertiesData);
        } else {
            // Load initial properties data from JSON file if localStorage is empty
            fetch('data.properties.json')
                .then(response => response.json())
                .then(data => {
                    properties = data;
                    localStorage.setItem('properties', JSON.stringify(properties));
                })
                .catch(error => console.error('Error loading initial properties data:', error));
        }
        
        // Load transactions data
        const transactionsData = localStorage.getItem('transactions');
        if (transactionsData) {
            transactions = JSON.parse(transactionsData);
        } else {
            // Load initial transactions data from JSON file if localStorage is empty
            fetch('data.transactions.json')
                .then(response => response.json())
                .then(data => {
                    transactions = data;
                    localStorage.setItem('transactions', JSON.stringify(transactions));
                })
                .catch(error => console.error('Error loading initial transactions data:', error));
        }
        
        // Load contacts data
        const contactsData = localStorage.getItem('contacts');
        if (contactsData) {
            contacts = JSON.parse(contactsData);
        } else {
            // Load initial contacts data from JSON file if localStorage is empty
            fetch('data.contacts.json')
                .then(response => response.json())
                .then(data => {
                    contacts = data;
                    localStorage.setItem('contacts', JSON.stringify(contacts));
                })
                .catch(error => console.error('Error loading initial contacts data:', error));
        }
        
        // Load finances data
        const financesData = localStorage.getItem('finances');
        if (financesData) {
            finances = JSON.parse(financesData);
        } else {
            // Load initial finances data from JSON file if localStorage is empty
            fetch('data.finances.json')
                .then(response => response.json())
                .then(data => {
                    finances = data;
                    localStorage.setItem('finances', JSON.stringify(finances));
                })
                .catch(error => console.error('Error loading initial finances data:', error));
        }
    } catch (error) {
        console.error('Error loading data from localStorage:', error);
    }
}

// Language translations
const translations = {
    en: {
        home: "Home",
        properties: "Properties",
        contact: "Contact",
        ceo_login: "CEO Login",
        hero_title: "Your Trusted Real Estate  in Zakho",
        hero_subtitle: "Discover exceptional properties with personalized service from our CEO",
        view_properties: "View Properties",
        find_property: "Find Your Perfect Property",
        search_placeholder: "Search by property name or location...",
        search_button: "Search",
        all_property_types: "All Property Types",
        all_locations: "All Locations",
        featured_properties: "Featured Properties",
        no_properties: "No properties available. Please add properties through the CEO dashboard.",
        contact_us: "Contact Us",
        get_in_touch: "Get In Touch",
        contact_description: "Have questions about our properties or services? Reach out to our team for personalized assistance.",
        our_location: "Our Location",
        location_address: "Zakho, Kurdistan Region, Iraq",
        phone_number: "Phone Number",
        instagram: "Instagram",
        instagram_link: "@maktab_zakho",
        ceo_contact: "CEO Contact",
        ceo_name: "CEO: [DANER BURHAN ]",
        our_location_map: "Our Location",
        property_details: "Property Details",
        location: "Location",
        contact_info: "Contact",
        property_type: "Property Type",
        bedrooms: "Bedrooms",
        bathrooms: "Bathrooms",
        floor: "Floor",
        description: "Description",
        photos: "Photos",
        videos: "Videos",
        view_details: "View Details",
        welcome_ceo: "Welcome, Daner! Manage all your real estate properties and transactions here.",
        manage_properties: "Manage Properties",
        add_new_property: "Add New Property",
        search_properties: "Search properties by name or location...",
        name: "Name",
        price: "Price",
        type: "Type",
        actions: "Actions",
        property_transactions: "Property Transactions",
        add_transaction: "Add Transaction",
        search_transactions: "Search transactions...",
        buyer_name: "Buyer Name",
        seller_name: "Seller Name",
        buyer_phone: "Buyer Phone",
        seller_phone: "Seller Phone",
        date: "Date",
        property: "Property",
        property_number: "Property Number",
        office_work: "Office Work",
        add_contact: "Add Contact",
        search_contacts: "Search contacts...",
        mr_name: "Mr Name",
        property_value: "Property Value",
        information: "Information",
        finances_daily: "Finances Daily",
        add_record: "Add Record",
        search_finances: "Search financial records...",
        amount: "Amount",
        record_type: "Record Type",
        add_property_title: "Add New Property Listing",
        property_name: "Property Name",
        contact_phone: "Contact Phone Number",
        location_label: "Location",
        property_price: "Price ($)",
        property_type_label: "Property Type",
        select_type: "Select property type",
        house: "House",
        land: "Land",
        apartment: "Apartment",
        description_label: "Description",
        detailed_description: "Detailed description of the property",
        photos_label: "Photos",
        select_photos: "Select photos from your device (multiple files allowed)",
        videos_label: "Videos",
        select_videos: "Select videos from your device (multiple files allowed)",
        add_property: "Add Property",
        add_transaction_title: "Add New Transaction",
        seller_phone_label: "Seller Phone Number",
        transaction_date: "Date",
        property_name_label: "Property Name",
        property_number_label: "Property Number",
        add_transaction_button: "Add Transaction",
        add_contact_title: "Add New Contact",
        client_name: "Client Name",
        person_location: "Person or Location",
        add_contact_button: "Add Contact",
        add_finance_title: "Add Financial Record",
        client_name_finance: "Client Name",
        amount_label: "Amount ($)",
        property_name_finance: "Property Name",
        record_type_label: "Record Type",
        select_record_type: "Select record type",
        deposit: "Deposit",
        withdrawal: "Withdrawal",
        add_record_button: "Add Record",
        username_label: "Username",
        username_placeholder: "Enter username",
        password_label: "Password",
        password_placeholder: "Enter password",
        login_button: "Login",
        close: "Close"
    },
    ar: {
        home: "الرئيسية",
        properties: "العقارات",
        contact: "اتصل بنا",
        ceo_login: "دخول المدير التنفيذي",
        hero_title: "اعقاراتك الموثوقة في زاخو ",
        hero_subtitle: "اكتشف عقارات استثنائية مع خدمة شخصية من المدير التنفيذي لدينا",
        view_properties: "عرض العقارات",
        find_property: "ابحث عن العقار المثالي الخاص بك",
        search_placeholder: "ابحث باسم العقار أو الموقع...",
        search_button: "بحث",
        all_property_types: "جميع أنواع العقارات",
        all_locations: "جميع المواقع",
        featured_properties: "العقارات المميزة",
        no_properties: "لا توجد عقارات متاحة. يرجى إضافة عقارات من خلال لوحة تحكم المدير التنفيذي.",
        contact_us: "اتصل بنا",
        get_in_touch: "ابق على تواصل",
        contact_description: "هل لديك أسئلة حول عقاراتنا أو خدماتنا؟ تواصل مع فريقنا للحصول على مساعدة شخصية.",
        our_location: "موقعنا",
        location_address: "زاخو، إقليم كردستان، العراق",
        phone_number: "رقم الهاتف",
        instagram: "إنستغرام",
        instagram_link: "@maktab_zakho",
        ceo_contact: "اتصال المدير التنفيذي",
        ceo_name: "المدير التنفيذي: [دانير برهان]",
        our_location_map: "موقعنا",
        property_details: "تفاصيل العقار",
        location: "الموقع",
        contact_info: "جهة الاتصال",
        property_type: "نوع العقار",
        bedrooms: "غرف النوم",
        bathrooms: "الحمامات",
        floor: "الطابق",
        description: "الوصف",
        photos: "الصور",
        videos: "الفيديوهات",
        view_details: "عرض التفاصيل",
        welcome_ceo: "مرحباً، الم! إدارة جميع عقاراتك ومعاملاتك هنا.",
        manage_properties: "إدارة العقارات",
        add_new_property: "إضافة عقار جديد",
        search_properties: "ابحث عن العقارات باسم أو موقع...",
        name: "الاسم",
        price: "السعر",
        type: "النوع",
        actions: "الإجراءات",
        property_transactions: "معاملات العقارات",
        add_transaction: "إضافة معاملة",
        search_transactions: "ابحث عن المعاملات...",
        buyer_name: "اسم المشتري",
        seller_name: "اسم البائع",
        buyer_phone: "هاتف المشتري",
        seller_phone: "هاتف البائع",
        date: "التاريخ",
        property: "العقار",
        property_number: "رقم العقار",
        office_work: "عمل المكتب",
        add_contact: "إضافة جهة اتصال",
        search_contacts: "ابحث عن جهات الاتصال...",
        mr_name: "السيد",
        property_value: "قيمة العقار",
        information: "المعلومات",
        finances_daily: "الشؤون المالية اليومية",
        add_record: "إضافة سجل",
        search_finances: "ابحث عن السجلات المالية...",
        amount: "المبلغ",
        record_type: "نوع السجل",
        add_property_title: "إضافة قائمة عقارات جديدة",
        property_name: "اسم العقار",
        contact_phone: "رقم هاتف الاتصال",
        location_label: "الموقع",
        property_price: "السعر ($)",
        property_type_label: "نوع العقار",
        select_type: "اختر نوع العقار",
        house: "منزل",
        land: "أرض",
        apartment: "شقة",
        description_label: "الوصف",
        detailed_description: "وصف مفصل للعقار",
        photos_label: "الصور",
        select_photos: "اختر الصور من جهازك (يمكن اختيار عدة ملفات)",
        videos_label: "الفيديوهات",
        select_videos: "اختر الفيديوهات من جهازك (يمكن اختيار عدة ملفات)",
        add_property: "إضافة عقار",
        add_transaction_title: "إضافة معاملة جديدة",
        seller_phone_label: "رقم هاتف البائع",
        transaction_date: "التاريخ",
        property_name_label: "اسم العقار",
        property_number_label: "رقم العقار",
        add_transaction_button: "إضافة معاملة",
        add_contact_title: "إضافة جهة اتصال جديدة",
        client_name: "اسم العميل",
        person_location: "الشخص أو الموقع",
        add_contact_button: "إضافة جهة اتصال",
        add_finance_title: "إضافة سجل مالي",
        client_name_finance: "اسم العميل",
        amount_label: "المبلغ ($)",
        property_name_finance: "اسم العقار",
        record_type_label: "نوع السجل",
        select_record_type: "اختر نوع السجل",
        deposit: "إيداع",
        withdrawal: "سحب",
        add_record_button: "إضافة سجل",
        username_label: "اسم المستخدم",
        username_placeholder: "أدخل اسم المستخدم",
        password_label: "كلمة المرور",
        password_placeholder: "أدخل كلمة المرور",
        login_button: "تسجيل الدخول",
        close: "إغلاق"
    }
};

// Current language
let currentLang = 'en';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    
    // Update all elements with data-lang-text attribute
    document.querySelectorAll('[data-lang-text]').forEach(element => {
        const key = element.getAttribute('data-lang-text');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.hasAttribute('placeholder')) {
                    element.placeholder = translations[lang][key];
                } else {
                    element.value = translations[lang][key];
                }
            } else if (element.tagName === 'OPTION') {
                element.textContent = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update placeholder texts for search inputs
    const searchInputs = [
        { id: 'search-input', key: 'search_placeholder' },
        { id: 'property-search', key: 'search_properties' },
        { id: 'transaction-search', key: 'search_transactions' },
        { id: 'contact-search', key: 'search_contacts' },
        { id: 'finance-search', key: 'search_finances' }
    ];
    
    searchInputs.forEach(input => {
        const element = document.getElementById(input.id);
        if (element) {
            element.placeholder = translations[lang][input.key];
        }
    });
    
    // Update form labels and placeholders
    updateFormTexts(lang);
    
    // Update modal close buttons
    document.querySelectorAll('.close, .close-login, .close-dashboard, .close-add-property, .close-add-transaction, .close-add-contact, .close-add-finance, .close-edit-property, .close-edit-transaction, .close-edit-contact, .close-edit-finance').forEach(button => {
        button.textContent = translations[lang].close;
    });
    
    // Update page titles and headings
    updatePageContent(lang);
    
    // Update dashboard content
    updateDashboardContent(lang);
    
    // Update table headers
    updateTableHeaders(lang);
}

// Function to update page content
function updatePageContent(lang) {
    // Update hero section
    const heroTitle = document.querySelector('.hero-content h2');
    const heroSubtitle = document.querySelector('.hero-content p');
    const viewPropertiesBtn = document.querySelector('.hero-content .btn-primary');
    
    if (heroTitle) heroTitle.textContent = translations[lang].hero_title;
    if (heroSubtitle) heroSubtitle.textContent = translations[lang].hero_subtitle;
    if (viewPropertiesBtn) viewPropertiesBtn.innerHTML = `<i class="fas fa-home"></i> ${translations[lang].view_properties}`;
    
    // Update search section
    const searchSectionTitle = document.querySelector('.search-section h2');
    const searchBtn = document.querySelector('#search-btn');
    
    if (searchSectionTitle) searchSectionTitle.textContent = translations[lang].find_property;
    if (searchBtn) searchBtn.innerHTML = `<i class="fas fa-search"></i> ${translations[lang].search_button}`;
    
    // Update properties section
    const propertiesSectionTitle = document.querySelector('.properties-section h2');
    const noPropertiesText = document.querySelector('.no-properties');
    
    if (propertiesSectionTitle) propertiesSectionTitle.textContent = translations[lang].featured_properties;
    if (noPropertiesText) noPropertiesText.textContent = translations[lang].no_properties;
    
    // Update contact section
    const contactSectionTitle = document.querySelector('#contact h2');
    const getInTouchTitle = document.querySelector('.contact-info h3');
    const contactDescription = document.querySelector('.contact-info p');
    const contactMapTitle = document.querySelector('.contact-map h3');
    
    if (contactSectionTitle) contactSectionTitle.textContent = translations[lang].contact_us;
    if (getInTouchTitle) getInTouchTitle.textContent = translations[lang].get_in_touch;
    if (contactDescription) contactDescription.textContent = translations[lang].contact_description;
    if (contactMapTitle) contactMapTitle.textContent = translations[lang].our_location_map;
    
    // Update contact details
    const contactItems = document.querySelectorAll('.contact-item h4');
    const contactParagraphs = document.querySelectorAll('.contact-item p');
    
    if (contactItems.length >= 4) {
        contactItems[0].textContent = translations[lang].our_location;
        contactItems[1].textContent = translations[lang].phone_number;
        contactItems[2].textContent = translations[lang].instagram;
        contactItems[3].textContent = translations[lang].ceo_contact;
    }
    
    if (contactParagraphs.length >= 4) {
        contactParagraphs[0].textContent = translations[lang].location_address;
        // Update phone number link
        contactParagraphs[1].innerHTML = `<a href="tel:+9647501466346" style="color: #555; text-decoration: none;" data-lang-text="phone_number_text">+9647501466346</a>`;
        // Update Instagram link (it's the 3rd paragraph, index 2)
        const instagramLink = document.querySelector('.contact-item:nth-child(3) a[data-lang-text="instagram_link"]');
        if (instagramLink) {
            instagramLink.textContent = translations[lang].instagram_link;
        }
        contactParagraphs[3].textContent = translations[lang].ceo_name;
    }
}

// Function to update dashboard content
function updateDashboardContent(lang) {
    // Update dashboard title
    const dashboardTitle = document.querySelector('.dashboard h2');
    if (dashboardTitle) {
        dashboardTitle.innerHTML = `<i class="fas fa-tachometer-alt"></i> ${translations[lang].welcome_ceo}`;
    }
    
    // Update navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');

    if (navButtons.length >= 4) {
        navButtons[0].innerHTML = `<i class="fas fa-home"></i> ${translations[lang].manage_properties}`;
        navButtons[1].innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[lang].property_transactions}`;
        navButtons[2].innerHTML = `<i class="fas fa-address-book"></i> ${translations[lang].office_work}`;
        navButtons[3].innerHTML = `<i class="fas fa-chart-line"></i> ${translations[lang].finances_daily}`;
    }
    
    // Update dashboard headers
    const propertiesHeader = document.querySelector('#properties-tab .dashboard-header h3');
    const propertiesAddBtn = document.querySelector('#properties-tab .dashboard-header button');
    const transactionsHeader = document.querySelector('#transactions-tab .dashboard-header h3');
    const transactionsAddBtn = document.querySelector('#transactions-tab .dashboard-header button');
    const contactsHeader = document.querySelector('#contacts-tab .dashboard-header h3');
    const contactsAddBtn = document.querySelector('#contacts-tab .dashboard-header button');
    const financesHeader = document.querySelector('#finances-tab .dashboard-header h3');
    const financesAddBtn = document.querySelector('#finances-tab .dashboard-header button');
    
    if (propertiesHeader) propertiesHeader.innerHTML = `<i class="fas fa-home"></i> ${translations[lang].manage_properties}`;
    if (propertiesAddBtn) propertiesAddBtn.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_new_property}`;
    if (transactionsHeader) transactionsHeader.innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[lang].property_transactions}`;
    if (transactionsAddBtn) transactionsAddBtn.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_transaction}`;
    if (contactsHeader) contactsHeader.innerHTML = `<i class="fas fa-address-book"></i> ${translations[lang].office_work}`;
    if (contactsAddBtn) contactsAddBtn.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_contact}`;
    if (financesHeader) financesHeader.innerHTML = `<i class="fas fa-chart-line"></i> ${translations[lang].finances_daily}`;
    if (financesAddBtn) financesAddBtn.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_record}`;
}

// Function to update table headers
function updateTableHeaders(lang) {
    // Update properties table headers
    const propertyHeaders = document.querySelectorAll('#properties-table th');
    if (propertyHeaders.length >= 5) {
        propertyHeaders[0].textContent = translations[lang].name;
        propertyHeaders[1].textContent = translations[lang].location;
        propertyHeaders[2].textContent = translations[lang].price;
        propertyHeaders[3].textContent = translations[lang].type;
        propertyHeaders[4].textContent = translations[lang].actions;
    }
    
    // Update transactions table headers (if visible)
    const transactionHeaders = document.querySelectorAll('#transactions-tab table th');
    if (transactionHeaders.length >= 9) {
        transactionHeaders[0].textContent = translations[lang].buyer_name;
        transactionHeaders[1].textContent = translations[lang].seller_name;
        transactionHeaders[2].textContent = translations[lang].buyer_phone;
        transactionHeaders[3].textContent = translations[lang].seller_phone;
        transactionHeaders[4].textContent = translations[lang].price;
        transactionHeaders[5].textContent = translations[lang].date;
        transactionHeaders[6].textContent = translations[lang].property;
        transactionHeaders[7].textContent = translations[lang].property_number;
        transactionHeaders[8].textContent = translations[lang].actions;
    }
    
    // Update contacts table headers (if visible)
    const contactHeaders = document.querySelectorAll('#contacts-tab table th');
    if (contactHeaders.length >= 4) {
        contactHeaders[0].textContent = translations[lang].mr_name;
        contactHeaders[1].textContent = translations[lang].property_value;
        contactHeaders[2].textContent = translations[lang].information;
        contactHeaders[3].textContent = translations[lang].actions;
    }
    
    // Update finances table headers (if visible)
    const financeHeaders = document.querySelectorAll('#finances-tab table th');
    if (financeHeaders.length >= 6) {
        financeHeaders[0].textContent = translations[lang].mr_name;
        financeHeaders[1].textContent = translations[lang].amount;
        financeHeaders[2].textContent = translations[lang].date;
        financeHeaders[3].textContent = translations[lang].property;
        financeHeaders[4].textContent = translations[lang].record_type;
        financeHeaders[5].textContent = translations[lang].actions;
    }
}

// Function to update form texts
function updateFormTexts(lang) {
    // Login Form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        const usernameLabel = document.querySelector('[for="username"]');
        const passwordLabel = document.querySelector('[for="password"]');
        const loginButton = loginForm.querySelector('button');
        
        if (usernameLabel) usernameLabel.textContent = translations[lang].username_label;
        if (passwordLabel) passwordLabel.textContent = translations[lang].password_label;
        if (loginButton) loginButton.innerHTML = `<i class="fas fa-sign-in-alt"></i> ${translations[lang].login_button}`;
        
        // Update placeholders
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        
        if (usernameInput) usernameInput.placeholder = translations[lang].username_placeholder;
        if (passwordInput) passwordInput.placeholder = translations[lang].password_placeholder;
    }
    
    // Property type filter
    const propertyTypeFilter = document.getElementById('property-type-filter');
    if (propertyTypeFilter) {
        const options = propertyTypeFilter.querySelectorAll('option');
        if (options.length >= 4) {
            options[0].textContent = translations[lang].all_property_types || 'All Property Types';
            options[1].textContent = translations[lang].house || 'House';
            options[2].textContent = translations[lang].apartment || 'Apartment';
            options[3].textContent = translations[lang].land || 'Land';
        }
    }
    
    // Location filter
    const locationFilter = document.getElementById('location-filter');
    if (locationFilter) {
        const firstOption = locationFilter.querySelector('option');
        if (firstOption) {
            firstOption.textContent = translations[lang].all_locations || 'All Locations';
        }
    }
    
    // Add Property Form
    const addPropertyForm = document.getElementById('add-property-form');
    if (addPropertyForm) {
        document.querySelector('#add-property-modal h2').innerHTML = `<i class="fas fa-home"></i> ${translations[lang].add_property_title}`;
        
        const labels = [
            { selector: '[for="property-name"]', key: 'property_name' },
            { selector: '[for="property-phone"]', key: 'contact_phone' },
            { selector: '[for="property-place"]', key: 'location_label' },
            { selector: '[for="property-price"]', key: 'property_price' },
            { selector: '[for="property-type"]', key: 'property_type_label' },
            { selector: '[for="property-bedrooms"]', key: 'bedrooms' },
            { selector: '[for="property-bathrooms"]', key: 'bathrooms' },
            { selector: '[for="property-floor"]', key: 'floor' },
            { selector: '[for="property-description"]', key: 'description_label' },
            { selector: '[for="property-photos"]', key: 'photos_label' },
            { selector: '[for="property-videos"]', key: 'videos_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update select options
        const propertyTypeSelect = document.getElementById('property-type');
        if (propertyTypeSelect) {
            const options = propertyTypeSelect.querySelectorAll('option');
            if (options.length >= 4) {
                options[0].textContent = translations[lang].select_type;
                options[1].textContent = translations[lang].house;
                options[2].textContent = translations[lang].land;
                options[3].textContent = translations[lang].apartment;
            }
        }
        
        // Update description placeholder
        const descriptionInput = document.getElementById('property-description');
        if (descriptionInput) descriptionInput.placeholder = translations[lang].detailed_description;
        
        // Update file input descriptions
        const photosDescription = document.querySelector('#property-photos + small');
        const videosDescription = document.querySelector('#property-videos + small');
        
        if (photosDescription) photosDescription.textContent = translations[lang].select_photos;
        if (videosDescription) videosDescription.textContent = translations[lang].select_videos;
        
        // Update submit button
        const submitButton = addPropertyForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_property}`;
    }
    
    // Add Transaction Form
    const addTransactionForm = document.getElementById('add-transaction-form');
    if (addTransactionForm) {
        document.querySelector('#add-transaction-modal h2').innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[lang].add_transaction_title}`;
        
        const labels = [
            { selector: '[for="buyer-name"]', key: 'buyer_name' },
            { selector: '[for="seller-name"]', key: 'seller_name' },
            { selector: '[for="buyer-phone"]', key: 'buyer_phone' },
            { selector: '[for="seller-phone"]', key: 'seller_phone_label' },
            { selector: '[for="transaction-price"]', key: 'amount_label' },
            { selector: '[for="transaction-date"]', key: 'transaction_date' },
            { selector: '[for="property-name-transaction"]', key: 'property_name_label' },
            { selector: '[for="property-number-place"]', key: 'property_number_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update submit button
        const submitButton = addTransactionForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_transaction_button}`;
    }
    
    // Add Contact Form
    const addContactForm = document.getElementById('add-contact-form');
    if (addContactForm) {
        document.querySelector('#add-contact-modal h2').innerHTML = `<i class="fas fa-address-book"></i> ${translations[lang].add_contact_title}`;
        
        const labels = [
            { selector: '[for="contact-name"]', key: 'client_name' },
            { selector: '[for="contact-price"]', key: 'property_value' },
            { selector: '[for="contact-bank"]', key: 'person_location' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update submit button
        const submitButton = addContactForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_contact_button}`;
    }
    
    // Add Finance Form
    const addFinanceForm = document.getElementById('add-finance-form');
    if (addFinanceForm) {
        document.querySelector('#add-finance-modal h2').innerHTML = `<i class="fas fa-chart-line"></i> ${translations[lang].add_finance_title}`;
        
        const labels = [
            { selector: '[for="finance-name"]', key: 'client_name_finance' },
            { selector: '[for="finance-price"]', key: 'amount_label' },
            { selector: '[for="finance-date"]', key: 'transaction_date' },
            { selector: '[for="property-name-finance"]', key: 'property_name_finance' },
            { selector: '[for="finance-type"]', key: 'record_type_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update select options
        const financeTypeSelect = document.getElementById('finance-type');
        if (financeTypeSelect) {
            const options = financeTypeSelect.querySelectorAll('option');
            if (options.length >= 3) {
                options[0].textContent = translations[lang].select_record_type;
                options[1].textContent = translations[lang].deposit;
                options[2].textContent = translations[lang].withdrawal;
            }
        }
        
        // Update submit button
        const submitButton = addFinanceForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-plus"></i> ${translations[lang].add_record_button}`;
    }
    
    // Edit Property Form
    const editPropertyForm = document.getElementById('edit-property-form');
    if (editPropertyForm) {
        document.querySelector('#edit-property-modal h2').innerHTML = `<i class="fas fa-home"></i> ${translations[lang].add_property_title}`;
        
        const labels = [
            { selector: '[for="edit-property-name"]', key: 'property_name' },
            { selector: '[for="edit-property-phone"]', key: 'contact_phone' },
            { selector: '[for="edit-property-place"]', key: 'location_label' },
            { selector: '[for="edit-property-price"]', key: 'property_price' },
            { selector: '[for="edit-property-type"]', key: 'property_type_label' },
            { selector: '[for="edit-property-bedrooms"]', key: 'bedrooms' },
            { selector: '[for="edit-property-bathrooms"]', key: 'bathrooms' },
            { selector: '[for="edit-property-floor"]', key: 'floor' },
            { selector: '[for="edit-property-description"]', key: 'description_label' },
            { selector: '[for="edit-property-photos"]', key: 'photos_label' },
            { selector: '[for="edit-property-videos"]', key: 'videos_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update submit button
        const submitButton = editPropertyForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-save"></i> ${translations[lang].add_property}`;
    }
    
    // Edit Transaction Form
    const editTransactionForm = document.getElementById('edit-transaction-form');
    if (editTransactionForm) {
        document.querySelector('#edit-transaction-modal h2').innerHTML = `<i class="fas fa-exchange-alt"></i> ${translations[lang].add_transaction_title}`;
        
        const labels = [
            { selector: '[for="edit-buyer-name"]', key: 'buyer_name' },
            { selector: '[for="edit-seller-name"]', key: 'seller_name' },
            { selector: '[for="edit-buyer-phone"]', key: 'buyer_phone' },
            { selector: '[for="edit-seller-phone"]', key: 'seller_phone_label' },
            { selector: '[for="edit-transaction-price"]', key: 'amount_label' },
            { selector: '[for="edit-transaction-date"]', key: 'transaction_date' },
            { selector: '[for="edit-property-name-transaction"]', key: 'property_name_label' },
            { selector: '[for="edit-property-number-place"]', key: 'property_number_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update submit button
        const submitButton = editTransactionForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-save"></i> ${translations[lang].add_transaction_button}`;
    }
    
    // Edit Contact Form
    const editContactForm = document.getElementById('edit-contact-form');
    if (editContactForm) {
        document.querySelector('#edit-contact-modal h2').innerHTML = `<i class="fas fa-address-book"></i> ${translations[lang].add_contact_title}`;
        
        const labels = [
            { selector: '[for="edit-contact-name"]', key: 'client_name' },
            { selector: '[for="edit-contact-price"]', key: 'property_value' },
            { selector: '[for="edit-contact-bank"]', key: 'person_location' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update submit button
        const submitButton = editContactForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-save"></i> ${translations[lang].add_contact_button}`;
    }
    
    // Edit Finance Form
    const editFinanceForm = document.getElementById('edit-finance-form');
    if (editFinanceForm) {
        document.querySelector('#edit-finance-modal h2').innerHTML = `<i class="fas fa-chart-line"></i> ${translations[lang].add_finance_title}`;
        
        const labels = [
            { selector: '[for="edit-finance-name"]', key: 'client_name_finance' },
            { selector: '[for="edit-finance-price"]', key: 'amount_label' },
            { selector: '[for="edit-finance-date"]', key: 'transaction_date' },
            { selector: '[for="edit-property-name-finance"]', key: 'property_name_finance' },
            { selector: '[for="edit-finance-type"]', key: 'record_type_label' }
        ];
        
        labels.forEach(item => {
            const element = document.querySelector(item.selector);
            if (element) element.textContent = translations[lang][item.key];
        });
        
        // Update select options
        const financeTypeSelect = document.getElementById('edit-finance-type');
        if (financeTypeSelect) {
            const options = financeTypeSelect.querySelectorAll('option');
            if (options.length >= 3) {
                options[0].textContent = translations[lang].select_record_type;
                options[1].textContent = translations[lang].deposit;
                options[2].textContent = translations[lang].withdrawal;
            }
        }
        
        // Update submit button
        const submitButton = editFinanceForm.querySelector('button[type="submit"]');
        if (submitButton) submitButton.innerHTML = `<i class="fas fa-save"></i> ${translations[lang].add_record_button}`;
    }
}

// DOM Elements
const propertyModal = document.getElementById('property-modal');
const loginModal = document.getElementById('login-modal');
const dashboardModal = document.getElementById('dashboard-modal');
const addPropertyModal = document.getElementById('add-property-modal');
const addTransactionModal = document.getElementById('add-transaction-modal');
const addContactModal = document.getElementById('add-contact-modal');
const addFinanceModal = document.getElementById('add-finance-modal');
const editPropertyModal = document.getElementById('edit-property-modal');
const editTransactionModal = document.getElementById('edit-transaction-modal');
const editContactModal = document.getElementById('edit-contact-modal');
const editFinanceModal = document.getElementById('edit-finance-modal');

// Close buttons
const closeButtons = document.querySelectorAll('.close, .close-login, .close-dashboard, .close-add-property, .close-add-transaction, .close-add-contact, .close-add-finance, .close-edit-property, .close-edit-transaction, .close-edit-contact, .close-edit-finance');

// Event Listeners
document.addEventListener('DOMContentLoaded', async function() {
    // Load data from localStorage
    loadDataFromLocalStorage();
    
    // Load properties
    loadProperties();
    
    // Set initial language
    changeLanguage('en');
    
    // Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Login link event listener
    const loginLink = document.getElementById('login-link');
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'block';
        });
    }
    
    // Modal close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            propertyModal.style.display = 'none';
            loginModal.style.display = 'none';
            dashboardModal.style.display = 'none';
            addPropertyModal.style.display = 'none';
            addTransactionModal.style.display = 'none';
            addContactModal.style.display = 'none';
            addFinanceModal.style.display = 'none';
            editPropertyModal.style.display = 'none';
            editTransactionModal.style.display = 'none';
            editContactModal.style.display = 'none';
            editFinanceModal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === propertyModal) {
            propertyModal.style.display = 'none';
        }
        if (event.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (event.target === dashboardModal) {
            dashboardModal.style.display = 'none';
        }
        if (event.target === addPropertyModal) {
            addPropertyModal.style.display = 'none';
        }
        if (event.target === addTransactionModal) {
            addTransactionModal.style.display = 'none';
        }
        if (event.target === addContactModal) {
            addContactModal.style.display = 'none';
        }
        if (event.target === addFinanceModal) {
            addFinanceModal.style.display = 'none';
        }
        if (event.target === editPropertyModal) {
            editPropertyModal.style.display = 'none';
        }
        if (event.target === editTransactionModal) {
            editTransactionModal.style.display = 'none';
        }
        if (event.target === editContactModal) {
            editContactModal.style.display = 'none';
        }
        if (event.target === editFinanceModal) {
            editFinanceModal.style.display = 'none';
        }
    });
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in a real app, this would be server-side)
            if (username === 'ceo' && password === 'password123') {
                loginModal.style.display = 'none';
                dashboardModal.style.display = 'block';
                // Load data from localStorage before loading dashboard data
                loadDataFromLocalStorage();
                loadDashboardData();
            } else {
                alert('Invalid credentials. Please try again.');
            }
        });
    }
    
    // Search functionality for public properties
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const propertyTypeFilter = document.getElementById('property-type-filter');
    const locationFilter = document.getElementById('location-filter');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            searchProperties(searchInput.value);
        });
        
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchProperties(searchInput.value);
            }
        });
    }
    
    // Add event listener for property type filter
    if (propertyTypeFilter) {
        propertyTypeFilter.addEventListener('change', function() {
            // Update the location filter when property type changes
            updateLocationFilter(this.value);
            searchProperties(searchInput ? searchInput.value : '');
        });
    }
    
    // Add event listener for location filter
    if (locationFilter) {
        locationFilter.addEventListener('change', function() {
            searchProperties(searchInput ? searchInput.value : '');
        });
    }
    
    // Dashboard navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            navButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab contents
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            
            // Show the selected tab content
            const tabId = this.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Property type change - show/hide house-specific fields
    const propertyType = document.getElementById('property-type');
    const houseFields = document.getElementById('house-fields');
    
    if (propertyType) {
        propertyType.addEventListener('change', function() {
            if (this.value === 'land') {
                houseFields.style.display = 'none';
            } else {
                houseFields.style.display = 'block';
            }
        });
    }
    
    // Edit property type change - show/hide house-specific fields
    const editPropertyType = document.getElementById('edit-property-type');
    const editHouseFields = document.getElementById('edit-house-fields');
    
    if (editPropertyType) {
        editPropertyType.addEventListener('change', function() {
            if (this.value === 'land') {
                editHouseFields.style.display = 'none';
            } else {
                editHouseFields.style.display = 'block';
            }
        });
    }
    
    // Add property form
    const addPropertyForm = document.getElementById('add-property-form');
    if (addPropertyForm) {
        addPropertyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addProperty();
        });
    }
    
    // Add property button
    const addPropertyBtn = document.getElementById('add-property-btn');
    if (addPropertyBtn) {
        addPropertyBtn.addEventListener('click', function() {
            addPropertyModal.style.display = 'block';
        });
    }
    
    // Add transaction button
    const addTransactionBtn = document.getElementById('add-transaction-btn');
    if (addTransactionBtn) {
        addTransactionBtn.addEventListener('click', function() {
            addTransactionModal.style.display = 'block';
        });
    }
    
    // Add contact button
    const addContactBtn = document.getElementById('add-contact-btn');
    if (addContactBtn) {
        addContactBtn.addEventListener('click', function() {
            addContactModal.style.display = 'block';
        });
    }
    
    // Add finance button
    const addFinanceBtn = document.getElementById('add-finance-btn');
    if (addFinanceBtn) {
        addFinanceBtn.addEventListener('click', function() {
            addFinanceModal.style.display = 'block';
        });
    }
    
    // Add transaction form
    const addTransactionForm = document.getElementById('add-transaction-form');
    if (addTransactionForm) {
        addTransactionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addTransaction();
        });
    }
    
    // Add contact form
    const addContactForm = document.getElementById('add-contact-form');
    if (addContactForm) {
        addContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addContact();
        });
    }
    
    // Add finance form
    const addFinanceForm = document.getElementById('add-finance-form');
    if (addFinanceForm) {
        addFinanceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addFinance();
        });
    }

    // Edit property form
    const editPropertyForm = document.getElementById('edit-property-form');
    if (editPropertyForm) {
        editPropertyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateProperty(e);
        });
    }

    // Edit transaction form
    const editTransactionForm = document.getElementById('edit-transaction-form');
    if (editTransactionForm) {
        editTransactionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateTransaction(e);
        });
    }

    // Edit contact form
    const editContactForm = document.getElementById('edit-contact-form');
    if (editContactForm) {
        editContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateContact(e);
        });
    }

    // Edit finance form
    const editFinanceForm = document.getElementById('edit-finance-form');
    if (editFinanceForm) {
        editFinanceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateFinance(e);
        });
    }

    // Search functionality in dashboard
    setupDashboardSearch();
});

// Setup search functionality for dashboard tables
function setupDashboardSearch() {
    // Property search
    const propertySearchBtn = document.getElementById('property-search-btn');
    const propertySearchInput = document.getElementById('property-search');
    
    if (propertySearchBtn && propertySearchInput) {
        propertySearchBtn.addEventListener('click', function() {
            searchPropertiesTable(propertySearchInput.value);
        });
        
        propertySearchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchPropertiesTable(propertySearchInput.value);
            }
        });
    }
    
    // Transaction search
    const transactionSearchBtn = document.getElementById('transaction-search-btn');
    const transactionSearchInput = document.getElementById('transaction-search');
    
    if (transactionSearchBtn && transactionSearchInput) {
        transactionSearchBtn.addEventListener('click', function() {
            searchTransactionsTable(transactionSearchInput.value);
        });
        
        transactionSearchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchTransactionsTable(transactionSearchInput.value);
            }
        });
    }
    
    // Contact search
    const contactSearchBtn = document.getElementById('contact-search-btn');
    const contactSearchInput = document.getElementById('contact-search');
    
    if (contactSearchBtn && contactSearchInput) {
        contactSearchBtn.addEventListener('click', function() {
            searchContactsTable(contactSearchInput.value);
        });
        
        contactSearchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchContactsTable(contactSearchInput.value);
            }
        });
    }
    
    // Finance search
    const financeSearchBtn = document.getElementById('finance-search-btn');
    const financeSearchInput = document.getElementById('finance-search');
    
    if (financeSearchBtn && financeSearchInput) {
        financeSearchBtn.addEventListener('click', function() {
            searchFinancesTable(financeSearchInput.value);
        });
        
        financeSearchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                searchFinancesTable(financeSearchInput.value);
            }
        });
    }
}

// Load properties into the grid
function loadProperties() {
    const container = document.getElementById('properties-container');
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Check if there are properties
    if (properties.length === 0) {
        container.innerHTML = '<p class="no-properties">No properties available. Please add properties through the CEO dashboard.</p>';
        return;
    }
    
    properties.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.className = 'property-card';
        
        // Use default image if no photos provided
        const imageUrl = property.photos && property.photos.length > 0 ? 
            property.photos[0] : 
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
        
        propertyCard.innerHTML = `
            <div class="property-image" style="background-image: url('${imageUrl}')"></div>
            <div class="property-info">
                <h3>${property.name}</h3>
                <p><strong>Location:</strong> ${property.place}</p>
                <p><strong>Type:</strong> ${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</p>
                ${property.type !== 'land' ? `<p><strong>Details:</strong> ${property.bedrooms || 0} Bedrooms, ${property.bathrooms || 0} Bathrooms</p>` : ''}
                <div class="property-price">$${property.price ? property.price.toLocaleString() : '0'}</div>
                <a href="#" class="view-details" data-id="${property.id}">View Details</a>
            </div>
        `;
        container.appendChild(propertyCard);
    });
    
    // Add event listeners to view details links
    document.querySelectorAll('.view-details').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = parseInt(this.getAttribute('data-id'));
            showPropertyDetails(id);
        });
    });
    
    // Update location filter options
    updateLocationFilter();
}

// Update location filter options based on available properties
function updateLocationFilter(selectedPropertyType = null) {
    const locationFilter = document.getElementById('location-filter');
    if (!locationFilter) return;
    
    // Get unique locations from properties, filtered by property type if specified
    let locations = [];
    if (selectedPropertyType) {
        // Filter locations based on selected property type
        locations = [...new Set(properties
            .filter(property => property.type === selectedPropertyType)
            .map(property => property.place)
            .filter(place => place))];
    } else {
        // Get all unique locations
        locations = [...new Set(properties.map(property => property.place).filter(place => place))];
    }
    
    // Clear existing options except the first one
    locationFilter.innerHTML = '<option value="">All Locations</option>';
    
    // Add locations to the filter
    locations.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        locationFilter.appendChild(option);
    });
}

// Show property details in modal
function showPropertyDetails(id) {
    const property = properties.find(p => p.id === id);
    if (!property) {
        alert('Property not found');
        return;
    }
    
    const detailContent = document.getElementById('property-detail-content');
    if (!detailContent) return;
    
    // Use default image if no photos provided
    const mainImageUrl = property.photos && property.photos.length > 0 ? 
        property.photos[0] : 
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
    
    // Create photos gallery with better styling and functionality
    let photosHtml = '';
    if (property.photos && property.photos.length > 0) {
        photosHtml = `
            <div class="media-grid">
                ${property.photos.map((photo, index) => `
                    <div class="media-item">
                        <img src="${photo}" alt="Property photo ${index + 1}" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;" onclick="enlargeImage('${photo}')">
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        photosHtml = '<p>No photos available for this property.</p>';
    }
    
    // Create videos gallery with better styling and functionality
    let videosHtml = '';
    if (property.videos && property.videos.length > 0) {
        videosHtml = `
            <div class="media-grid">
                ${property.videos.map((video, index) => `
                    <div class="media-item">
                        <video controls style="width: 100%; height: 100%; object-fit: cover;">
                            <source src="${video}" type="video/mp4">
                            Your browser does not support the video tag.
                        </video>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        videosHtml = '<p>No videos available for this property.</p>';
    }
    
    detailContent.innerHTML = `
        <div class="property-detail-image" style="background-image: url('${mainImageUrl}')"></div>
        <div class="property-detail-info">
            <h2>${property.name}</h2>
            <p><strong>Location:</strong> ${property.place}</p>
            <p><strong>Contact:</strong> <a href="tel:${property.phoneNumber}" style="color: #333; text-decoration: none;">${property.phoneNumber}</a></p>
            <p><strong>Property Type:</strong> ${property.type.charAt(0).toUpperCase() + property.type.slice(1)}</p>
            ${property.type !== 'land' ? `
                <p><strong>Bedrooms:</strong> ${property.bedrooms || 'N/A'}</p>
                <p><strong>Bathrooms:</strong> ${property.bathrooms || 'N/A'}</p>
                <p><strong>Floor:</strong> ${property.floor || 'N/A'}</p>
            ` : ''}
            <div class="property-detail-price">$${property.price ? property.price.toLocaleString() : '0'}</div>
            <div class="property-detail-description">
                <h3>Description</h3>
                <p>${property.description || 'No description available.'}</p>
            </div>
            <div class="property-media">
                <h3><i class="fas fa-images"></i> Photos (${property.photos ? property.photos.length : 0})</h3>
                ${photosHtml}
            </div>
            <div class="property-media">
                <h3><i class="fas fa-video"></i> Videos (${property.videos ? property.videos.length : 0})</h3>
                ${videosHtml}
            </div>
        </div>
    `;
    
    propertyModal.style.display = 'block';
}

// Function to enlarge image when clicked
function enlargeImage(src) {
    // Create a modal for the enlarged image
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        z-index: 3000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
    `;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 30px;
        color: white;
        font-size: 40px;
        font-weight: bold;
        cursor: pointer;
    `;
    
    closeBtn.onclick = function() {
        document.body.removeChild(modal);
    };
    
    modal.onclick = function(event) {
        if (event.target === modal) {
            document.body.removeChild(modal);
        }
    };
    
    modal.appendChild(closeBtn);
    modal.appendChild(img);
    document.body.appendChild(modal);
}

// Search properties on public page
function searchProperties(query) {
    const propertyTypeFilter = document.getElementById('property-type-filter').value;
    const locationFilter = document.getElementById('location-filter').value;
    
    // Show/hide location filter based on property type selection
    const locationFilterElement = document.getElementById('location-filter');
    if (propertyTypeFilter) {
        locationFilterElement.style.display = 'inline-block';
        // Update location options based on selected property type
        updateLocationFilter(propertyTypeFilter);
    } else {
        locationFilterElement.style.display = 'none';
        // Show all locations when no property type is selected
        updateLocationFilter();
    }
    
    if (!query && !propertyTypeFilter && !locationFilter) {
        loadProperties();
        return;
    }
    
    const filteredProperties = properties.filter(property => {
        const matchesSearch = !query || 
            (property.name && property.name.toLowerCase().includes(query.toLowerCase())) ||
            (property.place && property.place.toLowerCase().includes(query.toLowerCase()));
            
        const matchesType = !propertyTypeFilter || property.type === propertyTypeFilter;
        const matchesLocation = !locationFilter || property.place === locationFilter;
        
        return matchesSearch && matchesType && matchesLocation;
    });
    
    const container = document.getElementById('properties-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (filteredProperties.length === 0) {
        container.innerHTML = '<p class="no-properties">No properties found matching your search.</p>';
        return;
    }
    
    filteredProperties.forEach(property => {
        const propertyCard = document.createElement('div');
        propertyCard.className = 'property-card';
        
        // Use default image if no photos provided
        const imageUrl = property.photos && property.photos.length > 0 ? 
            property.photos[0] : 
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
        
        propertyCard.innerHTML = `
            <div class="property-image" style="background-image: url('${imageUrl}')"></div>
            <div class="property-info">
                <h3>${property.name || 'N/A'}</h3>
                <p><strong>Location:</strong> ${property.place || 'N/A'}</p>
                <p><strong>Type:</strong> ${property.type ? property.type.charAt(0).toUpperCase() + property.type.slice(1) : 'N/A'}</p>
                ${property.type !== 'land' ? `<p><strong>Details:</strong> ${property.bedrooms || 0} Bedrooms, ${property.bathrooms || 0} Bathrooms</p>` : ''}
                <div class="property-price">$${property.price ? property.price.toLocaleString() : '0'}</div>
                <a href="#" class="view-details" data-id="${property.id}">View Details</a>
            </div>
        `;
        container.appendChild(propertyCard);
    });
    
    // Add event listeners to view details links
    document.querySelectorAll('.view-details').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const id = parseInt(this.getAttribute('data-id'));
            showPropertyDetails(id);
        });
    });
}

// Load dashboard data
function loadDashboardData() {
    loadPropertiesTable();
    loadTransactionsTable();
    loadContactsTable();
    loadFinancesTable();
}

// Load properties table in dashboard
function loadPropertiesTable() {
    const tbody = document.getElementById('properties-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (properties.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No properties added yet</td></tr>';
        return;
    }
    
    properties.forEach(property => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${property.name || 'N/A'}</td>
            <td>${property.place || 'N/A'}</td>
            <td>$${property.price ? property.price.toLocaleString() : '0'}</td>
            <td>${property.type ? property.type.charAt(0).toUpperCase() + property.type.slice(1) : 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editProperty(${property.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteProperty(${property.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load transactions table in dashboard
function loadTransactionsTable() {
    const tbody = document.getElementById('transactions-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No transactions recorded yet</td></tr>';
        return;
    }
    
    transactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.buyerName || 'N/A'}</td>
            <td>${transaction.sellerName || 'N/A'}</td>
            <td><a href="tel:${transaction.buyerPhoneNumber}" style="color: #333; text-decoration: none;">${transaction.buyerPhoneNumber || 'N/A'}</a></td>
            <td><a href="tel:${transaction.sellerPhoneNumber}" style="color: #333; text-decoration: none;">${transaction.sellerPhoneNumber || 'N/A'}</a></td>
            <td>$${transaction.price ? transaction.price.toLocaleString() : '0'}</td>
            <td>${transaction.date || 'N/A'}</td>
            <td>${transaction.landName || 'N/A'}</td>
            <td>${transaction.propertyNumberPlace || 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editTransaction(${transaction.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteTransaction(${transaction.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Load contacts table in dashboard
function loadContactsTable() {
    const tbody = document.getElementById('contacts-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (contacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No contacts added yet</td></tr>';
        return;
    }
    
    contacts.forEach(contact => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name || 'N/A'}</td>
            <td>$${contact.price ? contact.price.toLocaleString() : '0'}</td>
            <td>${contact.bank || 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editContact(${contact.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteContact(${contact.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Calculate total property value
    const totalPropertyValue = contacts.reduce((sum, contact) => sum + (contact.price || 0), 0);
    
    // Add total row
    const totalRow = document.createElement('tr');
    totalRow.innerHTML = `
        <td><strong>Total Property Value:</strong></td>
        <td colspan="3"><strong>$${totalPropertyValue.toLocaleString()}</strong></td>
    `;
    tbody.appendChild(totalRow);
}

// Load finances table in dashboard
function loadFinancesTable() {
    const tbody = document.getElementById('finances-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (finances.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No financial records added yet</td></tr>';
        return;
    }
    
    finances.forEach(finance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${finance.name || 'N/A'}</td>
            <td>$${finance.price ? finance.price.toLocaleString() : '0'}</td>
            <td>${finance.date || 'N/A'}</td>
            <td>${finance.landName || 'N/A'}</td>
            <td>${finance.type ? finance.type.charAt(0).toUpperCase() + finance.type.slice(1) : 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editFinance(${finance.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteFinance(${finance.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Add total balance row
    const totalBalance = calculateTotalBalance();
    const totalRow = document.createElement('tr');
    totalRow.innerHTML = `
        <td colspan="4"><strong>Total Balance:</strong></td>
        <td colspan="2"><strong>$${totalBalance.toLocaleString()}</strong></td>
    `;
    tbody.appendChild(totalRow);
}

// Search properties table in dashboard
function searchPropertiesTable(query) {
    if (!query.trim()) {
        loadPropertiesTable();
        return;
    }
    
    const filteredProperties = properties.filter(property => 
        (property.name && property.name.toLowerCase().includes(query.toLowerCase())) ||
        (property.place && property.place.toLowerCase().includes(query.toLowerCase()))
    );
    
    const tbody = document.getElementById('properties-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (filteredProperties.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No properties found matching your search</td></tr>';
        return;
    }
    
    filteredProperties.forEach(property => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${property.name || 'N/A'}</td>
            <td>${property.place || 'N/A'}</td>
            <td>$${property.price ? property.price.toLocaleString() : '0'}</td>
            <td>${property.type ? property.type.charAt(0).toUpperCase() + property.type.slice(1) : 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editProperty(${property.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteProperty(${property.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Search transactions table in dashboard
function searchTransactionsTable(query) {
    if (!query.trim()) {
        loadTransactionsTable();
        return;
    }
    
    const filteredTransactions = transactions.filter(transaction => 
        (transaction.buyerName && transaction.buyerName.toLowerCase().includes(query.toLowerCase())) ||
        (transaction.sellerName && transaction.sellerName.toLowerCase().includes(query.toLowerCase())) ||
        (transaction.landName && transaction.landName.toLowerCase().includes(query.toLowerCase())) ||
        (transaction.propertyNumberPlace && transaction.propertyNumberPlace.toLowerCase().includes(query.toLowerCase()))
    );
    
    const tbody = document.getElementById('transactions-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (filteredTransactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center;">No transactions found matching your search</td></tr>';
        return;
    }
    
    filteredTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${transaction.buyerName || 'N/A'}</td>
            <td>${transaction.sellerName || 'N/A'}</td>
            <td><a href="tel:${transaction.buyerPhoneNumber}" style="color: #333; text-decoration: none;">${transaction.buyerPhoneNumber || 'N/A'}</a></td>
            <td><a href="tel:${transaction.sellerPhoneNumber}" style="color: #333; text-decoration: none;">${transaction.sellerPhoneNumber || 'N/A'}</a></td>
            <td>$${transaction.price ? transaction.price.toLocaleString() : '0'}</td>
            <td>${transaction.date || 'N/A'}</td>
            <td>${transaction.landName || 'N/A'}</td>
            <td>${transaction.propertyNumberPlace || 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editTransaction(${transaction.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteTransaction(${transaction.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Search contacts table in dashboard
function searchContactsTable(query) {
    if (!query.trim()) {
        loadContactsTable();
        return;
    }
    
    const filteredContacts = contacts.filter(contact => 
        contact.name && contact.name.toLowerCase().includes(query.toLowerCase())
    );
    
    const tbody = document.getElementById('contacts-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (filteredContacts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No contacts found matching your search</td></tr>';
        return;
    }
    
    filteredContacts.forEach(contact => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name || 'N/A'}</td>
            <td>$${contact.price ? contact.price.toLocaleString() : '0'}</td>
            <td>${contact.bank || 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editContact(${contact.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteContact(${contact.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Search finances table in dashboard
function searchFinancesTable(query) {
    if (!query.trim()) {
        loadFinancesTable();
        return;
    }
    
    const filteredFinances = finances.filter(finance => 
        (finance.name && finance.name.toLowerCase().includes(query.toLowerCase())) ||
        (finance.landName && finance.landName.toLowerCase().includes(query.toLowerCase()))
    );
    
    const tbody = document.getElementById('finances-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (filteredFinances.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No financial records found matching your search</td></tr>';
        return;
    }
    
    filteredFinances.forEach(finance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${finance.name || 'N/A'}</td>
            <td>$${finance.price ? finance.price.toLocaleString() : '0'}</td>
            <td>${finance.date || 'N/A'}</td>
            <td>${finance.landName || 'N/A'}</td>
            <td>${finance.type ? finance.type.charAt(0).toUpperCase() + finance.type.slice(1) : 'N/A'}</td>
            <td>
                <button class="btn-edit" onclick="editFinance(${finance.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteFinance(${finance.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Add property
async function addProperty() {
    // Form validation
    const name = document.getElementById('property-name').value.trim();
    const phone = document.getElementById('property-phone').value.trim();
    const place = document.getElementById('property-place').value.trim();
    const priceInput = document.getElementById('property-price').value.trim();
    const type = document.getElementById('property-type').value;
    const description = document.getElementById('property-description').value.trim();
    
    // Validate required fields
    if (!name || !phone || !place || !priceInput || !type || !description) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Handle file uploads
    const photoFiles = document.getElementById('property-photos').files;
    const videoFiles = document.getElementById('property-videos').files;
    
    let bedrooms = null;
    let bathrooms = null;
    let floor = null;
    
    if (type !== 'land') {
        const bedroomsInput = document.getElementById('property-bedrooms').value.trim();
        const bathroomsInput = document.getElementById('property-bathrooms').value.trim();
        const floorInput = document.getElementById('property-floor').value.trim();
        
        if (bedroomsInput) bedrooms = parseInt(bedroomsInput);
        if (bathroomsInput) bathrooms = parseInt(bathroomsInput);
        if (floorInput) floor = parseInt(floorInput);
        
        // Validate numeric fields for house properties
        if (bedroomsInput && (isNaN(bedrooms) || bedrooms <= 0)) {
            alert('Please enter a valid number of bedrooms.');
            return;
        }
        
        if (bathroomsInput && (isNaN(bathrooms) || bathrooms <= 0)) {
            alert('Please enter a valid number of bathrooms.');
            return;
        }
        
        if (floorInput && (isNaN(floor) || floor <= 0)) {
            alert('Please enter a valid floor number.');
            return;
        }
    }
    
    // Convert uploaded files to data URLs
    const photoUrls = [];
    const videoUrls = [];
    
    // Process photo files
    for (let i = 0; i < photoFiles.length; i++) {
        try {
            const dataUrl = await fileToDataUrl(photoFiles[i]);
            photoUrls.push(dataUrl);
        } catch (error) {
            console.error('Error processing photo file:', error);
            alert('Error processing photo file. Please try again.');
            return;
        }
    }
    
    // Process video files
    for (let i = 0; i < videoFiles.length; i++) {
        try {
            const dataUrl = await fileToDataUrl(videoFiles[i]);
            videoUrls.push(dataUrl);
        } catch (error) {
            console.error('Error processing video file:', error);
            alert('Error processing video file. Please try again.');
            return;
        }
    }
    
    // If no photos were uploaded, use sample images
    if (photoUrls.length === 0) {
        photoUrls.push(
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80"
        );
    }
    
    const newProperty = {
        id: properties.length > 0 ? Math.max(...properties.map(p => p.id)) + 1 : 1,
        name,
        phoneNumber: phone,
        place,
        price,
        type,
        bedrooms,
        bathrooms,
        floor,
        description,
        photos: photoUrls,
        videos: videoUrls
    };
    
    properties.push(newProperty);
    loadProperties();
    loadPropertiesTable();
    
    // Save to localStorage
    try {
        localStorage.setItem('properties', JSON.stringify(properties));
        console.log('Property saved successfully');
    } catch (error) {
        console.error('Error saving property to localStorage:', error);
        alert('Property added to UI but there was an error saving to localStorage.');
    }
    
    // Reset form and close modal
    document.getElementById('add-property-form').reset();
    addPropertyModal.style.display = 'none';
    
    alert('Property added successfully!');
}

// Edit property
function editProperty(id) {
    const property = properties.find(p => p.id === id);
    if (!property) {
        alert('Property not found');
        return;
    }

    // Populate the edit form with existing data
    document.getElementById('edit-property-id').value = property.id;
    document.getElementById('edit-property-name').value = property.name || '';
    document.getElementById('edit-property-phone').value = property.phoneNumber || '';
    document.getElementById('edit-property-place').value = property.place || '';
    document.getElementById('edit-property-price').value = property.price || '';
    document.getElementById('edit-property-type').value = property.type || '';
    document.getElementById('edit-property-description').value = property.description || '';
    
    // Handle house-specific fields
    if (property.type !== 'land') {
        document.getElementById('edit-property-bedrooms').value = property.bedrooms || '';
        document.getElementById('edit-property-bathrooms').value = property.bathrooms || '';
        document.getElementById('edit-property-floor').value = property.floor || '';
        document.getElementById('edit-house-fields').style.display = 'block';
    } else {
        document.getElementById('edit-house-fields').style.display = 'none';
    }

    // Show the edit modal
    editPropertyModal.style.display = 'block';
}

// Update property
async function updateProperty(e) {
    e.preventDefault();
    
    // Form validation
    const id = parseInt(document.getElementById('edit-property-id').value);
    const name = document.getElementById('edit-property-name').value.trim();
    const phone = document.getElementById('edit-property-phone').value.trim();
    const place = document.getElementById('edit-property-place').value.trim();
    const priceInput = document.getElementById('edit-property-price').value.trim();
    const type = document.getElementById('edit-property-type').value;
    const description = document.getElementById('edit-property-description').value.trim();
    
    // Validate required fields
    if (!name || !phone || !place || !priceInput || !type || !description) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Handle file uploads
    const photoFiles = document.getElementById('edit-property-photos').files;
    const videoFiles = document.getElementById('edit-property-videos').files;
    
    let bedrooms = null;
    let bathrooms = null;
    let floor = null;
    
    if (type !== 'land') {
        const bedroomsInput = document.getElementById('edit-property-bedrooms').value.trim();
        const bathroomsInput = document.getElementById('edit-property-bathrooms').value.trim();
        const floorInput = document.getElementById('edit-property-floor').value.trim();
        
        if (bedroomsInput) bedrooms = parseInt(bedroomsInput);
        if (bathroomsInput) bathrooms = parseInt(bathroomsInput);
        if (floorInput) floor = parseInt(floorInput);
        
        // Validate numeric fields for house properties
        if (bedroomsInput && (isNaN(bedrooms) || bedrooms <= 0)) {
            alert('Please enter a valid number of bedrooms.');
            return;
        }
        
        if (bathroomsInput && (isNaN(bathrooms) || bathrooms <= 0)) {
            alert('Please enter a valid number of bathrooms.');
            return;
        }
        
        if (floorInput && (isNaN(floor) || floor <= 0)) {
            alert('Please enter a valid floor number.');
            return;
        }
    }
    
    // Find and update the property
    const propertyIndex = properties.findIndex(p => p.id === id);
    if (propertyIndex !== -1) {
        // Start with existing property data
        const updatedProperty = {
            ...properties[propertyIndex],
            name,
            phoneNumber: phone,
            place,
            price,
            type,
            bedrooms,
            bathrooms,
            floor,
            description
        };
        
        // Handle file uploads - only update if new files were selected
        if (photoFiles.length > 0 || videoFiles.length > 0) {
            // Convert uploaded files to data URLs
            const photoUrls = [];
            const videoUrls = [];
            
            // Process photo files
            for (let i = 0; i < photoFiles.length; i++) {
                try {
                    const dataUrl = await fileToDataUrl(photoFiles[i]);
                    photoUrls.push(dataUrl);
                } catch (error) {
                    console.error('Error processing photo file:', error);
                    alert('Error processing photo file. Please try again.');
                    return;
                }
            }
            
            // Process video files
            for (let i = 0; i < videoFiles.length; i++) {
                try {
                    const dataUrl = await fileToDataUrl(videoFiles[i]);
                    videoUrls.push(dataUrl);
                } catch (error) {
                    console.error('Error processing video file:', error);
                    alert('Error processing video file. Please try again.');
                    return;
                }
            }
            
            // Update photos/videos only if new files were selected
            if (photoUrls.length > 0) {
                updatedProperty.photos = photoUrls;
            }
            
            if (videoUrls.length > 0) {
                updatedProperty.videos = videoUrls;
            }
        } else {
            // Preserve existing photos and videos if no new files were selected
            updatedProperty.photos = properties[propertyIndex].photos || [];
            updatedProperty.videos = properties[propertyIndex].videos || [];
        }
        
        // Update the property in the array
        properties[propertyIndex] = updatedProperty;
        
        // Update the UI
        loadProperties();
        loadPropertiesTable();
        
        // Save to localStorage
        try {
            localStorage.setItem('properties', JSON.stringify(properties));
            console.log('Property updated successfully');
        } catch (error) {
            console.error('Error updating property in localStorage:', error);
            alert('Property updated in UI but there was an error saving to localStorage.');
        }
        
        // Close the modal
        editPropertyModal.style.display = 'none';
        alert('Property updated successfully!');
    }
}

// Delete property
async function deleteProperty(id) {
    if (confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
        properties = properties.filter(property => property.id !== id);
        loadProperties();
        loadPropertiesTable();
        
        // Delete from localStorage
        try {
            localStorage.setItem('properties', JSON.stringify(properties));
            console.log('Property deleted successfully');
        } catch (error) {
            console.error('Error deleting property from localStorage:', error);
            alert('Property removed from UI but there was an error deleting from localStorage.');
        }
        
        alert('Property deleted successfully!');
    }
}

// Add transaction
async function addTransaction() {
    // Form validation
    const buyerName = document.getElementById('buyer-name').value.trim();
    const sellerName = document.getElementById('seller-name').value.trim();
    const buyerPhone = document.getElementById('buyer-phone').value.trim();
    const sellerPhone = document.getElementById('seller-phone').value.trim();
    const priceInput = document.getElementById('transaction-price').value.trim();
    const date = document.getElementById('transaction-date').value;
    const propertyPlace = document.getElementById('property-name-transaction').value.trim();
    
    // Validate required fields
    if (!buyerName || !sellerName || !buyerPhone || !sellerPhone || !priceInput || !date || !propertyPlace) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    const newTransaction = {
        id: transactions.length > 0 ? Math.max(...transactions.map(t => t.id)) + 1 : 1,
        buyerName,
        sellerName,
        buyerPhoneNumber: buyerPhone,
        sellerPhoneNumber: sellerPhone,
        price,
        date,
        landName: propertyPlace,
        propertyNumberPlace: document.getElementById('property-number-place').value
    };
    
    transactions.push(newTransaction);
    loadTransactionsTable();
    
    // Save to localStorage
    try {
        localStorage.setItem('transactions', JSON.stringify(transactions));
        console.log('Transaction saved successfully');
    } catch (error) {
        console.error('Error saving transaction to localStorage:', error);
        alert('Transaction added to UI but there was an error saving to localStorage.');
    }
    
    // Reset form and close modal
    document.getElementById('add-transaction-form').reset();
    addTransactionModal.style.display = 'none';
    
    alert('Transaction added successfully!');
}

// Edit transaction
function editTransaction(id) {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) {
        alert('Transaction not found');
        return;
    }

    // Populate the edit form with existing data
    document.getElementById('edit-transaction-id').value = transaction.id;
    document.getElementById('edit-buyer-name').value = transaction.buyerName || '';
    document.getElementById('edit-seller-name').value = transaction.sellerName || '';
    document.getElementById('edit-buyer-phone').value = transaction.buyerPhoneNumber || '';
    document.getElementById('edit-seller-phone').value = transaction.sellerPhoneNumber || '';
    document.getElementById('edit-transaction-price').value = transaction.price || '';
    document.getElementById('edit-transaction-date').value = transaction.date || '';
    document.getElementById('edit-property-name-transaction').value = transaction.landName || '';
    document.getElementById('edit-property-number-place').value = transaction.propertyNumberPlace || '';

    // Show the edit modal
    editTransactionModal.style.display = 'block';
}

// Update transaction
async function updateTransaction(e) {
    e.preventDefault();
    
    // Form validation
    const id = parseInt(document.getElementById('edit-transaction-id').value);
    const buyerName = document.getElementById('edit-buyer-name').value.trim();
    const sellerName = document.getElementById('edit-seller-name').value.trim();
    const buyerPhone = document.getElementById('edit-buyer-phone').value.trim();
    const sellerPhone = document.getElementById('edit-seller-phone').value.trim();
    const priceInput = document.getElementById('edit-transaction-price').value.trim();
    const date = document.getElementById('edit-transaction-date').value;
    const propertyPlace = document.getElementById('edit-property-name-transaction').value.trim();
    
    // Validate required fields
    if (!buyerName || !sellerName || !buyerPhone || !sellerPhone || !priceInput || !date || !propertyPlace) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Find and update the transaction
    const transactionIndex = transactions.findIndex(t => t.id === id);
    if (transactionIndex !== -1) {
        transactions[transactionIndex] = {
            ...transactions[transactionIndex],
            buyerName,
            sellerName,
            buyerPhoneNumber: buyerPhone,
            sellerPhoneNumber: sellerPhone,
            price,
            date,
            landName: propertyPlace,
            propertyNumberPlace: document.getElementById('edit-property-number-place').value
        };
        
        // Update the UI
        loadTransactionsTable();
        
        // Save to localStorage
        try {
            localStorage.setItem('transactions', JSON.stringify(transactions));
            console.log('Transaction updated successfully');
        } catch (error) {
            console.error('Error updating transaction in localStorage:', error);
            alert('Transaction updated in UI but there was an error saving to localStorage.');
        }
        
        // Close the modal
        editTransactionModal.style.display = 'none';
        alert('Transaction updated successfully!');
    }
}

// Delete transaction
async function deleteTransaction(id) {
    if (confirm('Are you sure you want to delete this transaction? This action cannot be undone.')) {
        transactions = transactions.filter(transaction => transaction.id !== id);
        loadTransactionsTable();
        
        // Delete from localStorage
        try {
            localStorage.setItem('transactions', JSON.stringify(transactions));
            console.log('Transaction deleted successfully');
        } catch (error) {
            console.error('Error deleting transaction from localStorage:', error);
            alert('Transaction removed from UI but there was an error deleting from localStorage.');
        }
        
        alert('Transaction deleted successfully!');
    }
}

// Add contact
async function addContact() {
    // Form validation
    const name = document.getElementById('contact-name').value.trim();
    const priceInput = document.getElementById('contact-price').value.trim();
    
    // Validate required fields
    if (!name || !priceInput) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    const newContact = {
        id: contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1,
        name,
        price,
        bank: document.getElementById('contact-bank').value
    };
    
    contacts.push(newContact);
    loadContactsTable();
    
    // Save to localStorage
    try {
        localStorage.setItem('contacts', JSON.stringify(contacts));
        console.log('Contact saved successfully');
    } catch (error) {
        console.error('Error saving contact to localStorage:', error);
        alert('Contact added to UI but there was an error saving to localStorage.');
    }
    
    // Reset form and close modal
    document.getElementById('add-contact-form').reset();
    addContactModal.style.display = 'none';
    
    alert('Contact added successfully!');
}

// Edit contact
function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) {
        alert('Contact not found');
        return;
    }

    // Populate the edit form with existing data
    document.getElementById('edit-contact-id').value = contact.id;
    document.getElementById('edit-contact-name').value = contact.name || '';
    document.getElementById('edit-contact-price').value = contact.price || '';
    document.getElementById('edit-contact-bank').value = contact.bank || '';

    // Show the edit modal
    editContactModal.style.display = 'block';
}

// Update contact
async function updateContact(e) {
    e.preventDefault();
    
    // Form validation
    const id = parseInt(document.getElementById('edit-contact-id').value);
    const name = document.getElementById('edit-contact-name').value.trim();
    const priceInput = document.getElementById('edit-contact-price').value.trim();
    
    // Validate required fields
    if (!name || !priceInput) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Find and update the contact
    const contactIndex = contacts.findIndex(c => c.id === id);
    if (contactIndex !== -1) {
        contacts[contactIndex] = {
            ...contacts[contactIndex],
            name,
            price,
            bank: document.getElementById('edit-contact-bank').value
        };
        
        // Update the UI
        loadContactsTable();
        
        // Save to localStorage
        try {
            localStorage.setItem('contacts', JSON.stringify(contacts));
            console.log('Contact updated successfully');
        } catch (error) {
            console.error('Error updating contact in localStorage:', error);
            alert('Contact updated in UI but there was an error saving to localStorage.');
        }
        
        // Close the modal
        editContactModal.style.display = 'none';
        alert('Contact updated successfully!');
    }
}

// Delete contact
async function deleteContact(id) {
    if (confirm('Are you sure you want to delete this contact? This action cannot be undone.')) {
        contacts = contacts.filter(contact => contact.id !== id);
        loadContactsTable();
        
        // Delete from localStorage
        try {
            localStorage.setItem('contacts', JSON.stringify(contacts));
            console.log('Contact deleted successfully');
        } catch (error) {
            console.error('Error deleting contact from localStorage:', error);
            alert('Contact removed from UI but there was an error deleting from localStorage.');
        }
        
        alert('Contact deleted successfully!');
    }
}

// Add finance record
async function addFinance() {
    // Form validation
    const name = document.getElementById('finance-name').value.trim();
    const priceInput = document.getElementById('finance-price').value.trim();
    const date = document.getElementById('finance-date').value;
    const propertyPlace = document.getElementById('property-name-finance').value.trim();
    const type = document.getElementById('finance-type').value;
    
    // Validate required fields
    if (!name || !priceInput || !date || !propertyPlace || !type) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Validate finance type
    if (type !== 'deposit' && type !== 'withdrawal') {
        alert('Please select a valid record type.');
        return;
    }
    
    const newFinance = {
        id: finances.length > 0 ? Math.max(...finances.map(f => f.id)) + 1 : 1,
        name,
        price,
        date,
        landName: propertyPlace,
        type
    };
    
    finances.push(newFinance);
    loadFinancesTable();
    
    // Save to localStorage
    try {
        localStorage.setItem('finances', JSON.stringify(finances));
        console.log('Financial record saved successfully');
    } catch (error) {
        console.error('Error saving finance record to localStorage:', error);
        alert('Financial record added to UI but there was an error saving to localStorage.');
    }
    
    // Reset form and close modal
    document.getElementById('add-finance-form').reset();
    addFinanceModal.style.display = 'none';
    
    alert('Financial record added successfully!');
}

// Function to calculate total balance
function calculateTotalBalance() {
    let total = 0;
    finances.forEach(finance => {
        if (finance.type === 'deposit') {
            total += finance.price || 0;
        } else if (finance.type === 'withdrawal') {
            total -= finance.price || 0;
        }
    });
    return total;
}

// Edit finance
function editFinance(id) {
    const finance = finances.find(f => f.id === id);
    if (!finance) {
        alert('Financial record not found');
        return;
    }

    // Populate the edit form with existing data
    document.getElementById('edit-finance-id').value = finance.id;
    document.getElementById('edit-finance-name').value = finance.name || '';
    document.getElementById('edit-finance-price').value = finance.price || '';
    document.getElementById('edit-finance-date').value = finance.date || '';
    document.getElementById('edit-property-name-finance').value = finance.landName || '';
    document.getElementById('edit-finance-type').value = finance.type || '';

    // Show the edit modal
    editFinanceModal.style.display = 'block';
}

// Update finance
async function updateFinance(e) {
    e.preventDefault();
    
    // Form validation
    const id = parseInt(document.getElementById('edit-finance-id').value);
    const name = document.getElementById('edit-finance-name').value.trim();
    const priceInput = document.getElementById('edit-finance-price').value.trim();
    const date = document.getElementById('edit-finance-date').value;
    const propertyPlace = document.getElementById('edit-property-name-finance').value.trim();
    const type = document.getElementById('edit-finance-type').value;
    
    // Validate required fields
    if (!name || !priceInput || !date || !propertyPlace || !type) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate price
    const price = parseFloat(priceInput);
    if (isNaN(price) || price <= 0) {
        alert('Please enter a valid price.');
        return;
    }
    
    // Validate finance type
    if (type !== 'deposit' && type !== 'withdrawal') {
        alert('Please select a valid record type.');
        return;
    }
    
    // Find and update the finance record
    const financeIndex = finances.findIndex(f => f.id === id);
    if (financeIndex !== -1) {
        finances[financeIndex] = {
            ...finances[financeIndex],
            name,
            price,
            date,
            landName: propertyPlace,
            type
        };
        
        // Update the UI
        loadFinancesTable();
        
        // Save to localStorage
        try {
            localStorage.setItem('finances', JSON.stringify(finances));
            console.log('Financial record updated successfully');
        } catch (error) {
            console.error('Error updating finance record in localStorage:', error);
            alert('Financial record updated in UI but there was an error saving to localStorage.');
        }
        
        // Close the modal
        editFinanceModal.style.display = 'none';
        alert('Financial record updated successfully!');
    }
}

// Delete finance
async function deleteFinance(id) {
    if (confirm('Are you sure you want to delete this finance record? This action cannot be undone.')) {
        finances = finances.filter(finance => finance.id !== id);
        loadFinancesTable();
        
        // Delete from localStorage
        try {
            localStorage.setItem('finances', JSON.stringify(finances));
            console.log('Finance record deleted successfully');
        } catch (error) {
            console.error('Error deleting finance record from localStorage:', error);
            alert('Finance record removed from UI but there was an error deleting from localStorage.');
        }
        
        alert('Finance record deleted successfully!');
    }
}
