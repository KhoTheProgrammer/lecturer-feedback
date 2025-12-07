# 🎯 Extension Testing Instructions

## How to Test the Extension

Before using the extension on the actual UNIMA portal, you can test it using the included test form.

### Step 1: Install the Extension
Follow the installation instructions in `GUIDE.html` or `INSTALLATION_GUIDE.txt`

### Step 2: Open the Test Form
1. Open `test-form.html` in your browser
2. You should see a sample evaluation form

### Step 3: Test the Extension
1. Click the extension icon in your browser toolbar
2. Configure your preferred settings
3. Click "Fill Current Form"
4. Watch as the form gets filled automatically!

### Step 4: Verify It Works
- Check that radio buttons are selected
- Check that dropdown menus have values
- Check that comment fields are filled (if enabled)
- Try clicking "Submit" to see how many fields were filled

### Step 5: Adjust Settings
Try different settings to see how they affect the form filling:
- Change "Default Rating" to see different rating patterns
- Toggle "Fill comment fields" on/off
- Enable/disable "Auto-submit"

## What to Expect

✅ **Radio buttons**: Should have random selections (1-5) based on your rating preference
✅ **Dropdown menus**: Should have values selected
✅ **Text areas**: Should have generic positive comments (if enabled)
✅ **Notification**: Should see a green notification showing how many fields were filled

## Troubleshooting Test

If the extension doesn't work on the test form:
1. Make sure the extension is installed and enabled
2. Refresh the test-form.html page
3. Check browser console (F12) for any errors
4. Try clicking the extension icon again

## Note About the Real Portal

The test form is designed to mimic typical evaluation forms. The actual UNIMA portal form might have:
- Different field names
- Different structure
- Additional security measures

If the extension works on the test form but not on the real portal, you may need to adjust the `content.js` file to match the actual form structure.

## Next Steps

Once you've verified the extension works on the test form:
1. Log in to the UNIMA portal
2. Navigate to the course evaluation page
3. Use the extension the same way you did on the test form
4. Review the filled form before submitting (recommended)

---

**Happy Testing! 🚀**
