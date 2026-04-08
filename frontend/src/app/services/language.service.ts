import { Injectable } from '@angular/core';
 
export type LanguageCode =
  | 'en'
  | 'hi'
  | 'te'
  | 'ta'
  | 'mr'
  | 'bn'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'pa'
  | 'ur'
  | 'or';
 
@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly storageKey = 'selectedLanguage';
 
  currentLanguage: LanguageCode = 'en';
 
  languages: { code: LanguageCode; label: string }[] = [
   
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'mr', label: 'मराठी' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'മലയാളം' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
  { code: 'ur', label: 'اردو' },
  { code: 'or', label: 'ଓଡ଼ିଆ' }
];
 
  private translations: any = {
    en: {
      navbar: {
        home: 'HOME',
        products: 'PRODUCTS',
        men: 'MEN',
        women: 'WOMEN',
        kids: 'KIDS',
        beauty: 'BEAUTY',
        electronics: 'ELECTRONICS',
        search: 'Search for products, brands and more',
        profile: 'Profile',
        wishlist: 'Wishlist',
        bag: 'Bag'
      },
      signup: {
        welcomeBack: 'Welcome Back 👋',
        subtitle: 'Create your account & explore amazing products',
        chooseLanguage: 'Choose Language',
        createAccount: 'Create Account',
        fullName: 'Full Name',
        email: 'Email',
        password: 'Password',
        signUp: 'Sign Up',
        alreadyHaveAccount: 'Already have account?',
        login: 'Login'
      },
      login: {
        title: 'Login',
        email: 'Email',
        password: 'Password',
        loginBtn: 'Login',
        createAccount: 'Create New Account',
        noAccount: "Don't have an account?",
        signup: 'Sign Up',
        terms: 'By continuing, you agree to our Terms of Use and Privacy Policy'
      },
      home: {
        heroTitle: 'Shop Your Style',
        heroSubtitle: 'Discover best products here',
        shopNow: 'Shop Now',
        shopByCategory: 'SHOP BY CATEGORY',
        electronics: 'Electronics',
        electronicsOffer: 'Up to 40% Off',
        fashion: 'Fashion',
        fashionOffer: 'Starting ₹499',
        beauty: 'Beauty',
        beautyOffer: 'Flat 30% Off',
        men: 'Men',
        menOffer: 'New Trending Styles',
        women: 'Women',
        womenOffer: 'Fresh Collection',
        kids: 'Kids',
        kidsOffer: 'Cute & Colorful',
        skinHair: 'Skin & Hair',
        skinHairOffer: 'Alive your skin'
      },
      bag: {
        title: 'My Bag',
        empty: 'Your bag is empty',
        emptySub: 'Add something stylish to continue shopping.',
        proceed: 'Proceed to Payment',
        priceDetails: 'Price Details',
        totalItems: 'Total Items',
        subtotal: 'Subtotal',
        delivery: 'Delivery',
        totalAmount: 'Total Amount',
        remove: 'Remove',
        quantity: 'Quantity',
        size: 'Size'
      },
      common: {
        chooseLanguage: 'Choose Language',
        selectLanguage: 'Select your preferred language',
        save: 'Save',
        cancel: 'Cancel',
        continue: 'Continue'
      }
    },
 
    hi: {
      navbar: {
        home: 'होम',
        products: 'प्रोडक्ट्स',
        men: 'पुरुष',
        women: 'महिला',
        kids: 'बच्चे',
        beauty: 'ब्यूटी',
        electronics: 'इलेक्ट्रॉनिक्स',
        search: 'प्रोडक्ट, ब्रांड और अन्य खोजें',
        profile: 'प्रोफाइल',
        wishlist: 'विशलिस्ट',
        bag: 'बैग'
      },
      signup: {
        welcomeBack: 'वापसी पर स्वागत है 👋',
        subtitle: 'अपना अकाउंट बनाएं और शानदार प्रोडक्ट्स देखें',
        chooseLanguage: 'भाषा चुनें',
        createAccount: 'अकाउंट बनाएं',
        fullName: 'पूरा नाम',
        email: 'ईमेल',
        password: 'पासवर्ड',
        signUp: 'साइन अप',
        alreadyHaveAccount: 'पहले से अकाउंट है?',
        login: 'लॉगिन'
      },
      login: {
        title: 'लॉगिन',
        email: 'ईमेल',
        password: 'पासवर्ड',
        loginBtn: 'लॉगिन',
        createAccount: 'नया अकाउंट बनाएं',
        noAccount: 'क्या आपका अकाउंट नहीं है?',
        signup: 'साइन अप',
        terms: 'जारी रखकर, आप हमारी उपयोग की शर्तों और गोपनीयता नीति से सहमत हैं'
      },
      home: {
        heroTitle: 'अपना स्टाइल खरीदें',
        heroSubtitle: 'यहाँ बेहतरीन प्रोडक्ट्स खोजें',
        shopNow: 'अभी खरीदें',
        shopByCategory: 'श्रेणी के अनुसार खरीदें',
        electronics: 'इलेक्ट्रॉनिक्स',
        electronicsOffer: '40% तक छूट',
        fashion: 'फैशन',
        fashionOffer: '₹499 से शुरू',
        beauty: 'ब्यूटी',
        beautyOffer: '30% की छूट',
        men: 'पुरुष',
        menOffer: 'नए ट्रेंडिंग स्टाइल्स',
        women: 'महिला',
        womenOffer: 'नई कलेक्शन',
        kids: 'बच्चे',
        kidsOffer: 'प्यारे और रंगीन',
        skinHair: 'स्किन और हेयर',
        skinHairOffer: 'त्वचा को निखारें'
      },
      bag: {
        title: 'मेरा बैग',
        empty: 'आपका बैग खाली है',
        emptySub: 'शॉपिंग जारी रखने के लिए कुछ स्टाइलिश जोड़ें।',
        proceed: 'पेमेंट के लिए आगे बढ़ें',
        priceDetails: 'कीमत विवरण',
        totalItems: 'कुल आइटम',
        subtotal: 'उप-योग',
        delivery: 'डिलीवरी',
        totalAmount: 'कुल राशि',
        remove: 'हटाएं',
        quantity: 'मात्रा',
        size: 'साइज़'
      },
      common: {
        chooseLanguage: 'भाषा चुनें',
        selectLanguage: 'अपनी पसंदीदा भाषा चुनें',
        save: 'सेव करें',
        cancel: 'रद्द करें',
        continue: 'जारी रखें'
      }
    },
 
    te: {
      navbar: {
        home: 'హోమ్',
        products: 'ఉత్పత్తులు',
        men: 'పురుషులు',
        women: 'మహిళలు',
        kids: 'పిల్లలు',
        beauty: 'బ్యూటీ',
        electronics: 'ఎలక్ట్రానిక్స్',
        search: 'ఉత్పత్తులు, బ్రాండ్లు మరియు మరిన్నింటిని వెతకండి',
        profile: 'ప్రొఫైల్',
        wishlist: 'విష్‌లిస్ట్',
        bag: 'బ్యాగ్'
      },
      signup: {
        welcomeBack: 'మళ్లీ స్వాగతం 👋',
        subtitle: 'మీ ఖాతా సృష్టించి అద్భుతమైన ఉత్పత్తులను చూడండి',
        chooseLanguage: 'భాషను ఎంచుకోండి',
        createAccount: 'ఖాతా సృష్టించండి',
        fullName: 'పూర్తి పేరు',
        email: 'ఇమెయిల్',
        password: 'పాస్‌వర్డ్',
        signUp: 'సైన్ అప్',
        alreadyHaveAccount: 'ఇప్పటికే ఖాతా ఉందా?',
        login: 'లాగిన్'
      },
      login: {
        title: 'లాగిన్',
        email: 'ఇమెయిల్',
        password: 'పాస్‌వర్డ్',
        loginBtn: 'లాగిన్',
        createAccount: 'కొత్త ఖాతా సృష్టించండి',
        noAccount: 'ఖాతా లేదా?',
        signup: 'సైన్ అప్',
        terms: 'కొనసాగించడం ద్వారా, మీరు మా నిబంధనలు మరియు గోప్యతా విధానాన్ని అంగీకరిస్తున్నారు'
      },
      home: {
        heroTitle: 'మీ స్టైల్‌ను కొనండి',
        heroSubtitle: 'ఇక్కడ ఉత్తమ ఉత్పత్తులను కనుగొనండి',
        shopNow: 'ఇప్పుడే కొనండి',
        shopByCategory: 'వర్గాల వారీగా కొనండి',
        electronics: 'ఎలక్ట్రానిక్స్',
        electronicsOffer: '40% వరకు తగ్గింపు',
        fashion: 'ఫ్యాషన్',
        fashionOffer: '₹499 నుండి ప్రారంభం',
        beauty: 'బ్యూటీ',
        beautyOffer: '30% తగ్గింపు',
        men: 'పురుషులు',
        menOffer: 'కొత్త ట్రెండింగ్ శైలులు',
        women: 'మహిళలు',
        womenOffer: 'తాజా కలెక్షన్',
        kids: 'పిల్లలు',
        kidsOffer: 'అందమైన మరియు రంగులమయం',
        skinHair: 'చర్మం & జుట్టు',
        skinHairOffer: 'మీ చర్మాన్ని మెరుగుపరచండి'
      },
      bag: {
        title: 'నా బ్యాగ్',
        empty: 'మీ బ్యాగ్ ఖాళీగా ఉంది',
        emptySub: 'షాపింగ్ కొనసాగించడానికి ఏదైనా స్టైలిష్ జోడించండి.',
        proceed: 'చెల్లింపుకు కొనసాగండి',
        priceDetails: 'ధర వివరాలు',
        totalItems: 'మొత్తం వస్తువులు',
        subtotal: 'ఉపమొత్తం',
        delivery: 'డెలివరీ',
        totalAmount: 'మొత్తం మొత్తం',
        remove: 'తొలగించు',
        quantity: 'పరిమాణం',
        size: 'సైజు'
      },
      common: {
        chooseLanguage: 'భాషను ఎంచుకోండి',
        selectLanguage: 'మీకు నచ్చిన భాషను ఎంచుకోండి',
        save: 'సేవ్ చేయండి',
        cancel: 'రద్దు చేయండి',
        continue: 'కొనసాగించండి'
      }
    },
 
    ta: {
      navbar: {
        home: 'முகப்பு',
        products: 'பொருட்கள்',
        men: 'ஆண்கள்',
        women: 'பெண்கள்',
        kids: 'குழந்தைகள்',
        beauty: 'அழகு',
        electronics: 'மின்சாதனங்கள்',
        search: 'பொருட்கள், பிராண்டுகள் மற்றும் மேலும் தேடுங்கள்',
        profile: 'சுயவிவரம்',
        wishlist: 'விருப்பப்பட்டியல்',
        bag: 'பை'
      },
      signup: {
        welcomeBack: 'மீண்டும் வரவேற்கிறோம் 👋',
        subtitle: 'உங்கள் கணக்கை உருவாக்கி அற்புதமான பொருட்களை ஆராயுங்கள்',
        chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
        createAccount: 'கணக்கு உருவாக்கவும்',
        fullName: 'முழு பெயர்',
        email: 'மின்னஞ்சல்',
        password: 'கடவுச்சொல்',
        signUp: 'பதிவு செய்க',
        alreadyHaveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
        login: 'உள்நுழை'
      },
      login: {
        title: 'உள்நுழைவு',
        email: 'மின்னஞ்சல்',
        password: 'கடவுச்சொல்',
        loginBtn: 'உள்நுழை',
        createAccount: 'புதிய கணக்கு உருவாக்கவும்',
        noAccount: 'கணக்கு இல்லையா?',
        signup: 'பதிவு செய்க',
        terms: 'தொடர்வதன் மூலம், எங்கள் விதிமுறைகள் மற்றும் தனியுரிமைக் கொள்கையை ஏற்கிறீர்கள்'
      },
      home: {
        heroTitle: 'உங்கள் ஸ்டைலை வாங்குங்கள்',
        heroSubtitle: 'சிறந்த பொருட்களை இங்கே கண்டறியுங்கள்',
        shopNow: 'இப்போது வாங்குங்கள்',
        shopByCategory: 'வகைப்படி வாங்குங்கள்',
        electronics: 'மின்சாதனங்கள்',
        electronicsOffer: '40% வரை தள்ளுபடி',
        fashion: 'ஃபேஷன்',
        fashionOffer: '₹499 முதல்',
        beauty: 'அழகு',
        beautyOffer: '30% தள்ளுபடி',
        men: 'ஆண்கள்',
        menOffer: 'புதிய டிரெண்டிங் ஸ்டைல்கள்',
        women: 'பெண்கள்',
        womenOffer: 'புதிய தொகுப்பு',
        kids: 'குழந்தைகள்',
        kidsOffer: 'அழகான மற்றும் வண்ணமயமான',
        skinHair: 'தோல் & முடி',
        skinHairOffer: 'உங்கள் தோலை புத்துணர்வாக்குங்கள்'
      },
      bag: {
        title: 'என் பை',
        empty: 'உங்கள் பை காலியாக உள்ளது',
        emptySub: 'ஷாப்பிங் தொடர சில ஸ்டைலிஷ் பொருட்களை சேர்க்கவும்.',
        proceed: 'கட்டணத்திற்குச் செல்லவும்',
        priceDetails: 'விலை விவரங்கள்',
        totalItems: 'மொத்த பொருட்கள்',
        subtotal: 'இடைத் தொகை',
        delivery: 'டெலிவரி',
        totalAmount: 'மொத்த தொகை',
        remove: 'நீக்கு',
        quantity: 'அளவு',
        size: 'அளவு'
      },
      common: {
        chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
        selectLanguage: 'உங்கள் விருப்ப மொழியைத் தேர்ந்தெடுக்கவும்',
        save: 'சேமிக்கவும்',
        cancel: 'ரத்து செய்க',
        continue: 'தொடரவும்'
      }
    },
 
    mr: {
      navbar: {
        home: 'मुख्यपृष्ठ',
        products: 'उत्पादने',
        men: 'पुरुष',
        women: 'महिला',
        kids: 'मुले',
        beauty: 'सौंदर्य',
        electronics: 'इलेक्ट्रॉनिक्स',
        search: 'उत्पादने, ब्रँड आणि अधिक शोधा',
        profile: 'प्रोफाइल',
        wishlist: 'विशलिस्ट',
        bag: 'बॅग'
      },
      signup: {
        welcomeBack: 'पुन्हा स्वागत आहे 👋',
        subtitle: 'आपले खाते तयार करा आणि अप्रतिम उत्पाद',
 
chooseLanguage: 'भाषा निवडा',
        createAccount: 'खाते तयार करा',
        fullName: 'पूर्ण नाव',
        email: 'ईमेल',
        password: 'पासवर्ड',
        signUp: 'साइन अप',
        alreadyHaveAccount: 'आधीच खाते आहे का?',
        login: 'लॉगिन'
      },
      login: {
        title: 'लॉगिन',
        email: 'ईमेल',
        password: 'पासवर्ड',
        loginBtn: 'लॉगिन',
        createAccount: 'नवीन खाते तयार करा',
        noAccount: 'खाते नाही का?',
        signup: 'साइन अप',
        terms: 'पुढे जाताना, आपण आमच्या अटी आणि गोपनीयता धोरण मान्य करता'
      },
      home: {
        heroTitle: 'तुमची स्टाईल खरेदी करा',
        heroSubtitle: 'इथे सर्वोत्तम उत्पादने शोधा',
        shopNow: 'आता खरेदी करा',
        shopByCategory: 'वर्गानुसार खरेदी करा',
        electronics: 'इलेक्ट्रॉनिक्स',
        electronicsOffer: '40% पर्यंत सूट',
        fashion: 'फॅशन',
        fashionOffer: '₹499 पासून सुरू',
        beauty: 'सौंदर्य',
        beautyOffer: '30% सूट',
        men: 'पुरुष',
        menOffer: 'नवीन ट्रेंडिंग स्टाईल्स',
        women: 'महिला',
        womenOffer: 'नवीन कलेक्शन',
        kids: 'मुले',
        kidsOffer: 'गोंडस आणि रंगीत',
        skinHair: 'त्वचा आणि केस',
        skinHairOffer: 'तुमची त्वचा उजळवा'
      },
      bag: {
        title: 'माझी बॅग',
        empty: 'तुमची बॅग रिकामी आहे',
        emptySub: 'शॉपिंग सुरू ठेवण्यासाठी काहीतरी स्टायलिश जोडा.',
        proceed: 'पेमेंटसाठी पुढे जा',
        priceDetails: 'किंमत तपशील',
        totalItems: 'एकूण वस्तू',
        subtotal: 'उपएकूण',
        delivery: 'डिलिव्हरी',
        totalAmount: 'एकूण रक्कम',
        remove: 'काढा',
        quantity: 'प्रमाण',
        size: 'आकार'
      },
      common: {
        chooseLanguage: 'भाषा निवडा',
        selectLanguage: 'आपली पसंतीची भाषा निवडा',
        save: 'सेव्ह करा',
        cancel: 'रद्द करा',
        continue: 'सुरू ठेवा'
      }
    },
 
    bn: {
      navbar: {
        home: 'হোম',
        products: 'পণ্য',
        men: 'পুরুষ',
        women: 'মহিলা',
        kids: 'বাচ্চারা',
        beauty: 'বিউটি',
        electronics: 'ইলেকট্রনিক্স',
        search: 'পণ্য, ব্র্যান্ড এবং আরও খুঁজুন',
        profile: 'প্রোফাইল',
        wishlist: 'উইশলিস্ট',
        bag: 'ব্যাগ'
      },
      signup: {
        welcomeBack: 'আবার স্বাগতম 👋',
        subtitle: 'আপনার অ্যাকাউন্ট তৈরি করুন এবং অসাধারণ পণ্য দেখুন',
        chooseLanguage: 'ভাষা নির্বাচন করুন',
        createAccount: 'অ্যাকাউন্ট তৈরি করুন',
        fullName: 'পূর্ণ নাম',
        email: 'ইমেল',
        password: 'পাসওয়ার্ড',
        signUp: 'সাইন আপ',
        alreadyHaveAccount: 'আগে থেকেই অ্যাকাউন্ট আছে?',
        login: 'লগইন'
      },
      login: {
        title: 'লগইন',
        email: 'ইমেল',
        password: 'পাসওয়ার্ড',
        loginBtn: 'লগইন',
        createAccount: 'নতুন অ্যাকাউন্ট তৈরি করুন',
        noAccount: 'অ্যাকাউন্ট নেই?',
        signup: 'সাইন আপ',
        terms: 'চালিয়ে গেলে, আপনি আমাদের শর্তাবলী এবং গোপনীয়তা নীতিতে সম্মত হচ্ছেন'
      },
      home: {
        heroTitle: 'আপনার স্টাইল কিনুন',
        heroSubtitle: 'এখানে সেরা পণ্য খুঁজুন',
        shopNow: 'এখনই কিনুন',
        shopByCategory: 'বিভাগ অনুযায়ী কিনুন',
        electronics: 'ইলেকট্রনিক্স',
        electronicsOffer: '৪০% পর্যন্ত ছাড়',
        fashion: 'ফ্যাশন',
        fashionOffer: '₹499 থেকে শুরু',
        beauty: 'বিউটি',
        beautyOffer: '৩০% ছাড়',
        men: 'পুরুষ',
        menOffer: 'নতুন ট্রেন্ডিং স্টাইল',
        women: 'মহিলা',
        womenOffer: 'নতুন সংগ্রহ',
        kids: 'বাচ্চারা',
        kidsOffer: 'কিউট এবং রঙিন',
        skinHair: 'ত্বক ও চুল',
        skinHairOffer: 'ত্বককে উজ্জ্বল করুন'
      },
      bag: {
        title: 'আমার ব্যাগ',
        empty: 'আপনার ব্যাগ খালি',
        emptySub: 'শপিং চালিয়ে যেতে স্টাইলিশ কিছু যোগ করুন।',
        proceed: 'পেমেন্টে যান',
        priceDetails: 'দামের বিবরণ',
        totalItems: 'মোট আইটেম',
        subtotal: 'সাবটোটাল',
        delivery: 'ডেলিভারি',
        totalAmount: 'মোট পরিমাণ',
        remove: 'সরান',
        quantity: 'পরিমাণ',
        size: 'সাইজ'
      },
      common: {
        chooseLanguage: 'ভাষা নির্বাচন করুন',
        selectLanguage: 'আপনার পছন্দের ভাষা নির্বাচন করুন',
        save: 'সেভ করুন',
        cancel: 'বাতিল',
        continue: 'চালিয়ে যান'
      }
    },
 
    gu: {
      navbar: {
        home: 'હોમ',
        products: 'પ્રોડક્ટ્સ',
        men: 'પુરુષો',
        women: 'મહિલાઓ',
        kids: 'બાળકો',
        beauty: 'બ્યુટી',
        electronics: 'ઇલેક્ટ્રોનિક્સ',
        search: 'પ્રોડક્ટ્સ, બ્રાન્ડ્સ અને વધુ શોધો',
        profile: 'પ્રોફાઇલ',
        wishlist: 'ઇચ્છાસૂચિ',
        bag: 'બેગ'
      },
      signup: {
        welcomeBack: 'ફરી સ્વાગત છે 👋',
        subtitle: 'તમારું એકાઉન્ટ બનાવો અને અદ્ભુત પ્રોડક્ટ્સ જુઓ',
        chooseLanguage: 'ભાષા પસંદ કરો',
        createAccount: 'એકાઉન્ટ બનાવો',
        fullName: 'પૂરું નામ',
        email: 'ઇમેઇલ',
        password: 'પાસવર્ડ',
        signUp: 'સાઇન અપ',
        alreadyHaveAccount: 'પહેલેથી એકાઉન્ટ છે?',
        login: 'લોગિન'
      },
      login: {
        title: 'લોગિન',
        email: 'ઇમેઇલ',
        password: 'પાસવર્ડ',
        loginBtn: 'લોગિન',
        createAccount: 'નવું એકાઉન્ટ બનાવો',
        noAccount: 'એકાઉન્ટ નથી?',
        signup: 'સાઇન અપ',
        terms: 'આગળ વધતા, તમે અમારી શરતો અને ગોપનીયતા નીતિને સ્વીકારો છો'
      },
      home: {
        heroTitle: 'તમારો સ્ટાઇલ ખરીદો',
        heroSubtitle: 'અહીં શ્રેષ્ઠ પ્રોડક્ટ્સ શોધો',
        shopNow: 'હમણાં ખરીદો',
        shopByCategory: 'શ્રેણી મુજબ ખરીદી કરો',
        electronics: 'ઇલેક્ટ્રોનિક્સ',
        electronicsOffer: '40% સુધી છૂટ',
        fashion: 'ફેશન',
        fashionOffer: '₹499 થી શરૂ',
        beauty: 'બ્યુટી',
        beautyOffer: '30% છૂટ',
        men: 'પુરુષો',
        menOffer: 'નવી ટ્રેન્ડિંગ સ્ટાઇલ્સ',
        women: 'મહિલાઓ',
        womenOffer: 'નવી કલેકશન',
        kids: 'બાળકો',
        kidsOffer: 'ક્યૂટ અને રંગીન',
        skinHair: 'ત્વચા અને વાળ',
        skinHairOffer: 'ત્વચા નિખારો'
      },
      bag: {
        title: 'મારી બેગ',
        empty: 'તમારી બેગ ખાલી છે',
        emptySub: 'શોપિંગ ચાલુ રાખવા માટે કંઈક સ્ટાઇલિશ ઉમેરો.',
        proceed: 'ચુકવણી માટે આગળ વધો',
        priceDetails: 'કિંમતની વિગતો',
        totalItems: 'કુલ વસ્તુઓ',
        subtotal: 'ઉપકુલ',
        delivery: 'ડિલિવરી',
        totalAmount: 'કુલ રકમ',
        remove: 'દૂર કરો',
        quantity: 'જથ્થો',
        size: 'સાઇઝ'
      },
      common: {
        chooseLanguage: 'ભાષા પસંદ કરો',
        selectLanguage: 'તમારી પસંદગીની ભાષા પસંદ કરો',
        save: 'સેવ કરો',
        cancel: 'રદ કરો',
        continue: 'ચાલુ રાખો'
      }
    },
 
    kn: {
      navbar: {
        home: 'ಮುಖಪುಟ',
        products: 'ಉತ್ಪನ್ನಗಳು',
        men: 'ಪುರುಷರು',
        women: 'ಮಹಿಳೆಯರು',
        kids: 'ಮಕ್ಕಳು',
        beauty: 'ಸೌಂದರ್ಯ',
        electronics: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
        search: 'ಉತ್ಪನ್ನಗಳು, ಬ್ರಾಂಡ್‌ಗಳು ಮತ್ತು ಇನ್ನಷ್ಟು ಹುಡುಕಿ',
        profile: 'ಪ್ರೊಫೈಲ್',
        wishlist: 'ಇಚ್ಛಾಪಟ್ಟಿ',
        bag: 'ಬ್ಯಾಗ್'
      },
      signup: {
        welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ 👋',
        subtitle: 'ನಿಮ್ಮ ಖಾತೆಯನ್ನು ರಚಿಸಿ ಮತ್ತು ಅದ್ಭುತ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
        chooseLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        createAccount: 'ಖಾತೆ ರಚಿಸಿ',
        fullName: 'ಪೂರ್ಣ ಹೆಸರು',
        email: 'ಇಮೇಲ್',
        password: 'ಪಾಸ್ವರ್ಡ್',
        signUp: 'ಸೈನ್ ಅಪ್',
        alreadyHaveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೆ?',
        login: 'ಲಾಗಿನ್'
      },
      login: {
        title: 'ಲಾಗಿನ್',
        email: 'ಇಮೇಲ್',
        password: 'ಪಾಸ್ವರ್ಡ್',
        loginBtn: 'ಲಾಗಿನ್',
        createAccount: 'ಹೊಸ ಖಾತೆ ರಚಿಸಿ',
        noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
        signup: 'ಸೈನ್ ಅಪ್',
        terms: 'ಮುಂದುವರಿದರೆ, ನೀವು ನಮ್ಮ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಒಪ್ಪುತ್ತೀರಿ'
      },
      home: {
        heroTitle: 'ನಿಮ್ಮ ಸ್ಟೈಲ್ ಖರೀದಿಸಿ',
        heroSubtitle: 'ಇಲ್ಲಿ ಅತ್ಯುತ್ತಮ ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ',
        shopNow: 'ಈಗ ಖರೀದಿಸಿ',
        shopByCategory: 'ವರ್ಗದ ಪ್ರಕಾರ ಖರೀದಿಸಿ',
        electronics: 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್',
        electronicsOffer: '40% ರವರೆಗೆ ರಿಯಾಯಿತಿ',
        fashion: 'ಫ್ಯಾಷನ್',
        fashionOffer: '₹499 ರಿಂದ ಪ್ರಾರಂಭ',
        beauty: 'ಸೌಂದರ್ಯ',
        beautyOffer: '30% ರಿಯಾಯಿತಿ',
        men: 'ಪುರುಷರು',
        menOffer: 'ಹೊಸ ಟ್ರೆಂಡಿಂಗ್ ಶೈಲಿಗಳು',
        women: 'ಮಹಿಳೆಯರು',
        womenOffer: 'ಹೊಸ ಸಂಗ್ರಹ',
        kids: 'ಮಕ್ಕಳು',
        kidsOffer: 'ಮುದ್ದಾದ ಮತ್ತು ಬಣ್ಣಬಣ್ಣದ',
        skinHair: 'ಚರ್ಮ ಮತ್ತು ಕೂದಲು',
        skinHairOffer: 'ನಿಮ್ಮ ಚರ್ಮವನ್ನು ಹೊಳಪುಗೊಳಿಸಿ'
      },
      bag: {
        title: 'ನನ್ನ ಬ್ಯಾಗ್',
        empty: 'ನಿಮ್ಮ ಬ್ಯಾಗ್ ಖಾಲಿಯಾಗಿದೆ',
        emptySub: 'ಶಾಪಿಂಗ್ ಮುಂದುವರಿಸಲು ಕೆಲವು ಸ್ಟೈಲಿಷ್ ವಸ್ತುಗಳನ್ನು ಸೇರಿಸಿ.',
        proceed: 'ಪಾವತಿಗೆ ಮುಂದುವರಿಸಿ',
        priceDetails: 'ಬೆಲೆಯ ವಿವರಗಳು',
        totalItems: 'ಒಟ್ಟು ವಸ್ತುಗಳು',
        subtotal: 'ಉಪಮೊತ್ತ',
        delivery: 'ಡೆಲಿವರಿ',
        totalAmount: 'ಒಟ್ಟು ಮೊತ್ತ',
        remove: 'ತೆಗೆದುಹಾಕಿ',
        quantity: 'ಪ್ರಮಾಣ',
        size: 'ಗಾತ್ರ'
      },
      common: {
        chooseLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        selectLanguage: 'ನಿಮ್ಮ ಇಷ್ಟದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        save: 'ಉಳಿಸಿ',
        cancel: 'ರದ್ದುಮಾಡಿ',
        continue: 'ಮುಂದುವರಿಸಿ'
      }
    },
 
    ml: {
      navbar: {
        home: 'ഹോം',
        products: 'ഉൽപ്പന്നങ്ങൾ',
        men: 'പുരുഷൻമാർ',
        women: 'സ്ത്രീകൾ',
        kids: 'കുട്ടികൾ',
        beauty: 'ബ്യൂട്ടി',
        electronics: 'ഇലക്ട്രോണിക്സ്',
        search: 'ഉൽപ്പന്നങ്ങൾ, ബ്രാൻഡുകൾ എന്നിവയും കൂടുതൽ തിരയുക',
        profile: 'പ്രൊഫൈൽ',
        wishlist: 'വിഷ്‌ലിസ്റ്റ്',
        bag: 'ബാഗ്'
      },
      signup: {
        welcomeBack: 'വീണ്ടും സ്വാഗതം 👋',
        subtitle: 'നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിച്ച് മികച്ച ഉൽപ്പന്നങ്ങൾ കാണൂ',
        chooseLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
        createAccount: 'അക്കൗണ്ട് സൃഷ്ടിക്കുക',
        fullName: 'പൂർണ്ണ നാമം',
        email: 'ഇമെയിൽ',
        password: 'പാസ്‌വേഡ്',
        signUp: 'സൈൻ അപ്പ്',
        alreadyHaveAccount: 'ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?',
        login: 'ലോഗിൻ'
      },
      login: {
        title: 'ലോഗിൻ',
        email: 'ഇമെയിൽ',
        password: 'പാസ്‌വേഡ്',
        loginBtn: 'ലോഗിൻ',
        createAccount: 'പുതിയ അക്കൗണ്ട് സൃഷ്ടിക്കുക',
        noAccount: 'അക്കൗണ്ട് ഇല്ലേ?',
        signup: 'സൈൻ അപ്പ്',
        terms: 'തുടരുന്നതിലൂടെ, നിങ്ങൾ ഞങ്ങളുടെ നിബന്ധനകളും സ്വകാര്യതാ നയവും അംഗീകരിക്കുന്നു'
      },
      home: {
        heroTitle: 'നിങ്ങളുടെ സ്റ്റൈൽ വാങ്ങൂ',
        heroSubtitle: 'മികച്ച ഉൽപ്പന്നങ്ങൾ ഇവിടെ കണ്ടെത്തൂ',
        shopNow: 'ഇപ്പോൾ വാങ്ങൂ',
        shopByCategory: 'വിഭാഗം പ്രകാരം വാങ്ങൂ',
        electronics: 'ഇലക്ട്രോണിക്സ്',
        electronicsOffer: '40% വരെ ഓഫർ',
        fashion: 'ഫാഷൻ',
        fashionOffer: '₹499 മുതൽ',
        beauty: 'ബ്യൂട്ടി',
        beautyOffer: '30% ഓഫർ',
        men: 'പുരുഷൻമാർ',
        menOffer: 'പുതിയ ട്രെൻഡിംഗ് സ്റ്റൈലുകൾ',
        women: 'സ്ത്രീകൾ',
        womenOffer: 'പുതിയ കളക്ഷൻ',
        kids: 'കുട്ടികൾ',
        kidsOffer: 'ക്യൂട്ടും നിറങ്ങളുമുള്ള',
        skinHair: 'തൊലിയും മുടിയും',
        skinHairOffer: 'നിങ്ങളുടെ ത്വക്ക് പ്രകാശിപ്പിക്കുക'
      },
      bag: {
        title: 'എന്റെ ബാഗ്',
        empty: 'നിങ്ങളുടെ ബാഗ് കാലിയാണ്',
        emptySub: 'ഷോപ്പിംഗ് തുടരാൻ സ്റ്റൈലിഷായ ഒന്നുകൂടി ചേർക്കൂ.',
        proceed: 'പേയ്മെന്റിലേക്ക് പോകൂ',
        
 
priceDetails: 'വില വിവരങ്ങൾ',
        totalItems: 'ആകെ ഇനങ്ങൾ',
        subtotal: 'ഉപമൊത്തം',
        delivery: 'ഡെലിവറി',
        totalAmount: 'ആകെ തുക',
        remove: 'നീക്കുക',
        quantity: 'അളവ്',
        size: 'സൈസ്'
      },
      common: {
        chooseLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
        selectLanguage: 'നിങ്ങളുടെ പ്രിയപ്പെട്ട ഭാഷ തിരഞ്ഞെടുക്കുക',
        save: 'സേവ്',
        cancel: 'റദ്ദാക്കുക',
        continue: 'തുടരുക'
      }
    },
 
    pa: {
      navbar: {
        home: 'ਮੁੱਖ ਪੰਨਾ',
        products: 'ਉਤਪਾਦ',
        men: 'ਮਰਦ',
        women: 'ਮਹਿਲਾਵਾਂ',
        kids: 'ਬੱਚੇ',
        beauty: 'ਸੌੰਦਰਤਾ',
        electronics: 'ਇਲੈਕਟ੍ਰਾਨਿਕਸ',
        search: 'ਉਤਪਾਦ, ਬ੍ਰਾਂਡ ਅਤੇ ਹੋਰ ਖੋਜੋ',
        profile: 'ਪ੍ਰੋਫ਼ਾਈਲ',
        wishlist: 'ਵਿਸ਼ਲਿਸਟ',
        bag: 'ਬੈਗ'
      },
      signup: {
        welcomeBack: 'ਮੁੜ ਸੁਆਗਤ ਹੈ 👋',
        subtitle: 'ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ ਅਤੇ ਸ਼ਾਨਦਾਰ ਉਤਪਾਦ ਵੇਖੋ',
        chooseLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ',
        createAccount: 'ਖਾਤਾ ਬਣਾਓ',
        fullName: 'ਪੂਰਾ ਨਾਮ',
        email: 'ਈਮੇਲ',
        password: 'ਪਾਸਵਰਡ',
        signUp: 'ਸਾਈਨ ਅਪ',
        alreadyHaveAccount: 'ਕੀ ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ?',
        login: 'ਲਾਗਇਨ'
      },
      login: {
        title: 'ਲਾਗਇਨ',
        email: 'ਈਮੇਲ',
        password: 'ਪਾਸਵਰਡ',
        loginBtn: 'ਲਾਗਇਨ',
        createAccount: 'ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ',
        noAccount: 'ਕੀ ਖਾਤਾ ਨਹੀਂ ਹੈ?',
        signup: 'ਸਾਈਨ ਅਪ',
        terms: 'ਅੱਗੇ ਵੱਧ ਕੇ, ਤੁਸੀਂ ਸਾਡੀਆਂ ਸ਼ਰਤਾਂ ਅਤੇ ਪਰਾਈਵੇਸੀ ਪਾਲਿਸੀ ਨੂੰ ਮਨਜ਼ੂਰ ਕਰਦੇ ਹੋ'
      },
      home: {
        heroTitle: 'ਆਪਣਾ ਸਟਾਈਲ ਖਰੀਦੋ',
        heroSubtitle: 'ਇੱਥੇ ਸਭ ਤੋਂ ਵਧੀਆ ਉਤਪਾਦ ਲੱਭੋ',
        shopNow: 'ਹੁਣ ਖਰੀਦੋ',
        shopByCategory: 'ਵਰਗ ਅਨੁਸਾਰ ਖਰੀਦੋ',
        electronics: 'ਇਲੈਕਟ੍ਰਾਨਿਕਸ',
        electronicsOffer: '40% ਤੱਕ ਛੂਟ',
        fashion: 'ਫੈਸ਼ਨ',
        fashionOffer: '₹499 ਤੋਂ ਸ਼ੁਰੂ',
        beauty: 'ਸੌੰਦਰਤਾ',
        beautyOffer: '30% ਛੂਟ',
        men: 'ਮਰਦ',
        menOffer: 'ਨਵੇਂ ਟ੍ਰੈਂਡਿੰਗ ਸਟਾਈਲ',
        women: 'ਮਹਿਲਾਵਾਂ',
        womenOffer: 'ਨਵਾਂ ਕਲੇਕਸ਼ਨ',
        kids: 'ਬੱਚੇ',
        kidsOffer: 'ਪਿਆਰੇ ਅਤੇ ਰੰਗੀਲੇ',
        skinHair: 'ਚਮੜੀ ਅਤੇ ਵਾਲ',
        skinHairOffer: 'ਆਪਣੀ ਚਮੜੀ ਨਿਖਾਰੋ'
      },
      bag: {
        title: 'ਮੇਰਾ ਬੈਗ',
        empty: 'ਤੁਹਾਡਾ ਬੈਗ ਖਾਲੀ ਹੈ',
        emptySub: 'ਸ਼ਾਪਿੰਗ ਜਾਰੀ ਰੱਖਣ ਲਈ ਕੁਝ ਸਟਾਈਲਿਸ਼ ਸ਼ਾਮਲ ਕਰੋ।',
        proceed: 'ਭੁਗਤਾਨ ਵੱਲ ਵਧੋ',
        priceDetails: 'ਕੀਮਤ ਵੇਰਵਾ',
        totalItems: 'ਕੁੱਲ ਆਈਟਮ',
        subtotal: 'ਉਪ-ਕੁੱਲ',
        delivery: 'ਡਿਲਿਵਰੀ',
        totalAmount: 'ਕੁੱਲ ਰਕਮ',
        remove: 'ਹਟਾਓ',
        quantity: 'ਮਾਤਰਾ',
        size: 'ਸਾਈਜ਼'
      },
      common: {
        chooseLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ',
        selectLanguage: 'ਆਪਣੀ ਮਨਪਸੰਦ ਭਾਸ਼ਾ ਚੁਣੋ',
        save: 'ਸੇਵ ਕਰੋ',
        cancel: 'ਰੱਦ ਕਰੋ',
        continue: 'ਜਾਰੀ ਰੱਖੋ'
      }
    },
 
    ur: {
      navbar: {
        home: 'ہوم',
        products: 'مصنوعات',
        men: 'مرد',
        women: 'خواتین',
        kids: 'بچے',
        beauty: 'بیوٹی',
        electronics: 'الیکٹرانکس',
        search: 'مصنوعات، برانڈز اور مزید تلاش کریں',
        profile: 'پروفائل',
        wishlist: 'خواہشات کی فہرست',
        bag: 'بیگ'
      },
      signup: {
        welcomeBack: 'خوش آمدید دوبارہ 👋',
        subtitle: 'اپنا اکاؤنٹ بنائیں اور بہترین مصنوعات دیکھیں',
        chooseLanguage: 'زبان منتخب کریں',
        createAccount: 'اکاؤنٹ بنائیں',
        fullName: 'پورا نام',
        email: 'ای میل',
        password: 'پاس ورڈ',
        signUp: 'سائن اپ',
        alreadyHaveAccount: 'کیا پہلے سے اکاؤنٹ ہے؟',
        login: 'لاگ ان'
      },
      login: {
        title: 'لاگ ان',
        email: 'ای میل',
        password: 'پاس ورڈ',
        loginBtn: 'لاگ ان',
        createAccount: 'نیا اکاؤنٹ بنائیں',
        noAccount: 'اکاؤنٹ نہیں ہے؟',
        signup: 'سائن اپ',
        terms: 'جاری رکھ کر، آپ ہماری شرائط اور رازداری کی پالیسی سے اتفاق کرتے ہیں'
      },
      home: {
        heroTitle: 'اپنا اسٹائل خریدیں',
        heroSubtitle: 'یہاں بہترین مصنوعات تلاش کریں',
        shopNow: 'ابھی خریدیں',
        shopByCategory: 'زمرے کے مطابق خریدیں',
        electronics: 'الیکٹرانکس',
        electronicsOffer: '40% تک رعایت',
        fashion: 'فیشن',
        fashionOffer: '₹499 سے شروع',
        beauty: 'بیوٹی',
        beautyOffer: '30% رعایت',
        men: 'مرد',
        menOffer: 'نئے ٹرینڈنگ اسٹائلز',
        women: 'خواتین',
        womenOffer: 'نیا کلیکشن',
        kids: 'بچے',
        kidsOffer: 'پیارے اور رنگین',
        skinHair: 'جلد اور بال',
        skinHairOffer: 'اپنی جلد نکھاریں'
      },
      bag: {
        title: 'میرا بیگ',
        empty: 'آپ کا بیگ خالی ہے',
        emptySub: 'خریداری جاری رکھنے کے لیے کچھ اسٹائلش شامل کریں۔',
        proceed: 'ادائیگی کے لیے آگے بڑھیں',
        priceDetails: 'قیمت کی تفصیل',
        totalItems: 'کل آئٹمز',
        subtotal: 'ذیلی کل',
        delivery: 'ڈیلیوری',
        totalAmount: 'کل رقم',
        remove: 'ہٹائیں',
        quantity: 'مقدار',
        size: 'سائز'
      },
      common: {
        chooseLanguage: 'زبان منتخب کریں',
        selectLanguage: 'اپنی پسندیدہ زبان منتخب کریں',
        save: 'محفوظ کریں',
        cancel: 'منسوخ کریں',
        continue: 'جاری رکھیں'
      }
    },
 
    or: {
      navbar: {
        home: 'ମୁଖ୍ୟପୃଷ୍ଠା',
        products: 'ପଣ୍ୟ',
        men: 'ପୁରୁଷ',
        women: 'ମହିଳା',
        kids: 'ପିଲାମାନେ',
        beauty: 'ସୌନ୍ଦର୍ଯ୍ୟ',
        electronics: 'ଇଲେକ୍ଟ୍ରୋନିକ୍ସ',
        search: 'ପଣ୍ୟ, ବ୍ରାଣ୍ଡ ଏବଂ ଅଧିକ ଖୋଜନ୍ତୁ',
        profile: 'ପ୍ରୋଫାଇଲ୍',
        wishlist: 'ଇଚ୍ଛା ସୂଚୀ',
        bag: 'ବ୍ୟାଗ୍'
      },
      signup: {
        welcomeBack: 'ପୁନର୍ବାର ସ୍ୱାଗତ 👋',
        subtitle: 'ଆପଣଙ୍କ ଖାତା ଖୋଲନ୍ତୁ ଏବଂ ଅଦ୍ଭୁତ ପଣ୍ୟ ଦେଖନ୍ତୁ',
        chooseLanguage: 'ଭାଷା ଚୟନ କରନ୍ତୁ',
        createAccount: 'ଖାତା ଖୋଲନ୍ତୁ',
        fullName: 'ପୂର୍ଣ୍ଣ ନାମ',
        email: 'ଇମେଲ୍',
        password: 'ପାସୱାର୍ଡ',
        signUp: 'ସାଇନ୍ ଅପ୍',
        alreadyHaveAccount: 'ପୂର୍ବରୁ ଖାତା ଅଛି କି?',
        login: 'ଲଗଇନ୍'
      },
      login: {
        title: 'ଲଗଇନ୍',
        email: 'ଇମେଲ୍',
        password: 'ପାସୱାର୍ଡ',
        loginBtn: 'ଲଗଇନ୍',
        createAccount: 'ନୂତନ ଖାତା ଖୋଲନ୍ତୁ',
        noAccount: 'ଖାତା ନାହିଁ କି?',
        signup: 'ସାଇନ୍ ଅପ୍',
        terms: 'ଆଗକୁ ବଢ଼ିବା ସହିତ, ଆପଣ ଆମର ନିୟମ ଏବଂ ଗୋପନୀୟତା ନୀତିକୁ ସ୍ୱୀକାର କରୁଛନ୍ତି'
      },
      home: {
        heroTitle: 'ଆପଣଙ୍କ ଷ୍ଟାଇଲ୍ କିଣନ୍ତୁ',
        heroSubtitle: 'ଏଠାରେ ସର୍ବୋତ୍ତମ ପଣ୍ୟ ଖୋଜନ୍ତୁ',
        shopNow: 'ଏବେ କିଣନ୍ତୁ',
        shopByCategory: 'ଶ୍ରେଣୀ ଅନୁସାରେ କିଣନ୍ତୁ',
        electronics: 'ଇଲେକ୍ଟ୍ରୋନିକ୍ସ',
        electronicsOffer: '40% ପର୍ଯ୍ୟନ୍ତ ଛୁଟ',
        fashion: 'ଫ୍ୟାଶନ୍',
        fashionOffer: '₹499 ରୁ ଆରମ୍ଭ',
        beauty: 'ସୌନ୍ଦର୍ଯ୍ୟ',
        beautyOffer: '30% ଛୁଟ',
        men: 'ପୁରୁଷ',
        menOffer: 'ନୂଆ ଟ୍ରେଣ୍ଡିଂ ଷ୍ଟାଇଲ୍',
        women: 'ମହିଳା',
        womenOffer: 'ନୂତନ ସଙ୍ଗ୍ରହ',
        kids: 'ପିଲାମାନେ',
        kidsOffer: 'ସୁନ୍ଦର ଏବଂ ରଙ୍ଗିନ',
        skinHair: 'ତ୍ୱଚା ଏବଂ କେଶ',
        skinHairOffer: 'ଆପଣଙ୍କ ତ୍ୱଚାକୁ ଉଜ୍ଜ୍ୱଳ କରନ୍ତୁ'
      },
      bag: {
        title: 'ମୋ ବ୍ୟାଗ୍',
        empty: 'ଆପଣଙ୍କ ବ୍ୟାଗ୍ ଖାଲି ଅଛି',
        emptySub: 'ଶପିଂ ଜାରି ରଖିବା ପାଇଁ କିଛି ଷ୍ଟାଇଲିଶ୍ ଜୋଡନ୍ତୁ।',
        proceed: 'ପେମେଣ୍ଟକୁ ଯାଆନ୍ତୁ',
        priceDetails: 'ମୂଲ୍ୟ ବିବରଣୀ',
        totalItems: 'ମୋଟ ଆଇଟମ୍',
        subtotal: 'ଉପମୋଟ',
        delivery: 'ଡିଲିଭେରି',
        totalAmount: 'ମୋଟ ରାଶି',
        remove: 'ହଟାନ୍ତୁ',
        quantity: 'ପରିମାଣ',
        size: 'ସାଇଜ୍'
      },
      common: {
        chooseLanguage: 'ଭାଷା ଚୟନ କରନ୍ତୁ',
        selectLanguage: 'ଆପଣଙ୍କ ପସନ୍ଦର ଭାଷା ଚୟନ କରନ୍ତୁ',
        save: 'ସେଭ୍ କରନ୍ତୁ',
        cancel: 'ବାତିଲ୍ କରନ୍ତୁ',
        continue: 'ଜାରି ରଖନ୍ତୁ'
      }
    }
  };
 
  constructor() {
    const saved = localStorage.getItem(this.storageKey) as LanguageCode | null;
    if (saved && this.languages.some(x => x.code === saved)) {
      this.currentLanguage = saved;
    }
  }
 
  setLanguage(lang: LanguageCode): void {
    this.currentLanguage = lang;
    localStorage.setItem(this.storageKey, lang);
    window.dispatchEvent(new Event('languageChanged'));
  }
 
  getLanguage(): LanguageCode {
    return this.currentLanguage;
  }
 
  t(key: string): string {
    const keys = key.split('.');
 
    let value = this.translations[this.currentLanguage];
    for (const k of keys) {
      value = value?.[k];
    }
    if (value) {
      return value;
    }
 
    let fallback = this.translations['en'];
    for (const k of keys) {
      fallback = fallback?.[k];
    }
 
    return fallback || key;
  }
}
 