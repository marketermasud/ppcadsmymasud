/* =========================================================
   lang.js — বাংলা / English switch. Display only: it changes the
   words on screen, never any saved data.
   ========================================================= */
(function () {
  'use strict';
  var KEY = 'cm_lang';
  var DICT = {"(editable any time)":"(যেকোনো সময় বদলানো যায়)","(optional — attach one or more images)":"(ঐচ্ছিক — এক বা একাধিক ছবি যুক্ত করুন)","Account Summary":"অ্যাকাউন্ট সারসংক্ষেপ","Account password":"অ্যাকাউন্টের পাসওয়ার্ড","Accountant — clients, payments, revenue, reports":"হিসাবরক্ষক — ক্লায়েন্ট, পেমেন্ট, আয়, রিপোর্ট","Actions":"কাজ","Active":"সক্রিয়","Active Clients":"সক্রিয় ক্লায়েন্ট","Activity":"কার্যক্রম","Add":"যোগ","Add Client":"ক্লায়েন্ট যোগ","Add Currency":"মুদ্রা যোগ","Add Payment":"পেমেন্ট যোগ","Add Payment —":"পেমেন্ট যোগ —","Add Service":"সার্ভিস যোগ","Add Service —":"সার্ভিস যোগ —","Add a service first":"আগে একটি সার্ভিস যোগ করুন","Add a service for this client first.":"আগে এই ক্লায়েন্টের জন্য একটি সার্ভিস যোগ করুন।","Add client":"ক্লায়েন্ট যোগ","Add image(s)":"ছবি যোগ","Add service / project":"সার্ভিস / প্রজেক্ট যোগ","Add to Home Screen":"হোম স্ক্রিনে যোগ করুন","Admin":"অ্যাডমিন","Admin Account":"অ্যাডমিন অ্যাকাউন্ট","Admin — full access":"অ্যাডমিন — পূর্ণ অ্যাক্সেস","Advertising":"বিজ্ঞাপন","Advertising Information":"বিজ্ঞাপনের তথ্য","Agency Name":"এজেন্সির নাম","Agency Profile":"এজেন্সি প্রোফাইল","All Business Types":"সব ব্যবসার ধরন","All Clients":"সব ক্লায়েন্ট","All Countries":"সব দেশ","All Currencies":"সব মুদ্রা","All Methods":"সব মাধ্যম","All Payments":"সব পেমেন্ট","All Services / Projects":"সব সার্ভিস / প্রজেক্ট","All Status":"সব অবস্থা","All Types":"সব ধরন","All clear. Nothing needs attention.":"সব ঠিক আছে। কিছুই বাকি নেই।","Amount":"পরিমাণ","Amount Received Now":"এখন প্রাপ্ত পরিমাণ","Amount must be 0 or greater.":"পরিমাণ ০ বা তার বেশি হতে হবে।","Amount must be greater than 0.":"পরিমাণ ০-এর বেশি হতে হবে।","Are you sure?":"আপনি কি নিশ্চিত?","Assistant — clients, services (no payments)":"সহকারী — ক্লায়েন্ট, সার্ভিস (পেমেন্ট নয়)","Auto-fills when status isn't Active — you can still adjust it.":"অবস্থা সক্রিয় না হলে নিজে থেকে বসে — চাইলে বদলাতে পারেন।","Auto-fills when status isn't Active.":"অবস্থা সক্রিয় না হলে নিজে থেকে বসে।","BDT Exchange Rate":"টাকায় বিনিময় হার","BDT Value":"টাকায় মূল্য","BDT Value: —":"টাকায় মূল্য: —","Back to Clients":"ক্লায়েন্ট তালিকায় ফিরুন","Bank Transfer":"ব্যাংক ট্রান্সফার","Base / Reporting Currency":"মূল / রিপোর্টিং মুদ্রা","Basic Information":"মৌলিক তথ্য","Bill To":"বিল প্রাপক","Business Name":"ব্যবসার নাম","Business Type":"ব্যবসার ধরন","Cancel":"বাতিল","Cancelled":"বাতিল","Change PIN":"PIN বদলান","Checking your reset link…":"রিসেট লিংক যাচাই হচ্ছে…","Choose":"বাছুন","Choose 4 to 8 digits. You will type this PIN every time you delete something.":"৪ থেকে ৮ অঙ্ক দিন। কিছু মুছতে প্রতিবার এই PIN লাগবে।","Choose a new PIN of 4 to 8 digits. You will type it every time you delete something.":"৪ থেকে ৮ অঙ্কের নতুন PIN দিন। কিছু মুছতে প্রতিবার এটি লাগবে।","Clear":"মুছুন","Client":"ক্লায়েন্ট","Client Details":"ক্লায়েন্টের বিস্তারিত","Client ID":"ক্লায়েন্ট ID","Client Management":"ক্লায়েন্ট ম্যানেজমেন্ট","Client Mix":"ক্লায়েন্টের ধরন","Client Statement (A4)":"ক্লায়েন্ট স্টেটমেন্ট (A4)","Client Status":"ক্লায়েন্টের অবস্থা","Client added successfully.":"ক্লায়েন্ট যোগ হয়েছে।","Client deleted successfully.":"ক্লায়েন্ট মুছে ফেলা হয়েছে।","Client updated successfully.":"ক্লায়েন্ট আপডেট হয়েছে।","Client's Currency":"ক্লায়েন্টের মুদ্রা","Clients":"ক্লায়েন্ট","Close":"বন্ধ","Close menu":"মেনু বন্ধ","Code":"কোড","Collection Health":"আদায়ের অবস্থা","Collections":"আদায়","Completed":"সম্পন্ন","Completed Clients":"সম্পন্ন ক্লায়েন্ট","Confirm the email address this link was sent to.":"যে ইমেইলে লিংক গেছে সেটি নিশ্চিত করুন।","Connected":"সংযুক্ত","Connected — changes save straight to Firestore and sync live across devices.":"সংযুক্ত — পরিবর্তন সরাসরি Firestore-এ সেভ হয় ও সব ডিভাইসে লাইভ সিঙ্ক হয়।","Contact":"যোগাযোগ","Contact Email":"যোগাযোগের ইমেইল","Continue":"চালিয়ে যান","Country":"দেশ","Currencies":"মুদ্রা","Currency":"মুদ্রা","Currency (from service):":"মুদ্রা (সার্ভিস থেকে):","Currency Breakdown":"মুদ্রা অনুযায়ী আয়","Currency Code":"মুদ্রার কোড","Currency Management":"মুদ্রা ব্যবস্থাপনা","Currency Name":"মুদ্রার নাম","Currency added successfully.":"মুদ্রা যোগ হয়েছে।","Currency deleted successfully.":"মুদ্রা মুছে ফেলা হয়েছে।","Currency updated successfully.":"মুদ্রা আপডেট হয়েছে।","Dashboard":"ড্যাশবোর্ড","Date":"তারিখ","Deal Amount":"চুক্তির পরিমাণ","Delete":"মুছুন","Delete PIN":"ডিলিট PIN","Delete PIN changed.":"ডিলিট PIN বদলানো হয়েছে।","Delete PIN saved.":"ডিলিট PIN সেভ হয়েছে।","Delete blocked. Enter your delete PIN first.":"মোছা বন্ধ। আগে ডিলিট PIN দিন।","Delete this payment record?":"এই পেমেন্ট রেকর্ড মুছবেন?","Delete this service? Related payments will also be removed.":"এই সার্ভিস মুছবেন? এর পেমেন্টগুলোও মুছে যাবে।","Deleting is locked until you set a delete PIN. Set one in Settings, then try again.":"ডিলিট PIN সেট না করা পর্যন্ত মোছা বন্ধ। সেটিংসে PIN দিয়ে আবার চেষ্টা করুন।","Description":"বিবরণ","Disabled":"বন্ধ","Edit":"এডিট","Edit Client":"ক্লায়েন্ট এডিট","Email":"ইমেইল","Email me a reset link":"রিসেট লিংক ইমেইল করুন","End":"শেষ","End Date":"শেষ তারিখ","Enter a currency code.":"মুদ্রার কোড দিন।","Enter a valid email address.":"সঠিক ইমেইল ঠিকানা দিন।","Every client, payment and taka in one place.":"সব ক্লায়েন্ট, পেমেন্ট আর টাকার হিসাব এক জায়গায়।","Everything about your clients, projects and money, in one view.":"ক্লায়েন্ট, প্রজেক্ট আর টাকার সব হিসাব এক জায়গায়।","Exchange Rate (to BDT)":"বিনিময় হার (টাকায়)","Exchange rate must be greater than 0.":"বিনিময় হার ০-এর বেশি হতে হবে।","Export CSV":"CSV এক্সপোর্ট","Firebase Connection":"Firebase সংযোগ","Forgot PIN":"PIN ভুলে গেছেন","Forgot PIN?":"PIN ভুলে গেছেন?","Forgot current PIN?":"বর্তমান PIN ভুলে গেছেন?","Forgot password?":"পাসওয়ার্ড ভুলে গেছেন?","From":"থেকে","From date":"শুরুর তারিখ","Full Name":"পুরো নাম","Generated":"তৈরি","Google Ads Customer ID":"Google Ads কাস্টমার ID","Google Business Profile URL":"Google Business Profile লিংক","Google Drive (Payment Proofs)":"Google Drive (পেমেন্টের প্রমাণ)","Google Drive isn't connected — proof upload is unavailable (see Settings).":"Google Drive সংযুক্ত নয় — প্রমাণ আপলোড করা যাবে না (সেটিংস দেখুন)।","Got it":"বুঝেছি","Inactive":"নিষ্ক্রিয়","Insights":"ইনসাইট","Install Client Management":"ক্লায়েন্ট ম্যানেজমেন্ট ইনস্টল করুন","Install app":"অ্যাপ ইনস্টল","Install app on this device":"এই ডিভাইসে অ্যাপ ইনস্টল করুন","Language":"ভাষা","Last Updated":"শেষ আপডেট","Lead":"লিড","Live — Firestore":"লাইভ — Firestore","Loading…":"লোড হচ্ছে…","Local demo data":"লোকাল ডেমো ডেটা","Log Out":"লগআউট","Main":"প্রধান","Menu":"মেনু","Meta Ads Account ID":"Meta Ads অ্যাকাউন্ট ID","Method":"মাধ্যম","Mode":"মোড","Monthly Revenue":"মাসিক আয়","Monthly revenue received (BDT)":"মাসিক প্রাপ্ত আয় (BDT)","Name":"নাম","Needs Attention":"মনোযোগ দরকার","Needs attention":"মনোযোগ দরকার","New PIN":"নতুন PIN","No payments recorded yet.":"এখনো কোনো পেমেন্ট নেই।","No services on file.":"কোনো সার্ভিস নেই।","No services yet — add one on the Services page first":"এখনো সার্ভিস নেই — আগে সার্ভিস পেজে যোগ করুন","Not connected":"সংযুক্ত নয়","Not set":"সেট করা নেই","Notes":"নোট","Nothing can be deleted from this app without this PIN.":"এই PIN ছাড়া অ্যাপ থেকে কিছুই মোছা যায় না।","Nothing to export for this report.":"এই রিপোর্টে এক্সপোর্ট করার কিছু নেই।","Online Presence":"অনলাইন উপস্থিতি","Open Client Management":"ক্লায়েন্ট ম্যানেজমেন্ট খুলুন","Open menu":"মেনু খুলুন","Other":"অন্যান্য","Other Social URL":"অন্য সোশ্যাল লিংক","Outstanding":"বকেয়া","Outstanding Balance (BDT)":"বকেয়া ব্যালেন্স (BDT)","Outstanding Payments":"বকেয়া পেমেন্ট","Outstanding by currency:":"মুদ্রা অনুযায়ী বকেয়া:","Overview":"সারসংক্ষেপ","Owner Name":"মালিকের নাম","PIN is set":"PIN সেট করা আছে","Paid":"পরিশোধিত","Partial":"আংশিক","Password":"পাসওয়ার্ড","Password must be at least 4 characters.":"পাসওয়ার্ড কমপক্ষে ৪ অক্ষর হতে হবে।","Paused":"স্থগিত","Payment Date":"পেমেন্টের তারিখ","Payment History":"পেমেন্টের ইতিহাস","Payment ID":"পেমেন্ট ID","Payment Method":"পেমেন্ট মাধ্যম","Payment Methods":"পেমেন্ট মাধ্যম","Payment Proof":"পেমেন্টের প্রমাণ","Payment Reference":"পেমেন্ট রেফারেন্স","Payment deleted successfully.":"পেমেন্ট মুছে ফেলা হয়েছে।","Payment recorded successfully.":"পেমেন্ট রেকর্ড হয়েছে।","Payment updated successfully.":"পেমেন্ট আপডেট হয়েছে।","Payments":"পেমেন্ট","Pending":"অপেক্ষমাণ","Period":"সময়কাল","Phone":"ফোন","Photos upload straight into a folder on your own Google Drive — nothing is stored on our servers.":"ছবি সরাসরি আপনার নিজের Google Drive ফোল্ডারে যায় — অন্য কোথাও রাখা হয় না।","Pick a client and service first.":"আগে ক্লায়েন্ট ও সার্ভিস বাছুন।","Print / Save PDF":"প্রিন্ট / PDF সেভ","Project":"প্রজেক্ট","Proof":"প্রমাণ","Rate":"হার","Recent Activity":"সাম্প্রতিক কার্যক্রম","Recent Clients":"সাম্প্রতিক ক্লায়েন্ট","Recent Payments":"সাম্প্রতিক পেমেন্ট","Record payment":"পেমেন্ট রেকর্ড","Remaining Balance":"বাকি ব্যালেন্স","Remember me":"মনে রাখুন","Remove":"মুছুন","Remove this proof image?":"এই প্রমাণের ছবি মুছবেন?","Report":"রিপোর্ট","Report exported as CSV.":"রিপোর্ট CSV হিসেবে এক্সপোর্ট হয়েছে।","Reports":"রিপোর্ট","Request a new link in Settings":"সেটিংস থেকে নতুন লিংক চান","Reset delete PIN":"ডিলিট PIN রিসেট","Revenue":"আয়","Revenue Analytics":"আয়ের বিশ্লেষণ","Revenue Overview":"আয়ের চিত্র","Revenue by Client":"ক্লায়েন্ট অনুযায়ী আয়","Revenue by Currency":"মুদ্রা অনুযায়ী আয়","Revenue by Month":"মাস অনুযায়ী আয়","Revenue by Service":"সার্ভিস অনুযায়ী আয়","Revenue period":"আয়ের সময়কাল","Role":"ভূমিকা","Save Changes":"পরিবর্তন সেভ","Save Client":"ক্লায়েন্ট সেভ","Save Currency":"মুদ্রা সেভ","Save PIN":"PIN সেভ","Save Payment":"পেমেন্ট সেভ","Save Service":"সার্ভিস সেভ","Save new PIN":"নতুন PIN সেভ","Search by code or currency name…":"কোড বা মুদ্রার নাম দিয়ে খুঁজুন…","Search clients, IDs, phone, email…":"ক্লায়েন্ট, ID, ফোন, ইমেইল খুঁজুন…","Search description, client…":"বিবরণ, ক্লায়েন্ট খুঁজুন…","Search name, ID, phone, email, website…":"নাম, ID, ফোন, ইমেইল, ওয়েবসাইট খুঁজুন…","Search payment ID, reference…":"পেমেন্ট ID, রেফারেন্স খুঁজুন…","Select a client and service.":"ক্লায়েন্ট ও সার্ভিস বাছুন।","Select a client.":"একজন ক্লায়েন্ট বাছুন।","Select type…":"ধরন বাছুন…","Service":"সার্ভিস","Service ID":"সার্ভিস ID","Service Type":"সার্ভিসের ধরন","Service added successfully.":"সার্ভিস যোগ হয়েছে।","Service deleted successfully.":"সার্ভিস মুছে ফেলা হয়েছে।","Service updated successfully.":"সার্ভিস আপডেট হয়েছে।","Services":"সার্ভিস","Services / Projects":"সার্ভিস / প্রজেক্ট","Services on File":"সংরক্ষিত সার্ভিস","Set delete PIN":"ডিলিট PIN সেট করুন","Settings":"সেটিংস","Settings saved successfully.":"সেটিংস সেভ হয়েছে।","Share":"শেয়ার","Show password":"পাসওয়ার্ড দেখান","Sign in":"লগইন","Signed in as":"লগইন করেছেন","Start":"শুরু","Start Date":"শুরুর তারিখ","Statement":"স্টেটমেন্ট","Status":"অবস্থা","Storage folder":"স্টোরেজ ফোল্ডার","Symbol":"চিহ্ন","This currency code already exists.":"এই মুদ্রার কোড আগেই আছে।","This reset link is not valid any more. Links work once and expire after a while.":"এই রিসেট লিংক আর কাজ করে না। লিংক একবারই কাজ করে ও কিছুক্ষণ পর মেয়াদ শেষ হয়।","To":"পর্যন্ত","To date":"শেষ তারিখ","Top Clients":"শীর্ষ ক্লায়েন্ট","Total Deal Amount":"মোট চুক্তির পরিমাণ","Total Paid":"মোট পরিশোধ","Total Payments":"মোট পেমেন্ট","Total Received (BDT)":"মোট প্রাপ্তি (BDT)","Total Revenue":"মোট আয়","Total Services":"মোট সার্ভিস","Type":"ধরন","Type it again":"আবার লিখুন","Unpaid":"অপরিশোধিত","Use my account password instead":"এর বদলে অ্যাকাউন্টের পাসওয়ার্ড ব্যবহার করুন","View":"দেখুন","View all":"সব দেখুন","Viewer — read-only dashboard":"দর্শক — শুধু দেখার ড্যাশবোর্ড","Website":"ওয়েবসাইট","Welcome back":"আবার স্বাগতম","Work End Date":"কাজ শেষের তারিখ","Work Information":"কাজের তথ্য","Work Start Date":"কাজ শুরুর তারিখ","Working Since":"কাজ শুরু","Your new delete PIN is saved.":"আপনার নতুন ডিলিট PIN সেভ হয়েছে।","Home":"হোম","Money still owed":"বকেয়া টাকা","Services ending":"শেষ হচ্ছে এমন সার্ভিস","Quiet clients":"নিষ্ক্রিয় ক্লায়েন্ট","Received":"আদায়","Install":"ইনস্টল","Sign In":"লগইন","Email Address":"ইমেইল ঠিকানা","Search":"খুঁজুন","Filter":"ফিল্টার","Total":"মোট","Client Name":"ক্লায়েন্টের নাম","Amount Paid":"পরিশোধিত পরিমাণ","Total Due":"মোট পাওনা","Remaining":"বাকি","Reference":"রেফারেন্স","Services / Projects · Client Management":"সার্ভিস / প্রজেক্ট · ক্লায়েন্ট ম্যানেজমেন্ট"};
  var MON = { Jan: 'জানু', Feb: 'ফেব্রু', Mar: 'মার্চ', Apr: 'এপ্রি', May: 'মে', Jun: 'জুন', Jul: 'জুলাই', Aug: 'আগস্ট', Sep: 'সেপ্টে', Oct: 'অক্টো', Nov: 'নভে', Dec: 'ডিসে' };
  var MONL = { January: 'জানুয়ারি', February: 'ফেব্রুয়ারি', March: 'মার্চ', April: 'এপ্রিল', May: 'মে', June: 'জুন', July: 'জুলাই', August: 'আগস্ট', September: 'সেপ্টেম্বর', October: 'অক্টোবর', November: 'নভেম্বর', December: 'ডিসেম্বর' };
  var DAYS = { Sunday: 'রবিবার', Monday: 'সোমবার', Tuesday: 'মঙ্গলবার', Wednesday: 'বুধবার', Thursday: 'বৃহস্পতিবার', Friday: 'শুক্রবার', Saturday: 'শনিবার' };
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en'; } catch (e) { }

  var has = function (k) { return Object.prototype.hasOwnProperty.call(DICT, k); };
  function look(s) { return has(s) ? DICT[s] : null; }
  function dates(s) {
    if (!/\d/.test(s)) return s;
    s = s.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g, function (m) { return MONL[m]; });
    s = s.replace(/\b(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday)\b/g, function (m) { return DAYS[m]; });
    s = s.replace(/(\d{1,2}[ \-])(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, function (m, a, b) { return a + MON[b]; });
    s = s.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)([ \-]\d{2,4})/g, function (m, a, b) { return MON[a] + b; });
    s = s.replace(/\b(\d+)m ago\b/g, '$1 মিনিট আগে').replace(/\b(\d+)h ago\b/g, '$1 ঘণ্টা আগে').replace(/\b(\d+)d ago\b/g, '$1 দিন আগে');
    return s;
  }
  var t = function (x) { return look(x) || x; };
  var cnt = function (n, w) { return n + 'টি ' + w; };
  var PAT = [
    [/^(.+) · (.+) still owed$/, function (m) { return t(m[1]) + ' · ' + m[2] + ' বকেয়া'; }],
    [/^(.+) ended on (.+) but is still Active$/, function (m) { return t(m[1]) + ' ' + dates(m[2]) + ' তারিখে শেষ, কিন্তু এখনো সক্রিয়'; }],
    [/^(.+) ends on (.+)$/, function (m) { return t(m[1]) + ' ' + dates(m[2]) + ' তারিখে শেষ হবে'; }],
    [/^Active client, no payment since (.+)$/, function (m) { return 'সক্রিয় ক্লায়েন্ট, ' + dates(m[1]) + ' থেকে কোনো পেমেন্ট নেই'; }],
    [/^Active client, no payment recorded yet$/, function () { return 'সক্রিয় ক্লায়েন্ট, এখনো কোনো পেমেন্ট নেই'; }],
    [/^(Money still owed|Services ending|Quiet clients) \((\d+)\)$/, function (m) { return t(m[1]) + ' (' + m[2] + ')'; }],
    [/^Showing (\d+)[–-](\d+) of (\d+)(.*)$/, function (m) { return m[3] + 'টির মধ্যে ' + m[1] + '–' + m[2] + ' দেখানো হচ্ছে' + m[4]; }],
    [/^(\d+) (clients?|payments?|services?|records?|results?|currencies)$/, function (m) { var w = { client: 'ক্লায়েন্ট', payment: 'পেমেন্ট', service: 'সার্ভিস', record: 'রেকর্ড', result: 'ফলাফল', currencie: 'মুদ্রা' }[m[2].replace(/s$/, '')] || m[2]; return m[1] + 'টি ' + w; }],
    [/^(.+) · Client Management$/, function (m) { var x = look(m[1]); return x ? x + ' · ক্লায়েন্ট ম্যানেজমেন্ট' : null; }],
    [/^(.+) \(([A-Z]{3}|৳)\)$/, function (m) { var x = look(m[1]); return x ? x + ' (' + m[2] + ')' : null; }]
  ];
  function core(s) {
    var x = look(s); if (x !== null) return x;
    var p = s.match(/^(.*?)([.:…]+)$/); if (p && look(p[1]) !== null) return look(p[1]) + (p[2] === '.' ? '।' : p[2]);
    for (var i = 0; i < PAT.length; i++) { var m = s.match(PAT[i][0]); if (m) { var r = PAT[i][1](m); if (r) return r; } }
    var sp = s.indexOf(' ');
    while (sp > 0) { var a = look(s.slice(0, sp)), b = look(s.slice(sp + 1)); if (a !== null && b !== null) return a + ' ' + b; sp = s.indexOf(' ', sp + 1); }
    return null;
  }
  function tr(s) {
    if (!s || !/[A-Za-z]/.test(s)) return null;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], c = s.trim();
    if (!c) return null;
    var r = core(c);
    if (r === null && /just now/.test(c)) r = c.replace(/just now/g, 'এইমাত্র');
    if (r === null) { var d = dates(c); if (d === c) return null; r = d; } else r = dates(r);
    return lead + r + trail;
  }

  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT|CANVAS|svg|SVG|INPUT)$/;
  var SKIPSEL = '.mp-lang,.mp-currency-pill,[data-noi18n],[contenteditable=true],.mp-ring-avatar';
  function skipEl(el) { for (var e = el; e && e.nodeType === 1; e = e.parentNode) { if (SKIP.test(e.nodeName)) return true; } return !!(el && el.closest && el.closest(SKIPSEL)); }
  function doText(n) {
    var p = n.parentNode; if (!p || skipEl(p)) return;
    if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) return;
    var v = n.nodeValue;
    if (n.__mmBn !== undefined && v === n.__mmBn) return;
    var r = tr(v); if (r === null || r === v) { n.__mmBn = undefined; return; }
    n.__mmEn = v; n.__mmBn = r; n.nodeValue = r;
  }
  var ATTRS = ['placeholder', 'title', 'aria-label', 'label'];
  function doAttrs(el) {
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i]; if (a === 'label' && el.nodeName !== 'OPTGROUP') continue;
      var v = el.getAttribute(a); if (!v) continue;
      var st = el.__mmA || (el.__mmA = {}), rec = st[a];
      if (rec && v === rec.bn) continue;
      var r = tr(v); if (r === null || r === v) continue;
      st[a] = { en: v, bn: r }; el.setAttribute(a, r);
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) { if (skipEl(root)) return; doAttrs(root); }
    var tw = document.createTreeWalker(root, 5, null), n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function restore(root) {
    var tw = document.createTreeWalker(root, 5, null), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { if (n.__mmBn !== undefined && n.nodeValue === n.__mmBn) n.nodeValue = n.__mmEn; n.__mmBn = undefined; }
      else if (n.__mmA) { for (var a in n.__mmA) { var r = n.__mmA[a]; if (n.getAttribute(a) === r.bn) n.setAttribute(a, r.en); } n.__mmA = null; }
    }
  }
  var obs = new MutationObserver(function (list) {
    if (lang !== 'bn') return;
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      if (m.type === 'childList' && m.target.querySelector && m.target.querySelector('.mp-lang')) paintSwitch();
    }
  });
  /* Chart legends / axis labels drawn on canvas */
  function chartPlugin() {
    if (!window.Chart || chartPlugin.done) return; chartPlugin.done = true;
    window.Chart.register({ id: 'mmLang', beforeUpdate: function (ch) {
      if (lang !== 'bn') return;
      (ch.data.datasets || []).forEach(function (ds) { if (typeof ds.label === 'string') { var r = tr(ds.label); if (r) ds.label = r; } });
      if (Array.isArray(ch.data.labels)) ch.data.labels = ch.data.labels.map(function (l) { if (typeof l !== 'string') return l; var r = tr(l); return r || l; });
    } });
  }
  function paintSwitch() {
    document.querySelectorAll('.mp-lang button').forEach(function (b) { var on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function apply(next, rerender) {
    lang = next === 'bn' ? 'bn' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (e) { }
    document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
    paintSwitch();
    if (lang === 'bn') walk(document.body); else restore(document.body);
    if (rerender) { try { window.dispatchEvent(new CustomEvent('mp:langchange', { detail: lang })); } catch (e) { } }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.mp-lang button[data-lang]'); if (!b) return;
    e.preventDefault(); if (b.dataset.lang !== lang) apply(b.dataset.lang, true);
  });
  chartPlugin(); window.addEventListener('load', chartPlugin);
  obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  apply(lang, false);
  document.addEventListener('DOMContentLoaded', function () { setTimeout(function () { apply(lang, false); }, 0); });
  window.addEventListener('load', paintSwitch);
  window.MPLang = { get: function () { return lang; }, set: function (l) { apply(l, true); }, t: tr };
})();
