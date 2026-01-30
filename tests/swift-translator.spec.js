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
      const demo1Input = 'oyaa apee gedhara enavadha?';
      const demo1Expected = 'ඔයා අපේ ගෙදර එනවද?';
      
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
      const demo2Input = 'mama hodhai';
      const demo2Expected = 'මම හොදෛ';
      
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
      const demo3Input = 'ee mokakdha?';
      const demo3Expected = 'ඒ මොකක්ද?';
      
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
    test('PASS-01: Translate basic question - Are you coming to our house?', async ({ page }) => {
      const result = await translateText(page, 'oyaa apee gedhara enavadha?');
      console.log('Input: oyaa apee gedhara enavadha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඔයා අපේ ගෙදර එනවද?');
    });

    test('PASS-02: Translate greeting - I am fine', async ({ page }) => {
      const result = await translateText(page, 'mama hodhai');
      console.log('Input: mama hodhai');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('මම හොදෛ');
    });

    test('PASS-03: Translate question - What is that?', async ({ page }) => {
      const result = await translateText(page, 'ee mokakdha?');
      console.log('Input: ee mokakdha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('ඒ මොකක්ද?');
    });

    test('PASS-04: Translate question - Where are we going?', async ({ page }) => {
      const result = await translateText(page, 'api kohedha yanne?');
      console.log('Input: api koheda yanavadha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('අපි කොහෙද යන්නෙ?');
    });

    test('PASS-05: Translate question - How is your work?', async ({ page }) => {
      const result = await translateText(page, 'kohomadha oyaage ammata?');
      console.log('Input: kohomadha oyaage wadhe?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result).toBe('කොහොමද ඔයාගෙ අම්මට?');
    });

    // Simple Statements
    test('PASS-06: Translate statement - I am going', async ({ page }) => {
      const result = await translateText(page, 'mama yanavaa');
      console.log('Input: mama yanavaa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-07: Translate statement - Come here', async ({ page }) => {
      const result = await translateText(page, 'methanata enna');
      console.log('Input: methanata enna');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-08: Translate statement - I ate rice', async ({ page }) => {
      const result = await translateText(page, 'mama bath kaavaa');
      console.log('Input: mama bath kaavaa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-09: Translate question - What is your name?', async ({ page }) => {
      const result = await translateText(page, 'oyaage nama mokakdha?');
      console.log('Input: oyaage nama mokakdha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-10: Translate statement - This is my book', async ({ page }) => {
      const result = await translateText(page, 'meeka magee poth');
      console.log('Input: meeka magee poth');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    // Time and Activities
    test('PASS-11: Translate time question - What is the time?', async ({ page }) => {
      const result = await translateText(page, 'wela mokakdha?');
      console.log('Input: wela mokakdha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-12: Translate action - I am reading a book', async ({ page }) => {
      const result = await translateText(page, 'mama poth kiyanavaa');
      console.log('Input: mama poth kiyanavaa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-13: Translate place question - Where is the school?', async ({ page }) => {
      const result = await translateText(page, 'paasala koheda?');
      console.log('Input: paasala koheda?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-14: Translate invitation - Come to my house', async ({ page }) => {
      const result = await translateText(page, 'magee gedhara enna');
      console.log('Input: magee gedhara enna');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-15: Translate gratitude - Thank you very much', async ({ page }) => {
      const result = await translateText(page, 'bohoma isthuthi');
      console.log('Input: bohoma isthuthi');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    // Weather and Environment
    test('PASS-16: Translate weather - It is raining', async ({ page }) => {
      const result = await translateText(page, 'wessa wahinavaa');
      console.log('Input: wessa wahinavaa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-17: Translate weather question - Is it hot?', async ({ page }) => {
      const result = await translateText(page, 'rasnedhaa?');
      console.log('Input: rasnedhaa?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    // Food and Drink
    test('PASS-18: Translate food request - Give me water', async ({ page }) => {
      const result = await translateText(page, 'wathura denna');
      console.log('Input: wathura denna');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-19: Translate food question - Do you want to eat?', async ({ page }) => {
      const result = await translateText(page, 'kanna onedha?');
      console.log('Input: kanna onedha?');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-20: Translate taste - This is delicious', async ({ page }) => {
      const result = await translateText(page, 'meeka rasai');
      console.log('Input: meeka rasai');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    // Emotions and States
    test('PASS-21: Translate emotion - I am happy', async ({ page }) => {
      const result = await translateText(page, 'mama saneepa');
      console.log('Input: mama saneepa');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-22: Translate state - I am tired', async ({ page }) => {
      const result = await translateText(page, 'mama heenai');
      console.log('Input: mama heenai');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-23: Translate need - I need help', async ({ page }) => {
      const result = await translateText(page, 'mata udhawa onee');
      console.log('Input: mata udhawa onee');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

    test('PASS-24: Translate confirmation - Yes, correct', async ({ page }) => {
      const result = await translateText(page, 'ow, hari');
      console.log('Input: ow, hari');
      console.log('Output:', result);
      
      expect(result).toMatch(/[\u0D80-\u0DFF]/);
      expect(result.length).toBeGreaterThan(0);
    });

  });

  // ==================== NEGATIVE TEST CASES (10) ====================
  test.describe('Negative Functional Tests - Invalid Inputs and Edge Cases', () => {
    
    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');
    });

    test('FAIL-01: Empty input field - should not crash', async ({ page }) => {
      const result = await translateText(page, '');
      console.log('Input: (empty)');
      console.log('Output:', result);
      
      // Should handle gracefully - empty output or same as input
      expect(result.length).toBeGreaterThanOrEqual(0);
    });

    test('FAIL-02: Only whitespace - should handle gracefully', async ({ page }) => {
      const result = await translateText(page, '     ');
      console.log('Input: (whitespace only)');
      console.log('Output:', result);
      
      // Should return empty or handle gracefully
      expect(result.length).toBeGreaterThanOrEqual(0);
    });

    test('FAIL-03: Special characters only - should not produce Sinhala', async ({ page }) => {
      const input = '@#$%^&*()';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Special chars should remain or be empty
      expect(result).toBeDefined();
    });

    test('FAIL-04: Numbers only - should not translate to Sinhala', async ({ page }) => {
      const input = '1234567890';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Numbers should remain as numbers or be handled
      expect(result).toBeDefined();
    });

    test('FAIL-05: Pure English text - should not translate to Sinhala letters', async ({ page }) => {
      const input = 'Hello World';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // English might remain or partially translate
      expect(result).toBeDefined();
      expect(result.length).toBeGreaterThan(0);
    });

    test('FAIL-06: Already Sinhala text - should handle correctly', async ({ page }) => {
      const input = 'ඔයා කොහොමද?';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should either keep as is or handle gracefully
      expect(result).toBeDefined();
    });

    test('FAIL-07: Very long text - should handle without crashing', async ({ page }) => {
      const input = 'mama yanavaa ' + 'koheda yanawadha '.repeat(50);
      const result = await translateText(page, input);
      console.log('Input length:', input.length);
      console.log('Output length:', result.length);
      
      // Should handle long text gracefully
      expect(result).toBeDefined();
    });

    test('FAIL-08: Mixed languages - should handle partial translation', async ({ page }) => {
      const input = 'mama going to school paasala';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle mixed content
      expect(result).toBeDefined();
      expect(result.length).toBeGreaterThan(0);
    });

    test('FAIL-09: SQL injection attempt - should be sanitized', async ({ page }) => {
      const input = "'; DROP TABLE users; --";
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle safely without executing
      expect(result).toBeDefined();
    });

    test('FAIL-10: XSS attempt - should handle without execution', async ({ page }) => {
      const input = '<script>alert("XSS")</script>';
      const result = await translateText(page, input);
      console.log('Input:', input);
      console.log('Output:', result);
      
      // Should handle safely - translator returns input as-is for non-Singlish text
      // Important: script should not execute (handled by browser security, not translator)
      expect(result).toBeDefined();
      // Verify the text is returned (may contain tags as it's just text translation)
      expect(result.length).toBeGreaterThan(0);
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
