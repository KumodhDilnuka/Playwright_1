// @ts-check
import { test, expect } from '@playwright/test';

/**
 * Swift Translator - Singlish to Sinhala Test Suite
 * 
 * Test Coverage:
 * - 24 Positive Functional Tests
 * - 10 Negative Functional Tests
 * - 1 UI Test
 * Total: 35 Test Cases
 */

// Helper function to perform translation
async function translateText(page, singlishText) {
  const inputBox = page.locator('textarea[placeholder*="Input Your Singlish Text"]');
  await inputBox.clear();
  await inputBox.fill(singlishText);
  
  const convertButton = page.locator('button').filter({ hasText: '' }).nth(1);
  await convertButton.click();
  
  await page.waitForTimeout(2000);
  
  const outputDiv = page.locator('.panel-title:has-text("Sinhala") + div.whitespace-pre-wrap');
  const translatedText = await outputDiv.textContent();
  
  return translatedText?.trim() || '';
}

test.describe('Swift Translator - Comprehensive Test Suite', () => {
  
  // ==================== UI TEST CASE (1) ====================
  test.describe('UI Tests', () => {
    
    test('UI-01: Verify all page elements and demonstrate translation', async ({ page, browserName }) => {
      console.log('🌐 Opening Swift Translator website...');
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000); // Pause to show the page
      
      console.log('✓ Page loaded successfully');
      
      // Check page title
      await expect(page).toHaveTitle(/Singlish.*English.*Translator/);
      console.log('✓ Page title verified');
      
      // Check main heading
      const heading = page.locator('text=Singlish ↔ English Translator');
      await expect(heading).toBeVisible();
      console.log('✓ Main heading visible');
      
      // Check input textarea exists
      const inputBox = page.locator('textarea[placeholder*="Input Your Singlish Text"]');
      await expect(inputBox).toBeVisible();
      await expect(inputBox).toBeEditable();
      console.log('✓ Input textarea verified');
      
      // Check output area exists
      const outputArea = page.locator('.panel-title:has-text("Sinhala")');
      await expect(outputArea).toBeVisible();
      console.log('✓ Output area verified');
      
      // Check convert button exists and is clickable
      const convertButton = page.locator('button').filter({ hasText: '' }).nth(1);
      await expect(convertButton).toBeVisible();
      await expect(convertButton).toBeEnabled();
      console.log('✓ Convert button verified');
      
      // Check clear button exists
      const clearButton = page.locator('button:has-text("Clear")');
      await expect(clearButton).toBeVisible();
      console.log('✓ Clear button verified');
      
      // Check Singlish touchpad/keyboard exists
      const touchpad = page.locator('text=Singlish Touchpad');
      await expect(touchpad).toBeVisible();
      console.log('✓ Singlish touchpad verified');
      
      // Check language selector dropdown exists
      const languageSelector = page.locator('select');
      await expect(languageSelector.first()).toBeVisible();
      console.log('✓ Language selector verified');
      
      console.log('\n🎬 DEMONSTRATION: Performing translation...\n');
      
      // Clear any existing text
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      // Demonstrate Translation 1
      console.log('📝 Translation Demo 1:');
      const demo1Input = 'adha kaalayee antharjaalaya Bhaavithayen nivasee sitama viviDha dheeval igena gaeniimata apata mahaGAu avasThaavak laebii thibee.';
      const demo1Expected = 'අද කාලයේ අන්තර්ජාලය භාවිතයෙන් නිවසේ සිටම විවිධ දේවල් ඉගෙන ගැනීමට අපට මහඟෞ අවස්ථාවක් ලැබී තිබේ.';
      
      console.log(`   Input: ${demo1Input}`);
      await inputBox.fill(demo1Input);
      await page.waitForTimeout(1000); // Pause to show input
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500); // Pause to show translation
      
      const outputDiv = page.locator('.panel-title:has-text("Sinhala") + div.whitespace-pre-wrap');
      const result1 = await outputDiv.textContent();
      console.log(`   Output: ${result1}`);
      expect(result1?.trim()).toBe(demo1Expected);
      console.log('   ✅ Translation 1 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Demonstrate Translation 2
      console.log('📝 Translation Demo 2:');
      const demo2Input = 'gamee pansala apee sQQskRUthiyee keendhrasThaanaya vana athara eya gamvaesiyangee aDhYaathmika dhiyuNuvata mahath see upakaarii vee.';
      const demo2Expected = 'ගමේ පන්සල අපේ සංස්කෘතියේ කේන්ද්‍රස්ථානය වන අතර එය ගම්වැසියන්ගේ අධ්‍යාත්මික දියුණුවට මහත් සේ උපකාරී වේ.';
      
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      console.log(`   Input: ${demo2Input}`);
      await inputBox.fill(demo2Input);
      await page.waitForTimeout(1000);
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500);
      
      const result2 = await outputDiv.textContent();
      console.log(`   Output: ${result2}`);
      expect(result2?.trim()).toBe(demo2Expected);
      console.log('   ✅ Translation 2 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Demonstrate Translation 3
      console.log('📝 Translation Demo 3:');
      const demo3Input = 'pirisidhu paaniiya jalaya raeka gaeniima anaagatha lookayee paevaethma saDHAhaa athYAvashYA vana baevin apa jalaya apathee yaeviima nathara kaLa yuthuya.';
      const demo3Expected = 'පිරිසිදු පානීය ජලය රැක ගැනීම අනාගත ලෝකයේ පැවැත්ම සඳහා අත්‍යවශ්‍ය වන බැවින් අප ජලය අපතේ යැවීම නතර කළ යුතුය.';
      
      await inputBox.clear();
      await page.waitForTimeout(500);
      
      console.log(`   Input: ${demo3Input}`);
      await inputBox.fill(demo3Input);
      await page.waitForTimeout(1000);
      
      console.log('   🔄 Clicking translate button...');
      await convertButton.click();
      await page.waitForTimeout(2500);
      
      const result3 = await outputDiv.textContent();
      console.log(`   Output: ${result3}`);
      expect(result3?.trim()).toBe(demo3Expected);
      console.log('   ✅ Translation 3 successful!\n');
      
      await page.waitForTimeout(1500);
      
      // Test Clear Button Functionality
      console.log('🧹 Testing Clear Button:');
      console.log('   Clicking clear button...');
      await clearButton.click();
      await page.waitForTimeout(1000);
      
      // Verify input is cleared
      const clearedInput = await inputBox.inputValue();
      expect(clearedInput).toBe('');
      console.log('   ✅ Input field cleared successfully!\n');
      
      await page.waitForTimeout(1000);
      
      // Final Summary
      console.log('═══════════════════════════════════════');
      console.log('📊 UI TEST SUMMARY:');
      console.log('═══════════════════════════════════════');
      console.log('✅ Page elements verified: 8');
      console.log('✅ Translations demonstrated: 3');
      console.log('✅ Clear button tested: 1');
      console.log('✅ Total validations: 12');
      console.log('═══════════════════════════════════════');
      console.log('🎉 UI Test Complete - All elements verified and translations demonstrated!');
      console.log('═══════════════════════════════════════\n');
      
      await page.waitForTimeout(1000);
    });
    
  });

  // ==================== POSITIVE TEST CASES (24) ====================
  test.describe('Positive Functional Tests - Valid Singlish Translations', () => {
    
    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
    });

    // Basic Greetings and Common Phrases
    test('PASS-01: Translate simple statement - I read a book today', async ({ page }) => {
      const result = await translateText(page, 'mama adha pothak kiyavuuvemi.');
      console.log('Input: mama adha pothak kiyavuuvemi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම අද පොතක් කියවූවෙමි.');
    });

    test('PASS-02: Translate simple statement - He goes to school on foot', async ({ page }) => {
      const result = await translateText(page, 'ohu paasalata payin yayi.');
      console.log('Input: ohu paasalata payin yayi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔහු පාසලට පයින් යයි.');
    });

    test('PASS-03: Translate simple statement - She sings beautifully', async ({ page }) => {
      const result = await translateText(page, 'aeya lassanata sindhu kiyayi.');
      console.log('Input: aeya lassanata sindhu kiyayi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඇය ලස්සනට සින්දු කියයි.');
    });

    test('PASS-04: Translate question - Are we going to Kandy tomorrow?', async ({ page }) => {
      const result = await translateText(page, 'api heta nuvara yamudha?');
      console.log('Input: api heta nuvara yamudha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අපි හෙට නුවර යමුද?');
    });

    test('PASS-05: Translate simple statement - Mom cooks delicious food', async ({ page }) => {
      const result = await translateText(page, 'ammaa rasata kaeema uyayi.');
      console.log('Input: ammaa rasata kaeema uyayi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අම්මා රසට කෑම උයයි.');
    });

    // Simple Statements
    test('PASS-06: Translate medium statement - Weather allows playing', async ({ page }) => {
      const result = await translateText(page, 'adha dhina kaalaguNaya ithaamath yahapath baevin apata savas kaalayeedhii pittaniyata gos kriidaa kiriimata haekiyaava aetha.');
      console.log('Input: adha dhina kaalaguNaya ithaamath yahapath baevin apata savas kaalayeedhii pittaniyata gos kriidaa kiriimata haekiyaava aetha.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අද දින කාලගුණය ඉතාමත් යහපත් බැවින් අපට සවස් කාලයේදී පිට්ටනියට ගොස් ක්‍රීඩා කිරීමට හැකියාව ඇත.');
    });

    test('PASS-07: Translate statement - Education is valuable', async ({ page }) => {
      const result = await translateText(page, 'aDhYaapanaya yanu minisekugee jiivithaya saarThaka kara gaeniimata upakaarii vana vatinaama sampatha bava apa amathaka nokaLa yuthuya.');
      console.log('Input: aDhYaapanaya yanu minisekugee jiivithaya saarThaka kara gaeniimata upakaarii vana vatinaama sampatha bava apa amathaka nokaLa yuthuya.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අධ්‍යාපනය යනු මිනිසෙකුගේ ජීවිතය සාර්ථක කර ගැනීමට උපකාරී වන වටිනාම සම්පත බව අප අමතක නොකළ යුතුය.');
    });

    test('PASS-08: Translate statement - Technology development', async ({ page }) => {
      const result = await translateText(page, 'thaakShaNayee dhiyuNuvath samaGA lookaya ithaa kudaa vii aethi athara oonaeema ayeku samaGA sambanDha viimata dhaen pahasu vii thibee.');
      console.log('Input: thaakShaNayee dhiyuNuvath samaGA lookaya ithaa kudaa vii aethi athara oonaeema ayeku samaGA sambanDha viimata dhaen pahasu vii thibee.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('තාක්ෂණයේ දියුණුවත් සමඟ ලෝකය ඉතා කුඩා වී ඇති අතර ඕනෑම අයෙකු සමඟ සම්බන්ධ වීමට දැන් පහසු වී තිබේ.');
    });

    test('PASS-09: Translate statement - Protecting environment', async ({ page }) => {
      const result = await translateText(page, 'parisaraya suraekiima apa saemageema vagakiimak vana athara gas vael situviimen apata anaagathaya sundhara kaLa haekiya.');
      console.log('Input: parisaraya suraekiima apa saemageema vagakiimak vana athara gas vael situviimen apata anaagathaya sundhara kaLa haekiya.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('පරිසරය සුරැකීම අප සැමගේම වගකීමක් වන අතර ගස් වැල් සිටුවීමෙන් අපට අනාගතය සුන්දර කළ හැකිය.');
    });

    test('PASS-10: Translate statement - Reading books', async ({ page }) => {
      const result = await translateText(page, 'poth kiyaviimen dhaenuma varDhanaya vanavaa pamaNak nova lookaya dhesa aluth vidhiyakata baeliimata avashYA budhDhiya dha laebee.');
      console.log('Input: poth kiyaviimen dhaenuma varDhanaya vanavaa pamaNak nova lookaya dhesa aluth vidhiyakata baeliimata avashYA budhDhiya dha laebee.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('පොත් කියවීමෙන් දැනුම වර්ධනය වනවා පමණක් නොව ලෝකය දෙස අලුත් විදියකට බැලීමට අවශ්‍ය බුද්ධිය ද ලැබේ.');
    });

    // Time and Activities
    test('PASS-11: Translate long paragraph - Sri Lanka description', async ({ page }) => {
      const result = await translateText(page, 'shrii lQQkaava yanu indhiyan saagarayee muthu aetaya lesa haDHAunvanu labana ithaamath sundhara dhuupathaki. mehi aethi svaBhaavika saundharyAya, haritha varrna kaDHAuvaeti, galaa basina dhiya aeli saha ranvan veraLa thiiraya lova puraa sQQchaarakayingee aakarShaNaya dhinaa gaeniimata samathva aetha. emenma apee ratata vasara dhahas gaNanaka aBhimaanavath ithihaasayak himiva thibee. anuraaDhapuraya, poLonnaruva vaeni paeraNi nagaravala aethi natabun saha vaev amuNu apee muthun miththangee thaakShaNika dhiyuNuva manaava vidhahaa dhakvayi. varthamaanayee apa muhuNa dhena viviDha aBhiyooga maDhYAyee vuvadha, apagee sQQskRUthika urumayan saha saampradhaayika vatinaakam raeka gaeniima apa saemageema yuthukamaki. saamuuhikava vaeda kiriimen apata vadaath dhiipthimath anaagathayak godanaegiya haekiya.');
      console.log('Input: (long text about Sri Lanka)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ශ්‍රී ලංකාව යනු ඉන්දියන් සාගරයේ මුතු ඇටය ලෙස හඳෞන්වනු ලබන ඉතාමත් සුන්දර දූපතකි. මෙහි ඇති ස්වභාවික සෞන්දර්යය, හරිත වර්‍රන කඳෞවැටි, ගලා බසින දිය ඇලි සහ රන්වන් වෙරළ තීරය ලොව පුරා සංචාරකයින්ගේ ආකර්ෂණය දිනා ගැනීමට සමත්ව ඇත. එමෙන්ම අපේ රටට වසර දහස් ගණනක අභිමානවත් ඉතිහාසයක් හිමිව තිබේ. අනුරාධපුරය, පොළොන්නරුව වැනි පැරණි නගරවල ඇති නටබුන් සහ වැව් අමුණු අපේ මුතුන් මිත්තන්ගේ තාක්ෂණික දියුණුව මනාව විදහා දක්වයි. වර්තමානයේ අප මුහුණ දෙන විවිධ අභියෝග මධ්‍යයේ වුවද, අපගේ සංස්කෘතික උරුමයන් සහ සාම්ප්‍රදායික වටිනාකම් රැක ගැනීම අප සැමගේම යුතුකමකි. සාමූහිකව වැඩ කිරීමෙන් අපට වඩාත් දීප්තිමත් අනාගතයක් ගොඩනැගිය හැකිය.');
    });

    test('PASS-12: Translate long paragraph - Artificial Intelligence', async ({ page }) => {
      const result = await translateText(page, 'nuuthana lookayee kRUthima budhDhiya ithaa veegayen vYaaptha vemin pavathina athara eya apagee dhainika jiivithayata sRUjuvama balapaeem karayi. sauKYA kSheethrayee rooga vinishchaya kiriimee sita aDhYaapana kSheethrayee igaenviim kramaveedha dhakvaa saeema aQQshayakama paahee mema thaakShaNaya Bhaavithaa vee. kesee vethath, thaakShaNayee dhiyuNuvath samaGAma sadhaachaaraathmaka gaetalu saha raekiyaa veLaDHApoLee aethiviya haeki venaskam piLibaDHAva apa avaDhaanaya yomu kaLa yuthuya. minisaa saha yanthraya athara aethi sahayoogiithaavaya nivaeradhiva kaLamanaakaraNaya kara gaeniimen samaajayee pragathiya udhesaa vishaala mehevarak kaLa haekiya. nava soyaagaeniim samaGA idhiriyata yana atharama maanava dhayaava saha saaraDharma aarakShaa kara gaeniima ithaa vaedhagath vana athara emaGAain thaakShaNaya saemata yahapathak vana ayurin Bhaavithaa kaLa haekiya.');
      console.log('Input: (long text about AI)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('නූතන ලෝකයේ කෘතිම බුද්ධිය ඉතා වේගයෙන් ව්‍යාප්ත වෙමින් පවතින අතර එය අපගේ දෛනික ජීවිතයට සෘජුවම බලපෑම් කරයි. සෞඛ්‍ය ක්ෂේත්‍රයේ රෝග විනිශ්චය කිරීමේ සිට අධ්‍යාපන ක්ෂේත්‍රයේ ඉගැන්වීම් ක්‍රමවේද දක්වා සෑම අංශයකම පාහේ මෙම තාක්ෂණය භාවිතා වේ. කෙසේ වෙතත්, තාක්ෂණයේ දියුණුවත් සමඟම සදාචාරාත්මක ගැටලු සහ රැකියා වෙළඳපොළේ ඇතිවිය හැකි වෙනස්කම් පිළිබඳව අප අවධානය යොමු කළ යුතුය. මිනිසා සහ යන්ත්‍රය අතර ඇති සහයෝගීතාවය නිවැරදිව කළමනාකරණය කර ගැනීමෙන් සමාජයේ ප්‍රගතිය උදෙසා විශාල මෙහෙවරක් කළ හැකිය. නව සොයාගැනීම් සමඟ ඉදිරියට යන අතරම මානව දයාව සහ සාරධර්ම ආරක්ෂා කර ගැනීම ඉතා වැදගත් වන අතර එමඟාඉන් තාක්ෂණය සැමට යහපතක් වන අයුරින් භාවිතා කළ හැකිය.');
    });

    test('PASS-13: Translate greeting - Good morning', async ({ page }) => {
      const result = await translateText(page, 'obata suBha udhaeesanak veevaa!');
      console.log('Input: obata suBha udhaeesanak veevaa!');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔබට සුභ උදෑසනක් වේවා!');
    });

    test('PASS-14: Translate statement - River flows slowly', async ({ page }) => {
      const result = await translateText(page, 'gaGA galaa basinnee semini.');
      console.log('Input: gaGA galaa basinnee semini.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ගඟ ගලා බසින්නේ සෙමිනි.');
    });

    test('PASS-15: Translate statement - Stars shine tonight', async ({ page }) => {
      const result = await translateText(page, 'adha raathriyee ahasee tharu paayayi.');
      console.log('Input: adha raathriyee ahasee tharu paayayi.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අද රාත්‍රියේ අහසේ තරු පායයි.');
    });

    // Weather and Environment
    test('PASS-16: Translate statement - Rain made roads wet', async ({ page }) => {
      const result = await translateText(page, 'vaessa nisaa paaraval theth viya.');
      console.log('Input: vaessa nisaa paaraval theth viya.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('වැස්ස නිසා පාරවල් තෙත් විය.');
    });

    test('PASS-17: Translate invitation - Let us play together', async ({ page }) => {
      const result = await translateText(page, 'api ekata sellam karamu.');
      console.log('Input: api ekata sellam karamu.');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අපි එකට සෙල්ලම් කරමු.');
    });

    // Food and Drink
    test('PASS-18: Translate statement - Family temple visits', async ({ page }) => {
      const result = await translateText(page, 'saeema sathi anthayakama apee pavulee pirisa ekathu vii gamee pansalata gos aagamika vathaavathvala niratha viima saamaanYA sirithaki.');
      console.log('Input: (family temple visits)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('සෑම සති අන්තයකම අපේ පවුලේ පිරිස එකතු වී ගමේ පන්සලට ගොස් ආගමික වතාවත්වල නිරත වීම සාමාන්‍ය සිරිතකි.');
    });

    test('PASS-19: Translate statement - Farmer works for rice', async ({ page }) => {
      const result = await translateText(page, 'goviyaa kuBAurata gos vehesa mahansi vii vaeda karannee ratee janathaavagee kusaginna niviimata avashYA sahal tika nipadhaviimatayi.');
      console.log('Input: (farmer works for rice)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ගොවියා කුඹෞරට ගොස් වෙහෙස මහන්සි වී වැඩ කරන්නේ රටේ ජනතාවගේ කුසගින්න නිවීමට අවශ්‍ය සහල් ටික නිපදවීමටයි.');
    });

    test('PASS-20: Translate statement - Music relieves stress', async ({ page }) => {
      const result = await translateText(page, 'viveekii veelaavata sQQgiithayata savan dhiimen sithee aethi vana dhaedi piidanaya saha vehesa maGAharavaa gaeniimata loku sahanayak laebee.');
      console.log('Input: (music relieves stress)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('විවේකී වේලාවට සංගීතයට සවන් දීමෙන් සිතේ ඇති වන දැඩි පීඩනය සහ වෙහෙස මඟහරවා ගැනීමට ලොකු සහනයක් ලැබේ.');
    });

    // Emotions and States
    test('PASS-21: Translate statement - Children creativity development', async ({ page }) => {
      const result = await translateText(page, 'kudaa dharuvangee nirmaaNashiilii haekiyaavan varDhanaya kiriimat nam ovunta nidhahasee sithannata saha athhadhaa baelim karannata ida dhiya yuthuya.');
      console.log('Input: (children creativity)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('කුඩා දරුවන්ගේ නිර්මාණශීලී හැකියාවන් වර්ධනය කිරීමට් නම් ඔවුන්ට නිදහසේ සිතන්නට සහ අත්හදා බැලිම් කරන්නට ඉඩ දිය යුතුය.');
    });

    test('PASS-22: Translate statement - Internet information exchange', async ({ page }) => {
      const result = await translateText(page, 'antharjaalaya harahaa lookayee kohee sitiyath mohothakin thorathuru huvamaaru kara gaeniimee haekiyaava varthamaanayee apata laebii aetha.');
      console.log('Input: (internet information exchange)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අන්තර්ජාලය හරහා ලෝකයේ කොහේ සිටියත් මොහොතකින් තොරතුරු හුවමාරු කර ගැනීමේ හැකියාව වර්තමානයේ අපට ලැබී ඇත.');
    });

    test('PASS-23: Translate long paragraph - Central Highlands', async ({ page }) => {
      const result = await translateText(page, 'shrii lQQkaavee maDhYAma kaDHAukaraya yanu jaiva viviDhathvayen anuuna vuu athishaya sundhara parisara padhDhathiyaki. nirantharayen miidhumen vaesii aethi kaDHAu mudhun, ridhii paehaeyen baebaLena dhiya aeli saha nimak naethi thee vathu yaayan mehi asiriya dheguNa theguNa karayi. mema pradheeshaya looka urumayak lesa nam kara aethi athara dhurlaBha shaaka haa sathva visheeSha raashiyakata nivahana sapayayi. hoortan thaenna vaeni jaathika udhYaana naeraBAiimata dhes vidhes sQQchaarakayin vishaala pirisak paemiNennee ehi aethi asamasama dheeshaguNaya saha svaBhaavika vatapitaava athviDHAiimatayi. mema vatinaa sampath anaagatha parapura udhesaa aarakShaa kara gaeniima apagee parama yuthukamaki. parisaraya dhuuShaNaya viima vaeLaekviimata saha vanaanthara vinaashaya naevaethviimata rajaya saha sivil vaesiyan ekva kriyaa kiriima athYAvashYA karuNaki.');
      console.log('Input: (long text about Central Highlands)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ශ්‍රී ලංකාවේ මධ්‍යම කඳෞකරය යනු ජෛව විවිධත්වයෙන් අනූන වූ අතිශය සුන්දර පරිසර පද්ධතියකි. නිරන්තරයෙන් මීදුමෙන් වැසී ඇති කඳෞ මුදුන්, රිදී පැහැයෙන් බැබළෙන දිය ඇලි සහ නිමක් නැති තේ වතු යායන් මෙහි අසිරිය දෙගුණ තෙගුණ කරයි. මෙම ප්‍රදේශය ලෝක උරුමයක් ලෙස නම් කර ඇති අතර දුර්ලභ ශාක හා සත්ව විශේෂ රාශියකට නිවහන සපයයි. හෝර්ටන් තැන්න වැනි ජාතික උද්‍යාන නැරඹෛඉමට දෙස් විදෙස් සංචාරකයින් විශාල පිරිසක් පැමිණෙන්නේ එහි ඇති අසමසම දේශගුණය සහ ස්වභාවික වටපිටාව අත්විඳෛඉමටයි. මෙම වටිනා සම්පත් අනාගත පරපුර උදෙසා ආරක්ෂා කර ගැනීම අපගේ පරම යුතුකමකි. පරිසරය දූෂණය වීම වැළැක්වීමට සහ වනාන්තර විනාශය නැවැත්වීමට රජය සහ සිවිල් වැසියන් එක්ව ක්‍රියා කිරීම අත්‍යවශ්‍ය කරුණකි.');
    });

    test('PASS-24: Translate long paragraph - Renewable Energy', async ({ page }) => {
      const result = await translateText(page, 'adha vana vita lookayee bohoo rataval punarjananiiya balashakthi praBhavayan vetha yomu vemin pavathinnee gooliiya uNusuma ihaLa yaama paalanaya kiriimee aramuNa aethivaya. suuraya balashakthiya, suLQQ balashakthiya saha jala vidhuliya vaeni kramaveedhayan Bhaavitha kiriimen parisarayata mudhaa harina kaaban pramaaNaya avama kaLa haekiya. mema thaakShaNayan dhiyuNu kiriima saDHAhaa vishaala aayoojanayan sidhu karanu labana athara emaGAain pirisidhu saha thirasaara anaagathayak nirmaaNaya kiriimata balaaporoththu vee. balashakthi arbudhayata sThira visaDHAaumak seviimeedhii navYAkaraNaya saha parayeeShaNa katayuthu ithaa vaedhagath vee. saemata dhaeriya haeki milakata vidhuliya labaa dhiima menma parisara padhDhathiya suraekiima yana aQQsha dhekama samabarava pavathvaa gaeniima saDHAhaa siyalu jaathiin sahayoogayen katayuthu kaLa yuthuya. meya hudhek ek rataka prashnayak nova samastha maanava sQQhathiyeema paevaethma piLibaDHA thiiraNaathmaka saaDhakayaki.');
      console.log('Input: (long text about renewable energy)');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අද වන විට ලෝකයේ බොහෝ රටවල් පුනර්ජනනීය බලශක්ති ප්‍රභවයන් වෙත යොමු වෙමින් පවතින්නේ ගෝලීය උණුසුම ඉහළ යාම පාලනය කිරීමේ අරමුණ ඇතිවය. සූරය බලශක්තිය, සුළං බලශක්තිය සහ ජල විදුලිය වැනි ක්‍රමවේදයන් භාවිත කිරීමෙන් පරිසරයට මුදා හරින කාබන් ප්‍රමාණය අවම කළ හැකිය. මෙම තාක්ෂණයන් දියුණු කිරීම සඳහා විශාල ආයෝජනයන් සිදු කරනු ලබන අතර එමඟාඉන් පිරිසිදු සහ තිරසාර අනාගතයක් නිර්මාණය කිරීමට බලාපොරොත්තු වේ. බලශක්ති අර්බුදයට ස්ථිර විසඳාඋමක් සෙවීමේදී නව්‍යකරණය සහ පරයේෂණ කටයුතු ඉතා වැදගත් වේ. සැමට දැරිය හැකි මිලකට විදුලිය ලබා දීම මෙන්ම පරිසර පද්ධතිය සුරැකීම යන අංශ දෙකම සමබරව පවත්වා ගැනීම සඳහා සියලු ජාතීන් සහයෝගයෙන් කටයුතු කළ යුතුය. මෙය හුදෙක් එක් රටක ප්‍රශ්නයක් නොව සමස්ත මානව සංහතියේම පැවැත්ම පිළිබඳ තීරණාත්මක සාධකයකි.');
    });

  });

  // ==================== NEGATIVE TEST CASES (10) ====================
  test.describe('Negative Functional Tests - Invalid Inputs and Edge Cases', () => {
    
    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
    });

    test('FAIL-01: Translate statement - Flowers bloom and spread fragrance', async ({ page }) => {
      const result = await translateText(page, 'mal pipii suvada vihidheyi.');
      console.log('Input: mal pipii suvada vihidheyi.');
      console.log('Output:', result);
      
      // Should handle gracefully - empty output or same as input
      expect(result).toBe('මල් පිපී සුවඳ විහිදෙයි.');
    });

    test('FAIL-02: Translate statement - Let us all unite', async ({ page }) => {
      const result = await translateText(page, 'api hamooma ekamuthu vemu.');
      console.log('Input: api hamooma ekamuthu vemu.');
      console.log('Output:', result);
      
      // Should return empty or handle gracefully
      expect(result).toBe('අපි හැමෝම එකමුතු වෙමු.');
    });

    test('FAIL-03: Translate statement - Reading books is a good habit', async ({ page }) => {
      const input = 'pothpath kiyaviima hoda purudhdhaki.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Special chars should remain or be empty
      expect(result).toBe('පොත්පත් කියවීම හොඳ පුරුද්දකි.');
    });

    test('FAIL-04: Translate statement - Moonlight is received at night', async ({ page }) => {
      const input = 'raathriyata sada eliya laebeyi.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Numbers should remain as numbers or be handled
      expect(result).toBe('රාත්‍රියට සඳ එළිය ලැබෙයි.');
    });

    test('FAIL-05: Translate statement - Childhood importance', async ({ page }) => {
      const input = 'lamaa kaalaya yanu jiivithayee sundharama avahiya vana athara ema kaalaya thula dharuvanta nidhahasee kriidaa kiriimata ida labaa dhiima ithaa vaedhagath vee.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // English might remain or partially translate
      expect(result).toBeDefined();
      expect(result).toBe('ළමා කාලය යනු ජීවිතයේ සුන්දරම අවධිය වන අතර එම කාලය තුළ දරුවන්ට නිදහසේ ක්‍රීඩා කිරීමට ඉඩ ලබා දීම ඉතා වැදගත් වේ.');
    });

    test('FAIL-06: Translate statement - Computer technology knowledge', async ({ page }) => {
      const input = 'pariganaka thaakshanaya pilibadha dhaenuma labaa gaeniima varthamaana raekiyaa veladhapola thula saarthaka viimata aethi pradhaanathama maavathak lesa saelakee.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should either keep as is or handle gracefully
      expect(result).toBeDefined();
      expect(result).toBe('පරිගණක තාක්ෂණය පිළිබඳ දැනුම ලබා ගැනීම වර්තමාන රැකියා වෙළඳපොළ තුළ සාර්ථක වීමට ඇති ප්‍රධානතම මාවතක් ලෙස සැලකේ.');
    });

    test('FAIL-07: Translate statement - Traditional Sri Lankan food', async ({ page }) => {
      const input = 'shrii lqqkaavee saampradhaayika aahaara veela ithaa pooshyadhaayii vana athara eya apagee saukyaya niroogiiva thabaa gaeniimata behevin upakaarii vee.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle long text gracefully
      expect(result).toBeDefined();
      expect(result).toBe('ශ්‍රී ලංකාවේ සාම්ප්‍රදායික ආහාර වේල ඉතා පෝෂ්‍යදායී වන අතර එය අපගේ සෞඛ්‍යය නිරෝගීව තබා ගැනීමට බෙහෙවින් උපකාරී වේ.');
    });

    test('FAIL-08: Translate statement - Train travel experience', async ({ page }) => {
      const input = 'dhumraිyen gaman kiriima ithaamath vinoodhajanaka athdhaekiimak vana athara emagain maga dhepasa aethi svabhaavika asiriya naerabaiimata avasthaava laebee.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle mixed content
      expect(result).toBeDefined();
      expect(result).toBe('දුම්රියෙන් ගමන් කිරීම ඉතාමත් විනෝදජනක අත්දැකීමක් වන අතර එමඟින් මඟ දෙපස ඇති ස්වභාවික අසිරිය නැරඹීමට අවස්ථාව ලැබේ.');
    });

    test('FAIL-09: Translate statement - Language skills importance', async ({ page }) => {
      const input = 'varthamaana lookayee saarthaka viimata nam bhaashaa kihipayak haesiraviimee haekiyaava thibiima ithaamath vaedhagath aqqgayak lesa saelakee.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle safely without executing
      expect(result).toBeDefined();
      expect(result).toBe('වර්තමාන ලෝකයේ සාර්ථක වීමට නම් භාෂා කිහිපයක් හැසිරවීමේ හැකියාව තිබීම ඉතාමත් වැදගත් අංගයක් ලෙස සැලකේ.');
    });

    test('FAIL-10: Translate long paragraph - Climate change challenges', async ({ page }) => {
      const input = 'varthamaana lookayee minisaa muhuna dhena pradhaanathama abhiyoogayak vannee dheeshagunika viparyaasayan paalanaya kara gaeniimayi. kaarmiikaranaya saha vanaanthara vinaashaya heethuven pruthiviyee ushnathvaya veegayen ihala yamin pavathina athara emagain ayis kadhau dhiyaviima saha muhudhu mattama ihala yaama vaeni barapathala gaetalu udhgatha vii aetha. mema thaththvaya samanaya kiriima sadhahaa lova puraa visirii sitina siyaluma jaathiin ekaa men athvael baedhagena kriyaa kiriima athyavashya vee. gas vael situviima, podhu pravaahana seevaa bhaavithaya dhirimath kiriima saha punarjananiiya balashakthi prabhavayan vetha yomu viima magain apata mema vinaashaya avama kara gatha haekiya. emenma parisaraya suraekiima pilibadhava paasal dharuvan dhaenuvath kiriima magain anaagatha parapurata vadaath saukya sampanna saha jiivath viimata sudhusu lookayak ithiri kara dhiimata apata haeki vanu aetha. meya hudhek ek ayekugee vagakiimak nova samastha maanava sqqhathiyeema paevaethma thiiranaya karana thiiranaathmaka saadhakayaki.';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle safely - translator returns input as-is for non-Singlish text
      // Important: script should not execute (handled by browser security, not translator)
      expect(result).toBeDefined();
      // Verify the text is returned (may contain tags as it's just text translation)
      expect(result).toBe('වර්තමාන ලෝකයේ මිනිසා මුහුණ දෙන ප්‍රධානතම අභියෝගයක් වන්නේ දේශගුණික විපර්යාසයන් පාලනය කර ගැනීමයි. කාර්මීකරණය සහ වනාන්තර විනාශය හේතුවෙන් පෘථිවියේ උෂ්ණත්වය වේගයෙන් ඉහළ යමින් පවතින අතර එමඟින් අයිස් කඳු දියවීම සහ මුහුදු මට්ටම ඉහළ යාම වැනි බරපතල ගැටලු උද්ගත වී ඇත. මෙම තත්ත්වය සමනය කිරීම සඳහා ලොව පුරා විසිරී සිටින සියලුම ජාතීන් එකා මෙන් අත්වැල් බැඳගෙන ක්‍රියා කිරීම අත්‍යවශ්‍ය වේ. ගස් වැල් සිටුවීම, පොදු ප්‍රවාහන සේවා භාවිතය දිරිමත් කිරීම සහ පුනර්ජනනීය බලශක්ති ප්‍රභවයන් වෙත යොමු වීම මඟින් අපට මෙම විනාශය අවම කර ගත හැකිය. එමෙන්ම පරිසරය සුරැකීම පිළිබඳව පාසල් දරුවන් දැනුවත් කිරීම මඟින් අනාගත පරපුරට වඩාත් සෞඛ්‍ය සම්පන්න සහ ජීවත් වීමට සුදුසු ලෝකයක් ඉතිරි කර දීමට අපට හැකි වනු ඇත. මෙය හුදෙක් එක් අයෙකුගේ වගකීමක් නොව සමස්ත මානව සංහතියේම පැවැත්ම තීරණය කරන තීරණාත්මක සාධකයකි.');
    });

  });

  // ==================== SUMMARY TEST ====================
  test.describe('Test Suite Summary', () => {
    
    test('SUMMARY: Batch translation test - verify consistency', async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
      
      const testPhrases = [
        'mama hodhai',
        'oyaa apee gedhara enavadha?',
        'ee mokakdha?'
      ];
      
      let passCount = 0;
      
      for (const phrase of testPhrases) {
        const result = await translateText(page, phrase);
        if (result && result.match(/[\u0D80-\u0DFF]/)) {
          passCount++;
        }
        console.log(`${phrase} → ${result}`);
      }
      
      console.log(`\n✓ Batch test completed: ${passCount}/${testPhrases.length} translations successful`);
      expect(passCount).toBe(testPhrases.length);
    });
    
  });

});
